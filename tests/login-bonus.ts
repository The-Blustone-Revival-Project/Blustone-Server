import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmdirSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { ServerState } from "./legacy-state-fixture.js";
import { gameResponse } from "../src/game-routes.js";
import { LOGIN_BONUS_DAYS, LOGIN_BONUS_GOLD, LOGIN_BONUS_VIP_EXP, loginBonusInstance, loginBonusReference, normalizeLoginBonus, observeLoginBonus } from "../src/login-bonus.js";
import { normalizeLocalGameState } from "../src/game.js";

const dir = mkdtempSync(path.join(os.tmpdir(), "blustone-login-bonus-"));
const file = path.join(dir, "state.json"), realNow = Date.now;
try {
  let now = Date.parse("2026-10-05T08:00:00Z"); Date.now = () => now;
  let state = new ServerState("http://localhost", file);
  const auth = state.registerGuest({ device_id: "login-calendar" }, {}).ret_data as { otp: string };
  let game = state.gameFor(state.accountFor(auth, {}));
  const req = (route: string, fields: Record<string, unknown> = {}) => gameResponse(state, route, { ...auth, ...fields }) as any;
  const read = () => req("/lobby/V2_GetSupplyInst").ret_data.login_bonus;
  const claim = (target_cnt: unknown) => req("/supply/LoginBonusReward", { target_cnt });
  assert.throws(() => state.claimLoginBonus({ target_cnt: 1 }, {}), /authenticated account required/);
  assert.notEqual(claim(1).result_code, 1, "no offered day before a real authenticated supply visit");
  const reference = loginBonusReference();
  assert.equal(reference.length, LOGIN_BONUS_DAYS);
  assert.deepEqual(reference.map((row) => row.target_cnt), Array.from({ length: 28 }, (_, i) => i + 1));
  assert.ok(reference.every((row) => row.gold === LOGIN_BONUS_GOLD && row.card_list === "[]"));
  assert.deepEqual(reference.slice(0, 7).map(row => row.free_iap), [5, 5, 5, 5, 5, 5, 30]);
  assert.deepEqual(reference.filter(row => row.item_list !== "[]").map(row => row.target_cnt), [4, 11, 18, 25]);
  const stable = JSON.stringify([game.starter_cards, game.recruited_cards, game.items, game.decks, game.tutorial, game.stage_achievements]);
  const gold = game.gold, startFree = game.gacha_free_qty, startPaid = game.gacha_iap_qty;
  assert.equal(game.vip_exp, 0, "old profiles start at zero without retroactive claim awards");
  assert.equal(normalizeLocalGameState({}).vip_exp, 0);
  for (const vip_exp of [-1, 0x100000000, 0.5, "20"]) {
    assert.throws(() => normalizeLocalGameState({ vip_exp }), /Malformed Veteran EXP/);
  }
  const calendar = game.login_bonus;
  const claims = calendar.claimed;
  const beforeVisit = readFileSync(file);
  mkdirSync(file + ".tmp");
  try {
    assert.throws(read, /EISDIR/);
    assert.equal(game.login_bonus, calendar);
    assert.equal(calendar.claimed, claims);
    assert.deepEqual(calendar, { last_visit_day: -1, eligible: 0, claimed: [] });
    assert.notEqual(claim(1).result_code, 1, "failed visit cannot open a claim");
    assert.deepEqual(readFileSync(file), beforeVisit);
  } finally {
    rmdirSync(file + ".tmp");
  }
  assert.deepEqual(read(), { cur_value: 1, cycle: 1, cycle_log: [] });
  const reopened = new ServerState("http://localhost", file);
  const reopenedGame = reopened.gameFor(reopened.accountFor(auth, {}));
  assert.deepEqual(reopenedGame.login_bonus, calendar, "same-day retry committed the offer");
  read(); assert.equal(game.login_bonus.eligible, 1); assert.equal(game.gold, gold, "visits offer, never auto-grant");
  for (const bad of [0, -1, 2, 29, 1.5, "", undefined]) {
    const before = JSON.stringify(game); assert.notEqual(claim(bad).result_code, 1); assert.equal(JSON.stringify(game), before);
  }
  const receipt = claim("1"); assert.equal(receipt.result_code, 1);
  assert.equal(receipt.ret_data.reward.user.gold.cur, gold + LOGIN_BONUS_GOLD);
  assert.deepEqual(receipt.ret_data.reward.user.vip_exp, { prev: 0, cur: LOGIN_BONUS_VIP_EXP });
  assert.equal(game.vip_exp, LOGIN_BONUS_VIP_EXP);
  assert.deepEqual(receipt.ret_data.reward.user.iap, { paid: { prev: startPaid, cur: startPaid }, free: { prev: startFree, cur: startFree + 5 } });
  assert.equal(receipt.ret_data.user, undefined, "LoginBonus nested reward parent differs from legacy AttendReward");
  assert.deepEqual(receipt.ret_data.inst, { cur_value: 1, cycle: 1, cycle_log: [1] });
  assert.equal(receipt.ret_data.dailyquest_min_stage, "");
  assert.notEqual(claim(1).result_code, 1); assert.equal(game.gold, gold + LOGIN_BONUS_GOLD);
  state = new ServerState("http://localhost", file); game = state.gameFor(state.accountFor(auth, {}));
  assert.equal(game.vip_exp, LOGIN_BONUS_VIP_EXP, "Veteran EXP survives reload and duplicate claim");
  assert.deepEqual(read().cycle_log, [1]); assert.notEqual(claim(1).result_code, 1);
  now -= 86_400_000; assert.equal(read().cur_value, 1, "clock rollback cannot reopen or rewind a claim");
  now += 4 * 86_400_000; assert.equal(read().cur_value, 2, "missed days do not fabricate visits or rewards");
  assert.notEqual(claim(1).result_code, 1);
  const actualGold = game.gold;
  const beforeCapacity = readFileSync(file);
  for (const balance of [-1, 0.5, 0xffffffff - LOGIN_BONUS_GOLD + 1, Number.MAX_SAFE_INTEGER]) {
    game.gold = balance;
    const before = JSON.stringify(game);
    assert.notEqual(claim(2).result_code, 1);
    assert.equal(JSON.stringify(game), before);
    assert.deepEqual(readFileSync(file), beforeCapacity);
  }
  game.gold = actualGold;
  game.vip_exp = 0xffffffff;
  const vipCapacity = JSON.stringify(game);
  assert.notEqual(claim(2).result_code, 1);
  assert.equal(JSON.stringify(game), vipCapacity, "VIP overflow cannot pay gold or consume the offered day");
  game.vip_exp = LOGIN_BONUS_VIP_EXP;
  const beforeWriteFailure = JSON.stringify(game);
  const claimed = game.login_bonus.claimed;
  const originalPersist = (state as any).persist;
  (state as any).persist = () => { throw new Error("simulated persistence failure"); };
  assert.throws(() => claim(2), /simulated persistence failure/);
  assert.equal(JSON.stringify(game), beforeWriteFailure, "both rewards and the claim roll back on write failure");
  assert.equal(game.login_bonus.claimed, claimed);
  assert.deepEqual(readFileSync(file), beforeCapacity);
  (state as any).persist = originalPersist;
  assert.equal(claim(2).result_code, 1);
  assert.equal(game.vip_exp, 2 * LOGIN_BONUS_VIP_EXP);
  assert.equal(game.gacha_free_qty, startFree + 10);
  for (let day = 3; day <= 4; day++) { now += 86_400_000; assert.equal(read().cur_value, day); }
  const beforeCoupon = JSON.stringify(game), couponItems = game.items;
  (state as any).persist = () => { throw new Error("simulated coupon commit failure"); };
  assert.throws(() => claim(4), /simulated coupon commit failure/);
  assert.equal(JSON.stringify(game), beforeCoupon);
  assert.equal(game.items, couponItems);
  (state as any).persist = originalPersist;
  game.gacha_free_qty = 0xffffffff;
  assert.notEqual(claim(4).result_code, 1);
  assert.equal(game.items, couponItems);
  game.gacha_free_qty = startFree + 10;
  const coupon = claim(4);
  assert.equal(coupon.result_code, 1);
  const [granted] = coupon.ret_data.reward.item;
  assert.deepEqual(granted, { inst_id: game.items.find(item => item.ref_id === "local_ap_coupon")!.inst_id, ref_id: "local_ap_coupon", added: 1 });
  assert.notEqual(claim(4).result_code, 1);
  for (let day = 5; day <= 7; day++) { now += 86_400_000; read(); }
  assert.equal(claim(7).result_code, 1);
  assert.equal(game.gacha_free_qty, startFree + 45);
  for (let day = 8; day <= 28; day++) { now += 86_400_000; read(); }
  assert.equal(read().cur_value, LOGIN_BONUS_DAYS, "the native page contains four weeks");
  assert.equal(game.gold, gold + 4 * LOGIN_BONUS_GOLD, "unclaimed visits do not pay");
  assert.equal(game.vip_exp, 4 * LOGIN_BONUS_VIP_EXP);
  assert.equal(JSON.stringify([game.starter_cards, game.recruited_cards, couponItems, game.decks, game.tutorial, game.stage_achievements]), stable);
  game.gold = 0xffffffff - LOGIN_BONUS_GOLD;
  const maxReceipt = claim(LOGIN_BONUS_DAYS);
  assert.equal(maxReceipt.result_code, 1);
  assert.equal(maxReceipt.ret_data.reward.user.gold.cur, 0xffffffff);
  const oldClaims = game.login_bonus.claimed, page = JSON.stringify(game.login_bonus);
  now += 86_400_000;
  (state as any).persist = () => { throw new Error("simulated calendar rollover failure"); };
  assert.throws(read, /simulated calendar rollover failure/);
  assert.equal(JSON.stringify(game.login_bonus), page);
  assert.equal(game.login_bonus.claimed, oldClaims);
  (state as any).persist = originalPersist;
  assert.deepEqual(read(), { cur_value: 1, cycle: 2, cycle_log: [] });
  state = new ServerState("http://localhost", file);
  assert.deepEqual(read(), { cur_value: 1, cycle: 2, cycle_log: [] });
  assert.notEqual(claim(LOGIN_BONUS_DAYS).result_code, 1);
  const legacy = normalizeLoginBonus({ last_visit_day: 1, eligible: 28, claimed: [1, 7] });
  assert.equal(observeLoginBonus(legacy, 3 * 86_400_000), true);
  assert.deepEqual(loginBonusInstance(legacy), { cur_value: 28, cycle: 1, cycle_log: [1, 7] });
  legacy.claimed.push(28);
  assert.equal(observeLoginBonus(legacy, 4 * 86_400_000), true);
  assert.deepEqual(loginBonusInstance(legacy), { cur_value: 1, cycle: 2, cycle_log: [] });
  const other = state.registerGuest({ device_id: "other-calendar" }, {}).ret_data as { otp: string };
  assert.notEqual(gameResponse(state, "/supply/LoginBonusReward", { ...other, target_cnt: 28 }).result_code, 1);
  assert.throws(() => normalizeLoginBonus({ last_visit_day: 1, eligible: 0, claimed: [] }), /Malformed/);
  assert.throws(() => normalizeLoginBonus({ last_visit_day: 1, eligible: 2, claimed: [1, 1] }), /Malformed/);
  console.log("Login bonus: native reference strings/receipt parents, actual visits, weekly Manda and Coupon awards, page rollover, exact claims, restart/rollback/capacity/isolation and no auto-grants passed; native UI pending.");
} finally { Date.now = realNow; rmSync(dir, { recursive: true, force: true }); }
