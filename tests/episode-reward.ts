import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { ServerState } from "./legacy-state-fixture.js";
import { episodeChapters, episodeStoryIds } from "../src/episode-progress.js";
import { gameResponse } from "../src/game-routes.js";

const dir = mkdtempSync(path.join(os.tmpdir(), "blustone-episode-reward-"));
try {
  const file = path.join(dir, "state.json");
  const flag = process.env.BLUSTONE_LAB_EPISODE_MANDA_DISPLAY;
  const currencyFlag = process.env.BLUSTONE_LAB_EPISODE_SHOP_CURRENCY_DISPLAY;
  const couponFlag = process.env.BLUSTONE_LAB_EPISODE_COUPON_DISPLAY;
  try {
    delete process.env.BLUSTONE_LAB_EPISODE_MANDA_DISPLAY;
    delete process.env.BLUSTONE_LAB_EPISODE_SHOP_CURRENCY_DISPLAY;
    delete process.env.BLUSTONE_LAB_EPISODE_COUPON_DISPLAY;
    const plain = new ServerState("http://localhost");
    process.env.BLUSTONE_LAB_EPISODE_MANDA_DISPLAY = "1";
    const preview = new ServerState("http://localhost");
    const wire = (s: ServerState) => (gameResponse(s, "/reference/GetItem", {}) as any).ret_data;
    const baseline = wire(plain);
    assert.equal(baseline.item.some((row: { id: string }) => row.id === "FMD1"), false);
    const projected = wire(preview);
    assert.deepEqual(projected.item.at(-1), {
      id: "FMD1", name: "Free Manda", desc: "", thumbnail_id: "IT_FMD_S",
      rank: 1, use_type: 0, effect: "", sell_price: 0, collect_qty: 0,
    });
    projected.item.pop();
    assert.deepEqual(projected, baseline);
    assert.deepEqual(preview.itemReferenceRows(), baseline);
    delete process.env.BLUSTONE_LAB_EPISODE_MANDA_DISPLAY;
    process.env.BLUSTONE_LAB_EPISODE_SHOP_CURRENCY_DISPLAY = "1";
    const currencyPreview = new ServerState("http://localhost");
    const currencyWire = wire(currencyPreview);
    assert.deepEqual(currencyWire.item.splice(-2).map(({ id, thumbnail_id }: { id: string; thumbnail_id: string }) =>
      [id, thumbnail_id]), [["EM02", "UI_ITM_95"], ["LCOIN", "IT_RC_S"]]);
    assert.deepEqual(currencyWire, baseline);
    assert.deepEqual(currencyPreview.itemReferenceRows(), baseline);
    const owner = currencyPreview.registerGuest({ device_id: "currency-preview" }, {}).ret_data as { otp: string };
    const game = currencyPreview.gameFor(currencyPreview.accountFor(owner, {}));
    for (const chapterId of ["E12", "E13"]) {
      for (const id of episodeStoryIds(episodeChapters.get(chapterId)!))
        assert.equal(currencyPreview.episodeAction("/episode/Read", { ...owner, id }, {}).result_code, 1);
      const before = JSON.stringify(game);
      assert.notEqual(currencyPreview.episodeAction("/episode/Reward", { ...owner, id: chapterId }, {}).result_code, 1);
      assert.equal(JSON.stringify(game), before);
    }
    delete process.env.BLUSTONE_LAB_EPISODE_SHOP_CURRENCY_DISPLAY;
    process.env.BLUSTONE_LAB_EPISODE_COUPON_DISPLAY = "1";
    const couponPreview = new ServerState("http://localhost");
    const couponWire = wire(couponPreview);
    const couponRows = couponWire.item.splice(-7);
    assert.deepEqual(couponRows.map(({ id, thumbnail_id }: { id: string; thumbnail_id: string }) =>
      [id, thumbnail_id]), [
      ["GC10", "IT_10FREE_S"], ["GC11", "IT_4HQ_S"], ["GC9", "IT_3SE_S"], ["GC12", "IT_4SE_S"],
      ["GC2", "IT_HQ_S"], ["GC7", "IT_2HQ_S"], ["GC8", "IT_3HQ_S"],
    ]);
    for (const row of couponRows) {
      assert.equal(row.use_type, 0);
      assert.equal(row.sell_price, 0);
      assert.equal(row.effect, "");
    }
    assert.deepEqual(couponWire, baseline);
    assert.deepEqual(couponPreview.itemReferenceRows(), baseline);
    const couponOwner = couponPreview.registerGuest({ device_id: "coupon-preview" }, {}).ret_data as { otp: string };
    const couponGame = couponPreview.gameFor(couponPreview.accountFor(couponOwner, {}));
    for (const [inst_id, ref_id] of [[900001, "GC9"], [900002, "GC12"]] as const) {
      couponGame.items.push({ inst_id, ref_id, qty: 1, lock: 0 });
      const before = JSON.stringify(couponGame);
      const reply = gameResponse(couponPreview, "/world/UseItem",
        { ...couponOwner, inst_id: String(inst_id), target_ref_id: "003" }, {});
      assert.notEqual(reply.result_code, 1);
      assert.equal(JSON.stringify(couponGame), before);
    }
    for (const [chapterId, refId, itemInstId, gachaType] of [
      ["E01", "GC2", 900003, 1], ["E04", "GC8", 900004, 4],
    ] as const) {
      couponGame.items.push({ inst_id: itemInstId, ref_id: refId, qty: 1, lock: 0 });
      for (const id of episodeStoryIds(episodeChapters.get(chapterId)!))
        assert.equal(couponPreview.episodeAction("/episode/Read", { ...couponOwner, id }, {}).result_code, 1);
      const before = JSON.stringify(couponGame);
      assert.notEqual(couponPreview.episodeAction("/episode/Reward", { ...couponOwner, id: chapterId }, {}).result_code, 1);
      const redeem = couponPreview.gachaPremium({
        ...couponOwner, gacha_type: gachaType, item_inst_id: String(itemInstId), cnt: 1,
      }, {}).ret_data as { error_code: string };
      assert.equal(redeem.error_code, "GACHA_COUPON_UNRECONSTRUCTED");
      assert.equal(JSON.stringify(couponGame), before);
    }
    for (const [chapterId, gacha_type] of [["E16", 7], ["E17", 8]] as const) {
      for (const id of episodeStoryIds(episodeChapters.get(chapterId)!))
        assert.equal(couponPreview.episodeAction("/episode/Read", { ...couponOwner, id }, {}).result_code, 1);
      const before = JSON.stringify(couponGame);
      assert.notEqual(couponPreview.episodeAction("/episode/Reward", { ...couponOwner, id: chapterId }, {}).result_code, 1);
      const redeem = couponPreview.gachaPremium({ ...couponOwner, gacha_type, cnt: 1 }, {}).ret_data as { error_code: string };
      assert.equal(redeem.error_code, "GACHA_COUPON_UNRECONSTRUCTED");
      assert.equal(JSON.stringify(couponGame), before);
    }
  } finally {
    if (flag === undefined) delete process.env.BLUSTONE_LAB_EPISODE_MANDA_DISPLAY;
    else process.env.BLUSTONE_LAB_EPISODE_MANDA_DISPLAY = flag;
    if (currencyFlag === undefined) delete process.env.BLUSTONE_LAB_EPISODE_SHOP_CURRENCY_DISPLAY;
    else process.env.BLUSTONE_LAB_EPISODE_SHOP_CURRENCY_DISPLAY = currencyFlag;
    if (couponFlag === undefined) delete process.env.BLUSTONE_LAB_EPISODE_COUPON_DISPLAY;
    else process.env.BLUSTONE_LAB_EPISODE_COUPON_DISPLAY = couponFlag;
  }
  let state = new ServerState("http://localhost", file);
  const auth = state.registerGuest({ device_id: "episode-reward" }, {}).ret_data as { otp: string };
  let game = state.gameFor(state.accountFor(auth, {}));
  const act = (verb: string, id: string) => state.episodeAction(`/episode/${verb}`, { ...auth, id }, {}) as any;
  const unresolvedRewards: [string, [string, number][]][] = [
    ["E01", [["GC2", 3]]],
    ["E03", [["GC3", 3], ["GC4", 3]]],
    ["E04", [["GC8", 1]]],
    ["E06", [["OV1", 10]]],
    ["E07", [["CERUM01", 20]]],
    ["E08", [["CERUM02", 20]]],
    ["E09", [["CERUM03", 20]]],
    ["E10", [["SK13", 30], ["SK23", 30]]],
    ["E11", [["SK33", 30], ["SK43", 30]]],
    ["E12", [["EM02", 2000]]],
    ["E13", [["LCOIN", 20]]],
    ["E14", [["OV1", 30]]],
    ["E15", [["GC9", 1]]],
    ["E16", [["GC10", 1]]],
    ["E17", [["GC11", 1]]],
  ];
  for (const [chapterId, rewards] of unresolvedRewards) {
    const unresolved = episodeChapters.get(chapterId)!;
    assert.deepEqual(unresolved.reward?.item, rewards.map(([ref_id, qty]) => ({ ref_id, qty })), chapterId);
    for (const id of episodeStoryIds(unresolved)) assert.equal(act("Read", id).result_code, 1);
    assert.equal(act("Read", chapterId).result_code, 1);
    const beforeClaim = JSON.stringify(game);
    const savedBeforeClaim = readFileSync(file);
    assert.notEqual(act("Reward", chapterId).result_code, 1);
    assert.equal(JSON.stringify(game), beforeClaim, "An unresolved reward must preserve stock, wallets and markers");
    assert.deepEqual(readFileSync(file), savedBeforeClaim, "A refused reward does not rewrite the completed chapter save");
  }
  const chapter = episodeChapters.get("E05")!;
  assert.deepEqual(chapter.reward?.item, [{ ref_id: "AIRSHIP_TICKET", qty: 20 }], "original shipped quantity");
  const storyIds = episodeStoryIds(chapter);
  assert.notEqual(act("Reward", "E05").result_code, 1);
  act("Read", "E05");
  assert.notEqual(act("Reward", "E05").result_code, 1, "parent-only clear is insufficient");
  storyIds.forEach((id) => act("Read", `r_${id}`));
  assert.notEqual(act("Reward", "E05").result_code, 1, "read flags cannot substitute for clear flags");
  storyIds.slice(0, -1).forEach((id) => act("Read", id));
  assert.notEqual(act("Reward", "E05").result_code, 1, "partial chapter has no reward");
  const finalStoryId = storyIds.at(-1)!;
  const beforeFinalClear = readFileSync(file);
  const progressBeforeFinalClear = act("GetLog", "E05").ret_data;
  mkdirSync(file + ".tmp");
  try {
    assert.notEqual(act("Read", finalStoryId).result_code, 1);
  } finally {
    rmdirSync(file + ".tmp");
  }
  assert.deepEqual(act("GetLog", "E05").ret_data, progressBeforeFinalClear);
  const prematureClaim = act("Reward", "E05");
  assert.notEqual(prematureClaim.result_code, 1);
  assert.equal(prematureClaim.ret_data.error, "Episode stories are not all cleared");
  assert.deepEqual(readFileSync(file), beforeFinalClear);
  assert.equal(act("Read", finalStoryId).result_code, 1);
  game.items.push({ inst_id: game.next_item_inst_id++, ref_id: "AIRSHIP_TICKET", qty: 0xffffffff, lock: 0 });
  const capsule = game.items.at(-1)!;
  const full = JSON.stringify(game);
  assert.notEqual(act("Reward", "E05").result_code, 1); assert.equal(JSON.stringify(game), full);
  capsule.qty = 3;
  const noCapsule = game.items.filter((row) => row !== capsule);
  noCapsule.push({ inst_id: capsule.inst_id + 10, ref_id: "AP1", qty: 1, lock: 0 });
  game.items = noCapsule;
  const originalNext = game.next_item_inst_id;
  assert.ok(game.items[0].inst_id > originalNext, "Fixture contains a higher existing ID without an exact collision");
  const staleAllocator = JSON.stringify(game);
  const staleSave = readFileSync(file, "utf8");
  assert.notEqual(act("Reward", "E05").result_code, 1);
  assert.equal(JSON.stringify(game), staleAllocator, "A stale allocator cannot insert an out-of-order item");
  assert.equal(readFileSync(file, "utf8"), staleSave);
  game.next_item_inst_id = game.items[0].inst_id;
  const collision = JSON.stringify(game);
  assert.notEqual(act("Reward", "E05").result_code, 1); assert.equal(JSON.stringify(game), collision);
  game.items.pop();
  game.next_item_inst_id = originalNext;
  const imported = { inst_id: "18446744073709551615" as unknown as number, ref_id: "AP1", qty: 1, lock: 0 };
  game.items.push(imported);
  const beforeRewardSave = readFileSync(file);
  mkdirSync(file + ".tmp");
  try {
    const beforeFailure = JSON.stringify(game);
    const writeRefusal = act("Reward", "E05");
    assert.notEqual(writeRefusal.result_code, 1);
    assert.equal(writeRefusal.ret_data.error, "Episode reward could not be saved",
      "an unrelated imported ID does not stop allocation before the attempted save");
    assert.equal(JSON.stringify(game), beforeFailure, "new stack and marker roll back on storage refusal");
    assert.deepEqual(readFileSync(file), beforeRewardSave);
    game.items.push(capsule);
    const stackFailure = JSON.stringify(game);
    assert.notEqual(act("Reward", "E05").result_code, 1);
    assert.equal(JSON.stringify(game), stackFailure, "existing stack and marker roll back");
    assert.deepEqual(readFileSync(file), beforeRewardSave);
  } finally {
    rmdirSync(file + ".tmp");
  }
  game.items.push({ inst_id: capsule.inst_id, ref_id: "AP1", qty: 1, lock: 0 });
  const duplicateIdentity = JSON.stringify(game);
  const duplicateSave = readFileSync(file);
  const duplicateClaim = act("Reward", "E05");
  assert.notEqual(duplicateClaim.result_code, 1);
  assert.equal(duplicateClaim.ret_data.error, "Episode inventory identity is duplicated");
  assert.equal(JSON.stringify(game), duplicateIdentity);
  assert.deepEqual(readFileSync(file), duplicateSave);
  game.items.pop();
  const allocationFile = path.join(dir, "imported-item-allocation.json");
  const allocationSnapshot = JSON.parse(beforeRewardSave.toString());
  const owner = state.accountFor(auth, {}).pvid;
  const allocationGame = allocationSnapshot.gameStates.find(([pvid]: [number]) => pvid === owner)[1];
  allocationGame.items = [imported];
  allocationGame.next_item_inst_id = originalNext;
  writeFileSync(allocationFile, JSON.stringify(allocationSnapshot));
  const allocate = (replica: ServerState) =>
    replica.episodeAction("/episode/Reward", { ...auth, id: "E05" }, {}) as any;
  const allocationState = new ServerState("http://localhost", allocationFile);
  const allocated = allocate(allocationState);
  assert.equal(allocated.result_code, 1);
  assert.deepEqual(allocated.ret_data.item, [{ inst_id: originalNext, ref_id: "AIRSHIP_TICKET", added: 20 }]);
  const allocatedBytes = readFileSync(allocationFile);
  const allocationRestart = new ServerState("http://localhost", allocationFile);
  const restoredAllocation = allocationRestart.gameFor(allocationRestart.accountFor(auth, {}));
  assert.deepEqual(restoredAllocation.items, [imported, { inst_id: originalNext, ref_id: "AIRSHIP_TICKET", qty: 20, lock: 0 }]);
  assert.equal(restoredAllocation.next_item_inst_id, originalNext + 1);
  assert.deepEqual(allocate(allocationRestart).ret_data.item, []);
  assert.deepEqual(readFileSync(allocationFile), allocatedBytes);
  const before = JSON.stringify({ ...game, items: null, episode_progress: null });
  for (const id of ["E01", "r_E05", "EV05", "E99"]) assert.notEqual(act("Reward", id).result_code, 1);
  const claimed = act("Reward", "E05");
  assert.equal(claimed.result_code, 1);
  assert.deepEqual(claimed.ret_data.item, [{ inst_id: capsule.inst_id, ref_id: "AIRSHIP_TICKET", added: 20 }]);
  assert.equal(claimed.ret_data.user, null); assert.equal(capsule.qty, 23);
  assert.equal(JSON.stringify({ ...game, items: null, episode_progress: null }), before);
  assert.deepEqual(game.episode_progress.reward_ids, ["E05"]);
  state = new ServerState("http://localhost", file); game = state.gameFor(state.accountFor(auth, {}));
  const saved = JSON.stringify(game);
  assert.deepEqual(act("Reward", "E05").ret_data.item, [], "lost-response retry cannot repeat native additive receipt");
  assert.equal(JSON.stringify(game), saved);
  assert.deepEqual((state.episodeAction("/episode/GetLog", auth, {}) as any).ret_data.reward_log, [{ id: "E05" }]);
  const other = state.registerGuest({ device_id: "episode-reward-other" }, {}).ret_data as { otp: string };
  const otherPvid = state.accountFor(other, {}).pvid;
  const mismatched = state.episodeAction("/episode/Reward", { ...auth, pvid: otherPvid, id: "E05" }, {}) as any;
  assert.notEqual(mismatched.result_code, 1); assert.equal(mismatched.ret_data.dailyquest_min_stage, "");
  assert.notEqual(state.episodeAction("/episode/Reward", { ...other, id: "E05" }, {}).result_code, 1);
  const goldChapter = episodeChapters.get("E18")!;
  assert.deepEqual(goldChapter.reward?.item, [{ ref_id: "RP1", qty: 100000 }]);
  const goldStories = episodeStoryIds(goldChapter);
  act("Read", "E18");
  goldStories.forEach((id) => act("Read", `r_${id}`));
  assert.notEqual(act("Reward", "E18").result_code, 1, "reading or parent clear cannot replace story clears");
  goldStories.slice(0, -1).forEach((id) => act("Read", id));
  assert.notEqual(act("Reward", "E18").result_code, 1);
  act("Read", goldStories.at(-1)!);
  game.gold = 0xffffffff;
  const overflowGold = JSON.stringify(game);
  assert.notEqual(act("Reward", "E18").result_code, 1);
  assert.equal(JSON.stringify(game), overflowGold, "overflow cannot consume the claim marker");
  game.gold = 10000;
  const originalPaid=game.gacha_iap_qty;game.gacha_iap_qty=0x1_0000_0000;
  const oversizedWallet=JSON.stringify(game);assert.notEqual(act("Reward","E18").result_code,1);assert.equal(JSON.stringify(game),oversizedWallet);
  game.gacha_iap_qty=originalPaid;
  const currentPrivate = state as any;
  const currentPersist = currentPrivate.persist.bind(state);
  currentPrivate.persist = () => { throw new Error("Simulated gold settlement failure"); };
  const failedGold = JSON.stringify(game);
  assert.notEqual(act("Reward", "E18").result_code, 1);
  assert.equal(JSON.stringify(game), failedGold, "wallet and marker roll back together");
  currentPrivate.persist = currentPersist;
  // Disjoint amounts expose accidental use of an absolute Manda snapshot
  // as the gold award. Both Manda balances must survive the native sync.
  game.gacha_iap_qty = 300000;
  game.gacha_free_qty = 99994;
  const itemsBeforeGold = JSON.stringify(game.items);
  const goldClaim = act("Reward", "E18");
  assert.equal(goldClaim.result_code, 1);
  assert.deepEqual(goldClaim.ret_data.user, { gold: { prev: 10000, cur: 110000 }, iap_qty: 300000, free_iap_qty: 99994 });
  assert.deepEqual(goldClaim.ret_data.item, []);
  assert.equal(JSON.stringify(game.items), itemsBeforeGold, "RP1 is not stored as a normal item stack");
  state = new ServerState("http://localhost", file); game = state.gameFor(state.accountFor(auth, {}));
  assert.equal(game.gold, 110000);
  assert.equal(game.gacha_iap_qty, 300000);
  assert.equal(game.gacha_free_qty, 99994);
  assert.equal(act("Reward", "E18").ret_data.user, null, "retry after restart does not repeat the wallet credit");
  assert.equal(game.gold, 110000);
  assert.notEqual(state.episodeAction("/episode/Reward", { ...other, id: "E18" }, {}).result_code, 1);
  const freeChapter = episodeChapters.get("E02")!;
  assert.deepEqual(freeChapter.reward?.item, [{ ref_id: "FMD1", qty: 30 }]);
  const freeStories = episodeStoryIds(freeChapter);
  freeStories.forEach((id) => act("Read", `r_${id}`));
  assert.notEqual(act("Reward", "E02").result_code, 1, "read flags cannot fund recruitment");
  freeStories.slice(0, -1).forEach((id) => act("Read", id));
  assert.notEqual(act("Reward", "E02").result_code, 1);
  act("Read", freeStories.at(-1)!);
  game.gacha_free_qty = 0xffffffff;
  const freeOverflow = JSON.stringify(game);
  assert.notEqual(act("Reward", "E02").result_code, 1);
  assert.equal(JSON.stringify(game), freeOverflow);
  game.gacha_free_qty = 20; game.gacha_iap_qty = 55;
  const freePrivate = state as any;
  const freePersist = freePrivate.persist.bind(state);
  freePrivate.persist = () => { throw new Error("Simulated free currency settlement failure"); };
  const freeFailed = JSON.stringify(game);
  assert.notEqual(act("Reward", "E02").result_code, 1);
  assert.equal(JSON.stringify(game), freeFailed);
  freePrivate.persist = freePersist;
  const freeItems = JSON.stringify(game.items);
  const freeGold = game.gold;
  const freeClaim = act("Reward", "E02");
  assert.equal(freeClaim.result_code, 1);
  assert.deepEqual(freeClaim.ret_data.user, { free_iap: { prev: 20, cur: 50 },iap_qty:55,free_iap_qty:50 });
  assert.deepEqual(freeClaim.ret_data.item, []);
  assert.equal(game.gacha_iap_qty, 55); assert.equal(game.gold, freeGold);
  assert.equal(JSON.stringify(game.items), freeItems);
  state = new ServerState("http://localhost", file); game = state.gameFor(state.accountFor(auth, {}));
  assert.equal(game.gacha_free_qty, 50);
  assert.equal(act("Reward", "E02").ret_data.user, null);
  assert.equal(game.gacha_free_qty, 50);
  assert.notEqual(state.episodeAction("/episode/Reward", { ...other, id: "E02" }, {}).result_code, 1);
  console.log("Episode reward: original E05/E18/E02 quantities, clear gates, atomic item/currency settlement, overflow, restart/retry and owner isolation passed; currency mappings are replica policy and native UI pending.");
} finally { rmSync(dir, { recursive: true, force: true }); }
