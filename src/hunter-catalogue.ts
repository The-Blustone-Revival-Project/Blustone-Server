import { artwork, coreCurves, readBalanceTable } from "./economy-data.js";
import { balanceArchiveObservations } from "./material-stat-projection.js";
import { applyOrdinarySkills } from "./ordinary-skills.js";
import { fixtureSkillSlots } from "./skills.js";
import { transcendenceTickets } from "./hunter-progression.js";

type Role = 1 | 2 | 3 | 4;
type Skill = ReturnType<typeof fixtureSkillSlots>[number];
type Stat = ReturnType<typeof ordinaryStat>;

export interface HunterCatalogueReference {
  id: string;
  ref_id: string;
  is_main: number;
  thumb: string;
  base: {
    id: string;
    char_id: string;
    name: string;
    is_main: number;
    attr: number;
    role: number;
    res_prefix: string;
    is_source: number;
    source_field: number;
    cool_time: number;
  };
  stat: Stat[];
  skill: Skill[];
  equipment: unknown[];
  dialog: unknown[];
}

interface Identity {
  name: string;
  role: Role;
  attr: number;
  art: string;
  recruitable: boolean;
  skillNames?: Record<string, string>;
}

const identities = readBalanceTable<{cards: Record<string, Identity>}>("hunter-catalogue").cards;
const archive = balanceArchiveObservations();
const roleDonor: Record<Role, string> = {1: "002", 2: "003", 3: "001", 4: "004"};
export const PAID_RECRUIT_PITY = 100;
const birthById = new Map<string, number>();

for (const [id, identity] of Object.entries(identities)) {
  const result = coreCurves[id]?.rows;
  if (!result?.length || !identity.name || !(identity.role in roleDonor) ||
      ![1, 2, 3].includes(identity.attr) || !/^C\d{3}$/.test(identity.art) ||
      typeof identity.recruitable !== "boolean")
    throw new Error(`Invalid balance Hunter identity: ${id}`);
  const ordinaryBirth = result.find((row) => row[1] === 0)?.[0];
  if (ordinaryBirth !== undefined) birthById.set(id, ordinaryBirth);
  if (identity.recruitable && (ordinaryBirth === undefined || ![1, 2, 3, 4].includes(ordinaryBirth)))
    throw new Error(`Invalid ordinary recruit birth grade: ${id}`);
}
if (Object.keys(identities).length !== 113 || Object.keys(coreCurves).some((id) => !Object.hasOwn(identities, id)))
  throw new Error("Hunter identities do not cover all balance curves");

export function canonicalRecruitRank(refId: string): number | undefined {
  return birthById.get(refId);
}

export function recruitableIdsByRank(rank: number): string[] {
  return Object.keys(identities).filter((id) => identities[id].recruitable && canonicalRecruitRank(id) === rank);
}

const pools = [1, 2, 3, 4].map(recruitableIdsByRank);
if (pools.some((pool) => pool.length === 0)) throw new Error("Every recruitment grade needs an eligible Hunter");

export interface RecruitmentDraw { refId: string; rank: number }

function drawSample(random: () => number): number {
  const sample = random();
  if (!Number.isFinite(sample) || sample < 0 || sample >= 1)
    throw new RangeError("Recruitment sample must be in [0, 1)");
  return sample;
}

function ordinaryRank(sample: number): number {
  if (sample < 0.60) return 1;
  if (sample < 0.90) return 2;
  if (sample < 0.99) return 3;
  return 4;
}

export function rollCouponRecruit(rank?: number, random: () => number = Math.random): RecruitmentDraw {
  const selectedRank = rank ?? ordinaryRank(drawSample(random));
  const pool = pools[selectedRank - 1];
  if (!Number.isInteger(selectedRank) || !pool) throw new RangeError("Invalid recruitment grade");
  return { refId: pool[Math.floor(drawSample(random) * pool.length)], rank: selectedRank };
}

/** Authored 60/30/9/1 distribution. The tenth-plus-one position is always
 * 95% three-star / 5% four-star. The 100th paid position since a four-star
 * guarantees one, including within a bundle. No account state is touched. */
export function rollPaidRecruitment(count: number, pity: number, random: () => number = Math.random) {
  if ((count !== 1 && count !== 11) || !Number.isInteger(pity) || pity < 0 || pity >= PAID_RECRUIT_PITY)
    throw new RangeError("Invalid paid recruitment count or pity");
  const draws: RecruitmentDraw[] = [];
  let misses = pity;
  for (let index = 0; index < count; index++) {
    const sample = drawSample(random);
    const rank = misses === PAID_RECRUIT_PITY - 1 ? 4
      : index === 10 ? (sample < 0.95 ? 3 : 4) : ordinaryRank(sample);
    draws.push(rollCouponRecruit(rank, random));
    misses = rank === 4 ? 0 : misses + 1;
  }
  return { draws, pity: misses };
}

function ordinaryStat(row: number[], identity: Identity, id: string) {
  const [rank, awk_step, hp, atk, def, hpUp, atkUp, defUp] = row;
  const source = (archive[id] ?? archive[id.split("_")[0]] ?? archive[roleDonor[identity.role]]).values;
  const akasha = id === "008";
  return {
    rank, awk_step, hp: String(hp - hpUp), atk: String(atk - atkUp), def: String(def - defUp),
    hp_up: String(hpUp), atk_up: String(atkUp), def_up: String(defUp),
    spd: akasha ? "7" : id === "023" ? "8" : source.spd,
    crt_chance: akasha ? "12" : source.crt_chance, crt_dmg: akasha ? "193" : source.crt_dmg,
    penetration: akasha ? "0" : source.penetration, block_chance: akasha ? "12" : source.block_chance,
    block_dec_dmg: akasha ? "40" : source.block_dec_dmg, attr_enhance: akasha ? "0" : source.attr_enhance,
    attr_resist: akasha ? "0" : source.attr_resist, hp_regen: String(Math.round(hp * (akasha ? 15 / 543 : 0.028))),
  };
}

const fallbackSkill = {
  1: { name: "Frontline Strike", desc: "Damages the frontline enemy.", target: 1, reference: 1, base: -95, growth: -5 },
  2: { name: "Defensive Counter", desc: "Damages the frontline enemy based on Defense.", target: 1, reference: 3, base: -90, growth: -4 },
  3: { name: "Bombardment", desc: "Damages the frontline enemy.", target: 1, reference: 1, base: -115, growth: -5 },
  4: { name: "Field Recovery", desc: "Heals the frontline teammate based on Defense.", target: 4, reference: 3, base: 95, growth: 5 },
} satisfies Record<Role, {name: string; desc: string; target: number; reference: number; base: number; growth: number}>;

function hunterSkills(id: string, identity: Identity, source?: Skill[]): Skill[] {
  const slots = structuredClone(source?.length ? source : fixtureSkillSlots(id));
  applyOrdinarySkills(id, slots);
  const primary = slots.find((slot) => slot.type === 1);
  if (primary && !primary.effect.length) {
    const fallback = fallbackSkill[identity.role];
    Object.assign(primary, { name: fallback.name, desc: fallback.desc, cool_time: 5000 });
    primary.effect = [{
      serial: 1, effect_type: 1, target_type: fallback.target, target_stat: 1,
      refer_target_type: 1, refer_target_stat: fallback.reference, base_number: fallback.base, up_number: fallback.growth,
      duration: 0, duration_up: 0, interval: 0, value_calc: "", effect_desc: [],
    }];
  }
  const icons = artwork.hunters[identity.art.slice(1)]?.skills;
  return slots.map((slot) => ({ ...slot, name: identity.skillNames?.[slot.type] ?? slot.name,
    icon_id: icons?.[slot.type - 1]?.[0] ?? "" }));
}

function reference(id: string, identity: Identity, stat: Stat[], skill: Skill[], source?: HunterCatalogueReference): HunterCatalogueReference {
  const isMain = id === "009" ? 1 : 0;
  return {
    ...source,
    id, ref_id: id, is_main: isMain, thumb: identity.art,
    base: {
      ...source?.base,
      id, char_id: id, name: identity.name, is_main: isMain, attr: identity.attr, role: identity.role,
      res_prefix: identity.art, is_source: 0, source_field: 0, cool_time: source?.base.cool_time ?? 1000,
    },
    stat, skill, equipment: structuredClone(source?.equipment ?? []), dialog: structuredClone(source?.dialog ?? []),
  };
}

function sourceCard(id: string, rank: number, art: string, name: string): HunterCatalogueReference {
  const identity = { name, role: 4, attr: 1, art, recruitable: false } as const;
  const stat = ordinaryStat([rank, 0, 1, 0, 0, 0, 0, 0], identity, id);
  const result = reference(id, identity, [{ ...stat, hp: "0", atk: "0", def: "0", spd: "1", crt_chance: "0",
    crt_dmg: "0", penetration: "0", block_chance: "0", block_dec_dmg: "0", attr_enhance: "0", attr_resist: "0", hp_regen: "0" }],
  fixtureSkillSlots(id));
  result.base.is_source = 1;
  return result;
}

/** Canonical birth row comes first for the native minimum-rank accessor.
 * Older exact rank rows are reachable after it for already-owned Hunters. */
export function buildHunterCatalogue(templates: readonly HunterCatalogueReference[]): HunterCatalogueReference[] {
  const byId = new Map(templates.map((row) => [row.base.id, row]));
  const ordinary = Object.entries(identities).map(([id, identity]) => {
    const source = byId.get(id);
    const stat = coreCurves[id].rows.map((row) => ordinaryStat(row, identity, id));
    const variantId = `${id}_1`;
    const variant = identities[variantId];
    if (variant) stat.push(...coreCurves[variantId].rows.map((row) => ordinaryStat(row, variant, variantId)));
    const legacy = source?.stat.filter((row) =>
      !stat.some((entry) => entry.rank === row.rank && entry.awk_step === row.awk_step)) ?? [];
    return reference(id, identity, [...stat, ...structuredClone(legacy)], hunterSkills(id, identity, source?.skill), source);
  });
  const sources = [1, 2, 3, 4].map((rank) => {
    const id = String(900 + rank);
    const portraits = artwork.localPresentation.trainerRankPresentation;
    const display = portraits[portraits[id].ownedPortraitFromRank ?? id];
    const art = display.sprite[0].split("_")[0];
    return sourceCard(id, rank, art, `★${rank} Trainer`);
  });
  for (const [id, { rank, art }] of Object.entries(transcendenceTickets))
    sources.push(sourceCard(id, rank, art, `★${rank} Transcendence Ticket`));
  const published = new Set([...ordinary, ...sources].map((row) => row.base.id));
  return [...ordinary, ...sources, ...templates.filter((row) => !published.has(row.base.id)).map((row) => structuredClone(row))];
}
