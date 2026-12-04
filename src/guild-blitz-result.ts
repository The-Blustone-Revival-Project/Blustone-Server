import {readBalanceTable} from "./economy-data.js";
import {blitzDefensePoints,blitzGuildPoints,type BlitzParticipant} from "./guild-blitz-field.js";
import type {SpecialSupplyRow} from "./special-supply.js";
import {METRON_FRAGMENT} from "./hunter-progression.js";

const rules=readBalanceTable<{
  minGuildWinningPoints:number; minPersonalWinningPoints:number;
  infiniteRewardRupees:{defeat:number;victory:number};
  result:{defeatPercent:number;contributionPercent:number};
  rewardTiers:{minCP:number;maxCP:number;rupees:number;metronFragments:number}[];
}>("guild-blitz");

export type BlitzResult={
  contributionPercent:number; oppositeGuild:number; point:number; oppositePoint:number;
  mvp:{pvid:number;point:number}[];
};

const uint=(n:unknown,max=0x7fffffff)=>typeof n==="number" && Number.isInteger(n) && n>=0 && n<=max;

export function validateBlitzResult(result:BlitzResult | undefined,guild:number) {
  if (result===undefined) return {};
  if (!result || !uint(result.oppositeGuild,0xffffffff) || !result.oppositeGuild || result.oppositeGuild===guild ||
      !uint(result.contributionPercent,100) || !uint(result.point) || !uint(result.oppositePoint) || !Array.isArray(result.mvp) ||
      result.mvp.some((m,i)=>!m || !uint(m.pvid,0xffffffff) || !m.pvid || !uint(m.point) || m.point===0 ||
        i>0 && (result.mvp[i-1].point<m.point || result.mvp[i-1].point===m.point && result.mvp[i-1].pvid>=m.pvid)) ||
      new Set(result.mvp.map(m=>m.pvid)).size!==result.mvp.length)
    throw new TypeError("Malformed weekly Blitz result");
  return {result:structuredClone(result)};
}

export function blitzSideResult(allies:BlitzParticipant[],enemies:BlitzParticipant[]):BlitzResult {
  const mvp=allies.map(({pvid,entry})=>({pvid,point:blitzDefensePoints(entry)+(entry.combat?.offense ?? 0)}))
    .filter(row=>row.point>0).sort((a,b)=>b.point-a.point || a.pvid-b.pvid);
  return {contributionPercent:0,point:blitzGuildPoints(allies,enemies),oppositePoint:blitzGuildPoints(enemies,allies),
    oppositeGuild:enemies[0].entry.guild,mvp};
}

export function blitzAward(result:BlitzResult,pvid:number,totalCP:number,infinite=false) {
  if (result.point<rules.minGuildWinningPoints || !result.mvp.some(m=>m.pvid===pvid && m.point>=rules.minPersonalWinningPoints)) return;
  // GetCurRewardInfo uses inclusive minimum and exclusive maximum.
  const tier=rules.rewardTiers.find(row=>totalCP>=row.minCP && totalCP<row.maxCP);
  if (!tier) return;
  const won=result.point>result.oppositePoint;
  const percent=won || infinite ? 100 : rules.result.defeatPercent;
  const bonus=infinite ? rules.infiniteRewardRupees[won ? "victory" : "defeat"] : 0;
  return {contributionPercent:rules.result.contributionPercent,gold:Math.floor(tier.rupees*percent/100)+bonus,fragments:Math.floor(tier.metronFragments*percent/100)};
}

export function blitzResultView(result:BlitzResult,parcel?:SpecialSupplyRow) {
  const qty=parcel?.blitz?.fragments ?? 0;
  return {summary:{my:{point:result.point,is_win:Number(result.point>result.oppositePoint),contribution_multi:result.contributionPercent,
    free_iap:0,ap:0,bp:0,gold:parcel?.gold ?? 0,item_list:JSON.stringify(qty?[{id:METRON_FRAGMENT,qty}]:[])},
    opposite:{point:result.oppositePoint}},mvp:structuredClone(result.mvp)};
}
