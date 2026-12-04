// Offline design audit. Reads the DataDump checkout, never opens a game save.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

if (process.argv.length !== 3) throw new Error("Pass the path to a Blustone-DataDump checkout");
const read = name => JSON.parse(readFileSync(path.join(process.argv[2], name), "utf8"));
const { opening, regions, weeklyBudget: budget, targetedSearch, gym } = read("findings/balance/economy-model.json");
const observations = read("datasets/campaign/snowfields-gameplay.json");
const stageIds = read("datasets/campaign/stage-identifiers.json").map(row => row.id);
const sum = values => values.reduce((total, value) => total + value, 0);
const stageKey = (area, stage) => "n_" + [area,stage].map(value => String(value).padStart(2,"0")).join("_");
const quotes = read("datasets/economy/market-quotes.json");
const traceQuotes = quotes.filter(row => row.era === "Blustone 2" && row.currency === "Fight Chips");
assert.ok(traceQuotes.length > 0);
for (const row of traceQuotes) assert.deepEqual([row.quantity,row.lot_price],[budget.traceLotQty,budget.traceLotChips]);
assert.deepEqual(observations.map(row => row.collected_rupees), opening.firstGold);
assert.ok(observations.every(row => row.fuel === opening.stageFuel));
assert.equal(opening.firstRecruitGiftManda, opening.firstRecruitFeeManda);

let fuel = opening.fuel, cap = opening.fuelCap;
const openingWallets = [];
for (const observation of observations) {
  fuel -= observation.fuel;
  assert.ok(fuel >= 0);
  if (opening.levelUpStages.includes(observation.area)) {
    fuel += opening.levelUpFuel;
    cap += opening.levelUpCapIncrease;
  }
  openingWallets.push([fuel,cap]);
}
assert.deepEqual(openingWallets.slice(0,4), [[114,61],[108,61],[102,61],[156,62]]);

for (const values of Object.values(regions)) {
  if (Array.isArray(values)) assert.equal(values.length,regions.stageCount.length,"Every region needs a complete balance row");
}
assert.equal(opening.hunterExp.length,opening.firstGold.length);
const stagePlan = [];
for (const [index,count] of regions.stageCount.entries()) {
  for (let stage = 1; stage <= count; stage++) {
    const id = stageKey(index + 1,stage);
    const repeat = regions.replayGold[index];
    const first = index === 0 && stage <= observations.length
      ? opening.firstGold[stage - 1] : repeat + regions.firstClearBonusGold[index];
    stagePlan.push({id, first, repeat, fuel: regions.fuel[index]});
  }
}
assert.deepEqual(stagePlan.slice(0,stageIds.length).map(row => row.id),stageIds);
assert.deepEqual(stagePlan.slice(stageIds.length).map(row => row.id),Array.from({length:140},(_,i)=>stageKey(6+Math.floor(i/10),i%10+1)));
const repeatYield = regions.fuel.map((cost, index) => {
  const wins = Math.floor(regions.fuelShopBundle / cost);
  const sellable = regions.materialsPerWin[index] * budget.vendorGoldPerCampaignMaterial
    + regions.toolboxesPerWin[index] * budget.vendorGoldPerToolbox;
  const maxGold = (regions.replayGold[index] + sellable) * wins;
  // Check the fractional long-run rate too. Leftover Fuel carries over.
  assert.ok((regions.replayGold[index] + sellable) * regions.fuelShopBundle < cost * regions.fuelShopRupees);
  return {area:index + 1, wins, maxGold, leftoverFuel:regions.fuelShopBundle % cost};
});
const targetSearchDays = targetedSearch.requiredTraces.map((threshold,i) => {
  const dailyCapsules = targetedSearch.sixWinDailyCapsules[i] + targetedSearch.firstBountyCapsules;
  const entry = targetedSearch.capsuleCost[i], playCap = targetedSearch.basePlaysPerDay[i];
  assert.ok(dailyCapsules > 0 && entry > 0 && playCap > 0 && targetedSearch.tracesPerWin[i] > 0);
  let capsules = 0, traces = 0, day = 0;
  while (traces < threshold) {
    day++;
    capsules += dailyCapsules;
    const wins = Math.min(Math.floor(capsules/entry),playCap);
    capsules -= wins*entry;
    traces += wins*targetedSearch.tracesPerWin[i];
  }
  return day;
});
const weekManda = 7 * budget.dailyCompletionManda + sum(budget.loginManda);
const weekBounties = 7 * sum(budget.dailyQuestGold);
const promotionFees = gym.promotionFeePerRealPartnerByRank.map((fee,i) => fee * gym.promotionPartnerCountByRank[i]);
assert.equal(gym.forgeDestinationAndBoxAnchors.at(-1)[0], 50);
assert.deepEqual(gym.forgeDestinationAndBoxAnchors.at(-1).slice(1), [320,27]);
assert.equal(gym.forgeDestinationEndAndGold.at(-1)[1], 50000);
assert.deepEqual(promotionFees, [1000,3000,12000,60000]);
const wallet = {rupees:0, freeManda:0};
let firstBundleDay = null, firstTrainerDay = null;
for (let day=1; day<=28; day++) {
  wallet.rupees += sum(budget.dailyQuestGold) + 6 * regions.replayGold[0];
  wallet.freeManda += budget.dailyCompletionManda + budget.loginManda[(day-1)%7];
  if (firstTrainerDay === null && wallet.rupees >= 9000) firstTrainerDay = day;
  if (firstBundleDay === null && wallet.freeManda >= budget.premiumBundleManda) firstBundleDay = day;
}
// Interpolate destination-level material quotes with half-up integer rounding.
function forgeQuote(level) {
  const anchors = gym.forgeDestinationAndBoxAnchors;
  const upperIndex = anchors.findIndex(row => row[0] >= level);
  const upper = anchors[upperIndex], lower = anchors[Math.max(0,upperIndex-1)];
  const costs = upper.slice(1).map((value,i) => upper === lower ? value :
    Math.round(lower[i+1] + (value-lower[i+1]) * (level-lower[0])/(upper[0]-lower[0])));
  return [gym.forgeDestinationEndAndGold.find(([end]) => level <= end)[1], ...costs];
}
const fullSlot = [0,0,0];
for (let level=2; level<=50; level++) {
  forgeQuote(level).forEach((qty,i) => { fullSlot[i] += qty; });
}
const lateArea = regions.stageCount.length-1;
const workshopWins = regions.workshopDailyRequiredWins;
assert.ok(workshopWins >= budget.dailyQuestGoalWins.at(-1));
const dailyWorkshopIncome = [
  sum(budget.dailyQuestGold) + regions.replayGold[lateArea]*workshopWins + regions.workshopDailyRupeesByRegion[lateArea],
  regions.toolboxesPerWin[lateArea]*workshopWins + regions.workshopDailyBoxesByRegion[lateArea],
  Math.floor(workshopWins/regions.advancedToolboxEveryWins[lateArea]) + regions.workshopDailyAdvancedBoxesByRegion[lateArea],
];
const daysToFundSlot = Math.max(...fullSlot.map((amount,i) => Math.ceil(amount/dailyWorkshopIncome[i])));
console.log(JSON.stringify({stageIds:stagePlan.length,
  goldFromAllFirstVictories:sum(stagePlan.map(row => row.first)),
  openingFirstGold:sum(opening.firstGold), openingWallets,
  rupeeRefillRepeatReturns:repeatYield, weekManda, weekBounties, firstBundleDay, firstTrainerDay,
  winsToBuyFiveTraces:Math.ceil(budget.traceLotChips/budget.arenaChipWin),
  maxDailyMirageFragments:budget.mirageRewardedFloorsPerDay * budget.mirageFragmentsFirstFloor,
  targetSearchDays, promotionFees, forgeOneSlotGoldBasicAdvanced:fullSlot, dailyWorkshopIncome, daysToFundSlot}, null, 2));
