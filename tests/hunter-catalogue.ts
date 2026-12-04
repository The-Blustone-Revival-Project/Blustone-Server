import assert from "node:assert/strict";
import { artwork, coreCurves } from "../src/economy-data.js";
import {
  buildHunterCatalogue, canonicalRecruitRank, PAID_RECRUIT_PITY, recruitableIdsByRank,
  rollCouponRecruit, rollPaidRecruitment,
} from "../src/hunter-catalogue.js";

const cards = buildHunterCatalogue([]);
const byId = new Map(cards.map((card) => [card.base.id, card]));
assert.equal(cards.length, 120);
assert.equal(byId.size, 120);
assert(cards.every((card) => card.skill.length === 5));
assert.deepEqual(cards.filter((card) => card.is_main).map((card) => card.id), ["009"]);
assert.equal(byId.get("001")?.base.name, "Lantern");
assert.equal(byId.get("009")?.base.res_prefix, "C009");
assert.equal(byId.get("032")?.base.attr, 2);
assert.equal(byId.get("032")?.base.role, 1);
assert.equal(byId.get("032")?.skill[0].icon_id, artwork.hunters["032"].skills[0]?.[0]);
assert.equal(byId.get("056")?.skill[0].effect[0].target_type, 1);
assert.equal(byId.get("056")?.skill[0].effect[0].refer_target_stat, 1);
assert(byId.get("056")!.skill[0].effect[0].base_number < 0);
assert.equal(byId.get("073")?.skill[0].effect[0].target_type, 4);
assert.equal(byId.get("073")?.skill[0].effect[0].refer_target_stat, 3);
assert(byId.get("073")!.skill[0].effect[0].base_number > 0);
assert.equal(byId.get("009_1")?.base.res_prefix, "C009");
assert.equal(canonicalRecruitRank("009_1"), undefined);
assert.equal(canonicalRecruitRank("099"), undefined);
assert.equal(canonicalRecruitRank("032"), 2);

for (const [refId, entry] of Object.entries(coreCurves)) {
  const card = byId.get(refId)!;
  assert.deepEqual(card.stat.filter((row) => refId.includes("_") || row.awk_step === 0).map((row) => [
    row.rank, row.awk_step, Number(row.hp) + Number(row.hp_up),
    Number(row.atk) + Number(row.atk_up), Number(row.def) + Number(row.def_up),
    Number(row.hp_up), Number(row.atk_up), Number(row.def_up),
  ]), entry.rows);
}
for (const rank of [1, 2, 3, 4]) {
  const card = byId.get(String(900 + rank))!;
  assert.equal(card.base.is_source, 1);
  assert.equal(card.stat[0].rank, rank);
  assert(!recruitableIdsByRank(rank).includes(card.id));
}
const candidate = structuredClone(byId.get("001")!);
const legacyRow = { ...candidate.stat[0], rank: 1, hp: "499" };
candidate.stat.unshift(legacyRow);
candidate.skill[0].name = "Existing donor";
const assembled = buildHunterCatalogue([candidate]).find((card) => card.id === "001")!;
assert.equal(assembled.stat[0].rank, 3);
assert.deepEqual(assembled.stat.at(-1), legacyRow);
assert.equal(assembled.skill[0].name, "Existing donor");
assembled.stat.at(-1)!.hp = "12";
assert.equal(legacyRow.hp, "499");
assert.equal(candidate.stat[0].rank, 1);

const eligible = [1, 2, 3, 4].flatMap(recruitableIdsByRank);
assert.equal(eligible.length, 77);
assert(eligible.includes("032"));
assert(!eligible.includes("009"));
assert(!eligible.includes("085"));
assert(eligible.every((id) => /^\d{3}$/.test(id)));
for (const [point, rank] of [[0.599, 1], [0.60, 2], [0.90, 3], [0.99, 4]]) {
  const result = rollPaidRecruitment(1, 7, () => point);
  assert.equal(result.draws[0].rank, rank);
  assert.equal(result.pity, rank === 4 ? 0 : 8);
  assert(recruitableIdsByRank(rank).includes(result.draws[0].refId));
}
assert.deepEqual(rollPaidRecruitment(11, 0, () => 0).draws.map((row) => row.rank), [...Array(10).fill(1), 3]);
assert.equal(rollPaidRecruitment(11, 0, () => 0.95).draws.at(-1)?.rank, 4);
assert.equal(rollPaidRecruitment(1, PAID_RECRUIT_PITY - 1, () => 0).pity, 0);
const forcedInBundle = rollPaidRecruitment(11, PAID_RECRUIT_PITY - 2, () => 0);
assert.equal(forcedInBundle.draws[1].rank, 4);
assert.equal(forcedInBundle.pity, 9);
assert.equal(rollCouponRecruit(3, () => 0).rank, 3);
assert.throws(() => rollCouponRecruit(5));
assert.throws(() => rollPaidRecruitment(11, 100));
assert.throws(() => rollPaidRecruitment(2, 0));
assert.throws(() => rollPaidRecruitment(1, 0, () => 1));

console.log("Hunter catalogue, legacy ranks, source Trainer, artwork and recruitment policy passed");
