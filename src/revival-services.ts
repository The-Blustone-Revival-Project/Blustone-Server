import { campaignRegion, economy } from "./economy-data.js";
import { equipmentMaterialCoverage } from "./equipment-materials.js";
import { EQUIPMENT_POPUP_GOLD_PRICE_TYPE } from "./equipment-fee.js";
import type { EquipmentLevelPrice, EquipmentRankPrice } from "./equipment-prices.js";
import { GEM_STAT_KEYS } from "./gem-combinations.js";
import type { SkillLevelRow } from "./skill-training.js";

export const BASIC_TOOLBOX_ID = "local_toolbox_basic";
export const ADVANCED_TOOLBOX_ID = "local_toolbox_advanced";
const elementMaterials = [
  { id: "local_element_fire_material", name: "Flammable Material", sprite: "UI_ITM_100" },
  { id: "local_element_ice_material", name: "Coolant", sprite: "UI_ITM_98" },
  { id: "local_element_lightning_material", name: "Lightning Box", sprite: "UI_ITM_99" },
] as const;

const skillFamilies = [
  { key: "metal", names: ["Rusty Metal Piece", "Sharp Metal Piece", "Unusual Metal Piece"], sprite: 51 },
  { key: "shell", names: ["Broken Shell", "Unscathed Shell", "Invincible Shell"], sprite: 61 },
  { key: "flamestone", names: ["Cold Flamestone", "Burning Flamestone", "Scorching Flamestone"], sprite: 71 },
  { key: "herb", names: ["Withered Herb", "Fresh Herb", "Fruit-Bearing Herb"], sprite: 81 },
] as const;
const grades = ["low", "mid", "high"] as const;
const skillItemId = (family: number, grade: number) => `local_skill_${skillFamilies[family].key}_${grades[grade]}`;

export function revivalMaterialItemReferences() {
  const materials = [
    { id: BASIC_TOOLBOX_ID, name: "Toolbox", sprite: "UI_ITM_97" },
    { id: ADVANCED_TOOLBOX_ID, name: "Advanced Toolbox", sprite: "UI_ITM_96" },
    ...elementMaterials,
    ...skillFamilies.flatMap((family, familyIndex) =>
      family.names.map((name, grade) => ({
        id: skillItemId(familyIndex, grade), name, sprite: `UI_ITM_${family.sprite + grade}`,
      }))),
  ];
  return materials.map(({ id, name, sprite }) => ({
    id, name, desc: "Material used for local Hunter upgrades.", thumbnail_id: sprite,
    rank: 1, use_type: 0, effect: "", sell_price: 0, collect_qty: 0,
  }));
}

export function revivalSkillMaterialIds() {
  return skillFamilies.flatMap((_, family) => grades.map((_, grade) => skillItemId(family, grade)));
}

const forgeGoldBands = [
  [8, 500], [9, 1_000], [10, 5_000], [18, 750], [19, 1_500], [20, 10_000],
  [29, 5_000], [30, 40_000], [39, 15_000], [40, 100_000], [49, 30_000], [50, 50_000],
] as const;
const toolboxAnchors = [
  [2, 2, 0], [10, 12, 0], [20, 24, 0], [30, 64, 5], [40, 130, 10], [50, 320, 27],
] as const;

export function revivalEquipmentLevelPrices(): EquipmentLevelPrice[] {
  return Array.from({ length: 49 }, (_, index) => {
    const level = index + 2;
    const upper = toolboxAnchors.findIndex(([end]) => level <= end);
    const from = toolboxAnchors[Math.max(0, upper - 1)], to = toolboxAnchors[upper];
    const interpolate = (slot: 1 | 2) => {
      if (from === to) return from[slot];
      return Math.round(from[slot] + (to[slot] - from[slot]) * (level - from[0]) / (to[0] - from[0]));
    };
    const basic = interpolate(1), advanced = interpolate(2);
    return {
      level, price_type: EQUIPMENT_POPUP_GOLD_PRICE_TYPE,
      price: forgeGoldBands.find(([end]) => level <= end)![1],
      item1_qty: basic, item1_ref_id: BASIC_TOOLBOX_ID,
      item2_qty: advanced, item2_ref_id: advanced ? ADVANCED_TOOLBOX_ID : "",
      item3_qty: 0, item3_ref_id: "", item4_qty: 0, item4_ref_id: "",
    };
  });
}

export function revivalEquipmentRankPrices(): EquipmentRankPrice[] {
  const gold = [1_000, 5_000, 15_000, 40_000], materials = [1, 6, 25, 50];
  return gold.flatMap((price, index) =>
    elementMaterials.map(({ id }, element) => ({
      rank: index + 2, attr: element + 1, price_type: EQUIPMENT_POPUP_GOLD_PRICE_TYPE,
      price, item_qty: materials[index], item_ref_id: id, card_qty: 0,
    })));
}

type EquipmentCard = { base: { id: string; res_prefix: string; is_source?: number }; equipment: unknown[] };

/** Small local equipment bonuses, in native mode-100 wire units.
 * Rank bands continue the growth of the previous grade at a cap transition. */
export function revivalEquipmentReferences<T extends EquipmentCard>(
  cards: readonly T[],
  selected = (process.env.BLUSTONE_PACKAGE_NAMES ?? "").split(","),
): T[] {
  const slots = [{ stat: "atk", growth: 1 }, { stat: "def", growth: 1 }, { stat: "hp", growth: 3 }];
  const zeroStats = Object.fromEntries(GEM_STAT_KEYS.map(key => [key, "0"]));
  return cards.map(card => {
    const { id, res_prefix, is_source } = card.base;
    if (card.equipment.length || is_source !== 0 || !/^0[0-9]{2}$/.test(id) || res_prefix !== `C${id}` ||
        !equipmentMaterialCoverage(res_prefix, selected).every(slot => slot.selectedOwner)) return card;
    const equipment = slots.flatMap(({ stat, growth }, slot) =>
      Array.from({ length: 5 }, (_, index) => ({
        ...zeroStats, id: `local_equip_${id}_${slot + 1}_${index + 1}`, type: slot + 1,
        rank: index + 1, awk_step: 0, [stat]: String(10 * index * growth * 100),
        [`${stat}_up`]: String(growth * 100),
      })));
    return { ...card, equipment };
  });
}

type SkillMaterialRow = Omit<SkillLevelRow, "rank" | "gold">;
const skillMaterialBands = [
  [0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0], [4, 1, 0],
  [5, 2, 0], [0, 3, 1], [0, 4, 2], [0, 5, 3], [0, 0, 4],
] as const;

export function revivalSkillMaterialPrices(): SkillMaterialRow[] {
  return skillFamilies.flatMap((_, family) => Array.from({ length: 50 }, (_, index) => {
    const [low, mid, high] = skillMaterialBands[Math.floor(index / 5)];
    return {
      role: family + 1, level: index + 1,
      source_1_ref_id: low ? skillItemId(family, 0) : "", source_1_qty: low,
      source_2_ref_id: mid ? skillItemId(family, 1) : "", source_2_qty: mid,
      source_3_ref_id: high ? skillItemId(family, 2) : "", source_3_qty: high,
      source_4_ref_id: "", source_4_qty: 0,
    };
  }));
}

interface MaterialAward { ref_id: string; qty: number }

const regions = economy.regions;
const farming = regions.stageCount.map((_, i) => ({
  count: regions.materialsPerWin[i], mid: regions.midGradeEveryWins[i], high: regions.highGradeEveryWins[i],
  basic: regions.toolboxesPerWin[i], advanced: regions.advancedToolboxEveryWins[i],
}));

export function campaignMaterialFamily(ordinal: number) {
  return economy.rustyMetalStageAnchors.includes(ordinal) ? 0 : (ordinal - 1) % skillFamilies.length;
}

// The preparation scene takes the first four. Item Detail can list every source,
// including materials that accrue over several wins in a region.
export function campaignMaterialSources(stageId: string) {
  const position = campaignRegion(stageId);
  if (!position) return [];
  const {region, stage} = position;
  const plan = farming[region];
  const ordinal = region * 10 + stage;
  const family = campaignMaterialFamily(ordinal);
  return [
    ...(economy.expeditionStageDrops[ordinal] ?? []),
    skillItemId(family, 0),
    ...(stage === 10 ? [elementMaterials[region % 3].id] : []),
    BASIC_TOOLBOX_ID,
    ...(plan.mid ? [skillItemId(family, 1)] : []),
    ...(plan.advanced ? [ADVANCED_TOOLBOX_ID] : []),
    ...(plan.high ? [skillItemId(family, 2)] : []),
  ];
}

/** Award planning from server-owned win counters. The caller commits the
 * awards and the incremented counters within the mission transaction. */
export function revivalCampaignMaterials({
  region, stageOrdinal, familyWins, regionWins, attribute, bossAttributeWins,
}: {
  region: number; stageOrdinal: number; familyWins: number; regionWins: number;
  attribute?: 1 | 2 | 3; bossAttributeWins?: number;
}): MaterialAward[] {
  const plan = farming[region - 1];
  if (!plan || ![stageOrdinal, familyWins, regionWins].every(n => Number.isSafeInteger(n) && n > 0) ||
      (attribute !== undefined && (!elementMaterials[attribute - 1] ||
        !Number.isSafeInteger(bossAttributeWins) || bossAttributeWins! < 1)))
    throw new TypeError("Campaign materials require an admitted region, stage and positive win counters");
  const family = campaignMaterialFamily(stageOrdinal);
  const due = (wins: number, interval: number) => interval > 0 && wins % interval === 0;
  const mid = Number(due(familyWins, plan.mid)), high = Number(due(familyWins, plan.high));
  const awards = [
    ...(economy.expeditionStageDrops[stageOrdinal] ?? []).map(ref_id => ({ref_id, qty: 1})),
    { ref_id: skillItemId(family, 0), qty: plan.count - mid - high },
    { ref_id: skillItemId(family, 1), qty: mid },
    { ref_id: skillItemId(family, 2), qty: high },
    { ref_id: BASIC_TOOLBOX_ID, qty: plan.basic },
    { ref_id: ADVANCED_TOOLBOX_ID, qty: Number(due(regionWins, plan.advanced)) },
  ];
  if (attribute !== undefined && due(bossAttributeWins!, 3))
    awards.push({ ref_id: elementMaterials[attribute - 1].id, qty: 1 });
  return awards.filter(({ qty }) => qty > 0);
}

const workshop = regions.workshopDailyRupeesByRegion.map((gold, i) => [gold, regions.workshopDailyBoxesByRegion[i], regions.workshopDailyAdvancedBoxesByRegion[i]]);

/** Per-day eligibility and single claim across regions belong to the caller. */
export function revivalWorkshopQuote(region: number) {
  const bill = Number.isInteger(region) && region >= 3 ? workshop[region - 1] : undefined;
  if (!bill) return undefined;
  const [gold, basic, advanced] = bill;
  return { requiredWins: 6, gold, items: [
    { ref_id: BASIC_TOOLBOX_ID, qty: basic }, { ref_id: ADVANCED_TOOLBOX_ID, qty: advanced },
  ] };
}

const mirageFragmentDay = "mirage:fragmentDay";
const mirageFragmentFloor = "mirage:fragmentFloor:";

/** Admit the first completion of at most four distinct floors per UTC day.
 * Keep the high-water day through a clock rollback, and store only the
 * current day so this ledger stays bounded. */
export function dailyMirageFragments(
  counters: Readonly<Record<string, number>> | undefined, floor: number, nowSeconds: number, amount: number,
) {
  if (amount === 0) return undefined;
  if (!Number.isSafeInteger(floor) || floor < 1 || !Number.isSafeInteger(nowSeconds) || nowSeconds < 0 ||
      !Number.isSafeInteger(amount) || amount < 1 || amount > 0x7fffffff)
    throw new TypeError("Invalid daily Mirage fragment reward");
  const day = Math.floor(nowSeconds / 86_400), previousDay = counters?.[mirageFragmentDay] ?? -1;
  if (day < previousDay) return undefined;
  const floorKey = mirageFragmentFloor + floor;
  const priorFloors = Object.keys(counters ?? {}).filter(key => key.startsWith(mirageFragmentFloor));
  if (day === previousDay && (priorFloors.length >= 4 || priorFloors.includes(floorKey))) return undefined;
  const ledger: Record<string, number> = { ...counters, [mirageFragmentDay]: day };
  if (day > previousDay) for (const key of priorFloors) delete ledger[key];
  ledger[floorKey] = 1;
  return { counters: ledger, item: { ref_id: "EM02", qty: amount } };
}
