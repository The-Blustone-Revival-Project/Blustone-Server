import { readFileSync } from "node:fs";
import { repositoryPath } from "./paths.js";
import { readBalanceTable } from "./economy-data.js";
import { MATERIAL_SKILL_SOURCE_PINS } from "./material-skill-evidence.js";
import { validateIndexedMaterialSkillSources } from "./material-skill-expansion.js";
import type { EpisodeSkill, MaterialWireSkill } from "./material-skill-projection.js";

interface ActorSelection { sourceIndex: number; actorId: string; slots: Record<string, string> }
interface EffectLocator { actorId: string; type: number; effectIndex: number; serial?: number }
interface ReconstructedSlot { name: string; effects: EffectLocator[] }
type OrdinaryEffect = [number,number,number,number,number,number,number,number,number,number];
interface OrdinarySkillTable {
  cards: Record<string, {name: string; effects: OrdinaryEffect[]}>;
}
const fourthSkills = readBalanceTable<OrdinarySkillTable & {startingChance: Record<string, number>}>("fourth-skills");
const reconstructedByRank: Record<number, OrdinarySkillTable["cards"]> = {
  1: readBalanceTable<OrdinarySkillTable>("primary-skills").cards,
  2: readBalanceTable<OrdinarySkillTable>("second-skills").cards,
  4: fourthSkills.cards,
  5: readBalanceTable<OrdinarySkillTable>("fifth-skills").cards,
};

interface Aura { name: string; target: number; stat: number; base: number; growth: number }
const table = readBalanceTable<{
  displayNames: Record<string, Record<string, string>>;
  actors: Record<string, ActorSelection>;
  rankThreeAuras: Record<string, Aura>;
  reconstructedSlots: Record<string, Record<string, ReconstructedSlot>>;
}>("ordinary-skills");
const episode = readFileSync(repositoryPath(MATERIAL_SKILL_SOURCE_PINS.episode.path));
const textBytes = readFileSync(repositoryPath("resources/reference/episodes/SKILL_REF.json"));
const text: Record<string, { EN: string; SUB_SERIAL: string }> = JSON.parse(textBytes.toString("utf8"));
const { cards } = readBalanceTable<{cards: Record<string, {role: number; attr: number; art: string}>}>("hunter-catalogue");

function rageCost(id: string) {
  const cost = /^Uses (\d+) Rage Gauge when using a skill\.$/.exec(text[id + "|1|0"]?.EN ?? "");
  if (!cost) throw new Error("Missing ordinary Hunter Rage cost for " + id);
  return Number(cost[1]);
}

const donors = Object.entries(table.actors).map(([refId, selection]) => {
  const identity = cards[refId];
  if (identity?.art !== "C" + refId) throw new Error("Ordinary skill actor artwork mismatch for " + refId);
  return {refId, sourceIndex: selection.sourceIndex, actorId: selection.actorId,
    role: identity.role, attr: identity.attr, ordinaryRageCost: rageCost(refId)};
});
const actors = new Map(validateIndexedMaterialSkillSources(episode, textBytes, donors).map(actor => [actor.refId, actor]));
for (const [id, selection] of Object.entries(table.actors)) {
  for (const slot of Object.keys(selection.slots)) {
    if (!actors.get(id)?.skills.some(skill => skill.type === Number(slot) && skill.effect.length))
      throw new Error("Missing selected ordinary skill " + id + "/" + slot);
  }
}

// The complete actor file is hash-checked by validateIndexedMaterialSkillSources above.
const episodeActors: {id: string; skill?: EpisodeSkill[]}[] = JSON.parse(episode.toString("utf8"));
function wireEffect(effect: EpisodeSkill["effect"][number], serial: number) {
  return {...effect, serial, up_number: 0, duration_up: 0, value_calc: "", effect_desc: [] as string[]};
}
function reconstructedEffects(selection: ReconstructedSlot) {
  return selection.effects.map(({actorId, type, effectIndex, serial}, index) => {
    const source = episodeActors.find(actor => actor.id === actorId)?.skill?.find(skill => skill.type === type);
    const effect = source?.effect[effectIndex];
    if (!effect) throw new Error("Missing ordinary skill effect source " + actorId + "/" + type + "/" + effectIndex);
    return wireEffect(effect, serial ?? index);
  });
}

/** The input is the catalogue's private copy. Episode gameplay retains its own original records. */
export function applyOrdinarySkills(id: string, slots: MaterialWireSkill[]) {
  const actor = actors.get(id);
  for (const slot of slots) {
    const displayName = table.displayNames[id]?.[slot.type];
    if (displayName) slot.name = displayName;
    const name = table.actors[id]?.slots[slot.type];
    if (name && actor) {
      const source = actor.skills.find(skill => skill.type === slot.type)!;
      Object.assign(slot, {name, desc: "", target_rank: source.target_rank, cost: source.cost ?? 0,
        cool_time: source.cool_time ?? 0, crt_chance: source.crt_chance ?? 0});
      slot.effect = source.effect.map(wireEffect);
    }
    const reconstruction = table.reconstructedSlots[id]?.[slot.type];
    if (reconstruction) {
      slot.name = reconstruction.name;
      slot.desc = "";
      slot.effect = reconstructedEffects(reconstruction);
      if (slot.type === 1) slot.cool_time = 5000;
    }
    if (slot.type === 1) {
      slot.cost = rageCost(id);
      slot.crt_chance = fourthSkills.startingChance[id];
    }
    const followUp = reconstructedByRank[slot.type]?.[id];
    if (followUp) {
      slot.name = followUp.name;
      if (slot.type === 1) {
        slot.desc = "";
        slot.cool_time = 5000;
      }
      slot.target_rank = slot.type;
      slot.effect = followUp.effects.map(([serial, effect_type, target_type, target_stat, refer_target_type,
        refer_target_stat, base_number, up_number, duration, interval]) => ({
        serial, effect_type, target_type, target_stat, refer_target_type, refer_target_stat, base_number,
        up_number, duration, duration_up: 0, interval, value_calc: "", effect_desc: [],
      }));
    }
    if (slot.type !== 3) continue;

    const description = text[id + "|3|0"];
    const aura = table.rankThreeAuras[description?.EN];
    if (!aura || text[id + "|3|1"]) continue;
    // Keep a matching encounter aura, including its original magnitude. Bibi's
    // encounter instead protects against stuns; her ordinary text calls for attack.
    const [existing] = slot.effect;
    slot.name = aura.name;
    if (slot.effect.length === 1 && existing.effect_type === 2 && existing.target_type === aura.target &&
        existing.target_stat === aura.stat && existing.base_number > 0) {
      existing.serial = Number(description.SUB_SERIAL);
      continue;
    }
    slot.effect = [{serial: Number(description.SUB_SERIAL), effect_type: 2, target_type: aura.target,
      target_stat: aura.stat, refer_target_type: 2, refer_target_stat: 0, base_number: aura.base,
      up_number: aura.growth, duration: 300, duration_up: 0, interval: 0, value_calc: "", effect_desc: []}];
  }
}
