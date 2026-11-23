import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { ServerState } from "./legacy-state-fixture.js";
import { gameResponse } from "../src/game-routes.js";
import { normalizeSearch, searchBattleRequest } from "../src/search-battle.js";

const dir = mkdtempSync(path.join(os.tmpdir(), "blustone-search-repeat-"));
const file = path.join(dir, "state.json"), realNow = Date.now;
try {
  // The active deadline straddles the signed 32-bit Unix-seconds boundary.
  let now = (0x7fffffff - 600) * 1000;
  Date.now = () => now;
  let state = new ServerState("http://localhost", file);
  const auth = state.registerGuest({ device_id: "repeat" }, {}).ret_data as { otp: string };
  let game = state.gameFor(state.accountFor(auth, {}));
  const req = (route: string, fields: Record<string, unknown> = {}) => gameResponse(state, route, { ...auth, ...fields }) as any;
  const inst = () => req("/explore/GetInst").ret_data;
  const start = () => req("/explore/Begin", { type: 1, ref_id: "017", owner: 0, inst_id: 0, friend_pvid: 0,
    friend_leader_id: 0, vfid: "", wave_info: 1 });
  const end = (id: number) => req("/explore/End", { log_id: id, cleared_wave: 2, play_info: '{"clear":1,"item_use":[]}' });
  const retry = () => req("/explore/Retry", { ref_id: "017", price: 10, price_type: 1 });
  const reset = () => req("/explore/Reset", { price: 30, price_type: 1 });
  assert.notEqual(retry().result_code, 1, "no purchase without an exhausted actual play");
  let legacyBattle = null;
  for (let i = 0; i < 3; i++) {
    state.startMission({ ...auth, stage_id: "n_01_01" }, {});
    assert.equal(start().ret_data.error, "Another combat attempt is active");
    legacyBattle = structuredClone(game.active_battle);
    state.completeMission({ ...auth, stage_id: "n_01_01", play_info: '{"clear":1}' }, {});
  }
  assert.ok(legacyBattle);
  const legacySave = JSON.parse(readFileSync(file, "utf8"));
  legacySave.gameStates[0][1].active_battle = {...legacyBattle, state: "completed", completed_at: now, result: 1};
  writeFileSync(file, JSON.stringify(legacySave));
  state = new ServerState("http://localhost", file);
  game = state.gameFor(state.accountFor(auth, {}));
  assert.equal(game.active_battle?.state, "completed");
  const original = JSON.stringify([game.starter_cards, game.recruited_cards, game.decks, game.tutorial, game.stage_achievements]);
  const first = start(); assert.equal(first.result_code, 1); assert.equal(end(first.ret_data.log_id).result_code, 1);
  assert.equal(inst().cooltime, now / 1000 + 3600, "absolute server seconds, not duration or milliseconds");
  assert.ok(inst().cooltime > 0x7fffffff);
  assert.equal((inst().cooltime - now / 1000) | 0, 3600,
    "the native low-word subtraction preserves the remaining interval");
  assert.notEqual(start().result_code, 1);
  const before = JSON.stringify(game);
  for (const bad of [{ price: 0, price_type: 1 }, { price: 10, price_type: 2 }, { price: 10, price_type: 1, ref_id: "bad" }]) {
    assert.notEqual(req("/explore/Retry", { ref_id: "017", ...bad }).result_code, 1);
    assert.equal(JSON.stringify(game), before, "stale/manipulated quote refuses atomically");
  }
  const oldFree = game.gacha_free_qty, oldPaid = game.gacha_iap_qty;
  for (const key of ["gacha_free_qty", "gacha_iap_qty"] as const) {
    for (const invalid of [-1, 0.5, Infinity, NaN, 0x1_0000_0000]) {
      game.gacha_free_qty = 100;
      game.gacha_iap_qty = 100;
      game[key] = invalid;
      const beforeInvalidWallet = structuredClone(game);
      const persistedBefore = readFileSync(file);
      for (const buy of [retry, reset]) {
        assert.notEqual(buy().result_code, 1);
        assert.deepEqual(game, beforeInvalidWallet);
        assert.deepEqual(readFileSync(file), persistedBefore);
      }
    }
  }
  game.gacha_free_qty = 5; game.gacha_iap_qty = 4;
  const short = JSON.stringify(game);
  assert.notEqual(retry().result_code, 1); assert.equal(JSON.stringify(game), short);
  game.gacha_free_qty = 5; game.gacha_iap_qty = 20;
  const paid = retry(); assert.equal(paid.result_code, 1);
  assert.deepEqual(paid.ret_data.user, {
    free_iap: { prev: 5, cur: 0 }, iap: { prev: 20, cur: 15 }, free_iap_qty: 0, iap_qty: 15,
  });
  assert.deepEqual(paid.ret_data.retry_log, ["017"]);
  assert.equal(paid.ret_data.play_log.length, 1, "native subtracts retry count from retained completed plays");
  const charged = JSON.stringify(game);
  assert.equal(retry().result_code, 1); assert.equal(JSON.stringify(game), charged, "same-log retry acknowledgement cannot charge twice");
  assert.deepEqual(retry().ret_data.user, { iap_qty: 15, free_iap_qty: 0 });
  game.gacha_free_qty = 7; // Model an intervening wallet update after the purchase.
  const currentWallet = JSON.stringify(game);
  const beforeReplayBytes = readFileSync(file);
  assert.equal(inst().user, null, "Idle GetInst must take the native SyncUser null exit");
  assert.deepEqual(retry().ret_data.user, { iap_qty: 15, free_iap_qty: 7 });
  assert.equal(JSON.stringify(game), currentWallet);
  assert.deepEqual(readFileSync(file), beforeReplayBytes);
  game.gacha_free_qty = 0;
  const legacy = structuredClone(game.search) as any; delete legacy.repeat;
  const upgraded = normalizeSearch(legacy);
  assert.equal(upgraded.repeat.play_log[0].log_id, first.ret_data.log_id, "legacy completion migrates, not a new grant");
  state = new ServerState("http://localhost", file); game = state.gameFor(state.accountFor(auth, {}));
  assert.equal(game.gacha_iap_qty, 15); assert.deepEqual(inst().retry_log, ["017"]);
  // Replay the captured shared-card Begin while ordinary Retry credit is available.
  // A shared identity must never fall through to an ordinary reservation.
  const sharedBefore = structuredClone(game);
  const sharedSave = readFileSync(file);
  const shared = req("/explore/Begin", {
    owner: "1000008", type: "1", ref_id: "017", inst_id: "990001",
    friend_pvid: "0", friend_leader_id: "0", vfid: "", wave_info: "1",
  });
  assert.equal(shared.result_code, 2001);
  assert.equal(shared.ret_data.error, "Unsupported Search owner, target or helper");
  assert.deepEqual(game, sharedBefore);
  assert.deepEqual(readFileSync(file), sharedSave);
  const second = start(); assert.equal(second.result_code, 1);
  const active = JSON.stringify(game); assert.notEqual(reset().result_code, 1); assert.equal(JSON.stringify(game), active);
  assert.equal(end(second.ret_data.log_id).result_code, 1);
  assert.equal(inst().play_log.length, 2); assert.notEqual(retry().result_code, 1, "one local retry per period");
  game.gacha_iap_qty = oldPaid; game.gacha_free_qty = oldFree;
  const maxResetCount = 0xffffffff;
  const resetCountBefore = game.search.repeat.reset_cnt;
  game.search.repeat.reset_cnt = maxResetCount;
  assert.equal(normalizeSearch(game.search).repeat.reset_cnt, maxResetCount);
  assert.equal(inst().reset_cnt, maxResetCount);
  const beforeCappedReset = structuredClone(game);
  const beforeCappedResetSave = readFileSync(file);
  assert.equal(reset().ret_data.error, "Search reset capacity reached");
  assert.deepEqual(game, beforeCappedReset);
  assert.deepEqual(readFileSync(file), beforeCappedResetSave);
  const invalidCount = structuredClone(game.search);
  invalidCount.repeat.reset_cnt++;
  assert.throws(() => normalizeSearch(invalidCount), /Malformed Search repeat state/);
  game.search.repeat.reset_cnt = resetCountBefore;
  const resetBefore = game.gacha_free_qty;
  const beforeRollback = now;
  const priorDeadline = inst().cooltime;
  now -= 60_000;
  const reopened = reset(); assert.equal(reopened.result_code, 1);
  assert.equal(reopened.ret_data.cooltime, priorDeadline, "Reset cannot rewind the existing window");
  assert.equal(game.gacha_free_qty, resetBefore - 30);
  assert.deepEqual(reopened.ret_data.user, {
    free_iap: { prev: resetBefore, cur: resetBefore - 30 },
    iap: { prev: oldPaid, cur: oldPaid }, free_iap_qty: resetBefore - 30, iap_qty: oldPaid,
  });
  assert.deepEqual(reopened.ret_data.play_log, []); assert.deepEqual(reopened.ret_data.retry_log, []);
  assert.equal(reopened.ret_data.reset_cnt, 1);
  assert.deepEqual(game.search.cleared_explore, ["017"], "Reset preserves the earned Dispatch prerequisite");
  assert.deepEqual(reopened.ret_data.cleared_explore, [], "the reset receipt keeps Dispatch unpublished");
  const afterReset = JSON.stringify(game);
  assert.equal(reset().result_code, 1); assert.equal(JSON.stringify(game), afterReset);
  state = new ServerState("http://localhost", file); game = state.gameFor(state.accountFor(auth, {}));
  assert.deepEqual(game.search.cleared_explore, ["017"], "the earned clear survives Reset and a cold reload");
  const beforeColdReplay = readFileSync(file);
  assert.deepEqual(reset().ret_data.user, { iap_qty: oldPaid, free_iap_qty: resetBefore - 30 });
  assert.deepEqual(readFileSync(file), beforeColdReplay);
  game.gacha_iap_qty += 7;
  assert.equal(inst().user, null);
  assert.deepEqual(reset().ret_data.user, { iap_qty: oldPaid + 7, free_iap_qty: resetBefore - 30 });
  assert.deepEqual(readFileSync(file), beforeColdReplay);
  game.gacha_iap_qty -= 7;
  assert.equal(end(second.ret_data.log_id).result_code, 1, "old End receipt survives reset without restoring play history");
  assert.deepEqual(inst().play_log, []);
  assert.equal(inst().cooltime, priorDeadline, "the clamped deadline survives a cold reload");
  now = beforeRollback;
  const crossing = structuredClone(game);
  const midnight = Math.ceil(now / 86_400_000) * 86_400_000;
  crossing.search.repeat.period_started_at = midnight - 3_600_000;
  crossing.search.used_day = midnight / 86_400_000 - 1;
  crossing.search.used_virtual = ["local_lantern_helper"];
  let clockReads = 0;
  let crossed;
  try {
    Date.now = () => clockReads++ === 0 ? midnight - 1 : midnight;
    crossed = searchBattleRequest("/explore/Begin", {
      type: 1, ref_id: "017", owner: 0, inst_id: 0, friend_pvid: 0,
      friend_leader_id: 0, vfid: "local_lantern_helper", wave_info: 1,
    }, crossing, () => assert.fail("a spent helper must not be reserved again"));
  } finally {
    Date.now = () => now;
  }
  assert.deepEqual(crossed, { error: "Partner already used today" });
  assert.equal(clockReads, 1, "Begin uses its entry-time clock through all decisions");

  const third = start();
  assert.equal(third.result_code, 1);
  const thirdLog = third.ret_data.log_id;
  now = priorDeadline * 1000;
  state = new ServerState("http://localhost", file);
  const owner = state.accountFor(auth, {});
  game = (state as any).gameByPvid.get(owner.pvid);
  assert.equal(inst().cooltime, 0);
  assert.deepEqual(inst().play_log, []);
  const pendingBytes = readFileSync(file);
  const pending = structuredClone(game);
  const resumed = start();
  assert.equal(resumed.result_code, 1);
  assert.deepEqual(resumed.ret_data, { ...third.ret_data, consume_result: [] });
  assert.deepEqual(game, pending);
  assert.deepEqual(readFileSync(file), pendingBytes);
  assert.equal(end(thirdLog).result_code, 1);
  assert.deepEqual(inst().play_log, [], "a completed old attempt cannot populate the next period");
  assert.equal(game.items.find((row) => row.ref_id === "local_sylvester_trace")!.qty, 3);
  assert.equal(JSON.stringify([game.starter_cards, game.recruited_cards, game.decks, game.tutorial, game.stage_achievements]), original);
  const helperFlags = [...game.search.used_virtual]; reset(); assert.deepEqual(game.search.used_virtual, helperFlags);
  now += 3_600_000;
  assert.equal(inst().cooltime, 0); assert.deepEqual(inst().play_log, []);
  const noReset = JSON.stringify(game); assert.notEqual(retry().result_code, 1); assert.equal(JSON.stringify(game), noReset);
  console.log("Search repeat: native counter semantics, quote/fee pairs, restart/replays, capsule-backed resumed plays, reset isolation and absolute deadline passed; native UI pending.");
} finally { Date.now = realNow; rmSync(dir, { recursive: true, force: true }); }
