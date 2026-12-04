import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { repositoryPath } from "../src/paths.js";

const canonical = JSON.parse(readFileSync(repositoryPath("config/game-data.json"), "utf8"));
Object.assign(process.env, canonical.env);
const { ServerState } = await import("../src/state.js");
const { gameResponse } = await import("../src/game-routes.js");
const { parseEntrustEndResultJson } = await import("../src/expedition-entrust-end.js");

const dir = mkdtempSync(path.join(tmpdir(), "blustone-campaign-dispatch-fishing-"));
const file = path.join(dir, "state.json");
const realNow = Date.now;
let time = 1_800_000_000_000;
Date.now = () => time;
try {
  let state = new ServerState("http://localhost", file);
  const auth = state.registerGuest({device_id:"ordinary-dispatch-fishing"}, {}).ret_data as any;
  const call = (route:string, extra:Record<string,unknown> = {}) => gameResponse(state, route, {...auth,...extra}) as any;
  const levels=call("/reference/GetLevel").ret_data;
  assert.ok(levels.vip.every((level:any)=>level.benefit.find((row:any)=>row.benefit_id==="UNLOCK_ENTRUST_RELAY")?.param==="20"));
  const lobby = () => call("/lobby/Enter").ret_data;
  const clearedFishingBypass = () => lobby().tuto.some((row:any) => row.type === 27 && row.step === 2 && row.is_cleared === 1);
  assert.equal(clearedFishingBypass(), false);
  assert.equal(call("/lobby/GetMissionInst").ret_data.entrust, undefined);
  const game = (state as any).gameByPvid.get(auth.pvid);
  const packet = {stage_id:"n_01_04",deck_type:"2",cnt:"2",is_tuto:"0"};
  const start = (extra:Record<string,unknown> = {}) => call("/mission/Entrust", {...packet,...extra});
  assert.equal(start().result_code, 2001);
  game.stage_achievements.n_01_05 = [0];
  assert.equal(start().result_code, 2001, "The selected stage must also be earned");
  game.stage_achievements.n_01_04 = [0];
  assert.equal(call("/lobby/GetMissionInst").ret_data.entrust.pass.end_datetime_utc, 0);
  assert.equal(start({cnt:"21"}).result_code, 2001);
  assert.equal(call("/mission/EntrustByIAP",packet).result_code, 2001);
  assert.equal(game.decks.some((row:any) => row.type === 2), false);
  const fuel = game.ap;
  const gold = game.gold;
  const before = readFileSync(file);
  mkdirSync(file + ".tmp");
  try { assert.throws(() => start()); }
  finally { rmdirSync(file + ".tmp"); }
  assert.equal(game.ap, fuel);
  assert.equal((state as any).dispatches.size, 0);
  assert.deepEqual(readFileSync(file), before);

  const started = start();
  assert.equal(started.result_code, 1, JSON.stringify(started));
  assert.equal(started.ret_data.complete_second, 150);
  assert.deepEqual(started.ret_data.list.map((row:any) => [row.gold,row.user_exp,row.card_exp]), [[55,0,100],[55,0,100]]);
  assert.equal(started.ret_data.user.ap, fuel - 12);
  const id = (state as any).dispatches.get(auth.pvid).active.snapshot.entrust_id;
  const pending = readFileSync(file);
  assert.equal(start().result_code, 1);
  assert.deepEqual(readFileSync(file), pending);
  const collect = () => call("/mission/EndEntrust", {entrust_id:id});
  time += 299_000;
  assert.equal(collect().result_code, 2001);
  assert.deepEqual(readFileSync(file), pending);
  time += 1_000;
  state = new ServerState("http://localhost", file);
  assert.equal(call("/lobby/GetMissionInst").ret_data.entrust.cnt, 2);
  mkdirSync(file + ".tmp");
  try { assert.throws(() => collect()); }
  finally { rmdirSync(file + ".tmp"); }
  assert.deepEqual(readFileSync(file), pending);
  const completed = collect();
  assert.equal(completed.result_code, 1);
  const reward = parseEntrustEndResultJson(JSON.stringify(completed.ret_data.result));
  assert.deepEqual(reward.gold, {prev:gold,cur:gold + 110});
  assert.equal(reward.user_exp.cur, reward.user_exp.prev);
  assert.ok(reward.card_exp.length);
  assert.ok(reward.card_exp.every(row => row.cur - row.prev === 200));
  const settled = readFileSync(file);
  assert.deepEqual(collect().ret_data.result.gold,{prev:gold+110,cur:gold+110});
  assert.deepEqual(readFileSync(file), settled);

  const restored = (state as any).gameByPvid.get(auth.pvid);
  restored.stage_achievements.n_03_07 = [0];
  restored.gacha_free_qty = 6;
  assert.equal(clearedFishingBypass(), true);
  assert.ok(!restored.tutorial.some((row:any) => row.type === 27 && row.step === 2 && row.is_cleared === 1));
  assert.equal(call("/fishing/EndWithSell", {log_id:"-1",is_win:"1"}).result_code, 2001);
  const bought = call("/shop/BuyGlobalItem", {target_ref_id:"LU003",price_type:"1",item_inst_id:"0",qty:"1"});
  assert.equal(bought.result_code, 1, JSON.stringify(bought));
  assert.equal(restored.gacha_free_qty, 0);
  const begin = (cast_dist:string) => call("/fishing/Begin",{place_id:"PLC001",cast_dist,lure_id:"LU003"});
  const short = begin("1");
  assert.equal(short.result_code, 1, JSON.stringify(short));
  assert.equal(restored.items.find((row:any) => row.ref_id === "LU003").qty, 10);
  const fishingGold = restored.gold;
  const sold = call("/fishing/EndWithSell", {log_id:short.ret_data.log_id,is_win:"1"});
  assert.equal(sold.result_code, 1, JSON.stringify(sold));
  assert.equal(sold.ret_data.fish_id,"LOCAL_PRACTICE_FISH");
  assert.ok([10,20,30].includes(restored.gold - fishingGold));
  assert.equal(restored.items.find((row:any) => row.ref_id === "LU003").qty, 9);
  state = new ServerState("http://localhost", file);
  assert.equal(clearedFishingBypass(), true);
  assert.equal(call("/fishing/GetRecord").ret_data[0].fish_id,"LOCAL_PRACTICE_FISH");
  assert.equal(begin("3").result_code,1);
  console.log("Canonical Dispatch and ordinary Fishing access passed");
} finally {
  Date.now = realNow;
  rmSync(dir,{force:true,recursive:true});
}
