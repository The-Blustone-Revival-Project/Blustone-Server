import { createHash } from "node:crypto";
import { ARENA_BP_COST, ARENA_DECK_TYPE, ARENA_DEFENSE_DECK_TYPE, ARENA_RIVAL_PVID, arenaProfile, arenaRival, arenaSeason, matchesArenaAttempt, type ArenaOpponent, type ArenaReceipt } from "./arena.js";
import { regenerateResources, resourceChargeTime, type LocalGameState } from "./game.js";
import type {ArenaComments} from "./arena-comments.js";

type Result = { data: Record<string, unknown> } | { error: string };
const numeric = (value: unknown) => typeof value === "number" ? value :
  typeof value === "string" && /^\d+$/.test(value) ? Number(value) : NaN;
const pair = (prev: number, cur: number) => ({ prev, cur });
const isUint32 = (value: number) => Number.isInteger(value) && value >= 0 && value <= 0xffff_ffff;
const MAX_ARENA_RATING = 0x7fff_ffff;
const refreshPrice = () => ({ price_type: 2, price: 100 });
const deckRows = (game: LocalGameState) => game.decks.map((deck) => ({ type: deck.type,
  ...Object.fromEntries(Array.from({ length: 5 }, (_, index) => [`inst_id_${index + 1}`, deck.list[index] ?? 0])) }));
function arenaDeck(game: LocalGameState) {
  return game.decks.find((row) => row.type === ARENA_DECK_TYPE) ??
    { type: ARENA_DECK_TYPE, list: [...(game.decks.find((row) => row.type === 1)?.list ?? [game.leader_inst_id, 0, 0, 0, 0])] };
}

/** Auth is supplied by ServerState. No mission handler/transport credential
 * mutation belongs here. BP1, honor10, rating±10 and six wins per league are
 * explicitly local policies; original economics are still unknown. */
export function arenaRequest(route: string, payload: Record<string, unknown>, pvid: number,
    game: LocalGameState, persist: () => void,comments?:ArenaComments,rank=1,seasonNo=1,rivals:ArenaOpponent[]=[arenaRival(seasonNo)],now=Date.now()): Result {
  // Entry, Start and Complete change only these fields. Keep the original
  // nested objects/arrays so a failed write or rename leaves a retryable live
  // attempt and exactly the prior BP, reward, receipt and formation state.
  const arena=game.arena,beforeArena={...arena},deckCount=game.decks.length;
  const before={ap:game.ap,ap_updated_at:game.ap_updated_at,
    bp:game.bp,bp_updated_at:game.bp_updated_at,honor:game.honor};
  try{return arenaRequestTransition(route,payload,pvid,game,persist,comments,rank,seasonNo,rivals,now);}
  catch(error){
    Object.assign(arena,beforeArena);Object.assign(game,before);
    game.decks.splice(deckCount);throw error;
  }
}
function arenaRequestTransition(route:string,payload:Record<string,unknown>,pvid:number,
    game:LocalGameState,persist:()=>void,comments:ArenaComments|undefined,rank:number,seasonNo:number,rivals:ArenaOpponent[],now:number):Result {
  const target=numeric(payload.target_pvid);
  const active = game.arena.active;
  const opponent = active?.target_pvid === target && active.opponent
    ? active.opponent : rivals.find(row => row.battle.pvid === target);
  if (route === "/arena/Enter") {
    let initialized = false;
    if (!game.decks.some((row) => row.type === ARENA_DECK_TYPE)) {
      game.decks.push(arenaDeck(game)); initialized = true;
    }
    // Native defense dereferences GetDeckInfo(5) without a null check. Initial
    // formation copying is local policy; retain any independently configured5.
    if (!game.decks.some((row) => row.type === ARENA_DEFENSE_DECK_TYPE)) {
      game.decks.push({ type: ARENA_DEFENSE_DECK_TYPE, list: [...arenaDeck(game).list] }); initialized = true;
    }
    if (initialized) persist();
    return { data: { arena: { status: 1, season: arenaSeason(now, seasonNo) },
      user: { battle: arenaProfile(pvid, game.arena,comments,rank,seasonNo), is_weekly_reward: 0 }, deck: deckRows(game) } };
  }
  if (route === "/arena/FindRival") return { data: { arena: { rival_list: rivals }, refresh_price: refreshPrice() } };
  // ReqMyRankCB (Gf600d8) reads ret_data.rank directly into PlayData+0x128.
  // ServerState supplies the same local standing used by full own profiles.
  if (route === "/arena/GetMyRank") return { data: { rank } };
  if ((route === "/arena/BattleStart" || route === "/arena/BattleComplete") && game.arena.active) {
    // The client applies the result to the current CASE4 roster.
    const slots = game.decks.find(row => row.type === ARENA_DECK_TYPE)?.list;
    if (!matchesArenaAttempt(game.arena.active, slots))
      return { error: "arena attack deck differs from the active battle" };
  }
  if (route === "/arena/BattleStart") {
    if (!opponent || (game.arena.active && game.arena.active.target_pvid!==target) || numeric(payload.bid) !== 0 ||
        numeric(payload.is_revenge) !== 0 || numeric(payload.is_friendship) !== 0)
      return { error: "arena target/revenge/friendship/bid is not reconstructed" };
    if (game.active_battle?.state === "active") return { error: "an expedition battle is active" };
    if (game.search.active) return { error: "a Search battle is active" };
    const resources = {ap: game.ap, ap_updated_at: game.ap_updated_at, max_ap: game.max_ap,
      bp: game.bp, bp_updated_at: game.bp_updated_at, max_bp: game.max_bp};
    const recovered = regenerateResources(resources, now, false);
    if (!game.arena.active) {
      const deck = arenaDeck(game), members = deck.list.filter((id) => id > 0);
      const owned = new Set([...game.starter_cards, ...game.recruited_cards].map((row) => row.inst_id));
      if (!members.length || members.some((id) => !owned.has(id))) return { error: "arena deck is empty or unowned" };
      if (resources.bp < ARENA_BP_COST) return { error: "not enough arena BP" };
      if (resources.bp >= resources.max_bp) resources.bp_updated_at = now;
      resources.bp -= ARENA_BP_COST;
      Object.assign(game, resources);
      if (!game.decks.some((row) => row.type === ARENA_DECK_TYPE)) game.decks.push(deck);
      game.arena.active = { target_pvid: target, bid: 0, started_at: now, deck_inst_ids: members,
        ...(target !== ARENA_RIVAL_PVID ? {opponent: structuredClone(opponent)} : {}) };
      persist();
    } else if (active && (recovered || (!active.opponent && target !== ARENA_RIVAL_PVID))) {
      if (recovered) Object.assign(game, resources);
      // Legacy paid attempts can acquire the snapshot on their first admitted retry.
      if (!active.opponent && target !== ARENA_RIVAL_PVID)
        game.arena.active = {...active, opponent: structuredClone(opponent)};
      persist();
    }
    // ParseApBp unconditionally synchronizes BOTH resources from flat scalars.
    return { data: { user: { ap: game.ap, ap_charge_time: resourceChargeTime(game, "ap"),
      bp: game.bp, bp_charge_time: resourceChargeTime(game, "bp") },
      arena: { combat_info: structuredClone(opponent) }, refresh_price: refreshPrice() } };
  }
  if (route !== "/arena/BattleComplete") return { error: "arena operation is not reconstructed" };
  if ((game.arena.active && target!==game.arena.active.target_pvid) || numeric(payload.is_revenge) !== 0)
    return { error: "unsupported arena completion target/flags" };
  let info: unknown = payload.play_info;
  if (typeof info === "string") {
    try { info = JSON.parse(info); } catch { return { error: "invalid arena play_info" }; }
  }
  if (!info || typeof info !== "object" || Array.isArray(info)) return { error: "missing arena play_info" };
  const metrics = info as Record<string, unknown>;
  const won = metrics.is_win === true ? 1 : metrics.is_win === false ? 0 : numeric(metrics.is_win);
  if (![0, 1].includes(won)) return { error: "invalid arena win flag" };
  const normalized = [target,won];
  const chips = target===ARENA_RIVAL_PVID ? 0 : 25;
  for (const key of ["clear_time", "dead_cnt", "player_total_hp", "player_total_hp_max", "enemy_total_hp", "enemy_total_hp_max", "atk_max", "atk_total", "atk_cnt"]) {
    const raw = metrics[key], value = typeof raw === "string" && /^\d+(?:\.\d+)?$/.test(raw) ? Number(raw) : raw;
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > Number.MAX_SAFE_INTEGER)
      return { error: "invalid arena play metrics" };
    normalized.push(value);
  }
  const before = { ...game.arena }, honorBefore = game.honor, attempt = game.arena.active;
  const signature = createHash("sha256").update(JSON.stringify(normalized)).digest("hex");
  if (!attempt && before.last_result?.signature === signature) {
    const receipt = before.last_result.receipt;
    const battleFields = ["league_level", "win", "lose", "league_win", "rating_point"] as const;
    const cards = new Map([...game.starter_cards, ...game.recruited_cards]
      .map(card => [String(card.inst_id), Number(card.exp)]));
    if (receipt.user.honor.cur !== honorBefore ||
        battleFields.some(key => receipt.user.battle[key].cur !== before[key]) ||
        Object.entries(receipt.card).some(([id, change]) => cards.get(id) !== change.cur))
      return { error: "Arena result no longer matches the current wallet, ratings or Hunters" };
    return { data: receipt as unknown as Record<string, unknown> };
  }
  if (!attempt) return { error: "no active arena battle or matching result" };
  if (![before.win, before.lose, honorBefore].every(isUint32) ||
      !isUint32(before.rating_point) || before.rating_point > MAX_ARENA_RATING)
    return { error: "arena counters exceed native capacity" };
  if (won && chips) {
    if (![game.arena.win + 1, game.honor + chips].every(isUint32) || game.arena.rating_point + 10 > MAX_ARENA_RATING)
      return { error: "arena reward overflow" };
    game.arena.win += 1; game.arena.league_win += 1;
    game.arena.rating_point += 10; game.honor += chips;
    if (game.arena.league_win >= 6 && game.arena.league_level < 6) {
      game.arena.league_level += 1; game.arena.league_win = 0;
    } else game.arena.league_win = Math.min(6, game.arena.league_win);
  } else if (chips) {
    if (!isUint32(game.arena.lose + 1)) return { error: "arena loss overflow" };
    game.arena.lose += 1; game.arena.rating_point = Math.max(0, game.arena.rating_point - 10);
  }
  game.arena.active = null;
  // No recovered completion nonce: settle one active attempt; repeated Complete
  // while none is active replays the most recent matching saved receipt. A stale completion crossing
  // a later same-target Start cannot be distinguished by this wire contract.
  const receipt: ArenaReceipt = { user: { battle: { league_level: pair(before.league_level, game.arena.league_level),
    win: pair(before.win, game.arena.win), lose: pair(before.lose, game.arena.lose),
    league_win: pair(before.league_win, game.arena.league_win), rating_point: pair(before.rating_point, game.arena.rating_point) },
    honor: pair(honorBefore, game.honor) },
    card: Object.fromEntries(attempt.deck_inst_ids.flatMap((id) => {
      const card = [...game.starter_cards, ...game.recruited_cards].find((row) => row.inst_id === id);
      return card ? [[String(id), pair(Number(card.exp), Number(card.exp))]] : [];
    })) };
  game.arena.last_result = { signature, receipt };
  persist();
  return { data: receipt as unknown as Record<string, unknown> };
}
