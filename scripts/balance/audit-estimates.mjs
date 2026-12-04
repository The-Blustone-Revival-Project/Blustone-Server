// Compare the offline estimates with DataDump identities, receipts, and art keys.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

if (process.argv.length !== 3) throw new Error("Pass a Blustone-DataDump checkout");
const read = name => JSON.parse(readFileSync(path.join(process.argv[2],name),"utf8"));
const {cards} = read("findings/balance/core-curves.json");
const catalogue = read("datasets/hunters/identities.json").filter(row => !row.is_noncard);
const atLevel = (row,level) => row.slice(2,5).map((value,i) => value + (level-1)*row[5+i]);
assert.deepEqual(Object.keys(cards).sort(), catalogue.map(row => row.id).sort());
let ordinaryRows = 0, awakeningRows = 0;
for (const identity of catalogue) {
  const {rows} = cards[identity.id];
  const awakened = identity.id.includes("_");
  const birth = Number(identity.claims.rarity?.value || 3);
  assert.equal(rows.length,awakened ? 3 : 6-birth);
  let priorFloor = [0,0,0];
  for (const [i,row] of rows.entries()) {
    assert.deepEqual(row.slice(0,2),awakened ? [5,i+1] : [birth+i,0]);
    assert.equal(row.length,8);
    assert.ok(row.slice(2).every(x => Number.isSafeInteger(x) && x > 0));
    assert.ok(atLevel(row,1).every((v,j) => v >= priorFloor[j]));
    priorFloor = atLevel(row,awakened ? 1 : 30);
  }
  if (awakened) awakeningRows += rows.length;
  else ordinaryRows += rows.length;
}
assert.deepEqual(["009","004","032"].map(id => cards[id].rows[0][2]),[173,156,298]);
assert.deepEqual(atLevel(cards["023"].rows.at(-1),30),[3104,1657,1198]);
assert.deepEqual(atLevel(cards["051"].rows[0],30),[1055,787,612]);

const model = read("findings/balance/estimated-offers-and-rewards.json");
let offerCount = 0;
for (const {rows} of Object.values(model.shops)) {
  assert.equal(rows.length,new Set(rows.map(row => row[0])).size);
  for (const [,lot,price,reset,limit] of rows) {
    assert.ok([lot,price].every(x => Number.isSafeInteger(x) && x > 0));
    assert.ok(["none","utc_day","utc_monday","utc_month"].includes(reset));
    assert.ok(reset === "none" ? limit === null : Number.isSafeInteger(limit) && limit > 0);
    offerCount++;
  }
}
const art = read("findings/balance/icon-assignments.json");
const local = art.localPresentation;
assert.equal(local[model.earnedTile].sprite[0],"IT_RANBOX");
const chapters = read("datasets/economy/episode-rewards.json");
const earned = chapters.flatMap(chapter => chapter.raw_reward.item);
const ids = model.redemptionRows.map(([id]) => id);
assert.deepEqual([...ids].sort(),Object.keys(local.opaqueEpisodeRewardIds).sort());
const unitsByBenefit = {};
for (const [id,benefit,qty,preview] of model.redemptionRows) {
  assert.ok(Number.isSafeInteger(qty) && qty > 0);
  const grants = earned.filter(row => row.ref_id === id);
  assert.ok(grants.length > 0);
  unitsByBenefit[benefit] = (unitsByBenefit[benefit] ?? 0) + grants.reduce((n,row) => n+qty*row.qty,0);
  const previewKeys = preview === "selectedSkillMaterialArt"
    ? model.selectedSkillMaterialArt.map(key => local.economyCategories[key])
    : [preview.startsWith("items.") ? art.items[preview.slice(6)] : local.economyCategories[preview.split(".")[1]]];
  for (const key of previewKeys) assert.ok(key.sprite.length === 2 && art.packPins[key.pack]);
}
assert.deepEqual(unitsByBenefit,{ordinary_single_draw:6,metron_crystal:40,advanced_toolbox:120,choice_of_high_grade_skill_material:120});
console.log({hunters:catalogue.length,ordinaryRows,awakeningRows,offerCount,chapterItemIds:ids.length,unitsByBenefit});
