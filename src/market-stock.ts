import { readFileSync } from "node:fs";
import { cardInstance, referenceRecruitRank, starterReference } from "./bootstrap.js";
import { CARD_INSTANCE_LIMIT } from "./card-instance-namespace.js";
import { hunterCapacity } from "./dorm-expansion.js";
import { addEconomyItem } from "./economy-inventory.js";
import { mergeCardBook, regenerateResources, type LocalGameState } from "./game.js";
import { hunterRegistrationTime } from "./hunter-registration.js";
import { wireItemInstance } from "./inventory-item-sync.js";
import { repositoryPath } from "./paths.js";
import { planResourcePurchase } from "./resource-purchase.js";
import { normalizeFuelShop, settleFuelShop } from "./shop-fuel.js";
import { historicalTraceQuantity } from "./trace-threshold-evidence.js";

const dayMs = 86_400_000;
const u32 = 0xffff_ffff;
const i32 = 0x7fff_ffff;
const serialStride = 64;
const authFields = ["app_code", "app_ver", "market", "pvid", "otp"];
const resourcePolicy = { mode: "archive-2018-base-only", apDailyLimit: 3, bpDailyLimit: 3 } as const;
const fallbackThumbnail = "IT_RANBOX";

type Currency = "RP1" | "FC1" | "FMD1" | "EM02" | "LCOIN" | "HMEDAL";
type Counter = "perIssuance" | "perUtcDay" | "perUtcWeek" | "perUtcMonth";
interface Art { id: string; pack: string; animation?: string }
interface Product {
  name: string;
  kind: "item" | "card" | "resource" | "coupon" | "trace";
  naturalRank?: number;
  hunterId?: string;
  thumbnail: Art | null;
  dedicatedThumbnail?: Art | null;
  fallbackThumbnail?: Art;
  refMetadata?: { rank?: number; use_type?: number; effect?: string; sell_price?: number; collect_qty?: number };
}
interface Offer {
  sku: string;
  itemId: string;
  quantity: number;
  price: number;
  pages: string[];
  limits: Record<Counter, number | null>;
  sharedLimitId?: string;
  currencyMode?: "free-only";
}
interface Shop {
  id: string;
  wireType: number;
  currency: { id: Currency; kind: "inventory" | "wallet" };
  rotation: { intervalSeconds: number; pages: string[] };
  refresh: { priceManda: number | null; maxPerUtcDay: number };
  offers: Offer[];
}
interface Catalogue {
  schema: 1;
  items: Record<string, Product>;
  currencies: Record<Currency, { name: string; thumbnail: Art | null }>;
  sharedLimits: Record<string, { perUtcDay: number; includesStandalone?: string[] }>;
  shops: Shop[];
}

const walletPriceType: Record<Currency, number> = { FMD1: 1, RP1: 2, FC1: 3, EM02: 4, HMEDAL: 5, LCOIN: 6 };
const catalogue: Catalogue = JSON.parse(readFileSync(repositoryPath("resources/reference/balance/market-stock.json"), "utf8"));
if (catalogue.schema !== 1 || catalogue.shops.length !== 6 || new Set(catalogue.shops.map(shop => shop.id)).size !== 6 ||
    catalogue.shops.some(shop => !Object.hasOwn(walletPriceType, shop.currency.id) ||
      shop.offers.length >= serialStride / 2 || ![0, 43_200, 86_400].includes(shop.rotation.intervalSeconds) ||
      shop.rotation.pages.length !== (shop.rotation.intervalSeconds ? 2 : 1) ||
      new Set(shop.offers.map(offer => offer.sku)).size !== shop.offers.length ||
      new Set(shop.offers.map(offer => offer.itemId)).size !== shop.offers.length ||
      shop.offers.some(offer => !Object.hasOwn(catalogue.items, offer.itemId) || !positive(offer.price) ||
        !positive(offer.quantity) || !offer.pages.length || offer.pages.some(page => !shop.rotation.pages.includes(page)) ||
        Object.values(offer.limits).some(limit => limit !== null && !positive(limit)) ||
        offer.sharedLimitId && !Object.hasOwn(catalogue.sharedLimits, offer.sharedLimitId)))) {
  throw new Error("Invalid Market stock catalogue");
}

function positive(value: number) {
  return Number.isSafeInteger(value) && value > 0 && value <= i32;
}

function unsigned(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 && value <= u32;
}

function formNumber(value: unknown) {
  return typeof value === "string" && /^(0|[1-9]\d{0,9})$/.test(value) ? Number(value) :
    typeof value === "number" ? value : NaN;
}

function matchesForm(payload: Record<string, unknown>, fields: string[]) {
  return fields.every(field => Object.hasOwn(payload, field)) &&
    Object.keys(payload).every(field => fields.includes(field) || authFields.includes(field));
}

function marketTime(game: LocalGameState, now: number) {
  if (!Number.isSafeInteger(now) || now < 0 || now > (u32 - 86_400) * 1000) throw new RangeError("Invalid Market clock");
  const watermark = game.economy_counters?.["market:clock"] ?? 0;
  if (!Number.isSafeInteger(watermark) || watermark < 0 || watermark > (u32 - 86_400) * 1000)
    throw new RangeError("Invalid saved Market clock");
  return Math.max(now, watermark);
}

function midnightDay(now: number) { return Math.floor(now / dayMs); }
function mondayWeek(now: number) { return Math.floor((midnightDay(now) + 3) / 7); }
function calendarMonth(now: number) {
  const date = new Date(now);
  return date.getUTCFullYear() * 12 + date.getUTCMonth();
}

function counterValue(counters: Record<string, number>, key: string, bucket: number) {
  return counters[key + ":bucket"] === bucket ? counters[key + ":count"] ?? 0 : 0;
}

function increment(counters: Record<string, number>, key: string, bucket: number) {
  const count = counterValue(counters, key, bucket);
  counters[key + ":bucket"] = bucket;
  counters[key + ":count"] = count + 1;
}

function shopWindow(shop: Shop, counters: Record<string, number>, now: number) {
  const interval = shop.rotation.intervalSeconds;
  if (!interval) return { slot: 0, deadline: 0, page: shop.rotation.pages[0], reset: false };
  const slot = Math.floor(now / (interval * 1000));
  const reset = counters["market:reset-shop:" + shop.id] === slot + 1;
  return { slot, deadline: (slot + 1) * interval, page: shop.rotation.pages[(slot + Number(reset)) % 2], reset };
}

function periodBuckets(window: ReturnType<typeof shopWindow>, now: number): Record<Counter, number> {
  return {
    perIssuance: window.slot * 2 + Number(window.reset), perUtcDay: midnightDay(now),
    perUtcWeek: mondayWeek(now), perUtcMonth: calendarMonth(now),
  };
}

function shopPeriodKey(shop: Shop, offer: Offer, period: Counter) {
  return "market:lot:" + shop.id + ":" + offer.sku + ":" + period;
}

function standaloneRefills(game: LocalGameState, itemId: string, now: number) {
  const counter = normalizeFuelShop(itemId === "local_ap" ? game.fuel_shop : game.bp_shop);
  settleFuelShop(counter, now);
  return counter.gold + counter.manda + (counter.coupon ?? 0);
}

function exhausted(shop: Shop, offer: Offer, game: LocalGameState, buckets: Record<Counter, number>, now: number) {
  const counters = game.economy_counters ?? {};
  for (const period of Object.keys(offer.limits) as Counter[]) {
    const limit = offer.limits[period];
    if (limit !== null && counterValue(counters, shopPeriodKey(shop, offer, period), buckets[period]) >= limit) return true;
  }
  const shared = offer.sharedLimitId ? catalogue.sharedLimits[offer.sharedLimitId] : undefined;
  if (!shared) return false;
  return shared.includesStandalone ? standaloneRefills(game, offer.itemId, now) >= shared.perUtcDay :
    counterValue(counters, "market:shared:" + offer.sharedLimitId, buckets.perUtcDay) >= shared.perUtcDay;
}

function recordPurchase(shop: Shop, offer: Offer, game: LocalGameState, window: ReturnType<typeof shopWindow>, now: number) {
  const counters = game.economy_counters ??= {};
  const buckets = periodBuckets(window, now);
  for (const period of Object.keys(offer.limits) as Counter[]) {
    if (offer.limits[period] !== null) increment(counters, shopPeriodKey(shop, offer, period), buckets[period]);
  }
  if (offer.sharedLimitId && !catalogue.sharedLimits[offer.sharedLimitId].includesStandalone) {
    increment(counters, "market:shared:" + offer.sharedLimitId, buckets.perUtcDay);
  }
  if (!shop.rotation.intervalSeconds) {
    const key = "market:serial:" + shop.id + ":" + offer.sku;
    counters[key] = (counters[key] ?? 0) + 1;
  }
  counters["market:clock"] = now;
}

function servedThumbnail(item: Product) {
  const enabled = new Set((process.env.BLUSTONE_PACKAGE_NAMES ?? "").split(","));
  const candidates = [item.dedicatedThumbnail, item.thumbnail, item.fallbackThumbnail];
  return candidates.find(candidate => candidate && enabled.has(candidate.pack))?.id ?? fallbackThumbnail;
}

function traceDefinition(id: string, item: Product) {
  const card = starterReference.find(reference => reference.base.id === item.hunterId && reference.base.is_main === 0 && reference.base.is_source === 0);
  if (!card) return undefined;
  const natural = referenceRecruitRank(card.base.id);
  const ranks = card.stat.filter(stat => stat.awk_step === 0);
  const rank = ranks.some(stat => stat.rank === natural) ? natural : ranks[0]?.rank;
  if (!rank) return undefined;
  return { itemId: id, cardId: card.base.id, birthRank: rank,
    collect_qty: historicalTraceQuantity(card.base.id) ?? 10 * 2 ** rank };
}

export function marketTraceDefinition(id: string) {
  const item = catalogue.items[id];
  return item?.kind === "trace" ? traceDefinition(id, item) : undefined;
}

export function marketTrainerDefinitions() {
  return Object.entries(catalogue.items).flatMap(([id, item]) =>
    item.kind === "card" ? [{ id, name: item.name, rank: item.naturalRank!, animation: item.thumbnail?.animation }] : []);
}

export function marketTraceSources() {
  return catalogue.shops.flatMap(shop => shop.offers.flatMap(offer => {
    const item = catalogue.items[offer.itemId];
    if (item.kind !== "trace" || !traceDefinition(offer.itemId, item) || !item.thumbnail?.animation) return [];
    if (!(process.env.BLUSTONE_PACKAGE_NAMES ?? "").split(",").includes(item.thumbnail.pack)) return [];
    return [{ item_id: offer.itemId, order: 1, type: 2, source_id: shop.id, thumb_id: item.thumbnail.animation }];
  }));
}

export function marketItemReferences() {
  const rows = Object.entries(catalogue.items).flatMap(([id, item]) => {
    if (item.kind === "card") return [];
    const trace = item.kind === "trace" ? traceDefinition(id, item) : undefined;
    return [{ id, name: item.name, desc: trace ? `Collect ${trace.collect_qty} traces to recruit this Hunter.` : "", thumbnail_id: servedThumbnail(item),
      rank: trace?.birthRank ?? item.refMetadata?.rank ?? (id === "914" ? 4 : 1),
      use_type: item.refMetadata?.use_type ?? 0, effect: item.refMetadata?.effect ?? "",
      collect_qty: trace?.collect_qty ?? item.refMetadata?.collect_qty ?? 0, sell_price: item.refMetadata?.sell_price ?? 0 }];
  });
  for (const [id, currency] of Object.entries(catalogue.currencies)) {
    rows.push({ id, name: currency.name, desc: "", rank: 1,
      thumbnail_id: servedThumbnail({ name: currency.name, kind: "item", thumbnail: currency.thumbnail }),
      use_type: 0, effect: "", collect_qty: 0, sell_price: 0 });
  }
  return rows;
}

function trainerRank(offer: Offer) {
  const item = catalogue.items[offer.itemId];
  const reference = starterReference.find(row => row.base.id === offer.itemId && row.base.is_main === 0);
  return reference?.stat.some(row => row.awk_step === 0 && row.rank === item.naturalRank) ? item.naturalRank : undefined;
}

function canDisplay(offer: Offer) {
  const item = catalogue.items[offer.itemId];
  return item.kind !== "card" || trainerRank(offer) !== undefined;
}

function stockFor(shop: Shop, game: LocalGameState, now: number) {
  const counters = game.economy_counters ?? {};
  const window = shopWindow(shop, counters, now);
  const buckets = periodBuckets(window, now);
  const resetUsed = counters["market:paid-reset-day"] === buckets.perUtcDay + 1;
  const item_list = shop.offers.flatMap((offer, index) => {
    if (!offer.pages.includes(window.page) || !canDisplay(offer)) return [];
    const staticSequence = counters["market:serial:" + shop.id + ":" + offer.sku] ?? 0;
    const issuance = shop.rotation.intervalSeconds ? buckets.perIssuance : staticSequence;
    const serial = issuance * serialStride + index + 1;
    const item = catalogue.items[offer.itemId];
    const unavailableTrace = item.kind === "trace" && !traceDefinition(offer.itemId, item);
    return [{ serial, item_id: offer.itemId, price: offer.price, qty: offer.quantity,
      sold_out: !positive(serial) || unavailableTrace || exhausted(shop, offer, game, buckets, now),
      product_type: item.kind === "card" ? 1 : 0, res_id: "" }];
  });
  return { shop_id: shop.id, refresh_datetime: window.deadline,
    // The native reset guard treats zero max as unlimited. Publish a consumed
    // reset slot for disabled shelves and both tabs after the shared reset.
    reset_cnt: !shop.refresh.maxPerUtcDay || resetUsed ? 1 : 0, item_list };
}

export function marketReference() {
  return {
    list: catalogue.shops.map(shop => ({ id: shop.id, type: shop.wireType, price_type: walletPriceType[shop.currency.id],
      npc_id: "", refresh_interval: shop.rotation.intervalSeconds, max_reset_cnt: 1 })),
    reset_price: catalogue.shops.flatMap(shop =>
      shop.refresh.priceManda === null ? [] : [{ shop_id: shop.id, price: shop.refresh.priceManda }]),
  };
}

export function marketStock(game: LocalGameState, now: number) {
  const time = marketTime(game, now);
  return { list: catalogue.shops.map(shop => stockFor(shop, game, time)) };
}

function debitManda(game: LocalGameState, price: number, freeOnly: boolean) {
  if (!unsigned(game.gacha_free_qty) || !unsigned(game.gacha_iap_qty) ||
      game.gacha_free_qty + (freeOnly ? 0 : game.gacha_iap_qty) < price) throw new Error("Insufficient Market Manda");
  const spendFree = Math.min(game.gacha_free_qty, price);
  game.gacha_free_qty -= spendFree;
  game.gacha_iap_qty -= price - spendFree;
  return { iap: { iap_qty: game.gacha_iap_qty, free_iap_qty: game.gacha_free_qty } };
}

function debitCurrency(game: LocalGameState, shop: Shop, offer: Offer) {
  const { price } = offer;
  const { id } = shop.currency;
  if (id === "FMD1") return { user: debitManda(game, price, offer.currencyMode === "free-only"), item: [] };
  if (id === "RP1" || id === "FC1") {
    const wallet = id === "RP1" ? "gold" : "honor";
    const prev = game[wallet];
    if (!unsigned(prev) || prev < price) throw new Error("Insufficient Market balance");
    game[wallet] -= price;
    return { user: { [wallet]: { prev, cur: game[wallet] } }, item: [] };
  }
  const [owned, duplicate] = game.items.filter(row => row.ref_id === id);
  if (duplicate || !owned || owned.lock !== 0 || !unsigned(owned.qty) || owned.qty < price)
    throw new Error("Insufficient unambiguous Market inventory currency");
  const wire = wireItemInstance(owned);
  if (game.items.filter(row => String(row.inst_id) === String(owned.inst_id)).length !== 1)
    throw new Error("Ambiguous Market inventory instance identity");
  owned.qty -= price;
  return { user: {}, item: [{ inst_id: wire.inst_id, qty: price }] };
}

function awardCard(game: LocalGameState, offer: Offer, now: number) {
  const rank = trainerRank(offer);
  const owned = [...game.starter_cards, ...game.recruited_cards];
  if (!rank || owned.length + offer.quantity > hunterCapacity(game)) throw new Error("Unavailable Market card or capacity");
  const next = Math.max(game.next_card_inst_id, ...owned.map(row => row.inst_id + 1));
  const end = next + offer.quantity;
  if (!Number.isSafeInteger(next) || next < 1 || !Number.isSafeInteger(end) || end > CARD_INSTANCE_LIMIT) {
    throw new Error("Market card instance capacity exceeded");
  }
  const regdate = hunterRegistrationTime(now);
  const cards = Array.from({ length: offer.quantity }, (_, index) =>
    ({ ...cardInstance(next + index, offer.itemId, rank), regdate, lock: 0 }));
  game.recruited_cards.push(...cards);
  game.card_book = mergeCardBook(game.card_book, cards);
  game.next_card_inst_id = end;
  return cards;
}

function resourceOffer(game: LocalGameState, offer: Offer, now: number) {
  regenerateResources(game, now, false);
  const plan = planResourcePurchase({ target_ref_id: offer.itemId, price_type: 2, item_inst_id: 0, qty: 1 },
    game, resourcePolicy, now);
  if (plan.amount - game[plan.resource] !== offer.quantity || game.gold - plan.gold !== offer.price)
    throw new Error("Market refill does not match the canonical resource shop terms");
  game[plan.resource] = plan.amount;
  game.gold = plan.gold;
  game[plan.shopKey] = plan.counter;
  return plan.receipt.user;
}

/** Apply an authorized offer to a detached game. The caller persists that
 * transaction and publishes the receipt after commit. Rejections leave even
 * the supplied detached game unchanged. */
export function transactMarket(route: string, payload: Record<string, unknown>, game: LocalGameState, now: number) {
  let time: number;
  try { time = marketTime(game, now); } catch { return undefined; }
  const shop = catalogue.shops.find(row => row.id === payload.shop_id);
  if (!shop) return undefined;
  if (route === "/shop/Refresh" && matchesForm(payload, ["shop_id"])) return stockFor(shop, game, time);
  const planned = structuredClone(game);
  try {
    if (route === "/shop/Reset" && matchesForm(payload, ["shop_id", "price"])) {
      const price = shop.refresh.priceManda;
      const day = midnightDay(time);
      const prior = game.economy_counters ?? {};
      if (price === null || formNumber(payload.price) !== price || prior["market:paid-reset-day"] === day + 1) return undefined;
      const user = debitManda(planned, price, false);
      const counters = planned.economy_counters ??= {};
      counters["market:paid-reset-day"] = day + 1;
      counters["market:reset-shop:" + shop.id] = shopWindow(shop, prior, time).slot + 1;
      counters["market:clock"] = time;
      const stock = stockFor(shop, planned, time);
      Object.assign(game, planned);
      return { ...stock, user };
    }
    if (route !== "/shop/BuyItem" || !matchesForm(payload, ["shop_id", "serial", "item_id", "price", "cnt"]) ||
        formNumber(payload.cnt) !== 1) return undefined;
    const view = stockFor(shop, game, time);
    const serial = formNumber(payload.serial);
    const selected = view.item_list.find(row => row.serial === serial && row.item_id === payload.item_id &&
      row.price === formNumber(payload.price) && !row.sold_out);
    const offer = shop.offers.find(row => row.itemId === selected?.item_id);
    if (!selected || !offer) return undefined;
    const product = catalogue.items[offer.itemId];
    const debit = product.kind === "resource" ? { user: resourceOffer(planned, offer, time), item: [] } :
      debitCurrency(planned, shop, offer);
    const add_result = product.kind === "resource" ? {} : product.kind === "card" ?
      { card: awardCard(planned, offer, time) } : { item: [addEconomyItem(planned, offer.itemId, offer.quantity)] };
    recordPurchase(shop, offer, planned, shopWindow(shop, game.economy_counters ?? {}, time), time);
    Object.assign(game, planned);
    return { shop_id: shop.id, serial, user: debit.user, consume_result: { item: debit.item }, add_result };
  } catch {
    return undefined;
  }
}
