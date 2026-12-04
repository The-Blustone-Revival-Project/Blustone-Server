import { readFileSync } from "node:fs";
import { repositoryPath } from "./paths.js";

export function readBalanceTable<T>(file: string): T {
  return JSON.parse(readFileSync(repositoryPath("resources/reference/balance", file + ".json"), "utf8"));
}
export const economy = readBalanceTable<{
  opening: { levelUpFuel:number; levelUpCapIncrease:number; gymTrainingPartner:string; gymAdvancementPartner:string; dispatchRuns:number; dispatchHunterExp:number; dispatchScarExp:number; firstGold:number[]; teamExp:number[]; hunterExp:number[] };
  teamProgression: {openingThroughLevel:number; middleThroughLevel:number; middleLevelFuel:number; lateLevelFuel:number;
    lateLevelCapIncrease:number; postCampaignSixWinTeamExp:number};
  expeditionStageDrops: Record<string,readonly string[] | undefined>;
  rustyMetalStageAnchors: number[];
  regions: Record<string, number[]> & { stageCount:number[] };
  gym: { trainingFeePerPartnerByRank:number[]; promotionFeePerRealPartnerByRank:number[] };
}>("economy-model");
export const coreCurves = readBalanceTable<{cards:Record<string,{rows:number[][]}>}>("core-curves").cards;
type Sprite = {sprite:string[]};
export const artwork = readBalanceTable<{
  hunters: Record<string, {skills:(string[]|null)[];equipment:(string[]|null)[];portrait:string[]|null;trace:string[]|null;tracePack?:string}>;
  items: Record<string, Sprite>;
  localPresentation: {neutralEpisodeRewardTile:Sprite; trainerRankPresentation:Record<string,Sprite & {ownedPortraitFromRank?:string}>};
}>("icon-assignments");

export function hunterTraceSprite(id: string, packs: ReadonlySet<string>) {
  const art = artwork.hunters[id];
  return packs.has(art?.tracePack ?? "UI_ITEM_CHA.jet") ? art?.trace?.[0] : undefined;
}

export function campaignRegion(id:string) {
  const match = /^n_(\d{2})_(\d{2})$/.exec(id);
  if (!match) return undefined;
  const region = Number(match[1]) - 1, stage = Number(match[2]);
  if (region < 0 || region >= economy.regions.stageCount.length || stage < 1 || stage > economy.regions.stageCount[region]) return undefined;
  return {region, stage};
}
