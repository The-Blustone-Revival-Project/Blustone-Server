import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { repositoryPath } from "../src/paths.js";

const config = JSON.parse(readFileSync(repositoryPath("config/game-data.json"), "utf8"));
Object.assign(process.env, config.env);
delete process.env.BLUSTONE_MONSTER_IDS;
const { expeditionEncounters } = await import("../src/expedition-enemies.js");
const { starterMonsterTable, starterStageMonstersByStageId, starterStages } = await import("../src/bootstrap.js");
const { MONSTER_ART_OWNER, requireSelectedMonsterArt } = await import("../src/monster-art.js");
const { ServerState } = await import("../src/state.js");
const { gameResponse } = await import("../src/game-routes.js");

assert.equal(starterStages.stage.length, 190);
assert.deepEqual(starterStages.stage.slice(0, 7).map((stage) => stage.power), [1, 650, 800, 950, 1140, 1300, 1450]);
assert.deepEqual(starterStageMonstersByStageId.n_01_01.wave_list.flat().map((row) => row.ref_id), ["M001"]);
assert.deepEqual(starterStageMonstersByStageId.n_01_05.wave_list.flat().map((row) => row.ref_id), ["017"]);
assert.equal(starterMonsterTable.M001.hp, "100");
assert.equal(starterMonsterTable["017"].hp, "2700");

const {tmpdir}=await import("node:os");
const {join}=await import("node:path");
const dir=mkdtempSync(join(tmpdir(),"blustone-monsters-"));
process.once("exit",()=>rmSync(dir,{recursive:true,force:true}));
const state = new ServerState("http://localhost",join(dir,"state.json"));
const ids = new Set<string>();
// Shared art must retain distinct cached levels on both sides of the Dispatch lesson.
const badgeLevels = [[5,5,10],[5,5,10],[10,10,10],[1],[10,10,10],[10,10,20]];
for (const [index, levels] of badgeLevels.entries()) {
  const stageId = starterStages.stage[index + 1].id;
  const encounter = starterStageMonstersByStageId[stageId];
  const refs = gameResponse(state, "/reference/GetMonster", {list: JSON.stringify(encounter.show_thumbnail)}).ret_data as typeof starterMonsterTable;
  assert.deepEqual(encounter.show_thumbnail.map(id => refs[id].level), levels);
  for (const id of encounter.show_thumbnail) assert.ok(encounter.wave_list.flat().some(row => row.ref_id === id));
}
const {campaignSourceThumbnail, starterReference} = await import("../src/bootstrap.js");
assert.equal(campaignSourceThumbnail("n_01_07"), "M012_TH");
const lapis = starterMonsterTable["017"];
const originalActors = JSON.parse(readFileSync(repositoryPath("resources/reference/episodes/EPISODE_STAT_ACTORS.json"), "utf8"));
const donor = originalActors[150];
assert.deepEqual([donor.id,donor.ref_id,donor.res_id], ["CB0401_017_1","017","C017"]);
const [original] = donor.skill;
const [skill] = lapis.skill_list;
assert.equal(lapis.skill_list.length, 1);
assert.equal(skill.name, "Frost Sword");
assert.equal(starterReference.find(card => card.id === "017")?.skill[0].name, skill.name);
assert.deepEqual([skill.type,skill.cool_time,skill.crt_chance,skill.is_active], [original.type,original.cool_time,original.crt_chance,1]);
assert.deepEqual(skill.effect, original.effect.map((effect: Record<string,number>) => ({
  ...effect, base_number: String(effect.base_number), duration: String(effect.duration), interval: String(effect.interval),
  up_number: "0", duration_up: "0",
})));
assert.equal(Object.values(starterMonsterTable).filter(ref => ref.skill_list.length).length, 1);
let previousPower = 1450;
for (const stage of starterStages.stage.slice(7)) {
  const plan = expeditionEncounters[stage.id]!;
  const routed = gameResponse(state, "/reference/GetTargetStageMonster", { stage_id: stage.id }).ret_data as
    typeof starterStageMonstersByStageId;
  const link = routed[stage.id];
  assert.deepEqual(link.wave_list, starterStageMonstersByStageId[stage.id].wave_list);
  assert.deepEqual(link.show_thumbnail, starterStageMonstersByStageId[stage.id].show_thumbnail);
  assert.deepEqual(link, routed.M001);
  assert.deepEqual(link.wave_list.map((wave) => wave.length), [stage.id === "n_12_05" ? 3 : 4, 1]);
  assert.deepEqual(link.wave_list.flat().map((row) => row.ref_id), plan.sequence);
  assert.deepEqual(link.show_thumbnail, plan.preview);
  assert(link.show_thumbnail.every((refId) => plan.sequence.includes(refId)));
  assert.equal(stage.enemy_hp_per, 100);
  assert.equal(stage.enemy_atk_per, 100);
  assert(stage.power > previousPower);
  previousPower = stage.power;

  const cold = gameResponse(state, "/reference/GetMonster", { list: JSON.stringify(plan.sequence) }).ret_data as
    typeof starterMonsterTable;
  const warm = gameResponse(state, "/reference/GetMonster", { list: JSON.stringify([plan.sequence.at(-1)!]) }).ret_data as
    typeof starterMonsterTable;
  for (const enemy of plan.enemies) {
    assert(!ids.has(enemy.refId));
    ids.add(enemy.refId);
    const record = cold[enemy.refId];
    assert.equal(record._server, enemy.refId);
    assert.equal(record.res_prefix, enemy.art);
    assert.equal(record.hp, enemy.hp);
    assert.equal(record.atk, enemy.atk);
    assert.equal(record.def, enemy.def);
    assert.deepEqual(warm[enemy.refId], record);
  }
}
const forest = expeditionEncounters.n_12_05!;
assert.deepEqual(forest.preview.map(id => {
  const actor = starterMonsterTable[id];
  return [actor.res_prefix,actor.level,actor.attr,actor.rank];
}), [["M010",10,2,3],["M012",20,3,3],["M019",20,2,3],["M007",5,2,4]]);
for (const stage of starterStages.stage.slice(100)) {
  const elements = stage.id.startsWith("n_19") ? [1,3] : /^(n_11|n_17)_/.test(stage.id) ? [1,2] : [2,3];
  assert.deepEqual([...new Set(expeditionEncounters[stage.id]!.enemies.map(enemy => enemy.attr))].sort(), elements);
}
assert.equal(ids.size, 183 * 5 - 1);
for (const art of new Set(Object.values(expeditionEncounters).flatMap((row) => row?.enemies.map((enemy) => enemy.art) ?? []))) {
  assert.equal(requireSelectedMonsterArt(art), MONSTER_ART_OWNER[art]);
}

for (const [region, power, boss] of [
  [1, 2000, ["850", "34", "22"]], [2, 5000, ["1450", "65", "55"]],
  [3, 11000, ["2400", "108", "95"]], [4, 23000, ["3800", "170", "145"]],
  [5, 45000, ["5600", "250", "200"]], [6, 51000, ["6400", "285", "220"]],
  [7, 57000, ["7100", "315", "240"]], [8, 64000, ["7900", "345", "265"]],
  [11, 88000, ["10550", "450", "342"]], [12, 96000, ["11450", "485", "370"]],
  [13, 104000, ["12400", "522", "400"]],
  [14, 112000, ["13400", "560", "430"]], [15, 120000, ["14450", "600", "462"]],
  [16, 128000, ["15550", "642", "495"]],
  [17, 136000, ["16650", "685", "530"]], [18, 144000, ["17800", "730", "566"]],
  [19, 152000, ["19000", "777", "603"]],
  [9, 72000, ["8750", "380", "290"]], [10, 80000, ["9700", "415", "315"]],
] as const) {
  const encounter = expeditionEncounters["n_" + String(region).padStart(2,"0") + "_10"]!;
  const final = encounter.enemies.at(-1)!;
  assert.equal(encounter.power, power);
  assert.deepEqual([final.hp, final.atk, final.def], boss);
  assert.equal(final.rank, Math.min(5, region));
}
console.log("Late Expedition anchors, all 183 stage wave joins, original art owners, and stable cache records passed");
