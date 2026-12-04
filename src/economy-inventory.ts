import type { LocalGameState } from "./game.js";
import { exactItemIdentity, wireItemInstance } from "./inventory-item-sync.js";

/** Only call on a detached transaction. The native callback adds a delta. */
export function addEconomyItem(game:LocalGameState, refId:string, quantity:number) {
  if (!refId || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 0x7fffffff)
    throw new RangeError("Invalid inventory grant");
  const occupied = new Set<string>();
  let next = game.next_item_inst_id;
  for (const item of game.items) {
    const id = exactItemIdentity(item.inst_id);
    if (occupied.has(id)) throw new Error("Duplicate owned item identity");
    occupied.add(id);
    if (Number.isSafeInteger(Number(id))) next = Math.max(next, Number(id) + 1);
  }
  let row = game.items.find(item => item.ref_id === refId && item.lock === 0);
  if (!row) {
    if (!Number.isSafeInteger(next) || next < 1 || next >= Number.MAX_SAFE_INTEGER) throw new RangeError("Inventory full");
    row = {inst_id:next,ref_id:refId,qty:0,lock:0};
    game.items.push(row);
    game.next_item_inst_id = next + 1;
  }
  if (!Number.isInteger(row.qty) || row.qty < 0 || row.qty > 0xffffffff - quantity) throw new RangeError("Item stack full");
  row.qty += quantity;
  return {inst_id:wireItemInstance(row).inst_id,ref_id:refId,added:quantity};
}

export function normalizeEconomyCounters(raw:unknown):Record<string,number> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw) || Object.getPrototypeOf(raw) !== Object.prototype)
    throw new Error("Invalid saved economy counters");
  const result:Record<string,number> = {};
  for (const [key,value] of Object.entries(raw)) {
    if (!key || key.length > 160 || key in Object.prototype || !Number.isSafeInteger(value) || value < 0)
      throw new Error("Invalid saved economy counter");
    result[key] = value;
  }
  return result;
}
