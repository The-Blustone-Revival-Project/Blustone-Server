import type { LocalGameState } from "./game.js";
import { exactItemIdentity, wireItemInstance } from "./inventory-item-sync.js";
import { AKASHA_TRACE_ID, LOCAL_AKASHA_TRACE_EXCHANGE, LOCAL_RIKO_TRACE_EXCHANGE, MOWGLI_TRACE_ID, RIKO_TRACE_ID } from "./hunter-traces.js";
import { revivalBalanceEnabled } from "./revival-balance.js";

const shopId = "local_mowgli_fight_chip";
const interval = 86_400;
const maxUint32 = 0xffff_ffff;

export const fightChipMarketReference = () => ({
  list: [{ id: shopId, type: 2, price_type: 3, npc_id: "", refresh_interval: interval, max_reset_cnt: 0 }],
  reset_price: [],
});

// Source cells load animations; the item tile uses the matching sprite.
export const fightChipMarketTraces = Object.freeze([
  Object.freeze({itemId: MOWGLI_TRACE_ID, sprite: "C002_THN", animation: "C002_TH", hunter: "Mowgli", price: 75, qty: 2}),
  ...(LOCAL_RIKO_TRACE_EXCHANGE ? [
    Object.freeze({itemId: RIKO_TRACE_ID, sprite: "C024_THN", animation: "C024_TH", hunter: "Riko", price: 75, qty: 2}),
  ] : []),
  ...(LOCAL_AKASHA_TRACE_EXCHANGE ? [
    Object.freeze({itemId: AKASHA_TRACE_ID, sprite: "C008_THN", animation: "C008_TH", hunter: "Akasha", ...(revivalBalanceEnabled ? {price: 375, qty: 5} : {price: 300, qty: 4})}),
  ] : []),
]);

export const fightChipMarketTraceSources = () => fightChipMarketTraces.map(trace => ({
  item_id: trace.itemId, order: 1, type: 2, source_id: shopId, thumb_id: trace.animation,
}));

export function fightChipMarketStock(game: LocalGameState, now: number) {
  const serial = Math.floor(now / 1000 / interval);
  const trace = fightChipMarketTraces[serial % fightChipMarketTraces.length];
  return {
    shop_id: shopId,
    refresh_datetime: (serial + 1) * interval,
    reset_cnt: 0,
    item_list: [{
      serial, item_id: trace.itemId, price: trace.price, qty: trace.qty,
      sold_out: (game.fight_chip_market_serial ?? -1) >= serial,
      product_type: 0, res_id: "",
    }],
  };
}

export function buyFightChipOffer(game: LocalGameState, payload: Record<string, unknown>, now: number, persist: () => void) {
  const [offer] = fightChipMarketStock(game, now).item_list;
  const {price, qty: quantity} = offer;
  if (payload.shop_id !== shopId || payload.item_id !== offer.item_id ||
      payload.serial !== String(offer.serial) || payload.price !== String(price) || payload.cnt !== "1" ||
      offer.sold_out || !Number.isSafeInteger(game.honor) || game.honor < price || game.honor > maxUint32)
    return undefined;

  const stacks = game.items.filter(item => item.ref_id === offer.item_id);
  const [existing] = stacks;
  if (stacks.length > 1 || (existing && (existing.lock !== 0 || !Number.isSafeInteger(existing.qty) ||
      existing.qty < 0 || existing.qty > maxUint32 - quantity))) return undefined;

  let next = game.next_item_inst_id;
  const ids = new Set<string>();
  for (const item of game.items) {
    const id = exactItemIdentity(item.inst_id);
    if (ids.has(id)) return undefined;
    ids.add(id);
    const numeric = Number(id);
    if (!existing && Number.isSafeInteger(numeric) && numeric < Number.MAX_SAFE_INTEGER)
      next = Math.max(next, numeric + 1);
  }
  if (!existing && (!Number.isSafeInteger(next) || next < 1 || next >= Number.MAX_SAFE_INTEGER)) return undefined;

  const item = existing ?? { inst_id: next, ref_id: offer.item_id, qty: 0, lock: 0 };
  const receipt = {
    shop_id: shopId, serial: offer.serial, user: { honor: { cur: game.honor - price } },
    add_result: { item: [{ inst_id: wireItemInstance(item).inst_id, ref_id: item.ref_id, added: quantity }] },
  };
  const previous = { honor: game.honor, next: game.next_item_inst_id, serial: game.fight_chip_market_serial, qty: item.qty };
  game.honor -= price;
  game.fight_chip_market_serial = offer.serial;
  item.qty += quantity;
  if (!existing) {
    game.items.push(item);
    game.next_item_inst_id = next + 1;
  }
  try {
    persist();
  } catch (error) {
    game.honor = previous.honor;
    game.next_item_inst_id = previous.next;
    if (previous.serial === undefined) delete game.fight_chip_market_serial;
    else game.fight_chip_market_serial = previous.serial;
    if (existing) item.qty = previous.qty;
    else game.items.pop();
    throw error;
  }
  return receipt;
}
