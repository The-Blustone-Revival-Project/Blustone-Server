import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { equipmentLevelPrices, equipmentRankPrices } from "../src/equipment-prices.js";
import { calculateHunterEquipment, parseHunterEquipment } from "../src/hunter-equipment.js";
import { planEquipmentUpgrade } from "../src/equipment-upgrade.js";
import { skillMaterialRequirements } from "../src/skill-materials.js";
import { repositoryPath } from "../src/paths.js";
import {
  ADVANCED_TOOLBOX_ID, BASIC_TOOLBOX_ID, dailyMirageFragments, revivalCampaignMaterials, revivalEquipmentLevelPrices,
  revivalEquipmentRankPrices, revivalEquipmentReferences, revivalMaterialItemReferences,
  revivalSkillMaterialIds, revivalSkillMaterialPrices, revivalWorkshopQuote,
} from "../src/revival-services.js";

// The generated rows must be directly accepted by the ordinary native-path
// parsers, including all cap transitions and references consumed at settlement.
const materials = revivalMaterialItemReferences();
const knownItems = new Set(materials.map(row => row.id));
assert.equal(materials.length, 17);
assert.equal(knownItems.size, materials.length);
assert.ok(materials.every(row => row.use_type === 0 && row.sell_price === 0 && row.thumbnail_id.length));

const levelPrices = revivalEquipmentLevelPrices();
assert.deepEqual(equipmentLevelPrices({ result_code: 1, ret_data: levelPrices }, knownItems), levelPrices);
assert.deepEqual(levelPrices.map(row => row.level), Array.from({ length: 49 }, (_, index) => index + 2));
assert.deepEqual([levelPrices[0].price, levelPrices[0].item1_qty, levelPrices[0].item2_qty], [500, 2, 0]);
const finalLevel = levelPrices.at(-1)!;
assert.deepEqual([finalLevel.price, finalLevel.item1_qty, finalLevel.item2_qty], [50000, 320, 27]);
assert.deepEqual(levelPrices.reduce((totals, row) => [totals[0] + row.price, totals[1] + row.item1_qty, totals[2] + row.item2_qty], [0, 0, 0]),
  [667000, 4058, 304]);

const rankPrices = revivalEquipmentRankPrices();
assert.deepEqual(equipmentRankPrices({ result_code: 1, ret_data: rankPrices }, knownItems), rankPrices);
assert.equal(rankPrices.length, 12);
assert.ok(rankPrices.every(row => row.card_qty === 0 && row.price_type === 2));

const captain = { base: { id: "001", res_prefix: "C001", is_source: 0 }, equipment: [] as unknown[] };
assert.equal(revivalEquipmentReferences([captain], [])[0], captain);
const [equipped] = revivalEquipmentReferences([captain], ["C001_Q.jet"]);
assert.equal(equipped.equipment.length, 15);
const stats = parseHunterEquipment(equipped.equipment);
assert.equal(calculateHunterEquipment(stats, 0, 1, 1).stats.atk, 0);
assert.equal(calculateHunterEquipment(stats, 0, 1, 10).stats.atk, 9);
assert.equal(calculateHunterEquipment(stats, 0, 2, 10).stats.atk, 10);

const request = { inst_id: "1", part: "1", price_type: "2", source_inst_ids: "null" };
const context = {
  cards: [{ inst_id: 1, ref_id: "001", weapon_rank: 1, weapon_level: 1 }],
  items: [{ inst_id: 1, ref_id: BASIC_TOOLBOX_ID, qty: 2, lock: 0 }],
  gold: 500, guildId: 0, busyIds: new Set<number>(), levelPrices, rankPrices,
  reference: () => ({ attr: 1, equipment: equipped.equipment }),
};
const level = planEquipmentUpgrade("level", request, context);
assert.ok(level.data, level.error ?? "Expected level transaction");
assert.equal(level.gold, 0);
assert.equal(level.card.weapon_level, 2);
assert.deepEqual(level.data.user.item, [{ inst_id: 1, qty: 0 }]);
assert.equal(context.items[0].qty, 2);
const rank = planEquipmentUpgrade("rank", request, {
  ...context, cards: [{ ...context.cards[0], weapon_level: 10 }],
  items: [{ inst_id: 1, ref_id: "local_element_fire_material", qty: 1, lock: 0 }],
  gold: 1000,
});
assert.ok(rank.data, rank.error ?? "Expected rank transaction");
assert.equal(rank.card.weapon_rank, 2);
assert.equal(rank.card.weapon_level, 10);
assert.equal(rank.gold, 0);

const skillRows = revivalSkillMaterialPrices().map(row => ({ ...row, rank: Math.ceil(row.level / 10), gold: 100 }));
assert.equal(skillRows.length, 200);
assert.equal(revivalSkillMaterialIds().length, 12);
const eligibleMaterials = new Set(revivalSkillMaterialIds());
for (const row of skillRows) skillMaterialRequirements([row], eligibleMaterials);
assert.deepEqual([...skillMaterialRequirements([skillRows[199]], eligibleMaterials)], [["local_skill_herb_high", 4]]);

assert.deepEqual(revivalCampaignMaterials({ region: 1, stageOrdinal: 1, familyWins: 1, regionWins: 1 }),
  [{ ref_id: "local_skill_metal_low", qty: 2 }, { ref_id: BASIC_TOOLBOX_ID, qty: 1 }]);
assert.deepEqual(revivalCampaignMaterials({ region: 5, stageOrdinal: 4, familyWins: 10, regionWins: 10, attribute: 3, bossAttributeWins: 3 }), [
  { ref_id: "local_skill_herb_low", qty: 4 }, { ref_id: "local_skill_herb_mid", qty: 1 },
  { ref_id: "local_skill_herb_high", qty: 1 }, { ref_id: BASIC_TOOLBOX_ID, qty: 8 },
  { ref_id: ADVANCED_TOOLBOX_ID, qty: 1 }, { ref_id: "local_element_lightning_material", qty: 1 },
]);
assert.equal(revivalWorkshopQuote(2), undefined);
assert.deepEqual(revivalWorkshopQuote(5), {
  requiredWins: 6, gold: 20000, items: [
    { ref_id: BASIC_TOOLBOX_ID, qty: 180 }, { ref_id: ADVANCED_TOOLBOX_ID, qty: 15 },
  ],
});

let fragments: Record<string, number> = { unrelated: 12 };
for (const floor of [1, 2, 3, 4]) {
  const claim = dailyMirageFragments(fragments, floor, 86_400, 75);
  assert.ok(claim);
  assert.deepEqual(claim.item, { ref_id: "EM02", qty: 75 });
  fragments = claim.counters;
}
assert.equal(dailyMirageFragments(fragments, 2, 86_401, 75), undefined);
assert.equal(dailyMirageFragments(fragments, 5, 86_401, 75), undefined);
assert.equal(dailyMirageFragments(fragments, 1, 86_399, 75), undefined);
const newDay = dailyMirageFragments(fragments, 1, 172_800, 75);
assert.ok(newDay);
assert.deepEqual(newDay.counters, { unrelated: 12, "mirage:fragmentDay": 2, "mirage:fragmentFloor:1": 1 });

// The default tables and catalogue also pass the actual reference boot path.
const defaults = JSON.parse(readFileSync(repositoryPath("config/game-data.json"), "utf8"));
Object.assign(process.env, defaults.env);
const { createApp } = await import("../src/server.js");
const directory = mkdtempSync(path.join(tmpdir(), "blustone-revival-services-"));
try {
  const { state } = createApp({ stateFile:path.join(directory, "state.json") });
  const registered = state.registerGuest({ device_id: "forge-service-fixture" }, {});
  assert.equal(registered.result_code, 1);
  const levelResult = state.equipmentReferenceAction("/reference/GetCardEquipmentLevelUpPrice", registered.ret_data as Record<string, unknown>, {});
  assert.equal(levelResult.result_code, 1);
  assert.deepEqual(levelResult.ret_data, levelPrices);
} finally {
  rmSync(directory, {force:true,recursive:true});
}
console.log("Revival services: forge reference/settlement, skill recipes, material drops, Workshop and default bootstrap validated");
