import { campaignAreaIds, RECOVERED_CAMPAIGN_STAGE_IDS } from "./campaign.js";
import { eventEarned, eventItem } from "./expedition-event.js";
import type {LocalGameState} from "./game.js";
import {campaignRegion,readBalanceTable} from "./economy-data.js";
import {addEconomyItem} from "./economy-inventory.js";
import {campaignMaterialFamily,revivalCampaignMaterials,revivalWorkshopQuote} from "./revival-services.js";
import {SEARCH_CAPSULE_ID} from "./search-capsules.js";
import { ELEMENT_HEARTS, METRON_CRYSTAL, METRON_FRAGMENT } from "./hunter-progression.js";
import { weeklyBoutiqueAward } from "./boutique.js";

const {weeklyBudget, targetedSearch} = readBalanceTable<{
  weeklyBudget:{dailyQuestGoalWins:number[];dailyQuestGold:number[];dailyCompletionManda:number};
  targetedSearch:{permitClearedStageOrdinal:number[];firstBountyCapsules:number;sixWinDailyCapsules:number[]};
}>("economy-model");

/** The caller owns the battle-id check and commits the detached game once. */
export function expeditionIncome(game:LocalGameState,id:string,now:number) {
  const {region,stage} = campaignRegion(id)!;
  const day = Math.floor(now / 86_400_000);
  const counters = game.economy_counters ??= {};
  const ordinal = region*10+stage;
  const increment = (key:string) => counters[key] = (counters[key] ?? 0)+1;
  if (day < (counters.bountyDay ?? -1)) throw new Error("Expedition clock moved backwards");
  if (day !== counters.bountyDay) {
    counters.bountyDay=day; counters.dailyWins=0; counters.workshopPaid=0;
    for(let r=1;r<=campaignAreaIds.length;r++) counters["workshopWins"+r]=0;
  }
  const wins = increment("dailyWins");
  const area = region+1;
  const attr = stage === 10 ? ([1,2,3] as const)[region % 3] : undefined;
  const materials = revivalCampaignMaterials({region:area,stageOrdinal:ordinal,
    regionWins:increment("regionWins"+area),familyWins:increment("familyWins"+area+"_"+campaignMaterialFamily(ordinal)),
    attribute:attr,bossAttributeWins:attr ? increment("bossWins"+attr) : undefined});
  const index = weeklyBudget.dailyQuestGoalWins.indexOf(wins);
  let gold = weeklyBudget.dailyQuestGold[index] ?? 0;
  if (wins===1) {
    const previous=counters.veteranPoints??0;
    const week=Math.floor((day+3)/7);
    if(counters.veteranWeek!==week){counters.veteranWeek=week;counters.veteranDays=0;}
    const current=previous+10+(increment("veteranDays")===7?50:0);
    counters.veteranPoints=current;
    gold+=(Math.floor(current/250)-Math.floor(previous/250))*5000;
  }
  const completed = wins === weeklyBudget.dailyQuestGoalWins.at(-1);
  const freeManda = completed ? Number(weeklyBudget.dailyCompletionManda) : 0;
  let capsules = wins === 1 ? targetedSearch.firstBountyCapsules : 0;
  if (wins === 1) materials.push({ref_id: METRON_FRAGMENT, qty: 10});
  if (attr) {
    const week = Math.floor((day + 3) / 7); // UTC Monday.
    if (counters.heartWeek !== week) {
      counters.heartWeek = week;
      counters.heartBossCount = 0;
      for (let index = 1; index <= campaignAreaIds.length; index++) counters["heartBoss" + index] = 0;
    }
    const boss = "heartBoss" + area;
    if (!counters[boss]) {
      counters[boss] = 1;
      if (increment("heartBossCount") === 3) materials.push({ref_id: ELEMENT_HEARTS[attr], qty: 1});
    }
  }
  const cleared = new Set([...game.cleared_stage_ids,id]);
  if (completed) {
    const boutique = weeklyBoutiqueAward(counters,day);
    if (boutique) materials.push(boutique);
    materials.push({ref_id: METRON_CRYSTAL, qty: 1});
    const band = targetedSearch.permitClearedStageOrdinal.filter(n => cleared.size >= n).length;
    capsules += targetedSearch.sixWinDailyCapsules[Math.max(0,band-1)];
  }
  const tokens=eventEarned(counters,id,day);
  if(tokens)materials.push({ref_id:eventItem.id,qty:tokens});
  if(capsules) materials.push({ref_id:SEARCH_CAPSULE_ID,qty:capsules});
  const workshop = revivalWorkshopQuote(area);
  const highest = campaignAreaIds.slice(2).filter(id => cleared.has(id + "_10")).at(-1);
  if (campaignAreaIds[region] === highest && workshop && increment("workshopWins"+area)>=workshop.requiredWins && !counters.workshopPaid) {
    gold += workshop.gold;
    materials.push(...workshop.items);
    counters.workshopPaid=1;
  }
  const grouped = new Map<string,number>();
  for (const row of materials) grouped.set(row.ref_id,(grouped.get(row.ref_id)??0)+row.qty);
  const postCampaignBounty = completed && RECOVERED_CAMPAIGN_STAGE_IDS.every(stage => game.cleared_stage_ids.includes(stage));
  return {gold,freeManda,postCampaignBounty,item:[...grouped].map(([ref,qty])=>addEconomyItem(game,ref,qty))};
}
