import { readBalanceTable } from "./economy-data.js";
import type { LocalGameState } from "./game.js";
import type { HunterCatalogueReference } from "./hunter-catalogue.js";
import { exactItemIdentity, wireItemInstance } from "./inventory-item-sync.js";
import { overcomeSourceIds } from "./hunter-overcome.js";
import { CARD_INSTANCE_LIMIT } from "./card-instance-namespace.js";

const { gym } = readBalanceTable<{gym:{
  transcendCrystalsByBirthAndStep: number[][];
  transcendFragmentsPerCrystal: number;
  transcendGoldPerCrystal: number;
  awakeningCrystals: number[];
  awakeningGold: number[];
  awakeningHearts: number[];
  awakenedTranscendence: {
    effectPercent: number[]; partners: number[]; gold: number[]; crystals: number[];
    additionalCrystalsWithoutPartner: number[]; materialOnlyHunters: string[];
  };
}}>("economy-model");

export const METRON_CRYSTAL = "local_metron_crystal";
export const METRON_FRAGMENT = "local_metron_fragment";
export const ELEMENT_HEARTS: Readonly<Record<number, string>> = { 1: "local_burning_heart", 2: "local_frozen_heart", 3: "local_sparkling_heart" };
export const CRYSTAL_CRAFT = { fragments: 30, gold: 1000 } as const;

/** Shipped ticket grades, with the nearest original family art for 912. */
export const transcendenceTickets: Readonly<Record<string, {rank: number; art: string}>> = {
  "912": {rank: 2, art: "C913"},
  "913": {rank: 3, art: "C913"},
  "914": {rank: 4, art: "C914"},
};

export function ordinaryTranscendenceCandidate() {
  return {
    effect: [1, 2, 3].map((cnt) => ({cnt, hp_percent: 10 * cnt, atk_percent: 10 * cnt, def_percent: 10 * cnt})),
    src: gym.transcendCrystalsByBirthAndStep.slice(0, 4).flatMap((row, grade) =>
      row.map((quantity, index) => ({
        target_base_rank: grade + 1, overcome_cnt: index + 1,
        card_required_rank: 3, card_cnt: index + 1, gold: quantity * gym.transcendGoldPerCrystal,
        item_list: [
          {ref_id: METRON_CRYSTAL, qty: quantity},
          {ref_id: METRON_FRAGMENT, qty: quantity * gym.transcendFragmentsPerCrystal},
        ],
      }))),
    items: [],
  };
}

/** Plan against detached inventory. Both native removal receipts and the web
 * crafting path use stable identity order, with locked stacks excluded. */
export function debitProgressionMaterials(game: LocalGameState, requirements: readonly {ref_id: string; qty: number}[]) {
  const items = structuredClone(game.items);
  const seen = new Set<string>();
  const owned = items.map((item) => {
    const id = exactItemIdentity(item.inst_id);
    if (seen.has(id)) throw new TypeError("Duplicate progression material identity");
    seen.add(id);
    return { id: BigInt(id), item };
  }).sort((left, right) => left.id < right.id ? -1 : 1);
  const removed_item: {inst_id: unknown; qty: number}[] = [];
  const required = new Set<string>();
  for (const material of requirements) {
    if (!material.ref_id || required.has(material.ref_id) || !Number.isInteger(material.qty) ||
        material.qty < 1 || material.qty > 0xffff_ffff)
      throw new TypeError("Invalid progression material bill");
    required.add(material.ref_id);
    let remaining = material.qty;
    for (const { item } of owned) {
      if (item.ref_id !== material.ref_id || item.lock !== 0) continue;
      if (!Number.isSafeInteger(item.qty) || item.qty < 0 || item.qty > 0xffff_ffff)
        throw new TypeError("Invalid progression material quantity");
      const qty = Math.min(item.qty, remaining);
      if (qty === 0) continue;
      item.qty -= qty;
      remaining -= qty;
      removed_item.push({ inst_id: wireItemInstance(item).inst_id, qty });
      if (remaining === 0) break;
    }
    if (remaining !== 0) throw new TypeError("Insufficient unlocked progression materials");
  }
  return { items, removed_item };
}

export function awakeningReference(references: readonly HunterCatalogueReference[]) {
  const byId = new Map(references.map((row) => [row.id, row]));
  const base = references.filter((row) => row.id.endsWith("_1")).flatMap((variant) => {
    const parent = byId.get(variant.id.slice(0, -2));
    const heart = parent && ELEMENT_HEARTS[parent.base.attr];
    if (!parent || !heart) return [];
    return variant.stat.filter((stat) => stat.rank === 5 && stat.awk_step > 0).map((stat) => ({
      ...stat, card_ref_id: parent.id, role: variant.base.role, attr: variant.base.attr,
      res_prefix: variant.base.res_prefix, skill_list: structuredClone(variant.skill),
      src_list: {gold: gym.awakeningGold[stat.awk_step - 1], item_list: [
        {ref_id: METRON_CRYSTAL, qty: gym.awakeningCrystals[stat.awk_step - 1]},
        {ref_id: heart, qty: gym.awakeningHearts[stat.awk_step - 1]},
      ]},
    }));
  });
  const terms = gym.awakenedTranscendence;
  const overcome = terms.effectPercent.map((percent, index) => ({
    cnt: index + 1, hp_percent: percent, atk_percent: percent, def_percent: percent,
  }));
  const overcome_src_list = base.filter(row => row.awk_step === 1).flatMap(({card_ref_id}) => {
    const materialOnly = terms.materialOnlyHunters.includes(card_ref_id);
    return overcome.map(({cnt}, index) => ({
      card_ref_id, cnt, src_card_cnt: materialOnly ? 0 : terms.partners[index], gold: terms.gold[index],
      item_list: [{ref_id: METRON_CRYSTAL, qty: terms.crystals[index] +
        (materialOnly ? terms.additionalCrystalsWithoutPartner[index] : 0)}],
    }));
  });
  return { base, overcome, overcome_src_list };
}

/** Candidate awakening preserves the original owned instance and EXP. The
 * quoted elemental heart follows the base character element for all steps. */
export function planAwakening(payload: Record<string, unknown>, game: LocalGameState,
    reference: ReturnType<typeof awakeningReference>, protectedIds: ReadonlySet<number>, maxExp: number) {
  if (["item_list", "removed_item", "gold", "awk_step", "exp", "ref_id", "rank"].some(key => Object.hasOwn(payload, key)))
    throw new TypeError("Awakening recipe is chosen by the server");
  const id = Number(exactItemIdentity(payload.target_inst_id));
  const requestedStep = Number(exactItemIdentity(payload.target_step));
  if (!Number.isSafeInteger(id) || id >= CARD_INSTANCE_LIMIT || requestedStep > 3 || protectedIds.has(id))
    throw new TypeError("Awakening requires an available owned Hunter and step");
  const cards = [...game.starter_cards, ...game.recruited_cards];
  const target = cards.find((card) => card.inst_id === id);
  const exp = Number(target?.exp);
  if (!target || target.rank !== 5 || !Number.isSafeInteger(exp) || exp < maxExp || Number(target.awk_step) + 1 !== requestedStep)
    throw new TypeError("Awakening requires a max-level rank-five Hunter at the preceding step");
  const row = reference.base.find((entry) => entry.card_ref_id === target.ref_id && entry.awk_step === requestedStep);
  if (!row || !Number.isSafeInteger(game.gold) || game.gold > 0xffff_ffff || game.gold < row.src_list.gold)
    throw new TypeError("Awakening recipe or sufficient gold unavailable");
  const { items, removed_item } = debitProgressionMaterials(game, row.src_list.item_list);
  const gold = game.gold - row.src_list.gold;
  return {
    id, step: requestedStep, items, gold,
    receipt: {
      user: {gold: {prev: game.gold, cur: gold}},
      card: {awaken: {inst_id: id, step: requestedStep, exp}},
      dailyquest_min_stage: "", daily_quest: [], linear_quest: [], achievement: [], removed_item,
    },
  };
}

/** The successful native callback removes its captured partners and sets the
 * requested absolute count. Settle exactly those IDs before acknowledging it. */
export function planAwakenedTranscendence(payload: Record<string, unknown>, game: LocalGameState,
    reference: ReturnType<typeof awakeningReference>, catalogue: readonly HunterCatalogueReference[],
    protectedSources: ReadonlySet<number>, dispatched: ReadonlySet<number>) {
  if (["gold", "item_list", "removed_card", "removed_item", "effect", "awk_step", "awk_overcome", "overcome_cnt"]
      .some(key => Object.hasOwn(payload, key))) throw new TypeError("Use the published Awakened Transcendence recipe");
  const targetId = Number(exactItemIdentity(payload.target_inst_id));
  const count = Number(exactItemIdentity(payload.target_cnt));
  if (!Number.isSafeInteger(targetId) || targetId >= CARD_INSTANCE_LIMIT || count > 3)
    throw new TypeError("Invalid awakened Hunter instance or tier");
  const roster = [...game.starter_cards, ...game.recruited_cards];
  const target = roster.find(card => card.inst_id === targetId);
  if (!target || target.rank !== 5 || target.overcome_cnt !== 3 || dispatched.has(targetId) || target.awk_overcome !== count - 1 ||
      !reference.base.some(row => row.card_ref_id === target.ref_id && row.awk_step === target.awk_step))
    throw new TypeError("Complete three ordinary Transcendence tiers, then choose the next awakened tier");
  const recipe = reference.overcome_src_list.find(row => row.card_ref_id === target.ref_id && row.cnt === count);
  if (!recipe || !Number.isSafeInteger(game.gold) || game.gold > 0xffff_ffff || game.gold < recipe.gold)
    throw new TypeError("Awakened Transcendence recipe or sufficient Rupees unavailable");
  // An empty native source vector serializes the default nlohmann JSON value as "null".
  const raw = payload.src_inst_id_list;
  const ids = overcomeSourceIds(raw === "null" || raw === null ? [] : raw);
  if (ids.length !== recipe.src_card_cnt || ids.includes(targetId))
    throw new TypeError("Select the quoted number of other Hunters");
  const family = catalogue.find(row => row.id === target.ref_id)?.base.char_id;
  for (const id of ids) {
    const partner = roster.find(card => card.inst_id === id);
    const info = partner && catalogue.find(row => row.id === partner.ref_id);
    if (!partner || partner.lock !== 0 || protectedSources.has(id) || partner.awk_step !== 0 ||
        !info || !family || info.base.is_source !== 0 || info.base.char_id !== family)
      throw new TypeError("Choose an unlocked, uncommitted, unawakened Hunter from the same family");
  }
  const {items, removed_item} = debitProgressionMaterials(game, recipe.item_list);
  return {target, count, partners: new Set(ids), items, gold: game.gold - recipe.gold, removed_item};
}
