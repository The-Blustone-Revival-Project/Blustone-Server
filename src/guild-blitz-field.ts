import type { GuildRecord } from "./guild-lobby.js";
import type { BlitzEntry } from "./guild-blitz.js";
import { readBalanceTable } from "./economy-data.js";

const rules = readBalanceTable<{
  camps: {id:string;links:string[]}[];
  defense: {minimumHunterCP:number; membersPerCampSlot:number; reservationSeconds:number};
  combat:{selectionSeconds:number;battleSeconds:number};
  points: {deploy:number;occupiedCamp:number;rearMultiplier:number;defendersInCapturedCamp:number};
}>("guild-blitz");
const camps = rules.camps.map(camp => camp.id);
type Slot = {camp:string; order:string};
export interface BlitzReservation extends Slot { at:number }
export interface BlitzTeam extends Slot { hunters:string[]; hp?:number[]; attempts?:number; defenses?:number; clear?:{pvid:number;point:number;at:number} }
export interface BlitzFieldState { reservation?:BlitzReservation; teams?:BlitzTeam[]; orders?:Record<string,string> }
export interface BlitzParticipant { pvid:number; nickname:string; profileUrl?:string; entry:BlitzEntry }

const orderTargets = ["main",...camps.flatMap(camp=>["my_"+camp,"enemy_"+camp])];

function validOrder(target:unknown,message:unknown) {
  return typeof target==="string" && orderTargets.includes(target) && typeof message==="string" &&
    message.length<=64 && !message.includes("\0") && Buffer.from(message,"utf8").toString("utf8")===message;
}

export function blitzOrders(entry?:BlitzEntry) {
  return Object.fromEntries(orderTargets.map(key=>[key,entry?.orders?.[key] ?? ""]));
}

export function blitzOrderRows(entry?:BlitzEntry) {
  return Object.entries(entry?.orders ?? {}).map(([type,msg])=>({type,msg}));
}

export function updateBlitzOrder(entry:BlitzEntry,type:unknown,msg:unknown):BlitzEntry {
  if (typeof type!=="string" || typeof msg!=="string" || !validOrder(type,msg))
    throw new TypeError("Invalid Blitz order or message");
  if ((entry.orders?.[type] ?? "")===msg) return entry;
  const {orders:old,...rest}=entry;
  const orders={...old};
  if (msg) orders[type]=msg;
  else delete orders[type];
  return Object.keys(orders).length ? {...rest,orders} : rest;
}

function sameSlot(a:Slot,b:Slot) {
  return a.camp === b.camp && a.order === b.order;
}

function validSlot(slot:Slot) {
  return slot && camps.includes(slot.camp) && typeof slot.order === "string" && /^[1-9]\d?$/.test(slot.order);
}

function validTeam(entry:BlitzEntry,team:BlitzTeam) {
  return validSlot(team) &&
    (team.attempts===undefined || Number.isSafeInteger(team.attempts) && team.attempts>0) &&
    (team.defenses===undefined || Number.isSafeInteger(team.defenses) && team.defenses>=0 && team.defenses<=(team.attempts ?? 0)) &&
    (team.hp===undefined || !!team.attempts && Array.isArray(team.hp) && team.hp.length===4 && team.hp.every(n=>Number.isInteger(n) && n>=0 && n<=10000)) && Array.isArray(team.hunters) && team.hunters.length === 4 &&
    new Set(team.hunters).size === 4 &&
    team.hunters.every(id=>entry.cards.some(card=>card.ref_id===id && card.cp>=rules.defense.minimumHunterCP));
}

export function validateBlitzField(entry:BlitzEntry, deployStart:number, combatStart:number, combatEnd:number):BlitzFieldState {
  const {reservation,teams,orders} = entry;
  if (orders !== undefined && (!orders || typeof orders!=="object" || Array.isArray(orders) ||
      !Object.keys(orders).length || Object.entries(orders).some(([target,msg])=>!msg || !validOrder(target,msg))))
    throw new TypeError("Invalid saved Guild Blitz orders");
  if (reservation !== undefined && (!validSlot(reservation) || !Number.isInteger(reservation.at) ||
      reservation.at<=deployStart || reservation.at>combatStart))
    throw new TypeError("Invalid saved Blitz slot reservation");
  if (teams !== undefined) {
    if (!Array.isArray(teams) || !teams.length || !teams.every(team=>validTeam(entry,team)))
      throw new TypeError("Invalid saved Blitz defense team");
    for (const {clear,hp,attempts,defenses} of teams) {
      if (clear===undefined) continue;
      if (!clear || !Number.isInteger(clear.pvid) || clear.pvid<=0 || clear.pvid>0xffffffff ||
          !Number.isInteger(clear.point) || clear.point<=0 || clear.point>0x7fffffff ||
          !Number.isInteger(clear.at) || clear.at<=combatStart || clear.at>combatEnd ||
          !hp?.every(n=>n===0) || (defenses ?? 0)>=(attempts ?? 0))
        throw new TypeError("Invalid saved Blitz camp clear");
    }
    const used = teams.flatMap(team=>team.hunters);
    const slots = teams.map(team=>team.camp+"/"+team.order);
    if (new Set(used).size!==used.length || new Set(slots).size!==slots.length ||
        reservation && teams.some(team=>sameSlot(team,reservation)))
      throw new TypeError("Overlapping saved Blitz defenses");
  }
  return {...(orders && {orders:{...orders}}), ...(reservation && {reservation:{...reservation}}), ...(teams && {teams:structuredClone(teams)})};
}

export function blitzDefensePoints(entry:BlitzEntry) {
  return (entry.teams?.length ?? 0) * rules.points.deploy;
}

export function blitzDeployed(entry?:BlitzEntry) {
  return (entry?.teams ?? []).map(({camp,order,hunters})=>({
    camp_id:camp, order, card_1:hunters[0], card_2:hunters[1], card_3:hunters[2], card_4:hunters[3],
  }));
}

function liveReservation(entry:BlitzEntry,now:number) {
  const reservation = entry.reservation;
  return reservation && now >= reservation.at && now < reservation.at + rules.defense.reservationSeconds ? reservation : undefined;
}

export function blitzCampCapacity(allies:readonly BlitzParticipant[],enemies:readonly BlitzParticipant[]) {
  return Math.max(1,Math.floor(Math.min(allies.length,enemies.length)/rules.defense.membersPerCampSlot));
}

export function blitzCampId(raw:unknown) {
  if (typeof raw !== "string" || !camps.includes(raw)) throw new TypeError("Unknown Blitz camp");
  return raw;
}

export function blitzSlot(camp:string,order:unknown,capacity:number):Slot {
  if (typeof order !== "string" || !validSlot({camp,order}) || Number(order)>capacity)
    throw new TypeError("Unknown defense team slot");
  return {camp,order};
}

export function blitzSlotOwner(members:readonly BlitzParticipant[],slot:Slot,now:number) {
  const deployed = members.find(member=>member.entry.teams?.some(team=>sameSlot(team,slot)));
  if (deployed) return deployed;
  return members.find(({entry})=>{
    const reservation=liveReservation(entry,now);
    return reservation && sameSlot(reservation,slot);
  });
}

export function reserveBlitzSlot(entry:BlitzEntry,slot:Slot,now:number):BlitzEntry {
  if (entry.teams?.some(team=>sameSlot(team,slot))) throw new TypeError("Slot already deployed");
  const active=liveReservation(entry,now);
  if (active && sameSlot(active,slot)) return entry;
  if (entry.reservation && entry.reservation.at>now) throw new TypeError("Reservation clock moved backwards");
  return {...entry,reservation:{...slot,at:now}};
}

export function deployBlitzTeam(entry:BlitzEntry,slot:Slot,raw:unknown,now:number):BlitzEntry {
  if (typeof raw!=="string") throw new TypeError("Expected encoded Blitz Hunter references");
  let hunters:unknown;
  try {hunters=JSON.parse(raw);} catch {throw new TypeError("Invalid Blitz Hunter list");}
  if (!Array.isArray(hunters) || !hunters.every(id=>typeof id==="string"))
    throw new TypeError("Invalid Blitz Hunter references");
  const team={...slot,hunters};
  if (!validTeam(entry,team)) throw new TypeError("Defense needs four registered Hunters with sufficient Strength");
  const old=entry.teams?.find(t=>sameSlot(t,slot));
  if (old && old.hunters.every((id,i)=>id===hunters[i])) return entry;
  const hold=liveReservation(entry,now);
  if (old || !hold || !sameSlot(hold,slot) || entry.teams?.some(t=>t.hunters.some(id=>team.hunters.includes(id))))
    throw new TypeError("Blitz slot or Hunters unavailable");
  const {reservation,...rest}=entry;
  return {...rest,teams:[...(entry.teams ?? []),team]};
}

export function liveBlitzSelection(entry:BlitzEntry,now:number) {
  const s=entry.combat?.selection;
  return s && now>=s.at && now<s.at+(s.hunters ? rules.combat.battleSeconds : rules.combat.selectionSeconds) ? s : undefined;
}

export const blitzTeamHP=(team:BlitzTeam)=>team.hp ?? [10000,10000,10000,10000];
export const blitzTeamAlive=(team:BlitzTeam)=>blitzTeamHP(team).some(n=>n>0);
function occupationPoints(enemies:readonly BlitzParticipant[]) {
  const teams=enemies.flatMap(m=>m.entry.teams ?? []);
  return rules.camps.reduce((sum,camp)=>{
    const deployed=teams.filter(t=>t.camp===camp.id);
    if (!deployed.length || deployed.some(blitzTeamAlive)) return sum;
    return sum + rules.points.occupiedCamp*(camp.links.length ? 1 : rules.points.rearMultiplier) +
      deployed.length*rules.points.defendersInCapturedCamp;
  },0);
}

/** Each defeated team contributes one scoring event. The native ranking tab aggregates them by player. */
export function blitzCampLog(defenders:readonly BlitzParticipant[], attackers:readonly BlitzParticipant[], camp:string) {
  const names=new Map(attackers.map(m=>[m.pvid,m.nickname]));
  const rows=defenders.flatMap(({entry})=>(entry.teams ?? []).flatMap(({camp:atCamp,clear})=>{
    if (atCamp!==camp || !clear || !names.has(clear.pvid)) return [];
    return [{pvid:clear.pvid,nickname:names.get(clear.pvid)!,total_point:clear.point,reg_dtm:clear.at}];
  }));
  return rows.sort((a,b)=>b.reg_dtm-a.reg_dtm || a.pvid-b.pvid || b.total_point-a.total_point);
}

function blitzCampMvp(deployed:BlitzTeam[],attackers:readonly BlitzParticipant[]) {
  const empty={pvid:0,nickname:"",profile:""};
  // Older defeated teams have no attribution. A partial history cannot identify the winner.
  if (!deployed.length || deployed.some(team=>!team.clear)) return empty;
  const scores=new Map<number,number>();
  for (const team of deployed) {
    const {pvid,point}=team.clear!;
    scores.set(pvid,(scores.get(pvid) ?? 0)+point);
  }
  const [winner]=[...scores.keys()].sort((a,b)=>scores.get(b)!-scores.get(a)! || a-b);
  const member=attackers.find(m=>m.pvid===winner);
  return member ? {pvid:winner,nickname:member.nickname,profile:member.profileUrl ?? ""} : empty;
}

export function blitzCampList(members:readonly BlitzParticipant[],camp:string,capacity:number,now:number,
    {detail=false,opponents=[],deploying=true}:{detail?:boolean;opponents?:readonly BlitzParticipant[];deploying?:boolean}={}) {
  const rows=[];
  for (let i=1;i<=capacity;i++) {
    const slot={camp,order:String(i)};
    const owner=blitzSlotOwner(members,slot,deploying ? now : Infinity);
    const team=owner?.entry.teams?.find(t=>sameSlot(t,slot));
    // The detail callback parses every present card key as a complete card.
    // The list callback inspects four keys and parses only object values.
    if (detail && !team) continue;
    const cards:Record<string,unknown>={};
    for (let j=0;j<4;j++) {
      const card=owner?.entry.cards.find(c=>c.ref_id===team?.hunters[j]);
      if (!card) {
        cards["card_"+(j+1)]=null;
      } else {
        const {ref_id,rank,level,overcome_cnt,cp,awk_step,awk_overcome,skin_id}=card;
        cards["card_"+(j+1)]={...(detail ? card : {ref_id,rank,level,overcome_cnt,cp,awk_step,awk_overcome,skin_id}),remain_hp:team?.hp?.[j] ?? 10000};
      }
    }
    const challenger=team && opponents.find(({entry})=>{
      const s=liveBlitzSelection(entry,now);
      return s && s.owner===owner?.pvid && sameSlot(s,slot);
    });
    rows.push({order:slot.order,pvid:owner?.pvid ?? 0,nickname:owner?.nickname ?? "",
      defense_cnt:team?.defenses ?? 0,challenger:challenger?.pvid ?? 0,...cards});
  }
  return {camp:rows,point_list:blitzCampLog(members,opponents,camp)};
}

export function blitzGuildPoints(members:readonly BlitzParticipant[],enemies:readonly BlitzParticipant[]) {
  return occupationPoints(enemies)+members.reduce((sum,{entry})=>sum+blitzDefensePoints(entry)+(entry.combat?.offense ?? 0),0);
}

export function blitzGuildSummary(guild:GuildRecord,members:readonly BlitzParticipant[],enemies:readonly BlitzParticipant[]) {
  const teams=members.flatMap(({entry})=>entry.teams ?? []);
  return {guild_id:guild.id,guild_name:guild.name,icon_url:guild.emblem_id,
    total_cp:members.reduce((sum,{entry})=>sum+entry.cp,0),point:blitzGuildPoints(members,enemies),message:[],
    camp_status:Object.fromEntries(camps.map(camp=>{
      const deployed=teams.filter(team=>team.camp===camp);
      const count=deployed.length;
      const remaining=deployed.reduce((n,t)=>n+(t.hp?.reduce((a,b)=>a+b,0) ?? 40000),0);
      return [camp,{deploy_cnt:count,survive_cnt:deployed.filter(blitzTeamAlive).length,remain_hp:count?Math.ceil(remaining/(4*count)):0,mvp:blitzCampMvp(deployed,enemies)}];
    }))};
}
