import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { repositoryPath } from "../src/paths.js";
import { parseGemInstances } from "../src/gem-instances.js";
import { JEWEL_POLISH_MATERIAL_ID, jewelMineLevelPrices, jewelMineReferences } from "../src/jewel-mine.js";

const defaults = JSON.parse(readFileSync(repositoryPath("config/game-data.json"), "utf8"));
Object.assign(process.env, defaults.env, { BLUSTONE_JEWEL_MINE: "1" });
const { createApp } = await import("../src/server.js");
const { gameResponse } = await import("../src/game-routes.js");
const temporary = mkdtempSync(path.join(tmpdir(), "blustone-jewel-mine-"));
const filename = path.join(temporary, "state.json");
const clock = Date.now;
try {
  let now = 1_800_000_000_000;
  Date.now = () => now;
  let { state } = createApp({ stateFile: filename });
  const auth = state.registerGuest({ device_id: "jewel-mine-qa" }, {}).ret_data as Record<string, unknown>;
  const call = (route: string, fields = {}) => gameResponse(state, route, { ...auth, ...fields }) as any;
  const game = state.gameFor(state.accountFor(auth, {}));
  const refs = jewelMineReferences();
  assert.deepEqual(call("/reference/GetGem").ret_data, refs);
  assert.equal(refs.length, 180);
  assert.deepEqual(call("/reference/GetGemLevelUpPrice").ret_data, jewelMineLevelPrices());
  assert.equal(call("/reference/GetDailyFreeGemGacha").ret_data[0].effect_id, 1);
  assert.equal(call("/reference/GetPaidGemGacha").ret_data[0].pool_id, 1);
  assert.equal(call("/lobby/GetGemGachaInfo").ret_data.daily_free, 1);
  assert.deepEqual(call("/lobby/GetGemInven").ret_data, []);
  assert.notEqual(call("/gem/DailyFreeGacha", { effect_id: "2" }).result_code, 1);

  const freeDraw = () => call("/gem/DailyFreeGacha", { effect_id: "1" });
  const preDraw = readFileSync(filename);
  mkdirSync(filename + ".tmp");
  try {
    assert.throws(freeDraw);
    assert.deepEqual(call("/lobby/GetGemInven").ret_data, []);
    assert.equal(call("/lobby/GetGemGachaInfo").ret_data.daily_free, 1);
    assert.deepEqual(readFileSync(filename), preDraw);
  } finally { rmdirSync(filename + ".tmp"); }
  const free = freeDraw();
  assert.equal(free.result_code, 1);
  assert.equal(free.ret_data.daily_free, 0);
  assert.equal(free.ret_data.gem.length, 1);
  assert.equal(free.ret_data.item[0].ref_id, JEWEL_POLISH_MATERIAL_ID);
  assert.equal(free.ret_data.item[0].added, 2);
  const owned = parseGemInstances(freeReceipt(free), refs, new Set())[0];
  assert.ok(owned.rank >= 1 && owned.rank <= 4);
  assert.notEqual(freeDraw().result_code, 1);

  game.gacha_free_qty = 25;
  game.gacha_iap_qty = 225;
  const previous=game.owned_gems;
  game.owned_gems=Array.from({length:90},(_,i)=>({...previous![0],inst_id:200+i}));
  const fullState=structuredClone(game),fullBytes=readFileSync(filename);
  assert.notEqual(call("/gem/PaidGacha",{pool_id:"1",price_type:"1",repat_count:"10"}).result_code,1);
  assert.deepEqual(game,fullState);
  assert.deepEqual(readFileSync(filename),fullBytes);
  game.owned_gems=previous;
  const paid = call("/gem/PaidGacha", { pool_id: "1", price_type: "1", repat_count: "10" });
  assert.equal(paid.result_code, 1);
  assert.equal(paid.ret_data.gem.length, 11);
  assert.ok(paid.ret_data.gem.every((row: { rank: number }) => row.rank >= 3));
  assert.ok(paid.ret_data.gem.some((row: { rank: number }) => row.rank >= 4));
  assert.deepEqual(paid.ret_data.user, { free_iap_qty: 0, iap_qty: 0 });
  assert.equal(paid.ret_data.item, undefined);
  assert.notEqual(call("/gem/PaidGacha", { pool_id: "1", price_type: "1", repat_count: "1" }).result_code, 1);

  const beforePolish = game.gold;
  const next = call("/gem/LevelUp", { inst_id: owned.inst_id, max_tries: "1" });
  assert.equal(next.result_code, 1);
  assert.equal(next.ret_data.tries, 1);
  assert.equal(next.ret_data.gem.level, 2);
  assert.equal(next.ret_data.user.gold.cur, beforePolish - 500);
  assert.deepEqual(next.ret_data.user.item, [{ inst_id: free.ret_data.item[0].inst_id, qty: 1 }]);
  const raw = readFileSync(filename);
  ({ state } = createApp({ stateFile: filename }));
  assert.deepEqual(readFileSync(filename), raw);
  assert.equal(call("/lobby/GetGemInven").ret_data.length, 12);
  assert.equal(call("/lobby/GetGemInven").ret_data[0].level, 2);
  assert.notEqual(freeDraw().result_code, 1);
  now -= 86_400_000;
  assert.notEqual(freeDraw().result_code, 1);
  now += 2 * 86_400_000;
  assert.equal(freeDraw().result_code, 1);
  assert.equal(call("/lobby/GetGemInven").ret_data.length, 13);
} finally {
  Date.now = clock;
  rmSync(temporary, { recursive: true, force: true });
}
console.log("Jewel Mine: native tables, free/premium draws, paid cap, capacity, real write rollback, polishing and restart passed.");

function freeReceipt(response: { ret_data: { gem: unknown[] } }) {
  return { result_code: 1, ret_data: response.ret_data.gem };
}
