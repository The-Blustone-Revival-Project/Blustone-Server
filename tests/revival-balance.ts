import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { repositoryPath } from "../src/paths.js";

const profile = JSON.parse(readFileSync(repositoryPath("config/profiles/current-snowfields.json"), "utf8"));
Object.assign(process.env, profile.env, { BLUSTONE_REVIVAL_BALANCE: "blustone-2" });
const { starterReference, starterStages, starterAreas } = await import("../src/bootstrap.js");
const { balanceOrdinaryHunters } = await import("../src/revival-balance.js");
const { ServerState } = await import("../src/state.js");
const { gameResponse } = await import("../src/game-routes.js");
const { trainingCurve } = await import("../src/training.js");

type Row = Record<string, string | number>;
const core = (row: Row, level: number) =>
  ["hp", "atk", "def"].map(field => Number(row[field]) + level * Number(row[field + "_up"]));
const rowFor = (id: string, rank: number) =>
  starterReference.find(card => card.base.id === id)!.stat.find(row => row.rank === rank)!;
assert.equal(starterReference.length, 40);
const akasha = rowFor("008", 3);
assert.deepEqual(core(akasha, 1), [543, 362, 372]);
assert.deepEqual([akasha.spd, akasha.crt_chance, akasha.crt_dmg, akasha.hp_regen], ["7", "12", "193", "15"]);
for (const [id, hpReadings] of [["001", [173, 175, 177, 179]], ["004", [156, 157, 158, 159]]] as const) {
  assert.deepEqual([1, 2, 3, 4].map(level => core(rowFor(id, 1), level)[0]), hpReadings);
}
assert.deepEqual(core(rowFor("004", 1), 1), [156, 108, 111]);
assert.deepEqual(core(rowFor("023", 3), 1), [637, 507, 358]);
assert.deepEqual(core(rowFor("001", 1), 1), [173, 154, 113]);
assert.equal(core(rowFor("001", 1), 25)[0], 221); // Recorded full party HP is 222.
assert.equal(core(rowFor("004", 1), 26)[0], 181);
for (const card of starterReference) {
  for (const row of card.stat) {
    if (row.awk_step !== 0) continue;
    for (const field of ["hp", "atk", "def", "hp_up", "atk_up", "def_up"] as const)
      assert.match(row[field], /^[1-9]\d*$/);
    const next = card.stat.find(other => other.rank === row.rank + 1 && other.awk_step === 0);
    if (next) assert.ok(core(row, 30).every((value, i) => value <= core(next, 1)[i]), card.base.id);
  }
}
const custom = {base: {id: "099", role: 1, res_prefix: "C002", is_main: 0}, stat: [{rank: 1, awk_step: 0}]};
assert.strictEqual(balanceOrdinaryHunters([custom])[0], custom);
const awake = {rank: 1, awk_step: 1, hp: "765"};
assert.strictEqual(balanceOrdinaryHunters([{...custom, base: {...custom.base, id: "002"}, stat: [awake]}])[0].stat[0], awake);

const dir = mkdtempSync(path.join(tmpdir(), "blustone-revival-balance-"));
try {
  const file = path.join(dir, "state.json");
  const state = new ServerState("http://localhost", file);
  const auth = state.registerGuest({device_id: "balance-test"}, {}).ret_data as {pvid: number; otp: string};
  const game = state.gameFor(state.accountFor(auth, {}));
  const owner = game.starter_cards[0];
  const startGold = game.gold;
  const earlyStages = starterStages.stage.slice(0, 7).map(row => row.id);
  assert.equal(starterAreas.area.find(area => area.id === "n_01")?.resource_id, "ST003BG");
  assert.ok(starterAreas.area.filter(area => area.id !== "n_01").every(area => area.resource_id === "LOCAL_MAP"));
  assert.ok(starterStages.stage.slice(0, 7).every(stage => stage.res_prefix === "3" && stage.thumb === "STI003B"));
  assert.ok(starterStages.stage.slice(7).every(stage => stage.res_prefix === "99" && stage.thumb === "ST001"));
  const { searchStageReference } = await import("../src/search-stage.js");
  assert.equal(searchStageReference().res_prefix, "99");
  assert.equal(searchStageReference().thumb, "ST001");
  assert.equal(searchStageReference().power, 1);
  assert.equal(searchStageReference().enemy_hp_per, 100);
  const {starterStageMonstersByStageId, starterMonsterTable} = await import("../src/bootstrap.js");
  const power = starterStages.stage.slice(0, 8).map(stage => stage.power);
  assert.deepEqual(power, [1, 650, 800, 950, 1140, 1300, 1450, 1]);
  for (const [index, stageId] of earlyStages.entries()) {
    const encounter = starterStageMonstersByStageId[stageId];
    const actors = encounter.wave_list.flat().map(monster => monster.ref_id);
    if (index === 0 || index === 4) {
      assert.deepEqual(actors, [index === 4 ? "017" : "M001"]);
    } else {
      assert.deepEqual(encounter.wave_list.map(wave => wave.length), [4, 1]);
      assert.deepEqual(encounter.wave_list.flat().map(row => row.group), [0, 0, 0, 0, 1]);
      assert.equal(actors.length, 5);
      assert.equal(encounter.show_thumbnail.length, 3);
      assert.equal(actors.at(-1), encounter.show_thumbnail.at(-1));
      for (const id of [...actors, ...encounter.show_thumbnail]) assert.equal(starterMonsterTable[id]._server, id);
    }
  }
  assert.equal(starterMonsterTable.M001.hp, "100");
  const payouts = [56, 54, 54, 54, 56, 52, 52];
  assert.deepEqual(starterStages.stage.slice(0, 8).map(stage => stage.gold), [...payouts,10]);
  assert.deepEqual(starterStages.stage.slice(0, 8).map(stage => stage.ap_cost), [6,6,6,6,6,6,6,1]);
  const play_info = JSON.stringify({clear: 1});
  const fuel = game.ap;
  assert.equal(fuel, 60);
  assert.deepEqual(starterStages.stage.slice(0,7).map(stage => stage.group_exp), [100,30,30,40,30,30,40]);
  assert.equal(starterMonsterTable["017"].res_prefix, "C017");
  assert.equal(starterMonsterTable["017"].hp, "2700");
  const first = { ...auth, stage_id: earlyStages[0], deck_inst_id_1: owner.inst_id };
  state.startMission(first, {});
  state.startMission(first, {});
  assert.equal(game.ap, fuel - 6);
  state.completeMission({...first, play_info: JSON.stringify({clear: 0})}, {});
  assert.equal(game.ap, fuel);
  for (const [i, stage_id] of earlyStages.entries()) {
    assert.equal(state.startMission({...first, stage_id}, {}).result_code, 1);
    assert.equal(game.active_battle?.enemy_count, [1, 5, 5, 5, 1, 5, 5][i]);
    const before: {ap:number; cap:number} = {ap: game.ap, cap: game.max_ap};
    const result = state.completeMission({...auth, stage_id, play_info}, {});
    const levelUp = [0,3,6].includes(i);
    assert.equal(game.ap, before.ap + (levelUp ? 60 : 0));
    assert.equal(game.max_ap, before.cap + Number(levelUp));
    const user = (result.ret_data as {user:{ap:unknown,exp:{max_ap:unknown}}}).user;
    assert.deepEqual(user.ap, {prev:before.ap, cur:game.ap});
    assert.deepEqual(user.exp.max_ap, {prev:before.cap, cur:game.max_ap});
    assert.equal((result.ret_data as {reward:{gold:number}}).reward.gold, payouts[i]);
  }
  assert.equal(game.gold, startGold + 378);
  const replay = {...first, stage_id: earlyStages[3]};
  assert.equal(state.startMission(replay, {}).result_code, 1);
  assert.equal(game.ap, fuel - 48 + 180);
  assert.equal((state.completeMission({...replay, play_info}, {}).ret_data as {reward:{gold:number}}).reward.gold, 55);
  assert.equal((state.completeMission({...replay, play_info}, {}).ret_data as {reward:{gold:number}}).reward.gold, 0);
  assert.equal(game.max_ap, 63);
  assert.equal(game.gold, startGold + 433);
  const trained = game.starter_cards.find(card => card.inst_id === owner.inst_id)!;
  assert.equal(trained.exp, 701);
  assert.equal(trainingCurve(trained)?.level, 8);
  const row = rowFor(trained.ref_id, Number(trained.rank));
  assert.ok(core(row, 2).every((value, i) => value > core(row, 1)[i]));
  const bytes = readFileSync(file);
  const cold = new ServerState("http://localhost", file);
  assert.deepEqual(gameResponse(cold, "/reference/GetCard", auth, {}).ret_data, starterReference);
  assert.deepEqual(readFileSync(file), bytes);

  const second = cold.registerGuest({device_id: "pending-quote"}, {}).ret_data as {pvid: number; otp: string};
  const stage_id = earlyStages[0];
  assert.equal(cold.startMission({...second, stage_id}, {}).result_code, 1);
  const stateUrl = new URL(import.meta.url.endsWith(".ts") ? "../src/state.ts" : "../src/state.js", import.meta.url);
  const input = JSON.stringify({file, second, stage_id, play_info});
  execFileSync(process.execPath, ["--import", "tsx", "--input-type=module", "-e", `
    import assert from "node:assert/strict";
    import {readFileSync} from "node:fs";
    const {ServerState} = await import(process.argv[1]);
    const {file, second, stage_id, play_info} = JSON.parse(readFileSync(0, "utf8"));
    const state = new ServerState("http://localhost", file);
    const result = state.completeMission({...second, stage_id, play_info}, {});
    assert.equal(result.ret_data.reward.gold, 56);
    assert.equal(Object.values(result.ret_data.card)[0].cur, 100);
    assert.equal(state.completeMission({...second, stage_id, play_info}, {}).ret_data.reward.gold, 0);
    assert.equal(state.startMission({...second, stage_id: "n_01_02"}, {}).result_code, 1);
  `, stateUrl.href], {input, env: {...process.env, BLUSTONE_REVIVAL_BALANCE: "off"}});
  // Earn the tutorial through the same routes as a new Android guest.
  let guidedState = new ServerState("http://localhost", file);
  const novice = guidedState.registerGuest({device_id:"lapis-guide"}, {}).ret_data as typeof auth;
  const guide = {stage_id:"n_01_04", cnt:"20", deck_type:"2", is_tuto:"1"};
  const act = (route:string, body:Record<string,unknown>) =>
    gameResponse(guidedState, "/mission/" + route, {...novice,...body}, {});
  const snapshot = () => guidedState.gameFor(guidedState.accountFor(novice, {}));
  assert.equal(act("Entrust", guide).result_code, 2001);
  for (const stage_id of earlyStages.slice(0,4)) {
    assert.equal(act("Start",{stage_id}).result_code, 1);
    assert.equal(act("Complete",{stage_id,play_info}).result_code, 1);
  }
  const loss = {stage_id:"n_01_05",play_info:'{"clear":0}'};
  const beforeLoss = snapshot().ap;
  assert.equal(act("Start",{stage_id:loss.stage_id}).result_code, 1);
  assert.equal(act("Complete",loss).result_code, 1);
  assert.equal(act("Complete",loss).result_code, 1);
  assert.equal(snapshot().ap, beforeLoss);
  assert.equal(snapshot().opening_dispatch, "ready");
  const beforeGuide = structuredClone(snapshot());
  for (const wrong of [{cnt:"1"},{stage_id:"n_01_05"},{is_tuto:0}])
    assert.equal(act("Entrust",{...guide,...wrong}).result_code,2001);
  const started = act("Entrust",guide);
  assert.equal(started.result_code,1);
  const {entrust_id} = started.ret_data as {entrust_id:number};
  assert.ok(entrust_id > 0);
  assert.equal((act("Entrust",guide).ret_data as {entrust_id:number}).entrust_id, entrust_id);
  guidedState = new ServerState("http://localhost",file);
  assert.equal(act("EndEntrust",{entrust_id}).result_code,2001);
  const skip = {entrust_id,serial:"-1",is_tuto:"1",is_iap_pass:"0",use_iap_qty:"19"};
  for (const wrong of [{entrust_id:"1"},{serial:"2"},{is_iap_pass:"1"},{use_iap_qty:"22"},{use_iap_qty:""}])
    assert.equal(act("SkipEntrust",{...skip,...wrong}).ret_data,null);
  assert.equal(act("SkipEntrust",skip).result_code,1);
  assert.equal(act("SkipEntrust",skip).result_code,1);
  guidedState = new ServerState("http://localhost",file);
  const pendingBytes = readFileSync(file);
  mkdirSync(file + ".tmp");
  try {
    assert.throws(() => act("EndEntrust",{entrust_id}));
  } finally {
    rmdirSync(file + ".tmp");
  }
  assert.deepEqual(readFileSync(file),pendingBytes);
  assert.equal(snapshot().opening_dispatch,"ready");
  assert.equal(snapshot().gold,beforeGuide.gold);
  const firstEnd = act("EndEntrust",{entrust_id});
  assert.equal(firstEnd.result_code,1);
  guidedState = new ServerState("http://localhost",file);
  assert.equal(act("EndEntrust",{entrust_id}).result_code,1);
  const afterGuide = snapshot();
  assert.equal(afterGuide.gold,beforeGuide.gold+1098);
  assert.equal(afterGuide.ap,beforeGuide.ap);
  assert.equal(afterGuide.exp,beforeGuide.exp);
  assert.equal(afterGuide.max_ap,beforeGuide.max_ap);
  assert.equal(afterGuide.gacha_iap_qty,beforeGuide.gacha_iap_qty);
  assert.equal(afterGuide.gacha_free_qty,beforeGuide.gacha_free_qty);
  assert.deepEqual(afterGuide.cleared_stage_ids,earlyStages.slice(0,4));
  const members = beforeGuide.decks.find(row=>row.type===1)!.list;
  for (const card of beforeGuide.starter_cards) {
    const trained = afterGuide.starter_cards.find(row=>row.inst_id===card.inst_id)!;
    assert.equal(trained.exp,Number(card.exp)+(members.includes(card.inst_id)?2000:0));
  }
  assert.equal(act("Entrust",guide).result_code,2001);
  assert.equal(act("Start",{stage_id:loss.stage_id}).result_code,1);
  assert.equal((act("Complete",{stage_id:loss.stage_id,play_info}).ret_data as {reward:{gold:number}}).reward.gold,56);

  const resumed = new ServerState("http://localhost", file);
  const legacy = resumed.completeMission({...second, stage_id: "n_01_02", play_info}, {});
  assert.equal((legacy.ret_data as {reward: {gold: number}}).reward.gold, 10);
} finally {
  rmSync(dir, {recursive: true, force: true});
}
console.log("Revival balance passed for 40 Hunters, rank transitions and fresh-guest Expedition EXP.");
