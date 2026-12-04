import {readBalanceTable} from "./economy-data.js";
import {availableCostumes,grantEventCostume} from "./boutique.js";
import {hunterSearchTerms} from "./targeted-search.js";
import {type LocalGameState,type LocalItemInstance} from "./game.js";
import {addEconomyItem} from "./economy-inventory.js";

const event = readBalanceTable<{tokenId:string;tokenArt:string;tokensPerFirstDailyStage:number;maxRewardedStagesPerUTCDate:number;
  traceLot:[number,number];costumeTokens:number}>("expedition-event");
export const eventItem = {id:event.tokenId,name:"Expedition Festival Token",desc:"Exchange tokens in My Info.",
  thumbnail_id:event.tokenArt,rank:1,use_type:0,effect:"",sell_price:0,collect_qty:0};
export function eventEarned(counters:Record<string,number>,id:string,day:number) {
  if (day !== counters.eventDay) {
    if(day<(counters.eventDay??-1))return 0;
    counters.eventDay=day;counters.eventStageCount=0;
  }
  const key="event:"+id;
  if(counters[key]===day || counters.eventStageCount>=event.maxRewardedStagesPerUTCDate)return 0;
  counters[key]=day;counters.eventStageCount++;
  return event.tokensPerFirstDailyStage;
}
function featured(now:number) {
  const pool = availableCostumes().filter(skin=>hunterSearchTerms(skin.target_card));
  return pool[Math.floor((now/86_400_000+3)/7)%pool.length];
}
export function eventChoices(now=Date.now()) {
  const skin=featured(now);
  if(!skin)return [];
  return [{id:"traces:"+skin.ref_id,label:event.traceLot[0]+" tokens → "+event.traceLot[1]+" "+skin.title.split(" Outfit")[0]+" traces"},
    {id:"costume:"+skin.ref_id,label:event.costumeTokens+" tokens → "+skin.title}];
}
export function exchangeEventTokens(game:LocalGameState,item:LocalItemInstance,choice:string,now=Date.now()){
  const skin=featured(now);
  if(!skin || !eventChoices(now).some(option=>option.id===choice))throw new Error("The weekly Festival selection has changed");
  const traces=choice.startsWith("traces:");
  const cost=traces?event.traceLot[0]:event.costumeTokens;
  if(item.ref_id!==event.tokenId || item.qty<cost)throw new Error("Insufficient Festival tokens");
  const result=traces?addEconomyItem(game,hunterSearchTerms(skin.target_card)!.traceId,event.traceLot[1]).ref_id :
    grantEventCostume(game,skin.ref_id);
  item.qty-=cost;
  return result;
}
