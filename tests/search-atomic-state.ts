import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,mkdirSync,rmdirSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {ServerState} from '../src/state.js';
import {gameResponse} from '../src/game-routes.js';
import {SEARCH_CAPSULE_ID} from '../src/search-capsules.js';
import {FOUR_WAVE_SEARCH_STAGE_ID,SEARCH_BOX_REWARD_PREVIEW,SEARCH_DEFEAT_STAGE_ID,SEARCH_STAGE_ID,
 SEARCH_TWO_WAVE_DEFEAT_STAGE_ID,SEARCH_WAVE_COUNT,SEARCH_ZERO_WAVE_DEFEAT_STAGE_ID,searchStageMonsters} from '../src/search-stage.js';
import {normalizeSearch} from '../src/search-battle.js';

const directory=mkdtempSync(path.join(tmpdir(),'blustone-search-atomic-')),file=path.join(directory,'state.json'),realNow=Date.now;
Date.now=()=>1_800_000_000_000;
try{
 const state=new ServerState('http://localhost',file),auth=state.registerGuest({device_id:'search-atomic-owner'},{}).ret_data as any;
 state.registerGuest({device_id:'search-atomic-peer'},{});
 const games=(state as any).gameByPvid as Map<number,any>,accounts=(state as any).accountsByPvid as Map<number,any>,game=games.get(auth.pvid);
 for(let i=0;i<3;i++){assert.equal((state.startMission({...auth,stage_id:'n_01_01'},{}) as any).result_code,1);assert.equal((state.completeMission({...auth,stage_id:'n_01_01',play_info:'{"clear":1}'},{}) as any).result_code,1);}
 game.gacha_free_qty=5;game.gacha_iap_qty=40;(state as any).persist();
 const capsule=game.items.find((row:any)=>row.ref_id===SEARCH_CAPSULE_ID);const earned=capsule.qty;assert.ok(earned>=3);
 const req=(suffix:string,extra:Record<string,unknown>={},actor=auth)=>gameResponse(state,'/explore/'+suffix,{...actor,...extra}) as any;
 const start={type:1,ref_id:'017',owner:0,inst_id:0,friend_pvid:0,friend_leader_id:0,vfid:'local_lantern_helper',wave_info:1};
 const begin=(helper=true)=>req('Begin',{...start,vfid:helper?start.vfid:''});
 const end=(id:number,won=true)=>req('End',{log_id:id,cleared_wave:won?SEARCH_WAVE_COUNT:0,play_info:JSON.stringify({clear:won?1:0,item_use:[]})});
 const retry=()=>req('Retry',{ref_id:'017',price:10,price_type:1}),reset=()=>req('Reset',{price:30,price_type:1});
 const snapshot=()=>{const refs:{root:any;keys:string[];value:any}[]=[];const walk=(root:any,value:any,keys:string[]=[])=>{if(!value||typeof value!=='object')return;refs.push({root,keys,value});for(const [key,child]of Object.entries(value))walk(root,child,[...keys,key]);};for(const value of [...games.values(),...accounts.values()])walk(value,value);return{bytes:readFileSync(file),games:structuredClone([...games]),accounts:structuredClone([...accounts]),entries:[...games],refs};};
 const unchanged=(before:ReturnType<typeof snapshot>)=>{assert.deepEqual(readFileSync(file),before.bytes);assert.deepEqual([...games],before.games);assert.deepEqual([...accounts],before.accounts);before.entries.forEach(([id,g])=>assert.equal(games.get(id),g));for(const {root,keys,value}of before.refs)assert.equal(keys.reduce((row,key)=>row[key],root),value,keys.join('.'));};
 const faults=(action:()=>unknown)=>{const before=snapshot();mkdirSync(file+'.tmp');try{assert.throws(action,/EISDIR|EPERM|EACCES|illegal operation/);}finally{rmdirSync(file+'.tmp');}unchanged(before);const blocked=path.join(directory,'rename-blocked');mkdirSync(blocked);(state as any).stateFile=blocked;try{assert.throws(action,/EISDIR|EPERM|EEXIST|rename/);}finally{(state as any).stateFile=file;rmdirSync(blocked);if(existsSync(blocked+'.tmp'))rmSync(blocked+'.tmp');}unchanged(before);};
 const refuse=(action:()=>any)=>{const before=snapshot();assert.notEqual(action().result_code,1);unchanged(before);};
 const staticOwned=structuredClone({cards:game.starter_cards,recruited:game.recruited_cards,decks:game.decks,tutorial:game.tutorial,progress:game.stage_achievements,ap:game.ap,bp:game.bp,gold:game.gold,exp:game.exp,apclock:game.ap_updated_at,bpclock:game.bp_updated_at});
 refuse(()=>req('Begin',{...start,owner:42}));refuse(()=>retry());refuse(()=>reset());
 game.search.next_log_id = Number.MAX_SAFE_INTEGER;
 (state as any).persist();
 const atLogCapacity = snapshot();
 assert.equal(begin().ret_data.error, "Search log capacity reached");
 unchanged(atLogCapacity);
 game.search.next_log_id = 1;
 const fullWidthId = "9007199254741001";
 capsule.inst_id = fullWidthId;
 const higherCapsule = {...capsule, inst_id: "9007199254741003", qty: 4};
 const lockedLowerCapsule = {...capsule, inst_id: "9007199254740999", qty: 2, lock: 1};
 game.items.unshift(higherCapsule, lockedLowerCapsule);
 (state as any).persist();
 const party=game.decks.find((row:any)=>row.type===1), originalParty=party.list;
 const member=originalParty.find((id:number)=>id>0);
 party.list=[member,member,0,0,0];
 refuse(()=>begin());
 party.list=originalParty;
 game.items.push({ ...capsule, ref_id: "AP1" });
 refuse(()=>begin());
 game.items.pop();
 faults(()=>begin());assert.equal(capsule.qty,earned);assert.equal(game.search.next_log_id,1);assert.deepEqual(game.search.used_virtual,[]);
 const first=begin();assert.equal(first.result_code,1);assert.equal(capsule.qty,earned-1,'Successful publication preserves hoisted capsule row');assert.equal(game.items.find((i:any)=>i.inst_id===capsule.inst_id),capsule);
 assert.equal(req('GetRef').ret_data.ref[0].target_stage_id,SEARCH_STAGE_ID);
 assert.equal(searchStageMonsters().wave_list.length,SEARCH_WAVE_COUNT);
 assert.deepEqual(first.ret_data.reward_cnt,Array(SEARCH_WAVE_COUNT).fill(1));
 assert.deepEqual(first.ret_data.wave_info.map((row:{stage_id:string;wave:number})=>[row.stage_id,row.wave]),
   Array.from({length:SEARCH_WAVE_COUNT},(_,wave)=>[SEARCH_STAGE_ID,wave]));
 const defeatFixture=SEARCH_STAGE_ID===SEARCH_DEFEAT_STAGE_ID;
 assert.deepEqual(first.ret_data.wave_info.map((row:{enemy_hp_per:number;enemy_atk_per:number})=>[row.enemy_hp_per,row.enemy_atk_per]),
   Array.from({length:SEARCH_WAVE_COUNT},(_,wave)=>
     SEARCH_STAGE_ID===SEARCH_ZERO_WAVE_DEFEAT_STAGE_ID || (defeatFixture&&wave>0) ||
       (SEARCH_STAGE_ID===SEARCH_TWO_WAVE_DEFEAT_STAGE_ID&&wave>1) ? [5000,20000] : [100,100]));
 const mismatchedProfile=structuredClone(game.search);
 mismatchedProfile.active.wave_count=SEARCH_WAVE_COUNT===2?4:2;
 mismatchedProfile.active.stage_id=SEARCH_WAVE_COUNT===2?FOUR_WAVE_SEARCH_STAGE_ID:'local_search_017';
 delete mismatchedProfile.active.box_rewards;
 assert.throws(()=>normalizeSearch(mismatchedProfile),/requires its original wave profile/);
 assert.match(JSON.stringify(first.ret_data.consume_result), /"inst_id":9007199254741001,"qty":1/);
 const restoredActive = new ServerState('http://localhost', file);
 const activeGame = restoredActive.gameFor(restoredActive.accountFor(auth, {}));
 assert.equal(activeGame.search.active?.capsule_inst_id, fullWidthId);
 assert.equal(activeGame.items.find(row => String(row.inst_id) === fullWidthId)?.qty, earned-1);
 const restoredReplay = gameResponse(restoredActive, '/explore/Begin', {...auth,...start}) as any;
 assert.deepEqual(restoredReplay.ret_data.consume_result, []);
 assert.deepEqual(restoredReplay.ret_data.wave_info, first.ret_data.wave_info);
 const active=snapshot();assert.equal(begin().result_code,1);unchanged(active);refuse(()=>req('Begin',{...start,vfid:''}));refuse(()=>end(first.ret_data.log_id+1));refuse(()=>retry());refuse(()=>reset());
 const allocator=game.next_item_inst_id;faults(()=>end(first.ret_data.log_id));assert.equal(game.next_item_inst_id,allocator);assert.equal(game.items.some((i:any)=>i.ref_id==='local_sylvester_trace'),false);
 const firstQty=SEARCH_BOX_REWARD_PREVIEW?4:1;
 const firstEnd=end(first.ret_data.log_id);assert.equal(firstEnd.result_code,1);assert.equal(firstEnd.ret_data.item[0].added,firstQty);assert.equal(game.next_item_inst_id,allocator+1);
 const trace=game.items.find((i:any)=>i.ref_id==='local_sylvester_trace');assert.equal(trace.qty,firstQty);const settled=snapshot();assert.deepEqual(end(first.ret_data.log_id).ret_data.item,[]);unchanged(settled);
 refuse(()=>end(first.ret_data.log_id,false));
 for (const play_info of ['{','{"clear":1,"item_use":[{}]}'])
   refuse(()=>req('End',{log_id:first.ret_data.log_id,cleared_wave:SEARCH_WAVE_COUNT,play_info}));
 faults(()=>retry());assert.equal(game.gacha_free_qty,5);assert.equal(game.gacha_iap_qty,40);assert.deepEqual(game.search.repeat.retry_log,[]);
 const paidRetry=retry();assert.equal(paidRetry.result_code,1);assert.deepEqual(paidRetry.ret_data.user,{iap:{prev:40,cur:35},free_iap:{prev:5,cur:0},iap_qty:35,free_iap_qty:0});const retried=snapshot();assert.deepEqual(retry().ret_data.user,{iap_qty:35,free_iap_qty:0});unchanged(retried);
 const wideTraceId = "9007199254741017";
 trace.inst_id = wideTraceId;
 (state as any).persist();
 const second=begin(false);assert.equal(second.result_code,1);assert.equal(capsule.qty,earned-2);
 game.items.push({ ...trace, ref_id: "AP1" });
 refuse(()=>end(second.ret_data.log_id));
 game.items.pop();
 const higherTrace = {...trace, inst_id: "9007199254741021", qty: 3};
 const lockedLowerTrace = {...trace, inst_id: "9007199254741015", qty: 5, lock: 1};
 game.items.unshift(higherTrace, lockedLowerTrace);
 (state as any).persist();
 const settleSecond=()=>SEARCH_BOX_REWARD_PREVIEW
   ? req('End',{log_id:second.ret_data.log_id,cleared_wave:2,play_info:'{"clear":0,"item_use":[]}'})
   : end(second.ret_data.log_id);
 faults(settleSecond);assert.equal(trace.qty,firstQty);const secondEnd=settleSecond();
 assert.deepEqual(secondEnd.ret_data.reward_item,Array(SEARCH_BOX_REWARD_PREVIEW?2:1).fill({ref_id:'local_sylvester_trace',qty:1}));
 const afterSecond=snapshot();assert.deepEqual(settleSecond().ret_data.item,[]);unchanged(afterSecond);
 assert.equal(secondEnd.result_code, 1);
 assert.match(JSON.stringify(secondEnd.ret_data.item), /"inst_id":9007199254741017,/);
 assert.equal(game.search.last.receipt.item[0].inst_id, wideTraceId);
 assert.equal(higherTrace.qty, 3);
 assert.equal(lockedLowerTrace.qty, 5);
 assert.equal(trace.qty,firstQty+(SEARCH_BOX_REWARD_PREVIEW?2:1),'Existing trace object retained after successful increment');
 faults(()=>reset());assert.equal(game.gacha_iap_qty,35);assert.equal(game.search.repeat.reset_cnt,0);assert.equal(reset().result_code,1);assert.equal(game.gacha_iap_qty,5);assert.equal(game.search.repeat.reset_cnt,1);assert.deepEqual(game.search.repeat.play_log,[]);assert.deepEqual(game.search.used_virtual,['local_lantern_helper']);
 const resetDone=snapshot();assert.equal(reset().result_code,1);unchanged(resetDone);
 const zeroWaveAttempt = begin(false);
 assert.equal(zeroWaveAttempt.result_code, 1);
 assert.equal(capsule.qty, earned-3);
 assert.equal(higherCapsule.qty, 4);
 assert.equal(lockedLowerCapsule.qty, 2);
 const zeroWaveLog = zeroWaveAttempt.ret_data.log_id;
 const settleZeroWave = () => req('End', {
   log_id: zeroWaveLog, cleared_wave: 0, play_info: '{"clear":0,"item_use":[]}',
 });
 const inventoryAfterBegin = structuredClone(game.items);
 faults(settleZeroWave);
 const zeroWaveEnd = settleZeroWave();
 assert.equal(zeroWaveEnd.result_code, 1);
 assert.deepEqual(zeroWaveEnd.ret_data, {
   wave: { cleared_wave: 0, max_wave: SEARCH_WAVE_COUNT },
   consume_result: [], item: [], gem: [], special: [], reward_item: [],
 });
 assert.deepEqual(game.items, inventoryAfterBegin);
 assert.equal(game.search.active, null);
 assert.deepEqual(game.search.repeat.play_log, [{ ref_id: '017', log_id: zeroWaveLog, inst_id: 0, owner: 0 }]);
 const zeroWaveSettled = snapshot();
 assert.deepEqual(settleZeroWave().ret_data, zeroWaveEnd.ret_data);
 unchanged(zeroWaveSettled);
 assert.deepEqual({cards:game.starter_cards,recruited:game.recruited_cards,decks:game.decks,tutorial:game.tutorial,progress:game.stage_achievements,ap:game.ap,bp:game.bp,gold:game.gold,exp:game.exp,apclock:game.ap_updated_at,bpclock:game.bp_updated_at},staticOwned);
 const durable=readFileSync(file),restart=new ServerState('http://localhost',file);assert.deepEqual((restart as any).gameByPvid.get(auth.pvid),game);assert.deepEqual(readFileSync(file),durable);
 // Exact existing disposable guide fixture: no capsule issuance, one initial
 // cost waiver, helper/log reservation and ten earned traces only on victory.
 const guided=state.registerGuest({device_id:'search-atomic-guided'},{}).ret_data as any,guideGame=games.get(guided.pvid);
 guideGame.items=[];guideGame.stage_achievements.n_01_08=[0];guideGame.tutorial.push({type:37,step:0,is_cleared:1});(state as any).persist();
 const guideBegin=()=>req('Begin',start,guided),guideEnd=(id:number)=>req('End',{log_id:id,cleared_wave:SEARCH_WAVE_COUNT,play_info:'{"clear":1,"item_use":[]}'},guided);
 const guideTutorial=structuredClone(guideGame.tutorial);faults(guideBegin);assert.equal(guideGame.search.onboarding_used,false);assert.deepEqual(guideGame.items,[]);
 const guide=guideBegin();assert.equal(guide.result_code,1);assert.deepEqual(guide.ret_data.consume_result,[]);assert.equal(guideGame.search.onboarding_used,true);faults(()=>guideEnd(guide.ret_data.log_id));assert.equal(guideGame.items.length,0);
 const guideWon=guideEnd(guide.ret_data.log_id);assert.equal(guideWon.result_code,1);assert.equal(guideWon.ret_data.item[0].added,10);assert.equal(guideGame.items[0].qty,10);assert.deepEqual(guideGame.tutorial,guideTutorial);const guideSettled=snapshot();assert.deepEqual(guideEnd(guide.ret_data.log_id).ret_data.item,[]);unchanged(guideSettled);
 const finalBytes=readFileSync(file),final=new ServerState('http://localhost',file);assert.deepEqual([...(final as any).gameByPvid],[...games]);assert.deepEqual(readFileSync(file),finalBytes);
 console.log('search-atomic-state: Begin/End/Retry/Reset write+rename failures preserve exact game/account/nested refs, capsules/helpers/logs/guide waiver/reward allocator/Manda; no-effect refusals/replays and successful restart passed');
}finally{Date.now=realNow;rmSync(directory,{recursive:true,force:true});}
