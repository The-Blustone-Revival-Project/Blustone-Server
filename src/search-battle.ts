import type { LocalGameState } from "./game.js";
import { captureTargetedTerms, isTargetedSearchId, targetedDay, targetedSearchTerms, targetedStageUnlocked, targetedUsedPlays,
  TARGETED_SEARCH_STAGE_ID, TARGETED_SEARCH_TIERS, TARGETED_SEARCH_WAVES, validCapturedTargetedTerms, validTargetedSearchDay,
  type TargetedSearchDay, type TargetedSearchTerms } from "./targeted-search.js";
import { hunterSearchInstances, hunterSearchReference } from "./hunter-search.js";
import { searchHelperReference, SEARCH_HELPER_SERIAL } from "./search-helpers.js";
import { SEARCH_CAPSULE_ID, explicitSearchCapsuleVictory } from "./search-capsules.js";
import { exactItemIdentity, wireItemInstance } from "./inventory-item-sync.js";
import { FOUR_WAVE_SEARCH_STAGE_ID, SEARCH_BOX_REWARD_PREVIEW, SEARCH_DEFEAT_STAGE_ID, SEARCH_STAGE_ID,
  SEARCH_TWO_WAVE_DEFEAT_STAGE_ID, SEARCH_WAVE_COUNT, SEARCH_ZERO_WAVE_DEFEAT_STAGE_ID } from "./search-stage.js";
/** Existing LOCAL guided payout, independent of optional historical exchange
 * thresholds. Keep10 for both new attempts and retained receipt admission;
 * changing a reference profile must never raise grants or invalidate history. */
const GUIDE_TRACE_QTY = 10;

export interface SearchAttempt {
  log_id: number; ref_id: string; stage_id: string; helper_id: string;
  started_at: number; deck_inst_ids: number[]; capsule_inst_id: number | string; onboarding: boolean; guided: boolean; wave_count: number;
  box_rewards?: true;
  targeted?: TargetedSearchTerms & { day: number };
}
export interface SearchEndReceipt {
  wave: { cleared_wave: number; max_wave: number };
  consume_result: []; item: Array<{ inst_id: number | string; ref_id: string; added: number }>;
  gem: []; special: []; reward_item: Array<{ ref_id: string; qty: number }>;
}
export interface SearchState {
  next_log_id: number; active: SearchAttempt | null;
  last: { attempt: SearchAttempt; receipt: SearchEndReceipt } | null;
  cleared_explore?: string[];
  targeted?: TargetedSearchDay;
  lastTargeted?: { attempt: SearchAttempt; receipt: SearchEndReceipt };
  used_day: number; used_virtual: string[]; onboarding_used: boolean;
  repeat: { period_started_at: number; play_log: Array<{ ref_id: string; log_id: number; inst_id: number; owner: number }>;
    retry_log: string[]; reset_cnt: number; last_action: { kind: "Retry" | "Reset"; log_id: number } | null };
}
export const emptySearch = (): SearchState => ({ next_log_id: 1, active: null, last: null, used_day: -1, used_virtual: [], onboarding_used: false,
  repeat: { period_started_at: 0, play_log: [], retry_log: [], reset_cnt: 0, last_action: null } });
export function normalizeSearch(raw: unknown): SearchState {
  if (raw === undefined) return emptySearch();
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Malformed Search state");
  const value = structuredClone(raw) as SearchState;
  if (value.onboarding_used === undefined) value.onboarding_used = false;
  if (!Number.isSafeInteger(value.next_log_id) || value.next_log_id < 1 || !Number.isSafeInteger(value.used_day) ||
      value.used_day < -1 || typeof value.onboarding_used !== "boolean" || !Array.isArray(value.used_virtual) || value.used_virtual.some((id) => typeof id !== "string" || !id))
    throw new Error("Malformed Search counters");
  const check = (row: SearchAttempt, pending = false) => {
    // Upgrade the uncompleted, previously unrenderable one-wave fixture only.
    // Keep log, ownership, costs and any completed receipt unchanged.
    if (pending && row?.ref_id === "017" && row.stage_id === "n_01_07") row.stage_id = "local_search_017";
    if (row && row.wave_count === undefined) row.wave_count = pending ? 2 : value.last?.receipt?.wave?.max_wave ?? 0;
    if (row && row.onboarding === undefined) row.onboarding = false;
    if (row && row.guided === undefined) row.guided = row.onboarding;
    if (!row || !Number.isSafeInteger(row.log_id) || row.log_id < 1 || row.log_id >= value.next_log_id ||
        ![row.ref_id, row.stage_id].every((id) => typeof id === "string" && id.length > 0) ||
        typeof row.helper_id !== "string" || !Number.isSafeInteger(row.started_at) || row.started_at < 0 ||
        typeof row.onboarding !== "boolean" || typeof row.guided !== "boolean" || (row.onboarding && !row.guided) ||
        (row.targeted !== undefined && (row.guided || row.onboarding || row.box_rewards ||
          !validCapturedTargetedTerms(row.targeted, row.ref_id) || row.wave_count !== TARGETED_SEARCH_WAVES ||
          row.stage_id !== (row.targeted.waves ? TARGETED_SEARCH_TIERS[row.targeted.tier - 1] : TARGETED_SEARCH_STAGE_ID) ||
          !Number.isSafeInteger(row.targeted.day) || row.targeted.day < 0)) ||
        (isTargetedSearchId(row.ref_id) && !row.targeted) ||
        (row.box_rewards !== undefined && (row.box_rewards !== true || row.guided || row.ref_id !== "017" ||
          row.wave_count !== 4 || ![FOUR_WAVE_SEARCH_STAGE_ID, SEARCH_DEFEAT_STAGE_ID,
            SEARCH_ZERO_WAVE_DEFEAT_STAGE_ID, SEARCH_TWO_WAVE_DEFEAT_STAGE_ID].includes(row.stage_id))) ||
        ![1, 2, 3, 4].includes(row.wave_count) || !Array.isArray(row.deck_inst_ids) ||
        !row.deck_inst_ids.length || row.deck_inst_ids.length > 5 || new Set(row.deck_inst_ids).size !== row.deck_inst_ids.length ||
        row.deck_inst_ids.some((id) => !Number.isSafeInteger(id) || id < 1)) throw new Error("Malformed Search attempt");
    if (row.onboarding) {
      if (row.capsule_inst_id !== 0) throw new Error("Malformed Search attempt");
    } else {
      try { exactItemIdentity(row.capsule_inst_id); }
      catch { throw new Error("Malformed Search attempt"); }
    }
  };
  if (value.active !== null) {
    check(value.active, true);
    if (value.active.ref_id === "017" && (value.active.stage_id !== SEARCH_STAGE_ID || value.active.wave_count !== SEARCH_WAVE_COUNT))
      throw new Error("Active Search attempt requires its original wave profile");
  }
  const settlements = [value.last, value.lastTargeted];
  if (value.last?.attempt?.targeted || value.lastTargeted && !value.lastTargeted.attempt?.targeted) {
    throw new Error("Malformed Search settlement namespace");
  }
  for (const settled of settlements) {
    if (!settled) continue;
    check(settled.attempt);
    const receipt = settled.receipt;
    if (!receipt || !Number.isSafeInteger(receipt.wave?.cleared_wave) || receipt.wave.cleared_wave < 0 ||
        receipt.wave.cleared_wave > settled.attempt.wave_count || receipt.wave.max_wave !== settled.attempt.wave_count ||
        ![receipt.item, receipt.gem, receipt.special, receipt.consume_result, receipt.reward_item].every(Array.isArray))
      throw new Error("Malformed Search receipt");
    const attempt = settled.attempt;
    const boxes = earnedSearchBoxes(attempt, receipt.wave.cleared_wave);
    // The earliest guided saves paid one trace on a full clear.
    if (attempt.guided && boxes.length === 1 && receipt.reward_item[0]?.qty === 1) boxes[0].qty = 1;
    const totals = totalBoxItems(boxes);
    if (receipt.consume_result.length || receipt.gem.length || receipt.special.length ||
        receipt.reward_item.length !== boxes.length || receipt.item.length !== totals.size ||
        receipt.reward_item.some((row, i) => !row || row.ref_id !== boxes[i].ref_id || row.qty !== boxes[i].qty) ||
        new Set(receipt.item.map(row => row?.ref_id)).size !== totals.size ||
        receipt.item.some(row => !row || !totals.has(row.ref_id) || totals.get(row.ref_id) !== row.added))
      throw new Error("Malformed Search reward");
    for (const row of receipt.item) {
      try { exactItemIdentity(row.inst_id); }
      catch { throw new Error("Malformed Search reward"); }
    }
  }
  if (value.cleared_explore === undefined && value.last?.attempt.ref_id === "017" &&
      value.last.receipt.wave.cleared_wave === value.last.receipt.wave.max_wave) {
    value.cleared_explore = [value.last.attempt.ref_id];
  }
  if (value.cleared_explore !== undefined &&
      (!Array.isArray(value.cleared_explore) || value.cleared_explore.length === 0 ||
        new Set(value.cleared_explore).size !== value.cleared_explore.length ||
        value.cleared_explore.some(id => id !== "017" && !isTargetedSearchId(id)))) {
    throw new Error("Malformed Search clears");
  }
  if (value.repeat === undefined) value.repeat = { ...emptySearch().repeat,
    period_started_at: value.last?.attempt.started_at ?? value.active?.started_at ?? 0,
    play_log: value.last ? [{ ref_id: value.last.attempt.ref_id, log_id: value.last.attempt.log_id, inst_id: 0, owner: 0 }] : [] };
  const repeat = value.repeat;
  if (!repeat || !Number.isSafeInteger(repeat.period_started_at) || repeat.period_started_at < 0 ||
      !Number.isInteger(repeat.reset_cnt) || repeat.reset_cnt < 0 || repeat.reset_cnt > 0xffffffff ||
      !Array.isArray(repeat.play_log) ||
      repeat.play_log.some((row) => !row || row.ref_id !== "017" || !Number.isSafeInteger(row.log_id) || row.log_id < 1 ||
        row.log_id >= value.next_log_id || row.inst_id !== 0 || row.owner !== 0) ||
      new Set(repeat.play_log.map((row) => row.log_id)).size !== repeat.play_log.length ||
      !Array.isArray(repeat.retry_log) || repeat.retry_log.some((id) => id !== "017") ||
      repeat.retry_log.length > repeat.play_log.length ||
      (repeat.last_action !== null && (!["Retry", "Reset"].includes(repeat.last_action.kind) ||
        !Number.isSafeInteger(repeat.last_action.log_id) || repeat.last_action.log_id < 1 || repeat.last_action.log_id >= value.next_log_id)))
    throw new Error("Malformed Search repeat state");
  if (value.targeted !== undefined && !validTargetedSearchDay(value.targeted, value.next_log_id) ||
      value.active?.targeted && (!value.targeted || value.targeted.day !== value.active.targeted.day) ||
      value.last && value.lastTargeted && value.last.attempt.log_id === value.lastTargeted.attempt.log_id) {
    throw new Error("Malformed targeted Search history");
  }
  const pendingLog = value.active?.log_id;
  if (pendingLog !== undefined &&
      ((value.last && value.last.attempt.log_id >= pendingLog) ||
        (value.lastTargeted && value.lastTargeted.attempt.log_id >= pendingLog) ||
        value.targeted?.plays.some(row => row.log_id >= pendingLog) ||
        (value.targeted?.lastAction && value.targeted.lastAction.logId >= pendingLog) ||
        repeat.play_log.some(row => row.log_id >= pendingLog) ||
        (repeat.last_action && repeat.last_action.log_id >= pendingLog)))
    throw new Error("Pending Search log overlaps settled history");
  return value;
}
const integer = (raw: unknown) => typeof raw === "number" ? raw : typeof raw === "string" && /^\d+$/.test(raw) ? Number(raw) : NaN;
const utcDay = (now: number) => Math.floor(now / 86_400_000);
const periodLive = (game: LocalGameState, now: number) => game.search.repeat.period_started_at > 0 &&
  now < game.search.repeat.period_started_at + hunterSearchReference().ref[0].period * 1000;
const usedPlays = (game: LocalGameState, now: number) => periodLive(game, now) ?
  game.search.repeat.play_log.length - game.search.repeat.retry_log.length : 0;
function instanceReceipt(game: LocalGameState, now: number, user: unknown = null) {
  const live = periodLive(game, now), repeat = game.search.repeat;
  const target = game.search.targeted ? targetedDay(game.search.targeted, now) : undefined;
  return { ...hunterSearchInstances(), play_log: [...(live ? repeat.play_log : []), ...(target?.plays ?? [])],
    retry_log: [...(live ? repeat.retry_log : []), ...(target?.extraPlays ?? [])],
    reset_cnt: Math.max(repeat.reset_cnt, target?.resetTarget ? 1 : 0),
    cooltime: live ? Math.ceil((repeat.period_started_at + hunterSearchReference().ref[0].period * 1000) / 1000) :
      target ? (target.day + 1) * 86_400 : 0,
    cleared_explore: [...(game.search.cleared_explore ?? [])], user };
}
export function usedSearchHelpers(game: LocalGameState, now = Date.now()) {
  // The pending log already reserves this helper. Keep it selectable for a
  // native replay of THAT log; active identity checks reject another attempt.
  return { friend: [], virtual: utcDay(now) > game.search.used_day ? [] :
    game.search.used_virtual.filter((id) => id !== game.search.active?.helper_id) };
}
function lowestSearchStack(stacks: LocalGameState["items"]): LocalGameState["items"][number] | undefined {
  let lowest: {row: LocalGameState["items"][number]; id: bigint} | undefined;
  for (const row of stacks) {
    const id = BigInt(exactItemIdentity(row.inst_id));
    if (!lowest || id < lowest.id) lowest = {row, id};
  }
  return lowest?.row;
}

export function matchesSearchParty(attempt: SearchAttempt, slots: readonly number[] = []): boolean {
  const members = slots.filter(id => id > 0);
  return members.length === attempt.deck_inst_ids.length &&
    members.every((id, index) => id === attempt.deck_inst_ids[index]);
}

function earnedSearchBoxes(attempt: SearchAttempt, cleared: number): SearchEndReceipt["reward_item"] {
  const target = attempt.targeted;
  if (target) return target.boxes.slice(0, cleared).flatMap(qty =>
    qty ? [{ref_id: target.traceId, qty}] : target.nonTraceBoxItem ? [{ref_id: target.nonTraceBoxItem, qty: target.nonTraceBoxQty!}] : []);
  const count = attempt.box_rewards ? cleared : Number(cleared === attempt.wave_count);
  return Array.from({length: count}, () => ({ref_id: "local_sylvester_trace", qty: attempt.guided ? GUIDE_TRACE_QTY : 1}));
}

function totalBoxItems(boxes: SearchEndReceipt["reward_item"]) {
  const totals = new Map<string, number>();
  for (const box of boxes) totals.set(box.ref_id, (totals.get(box.ref_id) ?? 0) + box.qty);
  return totals;
}

function beginReceipt(attempt: SearchAttempt, consumed?: { inst_id: unknown; qty: number }) {
  // MakeStageInst indexes the reward-count vector by zero-based wave.
  const firstStrengthenedWave = attempt.stage_id === SEARCH_ZERO_WAVE_DEFEAT_STAGE_ID ? 0
    : attempt.stage_id === SEARCH_TWO_WAVE_DEFEAT_STAGE_ID ? 2
    : attempt.stage_id === SEARCH_DEFEAT_STAGE_ID ? 1 : Infinity;
  return { log_id: attempt.log_id, reward_cnt: Array.from({ length: attempt.wave_count }, (_, index) =>
      attempt.targeted ? Number(attempt.targeted.boxes[index] > 0 || !!attempt.targeted.nonTraceBoxItem) : 1),
    wave_info: Array.from({ length: attempt.wave_count }, (_, wave) => ({ stage_id: attempt.stage_id, wave,
      enemy_hp_per: attempt.targeted?.waves?.[wave].hp ?? attempt.targeted?.enemyHp ?? (wave >= firstStrengthenedWave ? 5000 : 100),
      enemy_atk_per: attempt.targeted?.waves?.[wave].atk ?? attempt.targeted?.enemyAtk ?? (wave >= firstStrengthenedWave ? 20000 : 100),
      skill1: 0, skill2: 0, skill3: 0, skill4: 0, skill5: 0 })),
    consume_result: consumed ? [consumed] : [] };
}
function targetedRepeat(kind: "Retry" | "Reset", payload: Record<string, unknown>, game: LocalGameState,
    now: number, persist: () => void) {
  const day = targetedDay(game.search.targeted, now);
  const settled = game.search.lastTargeted?.attempt;
  const refId = kind === "Retry" ? payload.ref_id : settled?.ref_id;
  const terms = targetedSearchTerms(refId);
  const price = kind === "Retry" ? 10 : 30;
  if (!terms || !isTargetedSearchId(refId) || integer(payload.price) !== price || integer(payload.price_type) !== 1)
    return { error: "Targeted Search fee or target mismatch" };
  if (game.search.active || game.active_battle?.state === "active" || game.arena.active)
    return { error: "Finish active combat before repeating Search" };
  const paid = game.gacha_iap_qty, free = game.gacha_free_qty;
  if (![paid, free].every(amount => Number.isInteger(amount) && amount >= 0 && amount <= 0xffff_ffff))
    return { error: "Search wallet is outside native currency bounds" };
  const targetPlays = day.plays.filter(row => row.ref_id === refId);
  const logId = kind === "Reset" ? settled?.log_id : targetPlays.at(-1)?.log_id;
  if (day.lastAction?.kind === kind && day.lastAction.refId === refId &&
      (day.lastAction.logId === logId || kind === "Reset" && day.resetTarget === refId))
    return { data: instanceReceipt(game, now, { iap_qty: paid, free_iap_qty: free }) };
  if (!logId || targetedUsedPlays(day, refId) < terms.basePlays ||
      (kind === "Retry" ? day.usedRetries.includes(refId) : !!day.resetTarget))
    return { error: "No exhausted targeted Search allowance can be reopened" };
  if (paid + free < price) return { error: "Insufficient Manda" };
  const freeSpent = Math.min(free, price);
  if (kind === "Retry") {
    day.usedRetries.push(refId);
    day.extraPlays.push(refId);
  } else {
    day.resetTarget = refId;
    day.plays = day.plays.filter(row => row.ref_id !== refId);
    day.extraPlays = day.extraPlays.filter(id => id !== refId);
  }
  day.lastAction = { kind, refId, logId };
  game.search.targeted = day;
  game.gacha_free_qty -= freeSpent;
  game.gacha_iap_qty -= price - freeSpent;
  persist();
  return { data: instanceReceipt(game, now, {
    iap: { prev: paid, cur: game.gacha_iap_qty }, free_iap: { prev: free, cur: game.gacha_free_qty },
    iap_qty: game.gacha_iap_qty, free_iap_qty: game.gacha_free_qty,
  }) };
}

/** Native DTOs; capsule1/trace1 and two reference waves are local policy.
 * No campaign stars, AP/BP, gold, hunter EXP/ownership or tutorial writes. */
export function searchBattleRequest(route: string, payload: Record<string, unknown>, game: LocalGameState,
    persist: () => void, now = Date.now()): { data: Record<string, unknown> } | { error: string } {
  const ref = hunterSearchReference().ref[0];
  if (route === "/explore/GetInst") {
    // Only finished plays enter history. Pending logs replay through Begin,
    // avoiding a fabricated instance or prematurely disabling their UI node.
    return { data: instanceReceipt(game, now) };
  }
  if (route === "/explore/Retry" || route === "/explore/Reset") {
    const kind = route.endsWith("Retry") ? "Retry" : "Reset";
    const lastTargetedLog = game.search.lastTargeted?.attempt.log_id ?? 0;
    if (kind === "Retry" ? isTargetedSearchId(payload.ref_id) :
        lastTargetedLog > (game.search.last?.attempt.log_id ?? 0)) {
      return targetedRepeat(kind, payload, game, now, persist);
    }
    const quote = kind === "Retry" ? hunterSearchInstances().retry_price : hunterSearchInstances().reset_price;
    if (integer(payload.price) !== quote.price || integer(payload.price_type) !== quote.price_type ||
        (kind === "Retry" && payload.ref_id !== ref.id)) return { error: "Search quote or reference mismatch" };
    if (game.search.active || game.active_battle?.state === "active" || game.arena.active) return { error: "Finish active combat before repeating Search" };
    const repeat = game.search.repeat, log = game.search.last?.attempt.log_id;
    const paidBefore = game.gacha_iap_qty, freeBefore = game.gacha_free_qty;
    if (![paidBefore, freeBefore].every(value => Number.isInteger(value) && value >= 0 && value <= 0xffff_ffff))
      return { error: "Search wallet is outside native currency bounds" };
    // Same last completed log + same operation before another battle is a
    // duplicate acknowledgement. Refresh the live wallet without replaying deltas.
    if (log && repeat.last_action?.kind === kind && repeat.last_action.log_id === log)
      return { data: instanceReceipt(game, now, { iap_qty: paidBefore, free_iap_qty: freeBefore }) };
    if (!log || !periodLive(game, now) || usedPlays(game, now) < ref.max_play_cnt)
      return { error: "No exhausted Search limit to reopen" };
    if (kind === "Retry" && repeat.retry_log.length >= ref.max_retry_cnt) return { error: "Local retry limit reached" };
    if (kind === "Reset" && repeat.reset_cnt >= 0xffffffff) return { error: "Search reset capacity reached" };
    if (freeBefore + paidBefore < quote.price) return { error: "Insufficient Manda" };
    const freeSpent = Math.min(freeBefore, quote.price); // LOCAL free-first policy.
    game.gacha_free_qty -= freeSpent; game.gacha_iap_qty -= quote.price - freeSpent;
    if (kind === "Retry") repeat.retry_log.push(ref.id);
    else {
      repeat.play_log = [];
      repeat.retry_log = [];
      repeat.reset_cnt++;
      // A host clock rollback must not shorten the currently published window.
      repeat.period_started_at = Math.max(repeat.period_started_at, now);
    }
    repeat.last_action = { kind, log_id: log };
    persist();
    // ParseInst calls generic SyncUser, which overwrites both balances from
    // the scalar fields even after processing the prev/cur pairs.
    return { data: instanceReceipt(game, now, { iap: { prev: paidBefore, cur: game.gacha_iap_qty },
      free_iap: { prev: freeBefore, cur: game.gacha_free_qty },
      iap_qty: game.gacha_iap_qty, free_iap_qty: game.gacha_free_qty }) };
  }
  if (route === "/explore/Begin") {
    const helper = payload.vfid === undefined ? "" : payload.vfid;
    if (typeof helper !== "string") return { error: "Unsupported Search owner, target or helper" };
    const existing = game.search.active;
    const targeted = existing && existing.ref_id === payload.ref_id && existing.targeted ?
      existing.targeted : targetedSearchTerms(payload.ref_id);
    const selectedId = targeted ? "local_search_card_" + targeted.cardId : ref.id;
    const stageId = targeted ? TARGETED_SEARCH_TIERS[targeted.tier - 1] : ref.target_stage_id;
    const waveCount = targeted ? TARGETED_SEARCH_WAVES : SEARCH_WAVE_COUNT;
    const cost = targeted?.cost ?? ref.cost;
    const helperLeader = integer(payload.friend_leader_id);
    const helperTemplate = helper ? searchHelperReference().virtual_friend.find((row) => row.id === helper) : undefined;
    if (integer(payload.type) !== 1 || payload.ref_id !== selectedId || integer(payload.owner) !== 0 ||
        integer(payload.inst_id) !== 0 || integer(payload.friend_pvid) !== 0 ||
        (helper && !helperTemplate) ||
        (helperLeader !== 0 && helperLeader !== helperTemplate?.inst_id) ||
        !["0", "1", 0, 1].includes(payload.wave_info as string | number))
      return { error: "Unsupported Search owner, target or helper" };
    if (game.search.active) {
      const attempt = game.search.active;
      if (attempt.ref_id !== selectedId || attempt.helper_id !== helper)
        return { error: "Another Search attempt is active" };
      if (!matchesSearchParty(attempt, game.decks.find(deck => deck.type === 1)?.list))
        return { error: "Search party differs from the active attempt" };
      return { data: beginReceipt(attempt) };
    }
    if (game.active_battle?.state === "active" || game.arena.active) return { error: "Another combat attempt is active" };
    const dayLedger = targeted ? targetedDay(game.search.targeted, now) : undefined;
    if (targeted && !targetedStageUnlocked(game, targeted)) return { error: "Clear more expeditions to unlock this Search tier" };
    if (dayLedger?.pinnedTarget && dayLedger.pinnedTarget !== selectedId) return { error: "A different Hunter is selected for today's Search" };
    if (targeted && dayLedger ? targetedUsedPlays(dayLedger, selectedId) >= targeted.basePlays :
        usedPlays(game, now) >= ref.max_play_cnt)
      return { error: "Local Search period limit reached" };
    if (helper && usedSearchHelpers(game, now).virtual.includes(helper)) return { error: "Partner already used today" };
    let capsule: LocalGameState["items"][number] | undefined;
    try {
      capsule = lowestSearchStack(game.items.filter(row => row.ref_id === SEARCH_CAPSULE_ID && row.lock === 0 && row.qty >= cost));
    } catch {
      return { error: "Invalid Search capsule identity" };
    }
    let consumed: { inst_id: unknown; qty: number } | undefined;
    if (capsule) {
      if (!Number.isInteger(capsule.qty) || capsule.qty > 0xffff_ffff ||
          game.items.some(row => row !== capsule && String(row.inst_id) === String(capsule.inst_id)))
        return { error: "Ambiguous or invalid Search capsule stack" };
      try { consumed = { inst_id: wireItemInstance(capsule).inst_id, qty: cost }; }
      catch { return { error: "Invalid Search capsule identity" }; }
    }
    // Native first guide proceeds at capsule0 and blocks Airport until finished.
    // Original economics are missing: one free INITIAL guided attempt is local
    // recovery policy, no capsule grant or tutorial flag write. Normal starts pay.
    const guided = !targeted && !game.search.last && ref.id === "017" && !!helper &&
      game.stage_achievements.n_01_08?.includes(0) &&
      game.tutorial.some((row) => row.type === 37 && row.step === 0 && row.is_cleared === 1) &&
      !game.tutorial.some((row) => row.type === 37 && row.step === 1 && row.is_cleared === 1);
    const onboarding = !capsule && !game.search.onboarding_used && guided;
    if (!capsule && !onboarding) return { error: "Earn a Helium Capsule by clearing a normal stage" };
    if (game.search.next_log_id >= Number.MAX_SAFE_INTEGER) return { error: "Search log capacity reached" };
    const owned = [...game.starter_cards, ...game.recruited_cards];
    const maxOwned = Math.max(0, ...owned.map((card) => card.inst_id));
    if (helper && (owned.some((card) => card.inst_id === SEARCH_HELPER_SERIAL) ||
        (SEARCH_HELPER_SERIAL > maxOwned && SEARCH_HELPER_SERIAL <= maxOwned + waveCount)))
      return { error: "Virtual helper serial overlaps the generated actor range" };
    const deck = game.decks.find((row) => row.type === 1)?.list.filter((id) => id > 0) ?? [];
    const party = deck.map((id) => owned.find((card) => card.inst_id === id));
    if (!deck.length || deck.length > 5 || party.some((card) => !card) ||
        new Set(party.map((card) => card?.ref_id)).size !== deck.length) return { error: "Invalid Search party" };
    const attempt: SearchAttempt = { log_id: game.search.next_log_id++, ref_id: selectedId, stage_id: stageId,
      helper_id: helper, started_at: now, deck_inst_ids: [...deck], capsule_inst_id: capsule?.inst_id ?? 0, onboarding: !!onboarding, guided: !!guided,
      wave_count: waveCount, ...(targeted && dayLedger ? { targeted: captureTargetedTerms(targeted, dayLedger) } :
        SEARCH_BOX_REWARD_PREVIEW && !guided ? { box_rewards: true } : {}) };
    if (dayLedger) {
      dayLedger.pinnedTarget = selectedId;
      game.search.targeted = dayLedger;
    }
    if (!targeted && !periodLive(game, now)) {
      game.search.repeat.period_started_at = attempt.started_at;
      game.search.repeat.play_log = []; game.search.repeat.retry_log = []; game.search.repeat.last_action = null;
    }
    if (capsule) capsule.qty -= cost;
    if (onboarding) game.search.onboarding_used = true;
    game.search.active = attempt;
    const day = utcDay(now);
    if (day > game.search.used_day) { game.search.used_day = day; game.search.used_virtual = []; }
    if (helper) game.search.used_virtual.push(helper);
    persist();
    return { data: beginReceipt(attempt, consumed) };
  }
  if (route === "/explore/End") {
    const logId = integer(payload.log_id), clearedWave = integer(payload.cleared_wave);
    const settled = game.search.active ? null :
      game.search.lastTargeted?.attempt.log_id === logId ? game.search.lastTargeted : game.search.last;
    const attempt = game.search.active ?? settled?.attempt;
    if (!attempt || logId !== attempt.log_id) return { error: "Search log not found" };
    let info: unknown = payload.play_info;
    if (typeof info === "string") { try { info = JSON.parse(info); } catch { return { error: "Malformed Search metrics" }; } }
    if (!Number.isSafeInteger(clearedWave) || clearedWave < 0 || clearedWave > attempt.wave_count ||
        !info || typeof info !== "object" || Array.isArray(info))
      return { error: "Search log or wave mismatch" };
    const metrics = info as Record<string, unknown>;
    if (![0, 1, "0", "1", false, true].includes(metrics.clear as number) ||
        !Array.isArray(metrics.item_use) || metrics.item_use.length)
      return { error: "Unsupported Search outcome or item use" };
    const won = explicitSearchCapsuleVictory(info);
    if (won !== (clearedWave === attempt.wave_count)) return { error: "Search outcome and completed wave disagree" };
    if (settled) {
      if (clearedWave !== settled.receipt.wave.cleared_wave) return { error: "Search outcome differs from the settled result" };
      return { data: { ...settled.receipt, item: [] } };
    }
    const receipt: SearchEndReceipt = { wave: { cleared_wave: clearedWave, max_wave: attempt.wave_count },
      consume_result: [], item: [], gem: [], special: [], reward_item: [] };
    receipt.reward_item = earnedSearchBoxes(attempt, clearedWave);
    const wireItems = [];
    let nextId = game.next_item_inst_id;
    // Validate every recipient stack and generated identity before crediting the first box.
    const awards = [];
    for (const [refId, quantity] of totalBoxItems(receipt.reward_item)) {
      const stacks = game.items.filter(row => row.ref_id === refId && row.lock === 0);
      let item: LocalGameState["items"][number] | undefined;
      try { item = lowestSearchStack(stacks); } catch { return { error: "Invalid Search reward identity" }; }
      if (item && (!Number.isSafeInteger(item.qty) || item.qty < 0 || item.qty > 0xffffffff - quantity))
        return { error: "Search reward inventory is full or invalid" };
      const instId = item?.inst_id ?? nextId++;
      if ((!item && (!Number.isSafeInteger(instId) || instId < 1 || instId >= Number.MAX_SAFE_INTEGER)) ||
          game.items.some(row => row !== item && String(row.inst_id) === String(instId)))
        return { error: "Search reward instance capacity reached or ID already in use" };
      try {
        wireItems.push({ inst_id: wireItemInstance({inst_id: instId, ref_id: refId, qty: quantity}).inst_id,
          ref_id: refId, added: quantity });
      } catch { return { error: "Invalid Search reward identity" }; }
      awards.push({item, refId, quantity, instId});
    }
    for (const {item, refId, quantity, instId} of awards) {
      if (item) item.qty += quantity;
      else game.items.push({inst_id: instId, ref_id: refId, qty: quantity, lock: 0});
      receipt.item.push({inst_id: instId, ref_id: refId, added: quantity});
    }
    game.next_item_inst_id = nextId;
    if (won && !game.search.cleared_explore?.includes(attempt.ref_id)) {
      (game.search.cleared_explore ??= []).push(attempt.ref_id);
    }
    const play = { ref_id: attempt.ref_id, log_id: attempt.log_id, inst_id: 0 as const, owner: 0 as const };
    if (attempt.targeted) {
      const ledger = targetedDay(game.search.targeted, now);
      if (ledger.day === attempt.targeted.day) ledger.plays.push(play);
      game.search.targeted = ledger;
      game.search.lastTargeted = { attempt, receipt };
    } else {
      game.search.last = { attempt, receipt };
      game.search.repeat.play_log.push(play);
    }
    game.search.active = null;
    persist();
    return { data: { ...receipt, item: wireItems } };
  }
  return { error: "Search action is not reconstructed" };
}
