import {exactItemIdentity} from "./inventory-item-sync.js";
import {replayDispatchRowSkips,normalizeSequentialFinish,type DispatchRowSkip} from "./dispatch-row-skips.js";
import {normalizePaidDispatchFinish,type PaidDispatchFinish} from "./dispatch-paid-finish.js";
import type {LocalGameState} from "./game.js";
import {resourceChargeTime} from "./game.js";
import {trainingCurve} from "./training.js";
import {parseExpeditionEntrustRequest,expeditionEntrustQuote} from "./expedition-entrust.js";
import {parseEntrustStart,type EntrustStart} from "./expedition-entrust-snapshot.js";
import {parseEntrustEndResult,type EntrustEndResult} from "./expedition-entrust-end.js";
import {SEARCH_CAPSULE_ID} from "./search-capsules.js";
import {campaignRegion, economy} from "./economy-data.js";
import {snowfieldBattleTerms} from "./campaign-reward-policy.js";

export const NO_DISPATCH_PASS = Object.freeze({end_datetime:"1970-01-01 00:00:00",end_datetime_utc:0});

function dispatchStageDrops(stageId?: string) {
  const position = stageId && campaignRegion(stageId);
  return (position && economy.expeditionStageDrops[position.region * 10 + position.stage]) || [];
}

export function campaignDispatchTerms(stageId: string): DispatchPolicy | undefined {
  const rates = snowfieldBattleTerms(stageId);
  if (!rates) return undefined;
  const drops = dispatchStageDrops(stageId);
  return {
    ...(drops.length && {items_per_run: drops.map(ref_id => ({ref_id, qty: 1}))}),
    max_runs: economy.opening.dispatchRuns, gold_per_run: rates.replayGold, card_exp_per_run: rates.cardExp,
    user_exp_per_run: 0, skip_price: 0, entrust_second_per_cost: 150, passes: {},
  };
}

export function dispatchStageCleared(game: LocalGameState, stageId: string) {
  return (game.stage_achievements[stageId]?.length ?? game.stage_stars[stageId] ?? 0) > 0;
}

export interface DispatchPass {end_datetime:string;end_datetime_utc:number}
export interface DispatchItemAward {ref_id:string;qty:number}
export interface DispatchPolicy {max_runs:number;gold_per_run:number;user_exp_per_run:number;card_exp_per_run:number;
  skip_price:number;entrust_second_per_cost:number;passes:Record<string,DispatchPass>;items_per_run?:DispatchItemAward[]}
export interface DispatchJob {snapshot:EntrustStart;deck:number[];pass:DispatchPass;gold:number;user_exp:number;card_exp:number;items_per_run?:DispatchItemAward[];paid_finish?:PaidDispatchFinish;row_skips?:DispatchRowSkip[]; guided?:true; guided_finished_at?:number; guided_scar_exp?:{inst_id:number; total:number}}
export interface DispatchJournal {active:DispatchJob|null;last_id:string;last_deck:number[]}
function object(raw:unknown,keys:readonly string[],optional:readonly string[]=[]):Record<string,unknown> {
  if(!raw||typeof raw!=="object"||Array.isArray(raw)||Object.getPrototypeOf(raw)!==Object.prototype||
    keys.some(key=>!Object.hasOwn(raw,key))||Reflect.ownKeys(raw).some(key=>typeof key!=="string"||![...keys,...optional].includes(key)||
      !Object.getOwnPropertyDescriptor(raw,key)?.enumerable||!Object.hasOwn(Object.getOwnPropertyDescriptor(raw,key)!,"value")))throw new TypeError("Incomplete local dispatch fields");
  return raw as Record<string,unknown>;
}
function uint(raw:unknown):number {if(typeof raw!=="number"||!Number.isInteger(raw)||raw<0||raw>0xffff_ffff)throw new TypeError("Local dispatch requires uint32");return raw;}
export function dispatchId(raw:unknown):string {
  const value=typeof raw==="string"?raw:typeof raw==="number"&&Number.isSafeInteger(raw)?String(raw):"";
  if(!/^(?:0|[1-9]\d*)$/.test(value)||BigInt(value)>0xffff_ffff_ffff_ffffn)throw new TypeError("Local dispatch requires exact64 ID");return value;
}
function total(value:number,count:number):number {const result=value*count;return uint(result);}
/** A regional item quote belongs to its captured stage. Older jobs can
 * still settle the empty item list they reserved before the regional update. */
function itemAwards(raw:unknown, stageId?:string):DispatchItemAward[] {
  const drops = dispatchStageDrops(stageId);
  if(!Array.isArray(raw)||Object.getPrototypeOf(raw)!==Array.prototype||raw.length>Math.max(1,drops.length)||
    Reflect.ownKeys(raw).length!==raw.length+1||
    Array.from({length:raw.length},(_,index)=>Object.getOwnPropertyDescriptor(raw,String(index))).some(row=>!row||!row.enumerable||!Object.hasOwn(row,"value")))
    throw new TypeError("Dispatch item awards require dense plain data arrays");
  return Array.from(raw,(value,index)=>{
    const row=object(value,["ref_id","qty"]),qty=uint(row.qty);
    const ref_id = drops[index];
    if (ref_id && row.ref_id === ref_id && qty === 1 && raw.length === drops.length) return {ref_id, qty};
    if(raw.length!==1||row.ref_id!==SEARCH_CAPSULE_ID||qty<1||qty>256)throw new TypeError("Dispatch supports only explicit capsule awards1..256 per run");
    return {ref_id:SEARCH_CAPSULE_ID,qty};
  });
}
function itemPreview(items:DispatchItemAward[]):string {return JSON.stringify(items.flatMap(row=>Array<string>(row.qty).fill(row.ref_id)));}
/** Operates only on the caller's detached transaction clone. Preserve locked
 * stacks, join the lowest-ID unlocked stack, and refuse stale/colliding IDs. */
export function applyDispatchItems(game:LocalGameState,job:DispatchJob):{inst_id:string;ref_id:string;added:number}[] {
  const awards=itemAwards(job.items_per_run??[],job.snapshot.stage_id);if(!awards.length)return [];
  const ids=new Set<bigint>();
  for(const row of game.items) {
    const id = BigInt(exactItemIdentity(row.inst_id));
    if(ids.has(id)||typeof row.ref_id!=="string"||!row.ref_id||
      (row.lock!==0&&row.lock!==1))throw new TypeError("Dispatch inventory identity/lock is malformed");
    uint(row.qty);ids.add(id);
  }
  const result=[];
  for(const award of awards) {
    const added=total(award.qty,job.snapshot.cnt);
    const existing=game.items.filter(row=>row.ref_id===award.ref_id&&row.lock===0).sort((a,b)=>BigInt(a.inst_id)<BigInt(b.inst_id)?-1:1)[0];
    if(existing){existing.qty=uint(existing.qty+added);result.push({inst_id:String(existing.inst_id),ref_id:award.ref_id,added});}
    else {
      const id=game.next_item_inst_id;
      if (!Number.isSafeInteger(id) || id < 1 || id >= Number.MAX_SAFE_INTEGER ||
          [...ids].some(prior => prior <= BigInt(Number.MAX_SAFE_INTEGER) && prior >= BigInt(id)))
        throw new TypeError("Dispatch item allocator is unavailable/stale/colliding");
      game.items.push({inst_id:id,ref_id:award.ref_id,qty:added,lock:0});game.next_item_inst_id=id+1;ids.add(BigInt(id));
      result.push({inst_id:String(id),ref_id:award.ref_id,added});
    }
  }
  return result;
}
export function dispatchPass(raw:unknown):DispatchPass {
  const row=object(raw,["end_datetime","end_datetime_utc"]),date=row.end_datetime,utc=row.end_datetime_utc;
  if(typeof date!=="string"||!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(date)||
    typeof utc!=="number"||!Number.isInteger(utc)||utc< -0x8000_0000||utc>0x7fff_ffff)throw new TypeError("Dispatch pass requires supplied date and signed UTC override");
  const [y,m,d,h,min,s]=date.match(/\d+/g)!.map(Number),calendar=new Date(Date.UTC(y,m-1,d));
  if(y<1000||calendar.getUTCFullYear()!==y||calendar.getUTCMonth()!==m-1||calendar.getUTCDate()!==d||h>23||min>59||s>59)
    throw new TypeError("Dispatch pass date is invalid");
  return {end_datetime:date,end_datetime_utc:utc};
}
export function dispatchPolicy(raw:unknown):DispatchPolicy {
  const row=object(raw,["max_runs","gold_per_run","user_exp_per_run","card_exp_per_run","skip_price","entrust_second_per_cost","passes"],["items_per_run"]);
  const max_runs=uint(row.max_runs);if(max_runs<1||max_runs>100)throw new TypeError("Local dispatch supports supplied run limit1..100");
  const values=Object.fromEntries(["gold_per_run","user_exp_per_run","card_exp_per_run","skip_price","entrust_second_per_cost"].map(key=>[key,uint(row[key])])) as Omit<DispatchPolicy,"max_runs"|"passes"|"items_per_run">;
  if(!values.entrust_second_per_cost)throw new TypeError("Dispatch quote denominator must be positive");
  const rawPasses=row.passes;if(!rawPasses||typeof rawPasses!=="object"||Array.isArray(rawPasses)||Object.getPrototypeOf(rawPasses)!==Object.prototype)throw new TypeError("Dispatch passes require explicit owner map");
  if(Reflect.ownKeys(rawPasses).some(key=>typeof key!=="string"||!Object.getOwnPropertyDescriptor(rawPasses,key)?.enumerable||
    !Object.hasOwn(Object.getOwnPropertyDescriptor(rawPasses,key)!,"value")))throw new TypeError("Dispatch pass map requires JSON data fields");
  const passes=Object.fromEntries(Object.entries(rawPasses).map(([id,value])=>{
    if(dispatchId(id)==="0"||BigInt(id)>BigInt(Number.MAX_SAFE_INTEGER))throw new TypeError("Dispatch pass owner unavailable");return [id,dispatchPass(value)];
  }));
  for(const value of [values.gold_per_run,values.user_exp_per_run,values.card_exp_per_run])total(value,max_runs);
  return {max_runs,...values,passes,...(Object.hasOwn(row,"items_per_run")?{items_per_run:itemAwards(row.items_per_run)}:{})};
}
export function normalizeDispatch(raw:unknown):DispatchJournal {
  const row=object(raw,["active","last_id","last_deck"]),last_id=dispatchId(row.last_id),last_deck=row.last_deck;
  if(!Array.isArray(last_deck)||last_deck.length>5||Array.from(last_deck).some(id=>!Number.isSafeInteger(id)||id<1)||
    new Set(last_deck).size!==last_deck.length||(last_id==="0")!==(last_deck.length===0))throw new TypeError("Malformed collected dispatch participants");
  if(row.active===null)return {active:null,last_id,last_deck:[...last_deck]};
  const active=object(row.active,["snapshot","deck","pass","gold","user_exp","card_exp"],["items_per_run","paid_finish","row_skips","guided","guided_finished_at","guided_scar_exp"]),snapshot=parseEntrustStart(active.snapshot);
  const items=Object.hasOwn(active,"items_per_run")?itemAwards(active.items_per_run,snapshot.stage_id):[],preview=itemPreview(items);
  if(snapshot.entrust_id==="0"||snapshot.entrust_id===last_id||snapshot.cnt<1||snapshot.cnt>100||snapshot.list.length!==snapshot.cnt||
    !Array.isArray(active.deck)||!active.deck.length||active.deck.length>5||Array.from(active.deck).some(id=>!Number.isSafeInteger(id)||id<1)||new Set(active.deck).size!==active.deck.length)
    throw new TypeError("Malformed persisted dispatch job");
  const gold=uint(active.gold),user_exp=uint(active.user_exp),card_exp=uint(active.card_exp);
  const guided = active.guided === true;
  if (Object.hasOwn(active,"guided") && !guided ||
      guided && (snapshot.stage_id !== "n_01_04" || snapshot.cnt !== 20 || gold !== 55 ||
        user_exp !== 0 || card_exp !== 100 || snapshot.skip_price !== 0 || snapshot.complete_second !== 150 ||
        active.paid_finish !== undefined || active.row_skips !== undefined || active.items_per_run !== undefined))
    throw new TypeError("Malformed Snowfields guided Dispatch");
  let scarAward: DispatchJob["guided_scar_exp"];
  if (active.guided_scar_exp !== undefined) {
    const award = object(active.guided_scar_exp, ["inst_id","total"]);
    if (!guided || !active.deck.includes(award.inst_id) || uint(award.total) > card_exp * snapshot.cnt)
      throw new TypeError("Invalid guided Scar XP award");
    scarAward = {inst_id: Number(award.inst_id), total: Number(award.total)};
  }
  let finishTime: number | undefined;
  if (Object.hasOwn(active,"guided_finished_at")) {
    finishTime = uint(active.guided_finished_at);
    if (!guided || finishTime > 0x7fffffff || BigInt(finishTime) < BigInt(snapshot.list[0].begin_utc))
      throw new TypeError("Invalid guided Dispatch finish time");
  }
  for(const [index,item] of snapshot.list.entries())if(item.serial!==index||item.gold!==(guided ? openingDispatchRupees(index) : gold)||item.user_exp!==user_exp||item.card_exp!==card_exp||item.item!==preview||
    BigInt(item.end_utc)>0x7fff_ffffn||BigInt(item.end_utc)<BigInt(item.begin_utc)||
    BigInt(item.end_utc)-BigInt(item.begin_utc)!==BigInt(snapshot.complete_second)||
    index>0&&item.begin_utc!==snapshot.list[index-1].end_utc)throw new TypeError("Incoherent dispatch row schedule/reward");
  if(snapshot.complete_second<0||!snapshot.entrust_second_per_cost)throw new TypeError("Invalid dispatch duration/quote");
  const pass=dispatchPass(active.pass),rowState=Object.hasOwn(active,"row_skips")?replayDispatchRowSkips(snapshot,pass.end_datetime_utc,active.row_skips):undefined;
  const finish=Object.hasOwn(active,"paid_finish")?(rowState?normalizeSequentialFinish(active.paid_finish,rowState.effective,pass.end_datetime_utc):
    normalizePaidDispatchFinish(active.paid_finish,snapshot,pass.end_datetime_utc)):undefined;
  return {last_id,last_deck:[...last_deck],active:{snapshot,deck:[...active.deck],pass,gold,user_exp,card_exp,
    ...(scarAward ? {guided_scar_exp:scarAward} : {}), ...(guided ? {guided:true as const} : {}), ...(finishTime === undefined ? {} : {guided_finished_at:finishTime}),...(rowState?{row_skips:rowState.rows}:{}),...(finish?{paid_finish:finish}:{}),
    ...(Object.hasOwn(active,"items_per_run")?{items_per_run:items}:{})}};
}
/** Explicit LOCAL one-job timed policy. Original admission stars/deck2 and
 * preview arithmetic are source-backed; supplied awards, timing equality,
 * run cap, optional capsule awards and commitment/replay rules are local choices. */
export function planDispatchStart(game:LocalGameState,pvid:number,policy:DispatchPolicy,raw:unknown,id:string,now:number,
  stage:{id:string;ap_cost:number},benefit:{mode:number;value:number}|null,campaignTimed = false):DispatchJob {
  const request=parseExpeditionEntrustRequest(raw);
  if(request.deck_type!==2||request.is_tuto!==0||request.stage_id!==stage.id||request.cnt<1||request.cnt>policy.max_runs||
    game.active_battle?.state==="active"||game.arena.active||game.search.active)throw new TypeError("Local dispatch requires idle normal deck2 request");
  if(!dispatchStageCleared(game,"n_01_05")||!dispatchStageCleared(game,stage.id))
    throw new TypeError("Dispatch requires earned unlock and selected-stage stars");
  const pass=policy.passes[String(pvid)]??(campaignTimed?NO_DISPATCH_PASS:undefined);
  if(!pass)throw new TypeError("Existing explicit owner pass snapshot required");
  const formation=game.decks.find(row=>row.type===2)??(campaignTimed?game.decks.find(row=>row.type===1):undefined);
  const deck=formation?.list.filter(id=>id!==0)??[],cards=[...game.starter_cards,...game.recruited_cards];
  if(!deck.length||deck.length>5||new Set(deck).size!==deck.length||deck.some(id=>!cards.some(card=>card.inst_id===id&&trainingCurve(card)&&Number(card.exp)<=0x7fff_ffff)))throw new TypeError("Dispatch deck requires established supported owned Hunters");
  const quote=expeditionEntrustQuote(request.cnt,stage.ap_cost,benefit);uint(game.ap);if(game.ap<quote.fuel||!Number.isInteger(now)||now<1||now+quote.durationSeconds>0x7fff_ffff)
    throw new TypeError("Dispatch fuel/clock unavailable");
  const gold=policy.gold_per_run,user_exp=policy.user_exp_per_run,card_exp=policy.card_exp_per_run;
  if([gold,user_exp,card_exp].some(value=>value>0x7fff_ffff))throw new TypeError("Dispatch Start preview exceeds signed domain");
  const items=itemAwards(policy.items_per_run??[],stage.id),preview=itemPreview(items);
  const snapshot=parseEntrustStart({entrust_id:id,stage_id:stage.id,cnt:request.cnt,complete_second:quote.secondsPerRun,skip_price:policy.skip_price,
    entrust_second_per_cost:policy.entrust_second_per_cost,list:Array.from({length:request.cnt},(_,serial)=>({serial,gold,user_exp,card_exp,
      begin_utc:String(now+serial*quote.secondsPerRun),end_utc:String(now+(serial+1)*quote.secondsPerRun),item:preview}))});
  return {snapshot,deck,pass:{...pass},gold,user_exp,card_exp,...(policy.items_per_run?{items_per_run:items}:{})};
}
// Only the 1,098 total is observed. This local allocation keeps the twenty
// previews and the receipt in agreement.
function openingDispatchRupees(index:number) { return index < 2 ? 54 : 55; }

export function openingDispatchJob(game:LocalGameState, deckType:number, id:string, now:number):DispatchJob {
  // The tutorial shows the Expedition party. Some clients have not saved a
  // separate Dispatch deck this early in the game.
  const formation = game.decks.find(row => row.type === deckType && row.list.some(Boolean))
    ?? game.decks.find(row => row.type === 1);
  const deck = formation?.list.filter(Boolean) ?? [];
  const owned = [...game.starter_cards,...game.recruited_cards];
  if (!deck.length || new Set(deck).size !== deck.length || deck.length > 5 ||
      deck.some(id => !owned.some(card => card.inst_id === id && trainingCurve(card))))
    throw new TypeError("Guided Dispatch requires a supported owned party");
  const scar = owned.find(card => card.inst_id === game.opening_recruit && card.ref_id === "032" &&
    card.rank === 2 && card.awk_step === 0 && deck.includes(card.inst_id));
  const {dispatchRuns, dispatchHunterExp, dispatchScarExp} = economy.opening;
  const perRun = dispatchHunterExp / dispatchRuns;
  const snapshot = parseEntrustStart({entrust_id:id,stage_id:"n_01_04",cnt:dispatchRuns,complete_second:150,
    skip_price:0,entrust_second_per_cost:150,list:Array.from({length:dispatchRuns},(_,serial)=>({
      serial, gold:openingDispatchRupees(serial), user_exp:0, card_exp:perRun, item:"[]",
      begin_utc:String(now+150*serial),end_utc:String(now+150*(serial+1)),
    }))});
  return {guided:true, snapshot, deck, gold:55, user_exp:0, card_exp:perRun,
    ...(scar ? {guided_scar_exp:{inst_id:scar.inst_id, total:dispatchScarExp}} : {}),
    pass:{...NO_DISPATCH_PASS}};
}

export function dispatchEndResult(game:LocalGameState,cards:{inst_id:string;prev:number;cur:number}[]=[],gold=game.gold,exp=game.exp,
  items:{inst_id:string;ref_id:string;added:number}[]=[]):EntrustEndResult {
  return parseEntrustEndResult({gold:{prev:game.gold,cur:gold},user_exp:{prev:game.exp,cur:exp,max_ap:{prev:game.max_ap,cur:game.max_ap},
    ap:{cur:game.ap,ap_charge_time:resourceChargeTime(game,"ap")}},card_exp:cards,item:items});
}
const codec=JSON as typeof JSON&{rawJSON?:(source:string)=>unknown};
function wireId(value:string):unknown {if(BigInt(value)<=BigInt(Number.MAX_SAFE_INTEGER))return Number(value);if(!codec.rawJSON)throw new TypeError("Dispatch exact64 serialization unavailable");return codec.rawJSON(value);}
export function dispatchStartWire(snapshot:EntrustStart) {return {...snapshot,entrust_id:wireId(snapshot.entrust_id),list:snapshot.list.map(row=>({...row,begin_utc:wireId(row.begin_utc),end_utc:wireId(row.end_utc)}))};}
export function dispatchEndWire(result:EntrustEndResult) {return {...result,card_exp:result.card_exp.map(row=>({...row,inst_id:wireId(row.inst_id)})),item:result.item.map(row=>({...row,inst_id:wireId(row.inst_id)}))};}

/** LOCAL wire presentation: future queued rows have no active UI button.
 * Immutable stored forecasts remain complete; native derives the same deadline
 * from the visible prefix plus remaining rows times complete_second. */
export function dispatchFutureProjection(snapshot:EntrustStart,now:number):EntrustStart {
  if(!Number.isInteger(now)||now<1||now>0x7fff_ffff)throw new TypeError("Dispatch projection requires signed32 server time");
  const next=parseEntrustStart(snapshot);
  next.list=next.list.map(row=>BigInt(row.begin_utc)>BigInt(now)?{...row,begin_utc:"0",end_utc:"0"}:row);
  return next;
}
