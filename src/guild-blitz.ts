import {validateBlitzResult,type BlitzResult} from "./guild-blitz-result.js";
import {validateBlitzCombat,type BlitzCombat} from "./guild-blitz-combat.js";
import { readBalanceTable } from "./economy-data.js";
import { GVG_PHASE_TIMES, gvgPhaseAt, type GvgScheduleTimes } from "./gvg-phase.js";
import { parseGvgReference } from "./gvg-reference.js";
import { parseGvgInstance, type GvgCard } from "./gvg-instance.js";

import { blitzDefensePoints, blitzDeployed, validateBlitzField, type BlitzFieldState } from "./guild-blitz-field.js";

const terms = readBalanceTable<{
  minimumMembers:number; phaseHoursFromMondayUTC:number[]; defense:{minimumHunterCP:number};
  camps:{id:string;name:string;links:string[]}[];
  points:{defeat:number;firstAttempt:number;secondAttempt:number;survivingHunter:number;emptyAttackerSlot:number};
  infiniteRewardRupees:{defeat:number;victory:number};
  rewardTiers:{minCP:number;maxCP:number;rupees:number;metronFragments:number}[];
}>("guild-blitz");
const fragment = "local_metron_fragment";
const registry = {cards:new Set<string>(),items:new Set([fragment]),skins:new Set<string>()};

export function blitzCalendar(now:number) {
  const day = Math.floor(now / 86_400_000);
  const monday = (day - (day + 3) % 7) * 86400;
  // The client changes phase strictly AFTER a boundary; expose the final
  // second of the preceding phase. The cache refresh timestamp is absolute.
  if (!Number.isSafeInteger(now) || monday <= 0 || monday+604800 > 0x7fffffff)
    throw new RangeError("Guild Blitz calendar exceeds the native clock");
  const schedule = Object.fromEntries(GVG_PHASE_TIMES.map((key,i)=>
    [key,monday+terms.phaseHoursFromMondayUTC[i]*3600-(key==="next_gvg_dtm"?0:1)])) as GvgScheduleTimes;
  return {id:"blitz-"+new Date(monday*1000).toISOString().slice(0,10), min_entry_cnt:terms.minimumMembers, ...schedule};
}

export function blitzReference(now:number) {
  const reward = terms.rewardTiers.map(tier=>({min_cp:tier.minCP,max_cp:tier.maxCP,
    vip_exp:0,honor:0,free_iap:0,paid_iap:0,ap:0,bp:0,gold:tier.rupees,
    card_list:"[]",skin_list:"[]",item_list:JSON.stringify([{id:fragment,qty:tier.metronFragments}])}));
  const preview = (gold:number)=>({vip_exp:0,honor:0,free_iap:0,paid_iap:0,ap:0,bp:0,gold,card_list:"[]",skin_list:"[]",item_list:"[]"});
  const p = terms.points;
  return parseGvgReference({result_code:1,ret_data:{gvg:blitzCalendar(now),reward,
    // The original top reward cell loads its victory panel from the second wire row.
    inf_reward:[preview(terms.infiniteRewardRupees.defeat),preview(terms.infiniteRewardRupees.victory)],
    point:[p.defeat,p.firstAttempt,p.secondAttempt,p.survivingHunter,p.emptyAttackerSlot].map((val,index)=>({id:index+1,val})),
    camp:terms.camps.map(c=>({camp_id:c.id,name:c.name,min_cp:terms.defense.minimumHunterCP,link_camp:JSON.stringify(c.links)}))}},registry);
}

export interface BlitzEntry extends BlitzFieldState { matchVersion?:2; result?:BlitzResult; combat?:BlitzCombat; season:string; guild:number; registered:number; role:number; contribution:number; cards:GvgCard[]; cp:number }

type RegisteredMember = {pvid:number; entry:BlitzEntry};
type Pairing = {enemy:number; infinite:boolean};

export function blitzOpponents(members:readonly RegisteredMember[]) {
  const guilds=new Map<number,{id:number;count:number;strength:number}>();
  for (const {entry} of members) {
    const guild=guilds.get(entry.guild) ?? {id:entry.guild,count:0,strength:0};
    guild.count++;
    guild.strength+=entry.cp;
    guilds.set(guild.id,guild);
  }
  const eligible=[...guilds.values()].filter(g=>g.count>=terms.minimumMembers);
  const pairs=new Map<number,Pairing>();
  const pair=(ids:number[],infinite:boolean)=>{
    for (let i=0;i+1<ids.length;i+=2) {
      pairs.set(ids[i],{enemy:ids[i+1],infinite});
      pairs.set(ids[i+1],{enemy:ids[i],infinite});
    }
  };
  // Existing seasons can already have deployed teams or combat receipts against the old opponent.
  if (eligible.length>=4 && members.every(m=>m.entry.matchVersion===2)) {
    eligible.sort((a,b)=>b.strength-a.strength || a.id-b.id);
    pair(eligible.splice(0,4).map(g=>g.id),true);
  }
  pair(eligible.map(g=>g.id).sort((a,b)=>a-b),false);
  return pairs;
}

export function blitzMatch(entries:readonly RegisteredMember[],guild:number) {
  const match=blitzOpponents(entries).get(guild);
  if (!match) return {enemy:0,commander:0,infinite:false};
  const members=entries.filter(m=>m.entry.guild===guild);
  let commander=members[0];
  for (const member of members) {
    const old=commander;
    // The original help orders leader, supervisor, member, then contribution.
    const role=Math.min(3,member.entry.role), otherRole=Math.min(3,old.entry.role);
    if (role<otherRole || role===otherRole && (member.entry.contribution>old.entry.contribution ||
        member.entry.contribution===old.entry.contribution && member.pvid<old.pvid)) commander=member;
  }
  return {...match,commander:commander.pvid};
}

export function blitzInstance(entry?:BlitzEntry,match={enemy:0,commander:0,infinite:false},autoRegister=false) {
  return {enemy_guild_id:match.enemy,inf_gvg:Number(match.infinite),auto_register:Number(autoRegister),
    user:{guild_id:entry?.guild ?? 0,total_cp:entry?.cp ?? 0,offense_point:entry?.combat?.offense ?? 0,defense_point:entry ? blitzDefensePoints(entry) : 0,commander:match.commander},
    card_list:(entry?.cards ?? []).map(c=>({...c,...(entry?.combat?.spent?.[c.ref_id] && {enemy_camp_id:entry.combat.spent[c.ref_id]})})),deployed_list:blitzDeployed(entry)};
}

export function validateBlitzEntry(raw:unknown):BlitzEntry {
  const e=raw as BlitzEntry;
  if (!e || (e.matchVersion!==undefined && e.matchVersion!==2) || !Number.isSafeInteger(e.registered) || e.registered<1 || !Number.isInteger(e.guild) || e.guild<1 || e.guild>0xffffffff ||
      ![1,2,3,4].includes(e.role) || !Number.isSafeInteger(e.contribution) || e.contribution<0 ||
      !Array.isArray(e.cards) || !e.cards.length)
    throw new TypeError("Invalid saved Guild Blitz registration");
  const calendar=blitzCalendar(e.registered*1000);
  if (e.season!==calendar.id || gvgPhaseAt(calendar,e.registered)!==2)
    throw new TypeError("Saved Guild Blitz registration falls outside its season");
  const field=validateBlitzField(e,calendar.deploy_begin_dtm,calendar.combat_begin_dtm,calendar.calc_begin_dtm);
  const combat=validateBlitzCombat(e,calendar.combat_begin_dtm,calendar.calc_begin_dtm);
  const parsed=parseGvgInstance({result_code:1,ret_data:{...blitzInstance(e),card_list:e.cards}});
  const ids=new Set(parsed.card_list.map(c=>c.ref_id));
  if (ids.size!==e.cards.length || e.cards.some(c=>!c.ref_id || c.cp<0 || c.level<1 || c.rank<1) ||
      e.cp!==e.cards.reduce((sum,c)=>sum+c.cp,0) || e.cp>0x7fffffff)
    throw new TypeError("Invalid saved Guild Blitz roster");
  return {...(e.matchVersion && {matchVersion:e.matchVersion}),season:e.season,guild:e.guild,registered:e.registered,role:e.role,contribution:e.contribution,cp:e.cp,cards:parsed.card_list,...field,...combat,...validateBlitzResult(e.result,e.guild)};
}
