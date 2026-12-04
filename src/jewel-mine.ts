import { randomInt } from "node:crypto";
import {readBalanceTable} from "./economy-data.js";
import type { LocalGameState, LocalItemInstance } from "./game.js";
import { GEM_STAT_KEYS, type GemStatKey } from "./gem-combinations.js";
import type { GemReference } from "./gem-instances.js";
import type { GemLevelPrice } from "./gem-level-prices.js";
import { polishIdentity } from "./gem-polish.js";
import type { GemSalePrice } from "./gem-sale.js";
import { gemWireRows } from "./gem-wire.js";

export const JEWEL_POLISH_MATERIAL_ID = "local_jewel_polish_material";
type JewelFamily = {id:number; name:string; stat:GemStatKey; pieces:number; wireBonus:number; abilityScale:number; artVariant:number; description:string};
type MineTerms = {freeRankWeights:number[]; premiumRankWeights:number[]; premiumPrice:number; paidDailyLimit:number;
  bundleSize:number; bonusJewels:number; guaranteedBundleRank:number};
const {families,mine}=readBalanceTable<{families:JewelFamily[];mine:MineTerms}>("jewel-mine");

export function jewelMineCombinations() {
  return families.map(family=>({
    id:family.id,count:family.pieces,rank:0,awk_step:0,
    ...Object.fromEntries(GEM_STAT_KEYS.map(stat=>[stat,stat===family.stat ? String(family.wireBonus) : "0"])),
  }));
}
const maxGold = 0x7fffffff;
const dayKey = "jewelMine:day";
const freeKey = "jewelMine:free";
const paidKey = "jewelMine:paid";
const nextIdKey = "jewelMine:nextId";
type JewelRoute = "/gem/DailyFreeGacha" | "/gem/PaidGacha";

export function jewelPolishMaterialReference() {
  return {
    id: JEWEL_POLISH_MATERIAL_ID, name: "Jewel Polishing Material", desc: "Used to polish local Jewels.",
    thumbnail_id: "UI_ITM_107", rank: 1, use_type: 0, effect: "", sell_price: 0, collect_qty: 0,
  };
}

const refId = (slot: number, family: number, rank: number) => `local_jewel_${slot}_${family}_${rank}`;

export function jewelMineReferences(): GemReference[] {
  return ([1, 2, 3] as const).flatMap(target => families.flatMap(({id:family,name,artVariant,description}) =>
    Array.from({ length: 5 }, (_, offset) => {
      const rank = offset + 1;
      return {
        id: refId(target, family, rank), name, desc:description,
        res_id: `G_${target}_00${artVariant}_R${rank}`, set_effect_id: family, target, rank,
      };
    })));
}

export function jewelMineLevelPrices(): GemLevelPrice[] {
  return Array.from({ length: 14 }, (_, index) => {
    const level = index + 2;
    return { level, price_type: 2, price: 250 * level, possibility: 100, failed_compensation: 0, add_sub_ability: 0 };
  });
}

export function jewelMineSalePrices(): GemSalePrice[] {
  return Array.from({ length: 5 }, (_, index) => Array.from({ length: 15 }, (_, offset) => {
    const rank = index + 1, level = offset + 1;
    return { rank, level, price_type: 2, price: 25 * rank * (1 + level) };
  })).flat();
}

export function jewelMineReference(route: string) {
  if (route === "/reference/GetDailyFreeGemGacha")
    return [{ price_type: 0, pool_id: 1, res_id: "G_1_001_R1", effect_id: 1, mile: 0 }];
  if (route === "/reference/GetPaidGemGacha")
    return [{ price_type: 1, pool_id: 1, res_id: "G_1_001_R3", effect_id: 1, mile: 0 }];
  return [];
}

function gemDay(time: number) {
  if (!Number.isSafeInteger(time) || time < 0 || time > 0x7fffffff * 1000)
    throw new TypeError("Unsupported Jewel Mine clock");
  return Math.floor(time / 86_400_000);
}

export function jewelMineInstance(counters: LocalGameState["economy_counters"], time: number) {
  const day = gemDay(time);
  return {
    daily_free: Number(day >= (counters?.[dayKey] ?? -1) && day !== counters?.[freeKey]),
    mileage: { mile: 0, status: [] },
  };
}

function positiveUint32(raw: unknown) {
  const number = typeof raw === "string" && /^[1-9][0-9]{0,9}$/.test(raw) ? Number(raw) : raw;
  if (typeof number !== "number" || !Number.isInteger(number) || number < 1 || number > 0xffffffff)
    throw new TypeError("Jewel Mine requires a positive native integer");
  return number;
}

function naturalWallet(value: number, max = 0xffffffff) {
  if (!Number.isInteger(value) || value < 0 || value > max) throw new TypeError("Invalid Jewel Mine wallet");
  return value;
}

function ability(ref: GemReference, level: number) {
  const effect = families.find(family=>family.id===ref.set_effect_id);
  if (!effect || ref.id !== refId(ref.target, ref.set_effect_id, ref.rank))
    throw new TypeError("Jewel requires a supported local reference");
  const main = Object.fromEntries(GEM_STAT_KEYS.map(stat => [stat, "0"]));
  main[effect.stat] = String(Number((effect.abilityScale * (ref.rank + level - 1)).toFixed(2)));
  const abilities = { level_up_failed: 0, main: { rank: ref.rank, awk_step: 0, ...main }, sub: [] };
  return { ability: JSON.stringify(abilities), abilities };
}

function rollRank(premium: boolean, roll: number) {
  const weights=premium ? mine.premiumRankWeights : mine.freeRankWeights;
  for (const [i,weight] of weights.entries()) {
    if (roll<weight) return i+1;
    roll-=weight;
  }
  throw new RangeError("Jewel Mine roll is outside its rank pool");
}

export function planJewelMine(
  game: LocalGameState, refs: readonly GemReference[], route: JewelRoute, payload: Record<string, unknown>,
  time: number, draw: (max: number) => number = randomInt,
) {
  const day = gemDay(time), counters = { ...game.economy_counters };
  if (day < (counters[dayKey] ?? -1)) throw new TypeError("Jewel Mine clock cannot reopen prior spending");
  if (day > (counters[dayKey] ?? -1)) {
    counters[dayKey] = day;
    counters[paidKey] = 0;
  }
  const premium = route === "/gem/PaidGacha";
  const count = premium ? positiveUint32(payload.repat_count) : 1;
  if (premium) {
    if (positiveUint32(payload.pool_id) !== 1 || positiveUint32(payload.price_type) !== 1 || (count !== 1 && count !== mine.bundleSize))
      throw new TypeError("Unsupported Jewel Mine premium pool, payment or batch");
    if ((counters[paidKey] ?? 0) + count > mine.paidDailyLimit) throw new TypeError("Jewel Mine paid daily limit reached");
    counters[paidKey] = (counters[paidKey] ?? 0) + count;
  } else {
    if (positiveUint32(payload.effect_id) !== 1 || counters[freeKey] === day)
      throw new TypeError("Daily Jewel Mine draw is unavailable");
    counters[freeKey] = day;
  }

  const bundle = premium && count===mine.bundleSize;
  const rewardCount=count+(bundle ? mine.bonusJewels : 0);
  const price = premium ? mine.premiumPrice * count : 0;
  const free = naturalWallet(game.gacha_free_qty), paid = naturalWallet(game.gacha_iap_qty);
  if (free + paid < price) throw new TypeError("Insufficient Manda for Jewel Mine");
  const freeSpent = Math.min(price, free);
  const iap = { gacha_free_qty: free - freeSpent, gacha_iap_qty: paid - (price - freeSpent) };
  const current = game.owned_gems ?? [];
  if (current.filter(gem => String(gem.target_inst_id) === "0").length + rewardCount > 100)
    throw new TypeError("Jewel inventory has no free slots");
  let id = counters[nextIdKey] ?? 1;
  for (const row of current) {
    const owned = Number(polishIdentity(row.inst_id));
    if (Number.isSafeInteger(owned)) id = Math.max(id, owned + 1);
  }
  if (!Number.isSafeInteger(id) || id < 1 || !Number.isSafeInteger(id + rewardCount)) throw new TypeError("Jewel allocator exhausted");
  let reachedGuarantee=false;
  const gems = Array.from({ length: rewardCount }, (_, index) => {
    const slot = draw(3) + 1, family = families[draw(families.length)].id;
    const rolledRank=rollRank(premium,draw(100));
    const rank=bundle && index===rewardCount-1 && !reachedGuarantee ? Math.max(rolledRank,mine.guaranteedBundleRank) : rolledRank;
    reachedGuarantee ||= rank>=mine.guaranteedBundleRank;
    const reference = refs.find(row => row.id === refId(slot, family, rank));
    if (!reference) throw new TypeError("Jewel Mine pool reference is unavailable");
    return {
      inst_id: id + index, ref_id: reference.id, rank, level: 1, position: 0, target_inst_id: 0,
      ...ability(reference, 1),
    };
  });
  counters[nextIdKey] = id + rewardCount;
  return { gems, counters, ...iap, materials: premium ? 0 : 2 };
}

function consumePolishMaterials(items: readonly LocalItemInstance[], required: number) {
  const next = items.map(item => ({ ...item }));
  let remaining = required;
  const receipt: { inst_id: number; qty: number }[] = [];
  const stacks = next.filter(item => item.ref_id === JEWEL_POLISH_MATERIAL_ID && item.lock === 0);
  for (const stack of stacks) {
    if (!remaining) break;
    const inst_id = positiveUint32(stack.inst_id), balance = naturalWallet(stack.qty, maxGold);
    const spend = Math.min(remaining, balance);
    if (!spend) continue;
    stack.qty -= spend;
    remaining -= spend;
    receipt.push({ inst_id, qty: stack.qty });
  }
  if (remaining) throw new TypeError("Insufficient unlocked Jewel polishing material");
  return { items: next, receipt };
}

export function planJewelPolish(
  game: LocalGameState, reference: GemReference, payload: Record<string, unknown>, fee: number,
) {
  const id = polishIdentity(payload.inst_id), max = positiveUint32(payload.max_tries);
  if (max > 100) throw new TypeError("Unsupported Jewel polish batch");
  const current = game.owned_gems ?? [];
  const target = current.find(gem => String(gem.inst_id) === id && gem.ref_id === reference.id);
  if (!target) throw new TypeError("Jewel polish target is not owned");
  const level = positiveUint32(target.level) + 1;
  if (level > 15 || target.rank !== reference.rank) throw new TypeError("Jewel cannot be polished further");
  const gold = naturalWallet(game.gold, maxGold);
  if (naturalWallet(fee, maxGold) * max > gold) throw new TypeError("Insufficient checked Jewel polish budget");
  const { items, receipt } = consumePolishMaterials(game.items, Math.ceil(level / 3));
  const gem = { ...target, level, ...ability(reference, level) };
  return {
    items, gems: current.map(row => row === target ? gem : row), gold: gold - fee,
    receipt: { achievement: null, user: { gold: { cur: gold - fee }, item: receipt }, tries: 1, gem: gemWireRows([gem])[0] },
  };
}
