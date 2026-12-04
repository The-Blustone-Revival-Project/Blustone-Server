import { campaignMode } from "./campaign.js";
import { campaignRegion, economy } from "./economy-data.js";

export const LOCAL_CAMPAIGN_FIRST_CLEAR_TEAM_EXP = 30;
export const openingProgressionEnabled = campaignMode() === "full" && !process.env.BLUSTONE_MONSTER_IDS?.trim();
export const snowfieldStarterPartyEnabled = openingProgressionEnabled;

export function snowfieldBattleTerms(stageId: string) {
  const position = campaignRegion(stageId);
  if (!position) return undefined;
  const {region, stage} = position;
  const opening = region === 0 && stage <= economy.opening.firstGold.length;
  return {
    fuel: economy.regions.fuel[region],
    cardExp: opening ? economy.opening.hunterExp[stage - 1] : economy.regions.hunterExp[region],
    replayGold: economy.regions.replayGold[region],
    teamExp: opening ? economy.opening.teamExp[stage - 1] : economy.regions.teamExpFirst[region],
  };
}
export function campaignFirstClearGold(stageId: string, balanced = true): number {
  const position = campaignRegion(stageId);
  if (!position || !balanced) return 10;
  const {region, stage} = position;
  return (region === 0 ? economy.opening.firstGold[stage - 1] : undefined) ??
    economy.regions.replayGold[region] + economy.regions.firstClearBonusGold[region];
}

export interface ExpeditionLevelTerms {
  openingThrough: number; middleThrough: number;
  openingFuel: number; middleFuel: number; lateFuel: number;
  capacity: number; lateCapacity: number; dailyTeamExp: number;
}

// Capture the whole schedule. Other progression can change the party's team
// level between starting a battle and settling its result.
export function expeditionLevelTerms(): ExpeditionLevelTerms {
  const {opening,teamProgression: terms} = economy;
  return {
    openingThrough: terms.openingThroughLevel, middleThrough: terms.middleThroughLevel,
    openingFuel: opening.levelUpFuel, middleFuel: terms.middleLevelFuel, lateFuel: terms.lateLevelFuel,
    capacity: opening.levelUpCapIncrease, lateCapacity: terms.lateLevelCapIncrease, dailyTeamExp: terms.postCampaignSixWinTeamExp,
  };
}

export function validateExpeditionLevelTerms(value: unknown): asserts value is ExpeditionLevelTerms {
  const row = value as ExpeditionLevelTerms | null;
  if (!row || ![row.openingThrough,row.middleThrough,row.openingFuel,row.middleFuel,row.lateFuel,
      row.capacity,row.lateCapacity,row.dailyTeamExp].every(n => Number.isSafeInteger(n) && n >= 0 && n <= 0xffffffff) ||
      row.openingThrough < 1 || row.middleThrough < row.openingThrough)
    throw new TypeError("Invalid captured Expedition team level rewards");
}

export function expeditionLevelAward(terms: ExpeditionLevelTerms, previous: number, current: number) {
  const opening = Math.min(current,terms.openingThrough) - Math.min(previous,terms.openingThrough);
  const late = Math.max(0,current-terms.middleThrough) - Math.max(0,previous-terms.middleThrough);
  const middle = current - previous - opening - late;
  return {
    fuel: opening*terms.openingFuel + middle*terms.middleFuel + late*terms.lateFuel,
    capacity: (opening+middle)*terms.capacity + late*terms.lateCapacity,
  };
}
