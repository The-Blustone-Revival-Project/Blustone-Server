import type {LocalGameState} from "./game.js";
import {hunterSearchReference} from "./hunter-search.js";
import {searchBattleRequest} from "./search-battle.js";
import {searchStageReference} from "./search-stage.js";

export function meetsSearchDispatchPower(strength:number, stagePower:number) {
  return Number.isFinite(strength) && Math.trunc(strength) >= Math.fround(stagePower * 1.5);
}

/** The caller supplies a detached transaction. A failed End must also discard its Begin. */
export function planSearchDispatch(payload:Record<string,unknown>, game:LocalGameState,
    partyStrength:()=>number, markChanged:()=>void) {
  const ref=hunterSearchReference().ref.find(row=>row.id===payload.ref_id);
  const zero=(value:unknown)=>value===0 || value==="0";
  if (!ref || !zero(payload.owner) || !zero(payload.inst_id) || (payload.type!==1 && payload.type!=="1"))
    return {error:"Invalid Search Dispatch target"};
  if (game.search.active) return {error:"Finish the active Search before Dispatch"};
  if (!game.search.cleared_explore?.includes(ref.id)) return {error:"Manually clear this Search before Dispatch"};
  let strength:number;
  try { strength=partyStrength(); }
  catch (error) {
    if (!(error instanceof RangeError || error instanceof TypeError)) throw error;
    return {error:"Search party Strength unavailable"};
  }
  if (!meetsSearchDispatchPower(strength, Number(searchStageReference(ref.target_stage_id).power)))
    return {error:"Search party Strength is below the Dispatch requirement"};
  const now=Date.now();
  const begin=searchBattleRequest("/explore/Begin", {ref_id:ref.id,type:1,owner:0,inst_id:0,
    friend_pvid:0,friend_leader_id:0,vfid:"",wave_info:1},game,()=>{},now);
  if ("error" in begin) return begin;
  const end=searchBattleRequest("/explore/End", {log_id:begin.data.log_id,
    cleared_wave:(begin.data.wave_info as unknown[]).length,play_info:{clear:1,item_use:[]}},game,()=>{},now);
  if ("error" in end) return end;
  markChanged();
  return {data:{begin:begin.data,end:end.data}};
}
