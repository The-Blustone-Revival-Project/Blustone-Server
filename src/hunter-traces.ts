import { CARD_REFERENCE_PROFILE, starterReference, starterStages } from "./bootstrap.js";
import { fuelItemReference } from "./shop-fuel.js";
import { SEARCH_CAPSULE_ID, searchCapsuleReference } from "./search-capsules.js";
import { ARENA_HONOR_DISPLAY_REFERENCE } from "./arena-honor-reference.js";
import {historicalTraceQuantity} from "./trace-threshold-evidence.js";

/** Import-time opt-in only. Historical threshold evidence does not recover
 * original trace item IDs, drops or final-version economic authority. */
export const TRACE_THRESHOLD_PROFILE=process.env.BLUSTONE_TRACE_THRESHOLD_PROFILE??"local-fixture";
if(!["local-fixture","archive-images-2017-2018"].includes(TRACE_THRESHOLD_PROFILE))
  throw new TypeError("Unknown trace threshold profile");
/** Native use_type3 binds item.effect (Hunter ID) to CardInfo's trace item ID.
 * These IDs remain LOCAL. Default20/10 is the existing revival fixture;
 * opt-in40/20 projects exact historical named image observations. No grant or
 * drop rate is inferred. Freeze both levels so all consumers share one policy.
 * Evidence: docs/trace-threshold-image-projection-2026-10-16.md. */
export const HUNTER_TRACE_ITEMS = Object.freeze([
  Object.freeze({ id: "local_gerard_trace", cardId: "005", rank: 2, name: "Gerard Traces",
    collect_qty: TRACE_THRESHOLD_PROFILE==="archive-images-2017-2018"?historicalTraceQuantity("005")!:20 } as const),
  Object.freeze({ id: "local_sylvester_trace", cardId: "006", rank: 1, name: "Sylvester Traces",
    collect_qty: TRACE_THRESHOLD_PROFILE==="archive-images-2017-2018"?historicalTraceQuantity("006")!:10 } as const),
] as const);
export const HUNTER_TRACE_STAGE = "n_01_07";

// Reuse the published library binding only when the operator enables the
// historical threshold and explicitly opts into local Mowgli settlement.
export const MOWGLI_TRACE_ID = "local_library_trace_002";
export const LOCAL_MOWGLI_TRACE_EXCHANGE = process.env.BLUSTONE_LOCAL_MOWGLI_TRACE_EXCHANGE === "1";
if (LOCAL_MOWGLI_TRACE_EXCHANGE &&
    (CARD_REFERENCE_PROFILE !== "materials" || TRACE_THRESHOLD_PROFILE !== "archive-images-2017-2018"))
  throw new TypeError("Local Mowgli trace exchange requires materials and historical trace thresholds");

export const RIKO_TRACE_ID = "local_library_trace_024";
export const LOCAL_RIKO_TRACE_EXCHANGE = process.env.BLUSTONE_LOCAL_RIKO_TRACE_EXCHANGE === "1";
if (LOCAL_RIKO_TRACE_EXCHANGE &&
    (CARD_REFERENCE_PROFILE !== "materials" || TRACE_THRESHOLD_PROFILE !== "archive-images-2017-2018" ||
      !starterReference.some(row => row.base.id === "024" && row.base.is_main === 0 && row.stat[0]?.rank === 2)))
  throw new TypeError("Local Riko trace exchange requires the historical threshold and a published rank-2 Riko");

export const AKASHA_TRACE_ID = "local_library_trace_008";
export const LOCAL_AKASHA_TRACE_EXCHANGE = process.env.BLUSTONE_LOCAL_AKASHA_TRACE_EXCHANGE === "1";
if (LOCAL_AKASHA_TRACE_EXCHANGE &&
    (CARD_REFERENCE_PROFILE !== "materials" || TRACE_THRESHOLD_PROFILE !== "archive-images-2017-2018" ||
      !starterReference.some(row => row.base.id === "008" && row.base.is_main === 0 && row.stat[0]?.rank === 3)))
  throw new TypeError("Local Akasha trace exchange requires the historical threshold and a published rank-3 Akasha");

export function exchangeableHunterTrace(refId: string | undefined) {
  if (LOCAL_AKASHA_TRACE_EXCHANGE && refId === AKASHA_TRACE_ID)
    return { cardId: "008", collect_qty: historicalTraceQuantity("008")!, birthRank: 3 };
  if (LOCAL_RIKO_TRACE_EXCHANGE && refId === RIKO_TRACE_ID)
    return { cardId: "024", collect_qty: historicalTraceQuantity("024")!, birthRank: 2 };
  if (LOCAL_MOWGLI_TRACE_EXCHANGE && refId === MOWGLI_TRACE_ID)
    return { cardId: "002", collect_qty: historicalTraceQuantity("002")! };
  return HUNTER_TRACE_ITEMS.find((row) => row.id === refId);
}

/** Library SetRole filters CardInfo.collect_qty before building its row vector.
 * An empty role vector is dereferenced at original ELF8630b4. Item PostProcess
 * supplies collect_qty through use_type3/effect=exact Hunter reference ID.
 * Original trace item IDs remain unknown. Historical named denominators are
 * projected only with the opt-in; unresolved positive1 is exclusively
 * local navigation policy, not an earned item or a recovered exchange price.
 * Keep these out of HUNTER_TRACE_ITEMS: that list owns Search/claim semantics.
 * No acquisition link, inventory stack, drop or exchange handler is added. */
export function libraryNavigationTraceItems() {
  if (CARD_REFERENCE_PROFILE !== "materials") return [];
  const priorBindings = new Set<string>(HUNTER_TRACE_ITEMS.map((row) => row.cardId));
  return starterReference.filter((card) => !priorBindings.has(card.base.id)).map((card) => ({
    id: `local_library_trace_${card.base.id}`, name: `${card.base.name} Traces`,
    rank: Math.min(...card.stat.map((row) => row.rank)),
    use_type: 3, effect: card.base.id, collect_qty: TRACE_THRESHOLD_PROFILE==="archive-images-2017-2018"?historicalTraceQuantity(card.base.id)??1:1,
    thumbnail_id: "", sell_price: 0,
    desc: "Original trace acquisition and exchange remain unreconstructed.",
  }));
}

/** Native gold display identity; metadata is a local preview fixture.
 * No inventory stack, redemption, sale or currency grant is implied. Without
 * this row IsItemData(RP1) is false and the calendar can route gold to InitCard. */
export const GOLD_DISPLAY_REFERENCE = {
  id: "RP1", name: "Rupees", desc: "Currency used in Midgard.",
  // Original common UI binds ICON_GOLD to IT_CO; RP1's original row is unknown.
  thumbnail_id: "IT_CO", rank: 1, use_type: 0, effect: "", sell_price: 0, collect_qty: 0,
};

/** Original reward display identity (GetItemThumbList Gafa5d2), not an item
 * stack. Metadata/neutral behavior and the footer-glyph thumbnail assignment
 * are local display policy: the original VIP1 reference row is unrecovered.
 * Original ICON_VE is already served in UI_SHOP; no generated art or alias. */
export const VETERAN_EXP_DISPLAY_REFERENCE = Object.freeze({
  id: "VIP1", name: "Veteran EXP", desc: "Experience used to raise your Veteran level.",
  thumbnail_id: "ICON_VE", rank: 1, use_type: 0, effect: "", sell_price: 0, collect_qty: 0,
});

/** Opt-in thumbnail fallback for the native Episode FMD1 display ID.
 * The original metadata row is unavailable. The package shop uses IT_FMD_S
 * for free Manda; this reference does not authorize any economy operation. */
export const FREE_MANDA_DISPLAY_REFERENCE = Object.freeze({
  id: "FMD1", name: "Free Manda", desc: "", thumbnail_id: "IT_FMD_S",
  rank: 1, use_type: 0, effect: "", sell_price: 0, collect_qty: 0,
});

/** Original currency-button art with local display-only item metadata. */
export const EPISODE_SHOP_CURRENCY_DISPLAY_REFERENCES = Object.freeze([
  { id: "EM02", name: "Mirage Fragments", thumbnail_id: "UI_ITM_95" },
  { id: "LCOIN", name: "Lottery Mouse Coins", thumbnail_id: "IT_RC_S" },
].map((row) => Object.freeze({
  ...row, desc: "", rank: 1, use_type: 0, effect: "", sell_price: 0, collect_qty: 0,
})));

/** Original recruitment-control art with local display-only item metadata. */
export const EPISODE_COUPON_DISPLAY_REFERENCES = Object.freeze([
  { id: "GC10", name: "10+1 Recruitment Coupon", thumbnail_id: "IT_10FREE_S" },
  { id: "GC11", name: "4-Star Recruitment Coupon", thumbnail_id: "IT_4HQ_S" },
  { id: "GC9", name: "3-Star Selection Recruit", thumbnail_id: "IT_3SE_S" },
  { id: "GC12", name: "4-Star Selection", thumbnail_id: "IT_4SE_S" },
  { id: "GC2", name: "Recruitment Request", thumbnail_id: "IT_HQ_S" },
  { id: "GC7", name: "Recruitment Request", thumbnail_id: "IT_2HQ_S" },
  { id: "GC8", name: "Recruitment Request", thumbnail_id: "IT_3HQ_S" },
].map((row) => Object.freeze({
  ...row, desc: "", rank: 1, use_type: 0, effect: "", sell_price: 0, collect_qty: 0,
})));

export function itemReference() {
  const fuel = fuelItemReference();
  const available = HUNTER_TRACE_ITEMS.filter((item) => starterReference.some((card) => card.base.id === item.cardId));
  return { ...fuel, item: [...fuel.item, searchCapsuleReference, GOLD_DISPLAY_REFERENCE, { ...VETERAN_EXP_DISPLAY_REFERENCE }, { ...ARENA_HONOR_DISPLAY_REFERENCE }, ...available.map(({ cardId, ...item }) => ({ ...item,
    use_type: 3, sell_price: 0, thumbnail_id: "", effect: cardId,
    desc: cardId === "006" ? "Collect Sylvester traces in Hunter Search to recruit a hunter." :
      "Gerard traces. Acquisition is not available yet." })), ...libraryNavigationTraceItems()],
    // IsActivatedTrace(type3) requires actual stars on THIS source_id. No
    // uncleared-stage alias or synthetic unlock; normal UI can navigate its map.
    trace: starterStages.stage.some((stage) => stage.id === HUNTER_TRACE_STAGE) ? [...available.map((item) => ({
      item_id: item.id, order: 1, type: 3, source_id: HUNTER_TRACE_STAGE, thumb_id: "",
    })),
    // Native capsule+ opens ItemDetail(AIRSHIP_TICKET), not a shop. This
    // acquisition link names a stage whose actual victory earned a capsule.
    { item_id: SEARCH_CAPSULE_ID, order: 1, type: 3, source_id: HUNTER_TRACE_STAGE, thumb_id: "" }] : [] };
}
