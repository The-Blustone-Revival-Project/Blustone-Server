import type {BlitzEntry} from "./guild-blitz.js";
import {blitzDefensePoints,blitzSlot,blitzTeamHP,blitzTeamAlive,liveBlitzSelection,type BlitzParticipant,type BlitzTeam} from "./guild-blitz-field.js";
import {readBalanceTable} from "./economy-data.js";

const rules=readBalanceTable<{
  camps:{id:string;links:string[]}[];
  points:{defeat:number;firstAttempt:number;secondAttempt:number;survivingHunter:number;emptyAttackerSlot:number};
}>("guild-blitz");

type Target={camp:string;order:string;owner:number};
type Selection=Target & {at:number;hunters?:string[];attempt?:number};
type ResultRow={ref_id:string;remain_hp:number;dmg:number;heal:number;tank:number};
type Point={point_id:number;val:number;multi:number};
type Result={order:string;[key:string]:string|{ref_id:string;remain_hp:number}};
type Receipt={user:{offense_point:number;defense_point:number};point_detail:Point[];camp:Result};
export interface BlitzCombat {
  selection?:Selection;
  spent?:Record<string,string>;
  offense?:number;
  last?:{my:ResultRow[];enemy:ResultRow[];receipt:Receipt};
}

function check(condition:unknown,message:string):asserts condition {
  if (!condition) throw new TypeError(message);
}
const uint=(n:unknown,max=0x7fffffff)=>typeof n==="number" && Number.isInteger(n) && n>=0 && n<=max;
const knownCamp=(id:string)=>rules.camps.some(c=>c.id===id);

function resultRows(raw:unknown):ResultRow[] {
  if (raw===null) return []; // The native JSON builder stays null until its first log entry.
  check(Array.isArray(raw) && raw.length<=4,"Invalid Blitz combat results");
  const rows=raw.map(row=>{
    check(row && typeof row.ref_id==="string" && row.ref_id.length>0 && (row.remain_hp===-1 || uint(row.remain_hp,10000)) &&
      uint(row.dmg) && uint(row.heal) && uint(row.tank),"Invalid Hunter combat result");
    const {ref_id,remain_hp,dmg,heal,tank}=row;
    return {ref_id,remain_hp,dmg,heal,tank};
  });
  check(new Set(rows.map(r=>r.ref_id)).size===rows.length,"Duplicate Hunter combat result");
  return rows.sort((a,b)=>a.ref_id.localeCompare(b.ref_id));
}

function decode(raw:unknown):unknown {
  check(typeof raw==="string","Expected an encoded Blitz list");
  try{return JSON.parse(raw);}catch{throw new TypeError("Invalid encoded Blitz list");}
}
export function validateBlitzCombat(entry:BlitzEntry,start:number,end:number) {
  const combat=entry.combat;
  if (combat===undefined) return {};
  check(combat && typeof combat==="object" && !Array.isArray(combat),"Invalid saved Blitz combat");
  const {selection,spent,offense,last}=combat;
  const available=(id:string)=>entry.cards.some(c=>c.ref_id===id) && !entry.teams?.some(t=>t.hunters.includes(id));
  if (spent!==undefined) check(spent && typeof spent==="object" && !Array.isArray(spent) &&
    Object.entries(spent).every(([id,camp])=>available(id) && knownCamp(camp)),"Invalid spent Blitz Hunters");
  if (selection!==undefined) {
    check(selection && knownCamp(selection.camp) && /^[1-9]\d?$/.test(selection.order) && uint(selection.owner,0xffffffff) &&
      selection.owner>0 && uint(selection.at) && selection.at>start && selection.at<=end,"Invalid saved Blitz target");
    if (selection.hunters!==undefined) check(uint(selection.attempt) && selection.attempt!>0 && Array.isArray(selection.hunters) && selection.hunters.length>0 &&
      selection.hunters.length<=4 && new Set(selection.hunters).size===selection.hunters.length &&
      selection.hunters.every(id=>spent?.[id]===selection.camp),"Invalid active Blitz attack");
  }
  check(offense===undefined || uint(offense),"Invalid saved Blitz offense score");
  if (last!==undefined) {
    check(last && Array.isArray(last.my) && Array.isArray(last.enemy),"Invalid saved Blitz reports");
    const my=resultRows(last.my),enemy=resultRows(last.enemy),receipt=last.receipt;
    check(my.every(r=>spent && Object.hasOwn(spent,r.ref_id)) && receipt?.user?.offense_point===(offense ?? 0) &&
      receipt.user.defense_point===blitzDefensePoints(entry) && Array.isArray(receipt.point_detail) &&
      receipt.point_detail.every(p=>p && uint(p.point_id,5) && p.point_id>0 && uint(p.val) && uint(p.multi,4)) &&
      typeof receipt.camp?.order==="string" && /^[1-9]\d?$/.test(receipt.camp.order),"Invalid saved Blitz settlement");
    const cards=Array.from({length:4},(_,i)=>receipt.camp["card_"+(i+1)]);
    check(cards.every(c=>typeof c==="object" && c && typeof c.ref_id==="string" && uint(c.remain_hp,10000)) &&
      enemy.every(r=>cards.some(c=>typeof c==="object" && c.ref_id===r.ref_id && (r.remain_hp===-1 || c.remain_hp===r.remain_hp))),
      "Invalid saved Blitz settlement camp");
  }
  return {combat:structuredClone(combat)};
}

function reachable(camp:string,teams:BlitzTeam[]):boolean {
  const incoming=rules.camps.filter(c=>c.links.includes(camp));
  return !incoming.length || incoming.some(c=>
    !teams.some(t=>t.camp===c.id && blitzTeamAlive(t)) && reachable(c.id,teams));
}
function resultCamp(team:BlitzTeam):Result {
  const result:Result={order:team.order};
  team.hunters.forEach((ref_id,i)=>result["card_"+(i+1)]={ref_id,remain_hp:blitzTeamHP(team)[i]});
  return result;
}

export function planBlitzCombat(route:string,payload:Record<string,unknown>,attacker:BlitzParticipant,
    allies:BlitzParticipant[],enemies:BlitzParticipant[],capacity:number,now:number,open:boolean):
    {data:unknown;actor?:BlitzEntry;defender?:{pvid:number;entry:BlitzEntry}} {
  const entry=attacker.entry, combat=entry.combat ?? {};
  const actor=(next:BlitzCombat):BlitzEntry=>{
    const {combat:previous,...registration}=entry;
    return Object.keys(next).length ? {...registration,combat:next} : registration;
  };
  const selection=liveBlitzSelection(entry,now);
  const {selection:prior,...rest}=combat;
  check(!prior || now>=prior.at,"Blitz attack clock moved backwards");
  if (!open) check(route==="/gvg/CombatEnd","Blitz combat is closed");
  if (route==="/gvg/CombatCancel") return {data:{},...(prior && {actor:actor(rest)})};
  let my:ResultRow[]=[], enemy:ResultRow[]=[];
  if (route==="/gvg/CombatEnd") {
    my=resultRows(decode(payload.my));
    enemy=resultRows(decode(payload.enemy));
    if (!prior && combat.last && JSON.stringify([my,enemy])===JSON.stringify([combat.last.my,combat.last.enemy]))
      return {data:combat.last.receipt};
  }
  check(open,"Blitz combat is closed");
  const ready=route==="/gvg/CombatReady";
  check(ready || selection,"No live Blitz attack selection");
  const slot=ready ? blitzSlot(typeof payload.camp_id==="string"?payload.camp_id:"",payload.order,capacity) : selection!;
  const owner=enemies.find(m=>m.entry.teams?.some(t=>t.camp===slot.camp && t.order===slot.order));
  const team=owner?.entry.teams?.find(t=>t.camp===slot.camp && t.order===slot.order);
  check(owner && team && blitzTeamAlive(team),"No surviving opposing defense at this slot");
  check(ready || selection?.owner===owner.pvid,"Opposing Blitz team changed");
  const replaceTeam=(next:BlitzTeam)=>({pvid:owner.pvid,entry:{...owner.entry,teams:owner.entry.teams!.map(t=>t===team?next:t)}});
  check(!allies.some(m=>{
      const s=liveBlitzSelection(m.entry,now);
      return m.pvid!==attacker.pvid && s?.owner===owner.pvid && s.camp===slot.camp && s.order===slot.order;
  }),"A guildmate is challenging this defense");
  check(ready || !selection?.hunters || selection.attempt===team.attempts,"This assault has expired");
  if (ready) {
    check(reachable(team.camp,enemies.flatMap(m=>m.entry.teams ?? [])),"No open route to this camp");
    const same=selection?.owner===owner.pvid && selection.camp===slot.camp && selection.order===slot.order;
    check(!selection?.hunters || same,"Finish the active Blitz attack first");
    return {data:{camp:resultCamp(team)},...(!same && {actor:actor({...rest,selection:{
      camp:slot.camp,order:slot.order,owner:owner.pvid,at:now}})})};
  }
  if (route==="/gvg/CombatBegin") {
    const hunters=decode(payload.card_list);
    check(Array.isArray(hunters) && hunters.length>=1 && hunters.length<=4 &&
      hunters.every(id=>typeof id==="string" && entry.cards.some(c=>c.ref_id===id)) &&
      new Set(hunters).size===hunters.length,"Choose one to four distinct registered Hunters");
    const repeated=selection!.hunters!==undefined;
    if (repeated) check(JSON.stringify(selection!.hunters)===JSON.stringify(hunters),"An attack has already begun");
    else check(hunters.every(id=>!Object.hasOwn(combat.spent ?? {},id) && !entry.teams?.some(t=>t.hunters.includes(id))),
      "Blitz attacker already used on offense or defense");
    const cards=hunters.map(ref_id=>({ref_id,enemy_camp_id:slot.camp}));
    const data={card_list:cards,enemy_list:team.hunters.map((id,i)=>({
      ...owner.entry.cards.find(c=>c.ref_id===id)!,remain_hp:blitzTeamHP(team)[i]}))};
    if (repeated) return {data};
    const attempt=(team.attempts ?? 0)+1;
    return {data,actor:actor({...rest,selection:{...selection!,at:now,hunters,attempt},
      spent:{...combat.spent,...Object.fromEntries(hunters.map(id=>[id,slot.camp]))}}),
      defender:replaceTeam({...team,attempts:attempt})};
  }
  const hunters=selection!.hunters;
  check(hunters && my.every(r=>hunters.includes(r.ref_id)),"Attacking team does not match Begin");
  const initial=blitzTeamHP(team);
  check(enemy.every(r=>team.hunters.includes(r.ref_id)),"Unknown defending Hunter");
  const remaining=team.hunters.map((id,i)=>{
    const row=enemy.find(r=>r.ref_id===id);
    if (!row || row.remain_hp===-1) return initial[i];
    check(initial[i]>0 || row.remain_hp===0,"Defender was down before this assault");
    return row.remain_hp;
  });
  const won=remaining.every(n=>n===0);
  const survivors=hunters.length-my.filter(r=>r.remain_hp===0).length;
  const p=rules.points, attempt=team.attempts!;
  const point_detail:Point[]=[];
  const award=(point_id:number,val:number,multi:number)=>{if(multi)point_detail.push({point_id,val,multi});};
  if (won) {
    award(1,p.defeat,1);
    if (attempt===1) award(2,p.firstAttempt,1);
    if (attempt===2) award(3,p.secondAttempt,1);
    award(4,p.survivingHunter,survivors);
    award(5,p.emptyAttackerSlot,4-hunters.length);
  }
  const point=point_detail.reduce((sum,row)=>sum+row.val*row.multi,0);
  const offense=(combat.offense ?? 0)+point;
  const next={...team,hp:remaining,defenses:(team.defenses ?? 0)+(won?0:1),
    ...(won && {clear:{pvid:attacker.pvid,point,at:now}})};
  const receipt={user:{offense_point:offense,defense_point:blitzDefensePoints(entry)},point_detail,camp:resultCamp(next)};
  return {data:receipt,actor:actor({...rest,offense,last:{my,enemy,receipt}}),defender:replaceTeam(next)};
}
