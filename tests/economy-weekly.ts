import assert from "node:assert/strict";
import {mkdtempSync,readFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
import {repositoryPath} from "../src/paths.js";
Object.assign(process.env,JSON.parse(readFileSync(repositoryPath("config/game-data.json"),"utf8")).env);
const {ServerState}=await import("../src/state.js");
const {ARENA_RIVAL_PVID}=await import("../src/arena.js");
const dir=mkdtempSync(path.join(tmpdir(),"blustone-ranked-"));
const clock=Date.now;
const deadline=Date.parse("2026-11-30T00:00:00Z");
let now=Date.parse("2026-11-23T12:00:00Z");
Date.now=()=>now;
try{
  const file=path.join(dir,"state.json");
  let state=new ServerState("http://127.0.0.1",file);
  const accounts=["a","b","c"].map(device_id=>state.registerGuest({device_id},{}).ret_data as {pvid:number;otp:string});
  const act=(i:number,route:string,fields={})=>state.arenaAction("/arena/"+route,{...accounts[i],...fields},{}) as any;
  const enter=(i:number)=>{
    state.gameFor(state.accountFor(accounts[i],{}));
    const result=act(i,"Enter");
    assert.equal(result.result_code,1);
    return result.ret_data;
  };
  const find=()=>{
    const list=act(0,"FindRival").ret_data.arena.rival_list;
    assert.equal(list.length,1,"the native parser retains only its final rival");
    return list[0];
  };
  const metrics={is_win:1,clear_time:2,dead_cnt:0,player_total_hp:100,player_total_hp_max:100,
    enemy_total_hp:0,enemy_total_hp_max:100,atk_max:40,atk_total:100,atk_cnt:3};
  const game=()=>state.gameFor(state.accountFor(accounts[0],{}));
  const start=(target_pvid:number)=>act(0,"BattleStart",{target_pvid,is_revenge:0,is_friendship:0,bid:0});
  const complete=(target_pvid:number)=>act(0,"BattleComplete",{target_pvid,is_revenge:0,play_info:metrics});
  const blocked=(target:number,action:"Block"|"Unblock")=>
    state.socialBlockAction("/relation/"+action,{...accounts[target],target_list:JSON.stringify([accounts[0].pvid])},{});

  const entry=enter(0);
  assert.equal(entry.arena.season.weekly_end_datetime,deadline/1000);
  assert.equal(entry.user.is_weekly_reward,0);
  assert.equal(find().battle.pvid,ARENA_RIVAL_PVID);
  assert.equal(start(ARENA_RIVAL_PVID).result_code,1);
  assert.equal(complete(ARENA_RIVAL_PVID).result_code,1);
  assert.equal(game().honor,0);
  assert.equal(game().arena.win,0);
  assert.equal(Object.keys(game().economy_counters??{}).some(key=>key.startsWith("arenaWeek:")),false);
  now+=3600000;

  enter(1);
  enter(2);
  const ids=new Map<number,number>();
  for(let match=0;match<5;match++){
    const target=match%2+1,target_pvid=accounts[target].pvid;
    const other=accounts[target===1?2:1].pvid;
    const offer=find();
    assert.equal(offer.battle.pvid,target_pvid);
    ids.set(target_pvid,offer.deck.inst_1.inst_id);
    const started=start(target_pvid);
    assert.equal(started.result_code,1,JSON.stringify(started));
    assert.deepEqual(started.ret_data.arena.combat_info,offer);
    const bp=game().bp;
    if(match===0){
      const afterAdmission=readFileSync(file);
      assert.notEqual(start(other).result_code,1);
      assert.notEqual(complete(other).result_code,1);
      assert.deepEqual(readFileSync(file),afterAdmission);
      assert.equal(blocked(target,"Block").result_code,1);
      state=new ServerState("http://127.0.0.1",file);
      assert.deepEqual(find(),offer);
      const retry=start(target_pvid);
      assert.equal(retry.result_code,1);
      assert.deepEqual(retry.ret_data.arena.combat_info,offer);
      assert.equal(blocked(target,"Unblock").result_code,1);
    }
    assert.equal(game().bp,bp);
    const result=complete(target_pvid);
    assert.equal(result.result_code,1);
    assert.deepEqual(complete(target_pvid),result);
    assert.equal(game().honor,(match+1)*25);
    now+=3600000;
  }
  assert.equal(new Set(ids.values()).size,2,"different defenders must use different card mirror IDs");
  assert.equal(game().items.find(item=>item.ref_id==="local_bp_coupon")?.qty,1);
  const display=state.weeklyArenaRewards()[0];
  assert.deepEqual([display.min_ranking,display.max_ranking,display.honor,display.free_iap],[1,1,200,30]);

  now=deadline-1;
  assert.equal(act(0,"Enter").ret_data.user.is_weekly_reward,0);
  assert.notEqual(act(0,"WeeklyReward").result_code,1);
  now=deadline;
  state=new ServerState("http://127.0.0.1",file);
  const nextEntry=act(0,"Enter").ret_data;
  assert.equal(nextEntry.arena.season.weekly_start_datetime,deadline/1000);
  assert.equal(nextEntry.user.is_weekly_reward,1);
  const paid=act(0,"WeeklyReward");
  assert.equal(paid.result_code,1);
  assert.equal(paid.ret_data.user.reward.season_no,entry.arena.season.season_no);
  assert.deepEqual(paid.ret_data.user.reward.honor,{prev:125,cur:125+display.honor});
  assert.deepEqual(paid.ret_data.user.reward.free_iap,{prev:0,cur:display.free_iap});
  assert.equal(game().honor,325);
  assert.equal(game().gacha_free_qty,30);
  assert.equal(act(0,"Enter").ret_data.user.is_weekly_reward,0);
  assert.notEqual(act(0,"WeeklyReward").result_code,1);
  assert.notEqual(act(1,"WeeklyReward").result_code,1);
  console.log("Native single-rival rotation, practice, wrong peer, paid attempt persistence, exact replay, weekly preview, Monday rollover and once-only ticket/payout passed.");
} finally {Date.now=clock;rmSync(dir,{recursive:true,force:true});}
