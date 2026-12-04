import { campaignStageIds } from "./campaign.js";
import { referenceRecruitRank, starterReference, starterStages } from "./bootstrap.js";
import { artwork, economy, hunterTraceSprite, readBalanceTable } from "./economy-data.js";
import type { LocalGameState } from "./game.js";
import { recruitableIdsByRank } from "./hunter-catalogue.js";
import { historicalTraceQuantity } from "./trace-threshold-evidence.js";

export const TARGETED_SEARCH_STAGE_ID = "local_search_targeted";
// The client inserts wave vectors once per stage ID. Distinct curves need distinct cache keys.
export const TARGETED_SEARCH_TIERS = Object.freeze([1, 2, 3, 4].map(tier => "local_search_tier_" + tier));
export function isTargetedStage(id: string) {
  return id === TARGETED_SEARCH_STAGE_ID || TARGETED_SEARCH_TIERS.includes(id);
}
export const TARGETED_SEARCH_WAVES = 4;
const model = readBalanceTable<{ targetedSearch: { requiredTraces: number[]; tracesPerWin: number[];
  traceOverrides: Record<string, number>; waveHpPercent: number[][]; waveAtkPercent: number[][]; nonTraceBoxItem: string;
  alternateBoxes: Record<string, {traces: number[]; materialQuantity: number}>;
  capsuleCost: number[]; basePlaysPerDay: number[]; permitClearedStageOrdinal: number[] } }>("economy-model").targetedSearch;
const traceRemainderOrder = [[1, 3, 0, 2], [0, 1, 3, 2], [3, 0, 1, 2], [3, 0, 1, 2]];
const huntable = new Set([1, 2, 3, 4].flatMap(recruitableIdsByRank));
const publishedCampaignStages = new Set(starterStages.stage.filter(row => /^n_\d+_\d+$/.test(row.id)).map(row => row.id));

export function targetedStageAnchor(stageId: string) {
  const ordinal = model.permitClearedStageOrdinal[TARGETED_SEARCH_TIERS.indexOf(stageId)];
  return ordinal ? campaignStageIds[ordinal - 1] : undefined;
}

export interface TargetedSearchTerms {
  cardId: string;
  traceId: string;
  tier: number;
  cost: number;
  basePlays: number;
  minOrdinal: number;
  boxes: number[];
  // Scalar percentages belong to attempts paid before per-wave tuning.
  enemyHp?: number;
  enemyAtk?: number;
  waves?: { hp: number; atk: number }[];
  nonTraceBoxItem?: string;
  nonTraceBoxQty?: number;
}
export interface TargetedPlay { ref_id: string; log_id: number; inst_id: 0; owner: 0 }
export interface TargetedSearchDay {
  day: number;
  plays: TargetedPlay[];
  pinnedTarget?: string;
  usedRetries: string[];
  extraPlays: string[];
  resetTarget: string;
  lastAction: { kind: "Retry" | "Reset"; refId: string; logId: number } | null;
}
const searchIdPattern = /^local_search_card_\d{3}$/;
export function isTargetedSearchId(id: unknown): id is string {
  return typeof id === "string" && searchIdPattern.test(id);
}

function traceId(cardId: string) {
  return cardId === "005" ? "local_gerard_trace" : cardId === "006" ? "local_sylvester_trace" : "local_library_trace_" + cardId;
}

export function hunterSearchTerms(cardId: string): TargetedSearchTerms | undefined {
  if (!huntable.has(cardId)) return undefined;
  const card = starterReference.find(row => row.base.id === cardId && !row.base.is_main && !row.base.is_source);
  if (!card) return undefined;
  const tier = referenceRecruitRank(cardId);
  const order = traceRemainderOrder[tier - 1];
  if (!order || !card.stat.some(row => row.awk_step === 0 && row.rank === tier)) return undefined;
  const total = model.traceOverrides[cardId] ?? model.tracesPerWin[tier - 1], base = Math.floor(total / TARGETED_SEARCH_WAVES);
  const remainder = order.slice(0, total % TARGETED_SEARCH_WAVES);
  return { cardId, traceId: traceId(cardId), tier, cost: model.capsuleCost[tier - 1],
    basePlays: model.basePlaysPerDay[tier - 1], minOrdinal: model.permitClearedStageOrdinal[tier - 1],
    boxes: Array.from({ length: TARGETED_SEARCH_WAVES }, (_, wave) => base + Number(remainder.includes(wave))),
    waves: model.waveHpPercent[tier - 1].map((hp, i) => ({hp, atk: model.waveAtkPercent[tier - 1][i]})),
    nonTraceBoxItem: model.nonTraceBoxItem, nonTraceBoxQty: 1 };
}

// The photographed Mary clear is a mixed result. Alternate it with the ordinary
// trace payout on successive completed entries that day; the cadence is revival tuning.
export function captureTargetedTerms(terms: TargetedSearchTerms, day: TargetedSearchDay) {
  const alternative = model.alternateBoxes[terms.cardId];
  const completed = day.plays.filter(play => play.ref_id === "local_search_card_" + terms.cardId).length;
  return alternative && completed % 2 === 1
    ? {...terms, boxes: [...alternative.traces], nonTraceBoxQty: alternative.materialQuantity, day: day.day}
    : {...terms, day: day.day};
}

export function targetedSearchTerms(refId: unknown) {
  return isTargetedSearchId(refId) ? hunterSearchTerms(refId.slice(-3)) : undefined;
}

export function targetedTraceDefinition(id: string) {
  if (!id) return undefined;
  const cardId = id === "local_gerard_trace" ? "005" : id === "local_sylvester_trace" ? "006" :
    /^local_library_trace_\d{3}$/.test(id) ? id.slice(-3) : "";
  const terms = hunterSearchTerms(cardId);
  return terms ? { cardId, birthRank: terms.tier, collect_qty: historicalTraceQuantity(cardId) ?? model.requiredTraces[terms.tier - 1] } : undefined;
}

export function targetedSearchReferences(active?: {ref_id: string; stage_id: string} | null) {
  return starterReference.flatMap(card => {
    const terms = hunterSearchTerms(card.base.id);
    if (!terms) return [];
    return [{ type: 1, serial: 1000 + Number(terms.cardId), id: "local_search_card_" + terms.cardId,
      target_card_id: terms.cardId, target_stage_id: active?.ref_id === "local_search_card_" + terms.cardId ? active.stage_id : TARGETED_SEARCH_TIERS[terms.tier - 1],
      max_join_cnt: 1, max_play_cnt: terms.basePlays, max_retry_cnt: 1, period: 86_400, cost: terms.cost }];
  });
}

const expeditionDrops = new Set(Object.values(economy.expeditionStageDrops).flat());

export function targetedSearchTraceReferences() {
  const packs = new Set((process.env.BLUSTONE_PACKAGE_NAMES ?? "").split(","));
  return targetedSearchReferences().map(ref => {
    const id = traceId(ref.target_card_id);
    const definition = targetedTraceDefinition(id)!;
    const name = starterReference.find(row => row.base.id === ref.target_card_id)!.base.name;
    const art = artwork.hunters[ref.target_card_id];
    const thumbnail = hunterTraceSprite(ref.target_card_id, packs) ||
      (packs.has("C" + ref.target_card_id + "_Q.jet") && art?.portrait?.[1]) ||
      artwork.localPresentation.neutralEpisodeRewardTile.sprite[0];
    return { id, name: name + " Traces", desc: expeditionDrops.has(id) ? "Earn traces in Hunter Search and Expedition." : "Earn traces in Hunter Search.", rank: definition.birthRank,
      use_type: 3, effect: definition.cardId, sell_price: 0, collect_qty: definition.collect_qty,
      thumbnail_id: thumbnail };
  });
}

export function targetedStageUnlocked(game: LocalGameState, terms: TargetedSearchTerms) {
  const cleared = new Set(game.cleared_stage_ids.filter(id => publishedCampaignStages.has(id)));
  for (const id of publishedCampaignStages) {
    if ((game.stage_achievements[id]?.length ?? game.stage_stars[id] ?? 0) > 0) cleared.add(id);
  }
  return cleared.size >= terms.minOrdinal;
}

function bounded(value: unknown, minimum: number, maximum: number) {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= minimum && value <= maximum;
}

export function validCapturedTargetedTerms(capture: TargetedSearchTerms, refId: string) {
  if (!capture || !isTargetedSearchId(refId) || !/^\d{3}$/.test(capture.cardId) ||
      refId !== "local_search_card_" + capture.cardId || traceId(capture.cardId) !== capture.traceId) return false;
  // Capture the quote at Begin. A later model revision cannot change an
  // already-paid attempt or make its receipt lose admission on reload.
  return bounded(capture.tier, 1, 4) && bounded(capture.cost, 1, 1000) &&
    bounded(capture.basePlays, 1, 100) && bounded(capture.minOrdinal, 1, 10_000) &&
    (capture.waves === undefined ? capture.nonTraceBoxItem === undefined && capture.nonTraceBoxQty === undefined &&
      bounded(capture.enemyHp, 1, 20_000) && bounded(capture.enemyAtk, 1, 20_000) :
      Array.isArray(capture.waves) && capture.waves.length === TARGETED_SEARCH_WAVES &&
      capture.waves.every(row => row && bounded(row.hp, 1, 20_000) && bounded(row.atk, 1, 20_000)) &&
      capture.nonTraceBoxItem === "local_metron_fragment" && bounded(capture.nonTraceBoxQty, 1, 500)) &&
    Array.isArray(capture.boxes) && capture.boxes.length === TARGETED_SEARCH_WAVES &&
    capture.boxes.every(box => bounded(box, 0, 500)) && capture.boxes.some(box => box > 0);
}

export function targetedUtcDay(now: number) { return Math.floor(now / 86_400_000); }

export function targetedDay(previous: TargetedSearchDay | undefined, now: number): TargetedSearchDay {
  const day = targetedUtcDay(now);
  if (previous && previous.day >= day) return previous;
  return { day, plays: [], usedRetries: [], extraPlays: [], resetTarget: "", lastAction: null };
}

export function targetedUsedPlays(day: TargetedSearchDay, refId: string) {
  return day.plays.filter(row => row.ref_id === refId).length - Number(day.extraPlays.includes(refId));
}

export function validTargetedSearchDay(day: TargetedSearchDay, nextLog: number) {
  return !!day && Number.isSafeInteger(day.day) && day.day >= 0 && Array.isArray(day.plays) &&
    (day.pinnedTarget === undefined || isTargetedSearchId(day.pinnedTarget)) &&
    day.plays.every(row => row && isTargetedSearchId(row.ref_id) &&
      (day.pinnedTarget === undefined || row.ref_id === day.pinnedTarget) && Number.isSafeInteger(row.log_id) &&
      row.log_id > 0 && row.log_id < nextLog && row.inst_id === 0 && row.owner === 0) &&
    new Set(day.plays.map(row => row.log_id)).size === day.plays.length &&
    Array.isArray(day.usedRetries) && day.usedRetries.every(isTargetedSearchId) &&
    new Set(day.usedRetries).size === day.usedRetries.length &&
    Array.isArray(day.extraPlays) && day.extraPlays.every(id => day.usedRetries.includes(id)) &&
    new Set(day.extraPlays).size === day.extraPlays.length &&
    (day.resetTarget === "" || isTargetedSearchId(day.resetTarget)) &&
    (day.lastAction === null || !!day.lastAction && ["Retry", "Reset"].includes(day.lastAction.kind) &&
      isTargetedSearchId(day.lastAction.refId) && Number.isSafeInteger(day.lastAction.logId) &&
      day.lastAction.logId > 0 && day.lastAction.logId < nextLog);
}
