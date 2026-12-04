import assert from "node:assert/strict";
import {readFileSync,writeFileSync,mkdtempSync,mkdirSync,rmdirSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
import {ServerState} from "../src/state.js";
import {gameResponse} from "../src/game-routes.js";
import {cardInstance} from "../src/bootstrap.js";
import {parseEntrustEndResultJson} from "../src/expedition-entrust-end.js";
import {dispatchPolicy} from "../src/local-dispatch.js";
import {trainingCurve} from "../src/training.js";
import {mergeCardBook} from "../src/game.js";
const dir=mkdtempSync(path.join(tmpdir(),"blustone-local-dispatch-")),realNow=Date.now;
let time=1_800_000_000_000;Date.now=()=>time;
try {
  const file=path.join(dir,"state.json"),initial=new ServerState("http://localhost",file,{dispatchMode:"disabled"});
  const actor=initial.registerGuest({device_id:"dispatch-author"},{}).ret_data as any,peer=initial.registerGuest({device_id:"dispatch-peer"},{}).ret_data as any;
  const saved=JSON.parse(readFileSync(file,"utf8"));
  for(const [,game] of saved.gameStates){game.stage_achievements={n_01_01:[0],n_01_05:[2]};game.stage_stars={n_01_01:1,n_01_05:1};
    game.recruited_cards=[cardInstance(1000101,"001"),cardInstance(1000102,"002")];game.next_card_inst_id=1000103;game.decks.push({type:2,list:[1000101,1000102,0,0,0]});
    game.card_book=mergeCardBook(game.card_book,game.recruited_cards);game.ap=game.max_ap=50;}
  const importedStackId = "9007199254740993";
  saved.gameStates[0][1].items = [{ inst_id: importedStackId, ref_id: "AIRSHIP_TICKET", qty: 1, lock: 0 }];
  writeFileSync(file,JSON.stringify(saved));
  const policy={max_runs:3,gold_per_run:7,user_exp_per_run:11,card_exp_per_run:13,skip_price:1,entrust_second_per_cost:60,
    items_per_run:[{ref_id:"AIRSHIP_TICKET",qty:2}],
    passes:{[actor.pvid]:{end_datetime:"1970-01-01 00:00:00",end_datetime_utc:0}}};
  const options={dispatchMode:"local-timed" as const,dispatchPolicy:policy},state=new ServerState("http://localhost",file,options);
  const body={...actor,stage_id:"n_01_01",deck_type:"2",cnt:"2",is_tuto:"0"};
  const run=(route:string,extra={})=>gameResponse(state,"/mission/"+route,{...body,...extra}) as any;
  const game=(state as any).gameByPvid.get(actor.pvid),baseline=readFileSync(file);
  assert.equal((gameResponse(initial,"/mission/Entrust",body) as any).result_code,2001);
  assert.equal(run("Entrust",{...peer}).result_code,2001,"No supplied peer pass entitlement is fabricated");
  for(const extra of [{cnt:"0"},{cnt:"4"},{deck_type:"1"},{is_tuto:"1"},{stage_id:"unknown"}])assert.equal(run("Entrust",extra).result_code,2001);
  const stars=game.stage_achievements.n_01_05;game.stage_achievements.n_01_05=[];assert.equal(run("Entrust").result_code,2001);game.stage_achievements.n_01_05=stars;
  const ap=game.ap;game.ap=0;assert.equal(run("Entrust").result_code,2001);game.ap=ap;
  assert.deepEqual(readFileSync(file),baseline);
  mkdirSync(file+".tmp");assert.throws(()=>run("Entrust"));rmdirSync(file+".tmp");assert.equal(game.ap,50);assert.equal((state as any).dispatches.size,0);assert.deepEqual(readFileSync(file),baseline);
  const started=run("Entrust");assert.equal(started.result_code,1);assert.equal(game.ap,38);assert.equal(game.gold,10000);assert.equal(game.exp,0);
  const id=(state as any).dispatches.get(actor.pvid).active.snapshot.entrust_id;
  assert.ok(JSON.stringify(started.ret_data).includes('"entrust_id":'+id));assert.equal(started.ret_data.complete_second,150);
  assert.deepEqual(JSON.parse(started.ret_data.list[0].item),["AIRSHIP_TICKET","AIRSHIP_TICKET"]);
  const pending=readFileSync(file);assert.equal(JSON.parse(pending.toString()).version,2,"Journal schema prevents an old version1 writer dropping commitments");
  assert.equal(run("Entrust").result_code,1);assert.deepEqual(readFileSync(file),pending,"Duplicate Start does not debit AP or allocate another job");
  assert.equal(run("Entrust",{cnt:true}).result_code,2001);assert.equal(run("Entrust",{is_tuto:null}).result_code,2001);
  assert.equal(run("Entrust",{cnt:"3"}).result_code,2001);
  assert.equal(run("EndEntrust",{entrust_id:id}).result_code,2001,"Native ClearCount fallback cannot authorize early collection");
  assert.equal(run("RefreshEntrust",{entrust_id:"0"}).result_code,2001);
  const refresh=run("RefreshEntrust",{entrust_id:id});assert.equal(refresh.result_code,1);assert.equal(refresh.ret_data.list.length,2);
  assert.equal((gameResponse(state,"/world/SetDeck",{...actor,deck_info:[{type:2,list:[]}]}) as any).result_code,2001);
  assert.equal((gameResponse(state,"/gym/LevelUp",{...actor,target_inst_id:1000101,source_inst_list:"[1000102]"}) as any).result_code,2001);
  assert.equal((gameResponse(state,"/shop/SellCard",{...actor,inst_id_list:"[1000101]"}) as any).result_code,2001);
  assert.equal(run("SkipEntrust",{entrust_id:id}).ret_data,null);assert.equal(run("EntrustByIAP").result_code,2001);
  const hydrated=gameResponse(state,"/lobby/GetMissionInst",actor) as any;assert.equal(hydrated.ret_data.entrust.pass.end_datetime_utc,0);
  const activeBefore=structuredClone((state as any).dispatches.get(actor.pvid)),snapBefore=structuredClone(game),journal=(state as any).dispatches.get(actor.pvid);
  policy.gold_per_run=999;policy.passes[actor.pvid].end_datetime_utc=123;assert.equal((state as any).dispatches.get(actor.pvid).active.gold,7,"Policy snapshot detached");
  policy.items_per_run[0].qty=99;assert.equal((state as any).dispatches.get(actor.pvid).active.items_per_run[0].qty,2);
  time+=360000;
  const originalItems=game.items;
  for(const ref_id of ["RP1","AIRSHIP_TICKET"]) {
    game.items=[{inst_id:game.next_item_inst_id,ref_id,qty:0xffff_ffff,lock:0}];
    const beforeRefusal=structuredClone(game);
    assert.equal(run("EndEntrust",{entrust_id:id}).result_code,2001);
    assert.deepEqual(game,beforeRefusal,"Allocator collision/item overflow cannot partially settle earlier Hunter EXP or wallet changes");
    assert.deepEqual(readFileSync(file),pending);assert.equal((state as any).dispatches.get(actor.pvid),journal);
  }
  game.items=originalItems;
  mkdirSync(file+".tmp");assert.throws(()=>run("EndEntrust",{entrust_id:id}));rmdirSync(file+".tmp");
  assert.deepEqual(game,snapBefore);assert.equal((state as any).dispatches.get(actor.pvid),journal);assert.deepEqual((state as any).dispatches.get(actor.pvid),activeBefore);
  const blockedDestination=path.join(dir,"rename-blocked");mkdirSync(blockedDestination);(state as any).stateFile=blockedDestination;
  assert.throws(()=>run("EndEntrust",{entrust_id:id}),/EISDIR|EPERM|EEXIST|rename/);(state as any).stateFile=file;
  assert.deepEqual(game,snapBefore);assert.equal((state as any).dispatches.get(actor.pvid),journal);assert.deepEqual(readFileSync(file),pending,"Real rename failure preserves durable AP/job and all reward state");
  const restart=new ServerState("http://localhost",file,{...options,dispatchPolicy:{...policy,gold_per_run:7,passes:{[actor.pvid]:{end_datetime:"1970-01-01 00:00:00",end_datetime_utc:0}}}});
  const collected=gameResponse(restart,"/mission/EndEntrust",{...actor,entrust_id:id}) as any;
  assert.equal(collected.result_code,1);const result=parseEntrustEndResultJson(JSON.stringify(collected.ret_data.result));
  assert.deepEqual(result.gold,{prev:10000,cur:10014});assert.deepEqual([result.user_exp.prev,result.user_exp.cur],[0,22]);
  assert.equal(result.user_exp.ap.cur,39,"Existing lazy AP recovery is included coherently at collection");
  assert.equal(result.card_exp.length,2);assert.ok(result.card_exp.every(row=>row.prev===0&&row.cur===26));assert.equal(result.item.length,1);
  assert.equal(result.item[0].inst_id, importedStackId);
  assert.equal(result.item[0].ref_id,"AIRSHIP_TICKET");assert.equal(result.item[0].added,4,"Restart collects immutable pending award, not changed policy");
  assert.equal(collected.ret_data.user,null);const endBytes=readFileSync(file);
  const restored=(restart as any).gameByPvid.get(actor.pvid);restored.gold+=100;restored.recruited_cards[0].exp+=5;(restart as any).persist();const afterOther=readFileSync(file);
  const replay=gameResponse(restart,"/mission/EndEntrust",{...actor,entrust_id:id}) as any;
  assert.deepEqual(replay.ret_data.result.gold,{prev:10114,cur:10114});assert.deepEqual(replay.ret_data.result.item,[]);
  assert.deepEqual(replay.ret_data.result.card_exp,[{inst_id:1000101,prev:31,cur:31},{inst_id:1000102,prev:26,cur:26}],"Lost End reply restores current Hunter EXP without duplicate growth/rewind");
  assert.deepEqual(readFileSync(file),afterOther,"Replay repairs current snapshots without reward duplication/rewind/write");
  const inventory=(gameResponse(restart,"/lobby/GetItemInven",actor) as any).ret_data.item;
  const inventoryWire = JSON.stringify(inventory);
  assert.match(inventoryWire, new RegExp(`"inst_id":${importedStackId}[,}]`));
  const decodedInventory = JSON.parse(inventoryWire, (_key, value, context?: { source: string }) =>
    typeof value === "number" && !Number.isSafeInteger(value) ? context!.source : value);
  assert.equal(decodedInventory.find((row: any) => row.inst_id === importedStackId).qty, 5,
    "inventory refresh reports initial stock plus one collection after replay");
  assert.equal(restored.items.find((row: any) => row.inst_id === importedStackId).qty, 5);
  const latest=JSON.parse(afterOther.toString());assert.deepEqual(latest.gameStates[1],saved.gameStates[1],"Peer gameplay unchanged");
  assert.deepEqual(latest.gameStates[0][1].starter_cards,saved.gameStates[0][1].starter_cards);assert.deepEqual(latest.gameStates[0][1].stage_achievements,saved.gameStates[0][1].stage_achievements);
  const searchPacket = {
    ...actor, type: "1", ref_id: "017", owner: "0", inst_id: "0",
    friend_pvid: "0", friend_leader_id: "0", vfid: "", wave_info: "1",
  };
  const search = gameResponse(restart, "/explore/Begin", searchPacket) as any;
  assert.equal(search.result_code, 1, "collecting Dispatch releases Search admission");
  const searchPending = readFileSync(file);
  const searchGame = structuredClone(restored);
  const dispatchRefusal = gameResponse(restart, "/mission/Entrust", body) as any;
  assert.equal(dispatchRefusal.ret_data.error, "Local dispatch requires idle normal deck2 request");
  assert.deepEqual(restored, searchGame);
  assert.deepEqual(readFileSync(file), searchPending);
  const searchEnd = gameResponse(restart, "/explore/End", {
    ...actor, log_id: search.ret_data.log_id, cleared_wave: "0", play_info: '{"clear":0,"item_use":[]}',
  }) as any;
  assert.equal(searchEnd.result_code, 1);
  const cap=trainingCurve(restored.recruited_cards[1])!.maxExp;restored.recruited_cards[0].exp=cap+100;restored.recruited_cards[1].exp=cap-1;
  (restart as any).persist();const requestOne={...body,cnt:"1"};
  assert.equal((gameResponse(restart,"/mission/Entrust",requestOne) as any).result_code,1);
  const dispatchPending = readFileSync(file);
  const friendlyRoute = "/world/GetFriendlyBattleInfo";
  const friendlyRequest = { ...actor, target_pvid: peer.pvid };
  const friendlyRefusal = gameResponse(restart, friendlyRoute, friendlyRequest) as any;
  assert.equal(friendlyRefusal.ret_data.error, "Local dispatch preserves Hunter/combat commitments until collection");
  assert.equal(restart.dispatchBlocks(friendlyRoute, { ...peer, target_pvid: actor.pvid }, {}), false,
    "the reservation belongs to the attacker and does not freeze other players");
  const dispatchGame = structuredClone(restored);
  const searchRefusal = gameResponse(restart, "/explore/Begin", searchPacket) as any;
  assert.equal(searchRefusal.ret_data.error, "Local dispatch preserves Hunter/combat commitments until collection");
  assert.deepEqual(restored, dispatchGame);
  assert.deepEqual(readFileSync(file), dispatchPending);
  const nextId=(restart as any).dispatches.get(actor.pvid).active.snapshot.entrust_id;time+=150000;
  const oldGold=restored.gold;restored.gold=0xffff_ffff;
  const held=JSON.stringify(restored);assert.equal((gameResponse(restart,"/mission/EndEntrust",{...actor,entrust_id:nextId}) as any).result_code,2001);
  assert.equal(JSON.stringify(restored),held,"Wallet overflow cannot partially apply Hunter growth");restored.gold=oldGold;
  const capped=gameResponse(restart,"/mission/EndEntrust",{...actor,entrust_id:nextId}) as any;assert.equal(capped.result_code,1);
  assert.equal(restart.dispatchBlocks(friendlyRoute, friendlyRequest, {}), false,
    "collection releases the Friendly Battle preparation gate");
  assert.deepEqual(capped.ret_data.result.card_exp.map((row:any)=>[row.prev,row.cur]),[[cap+100,cap+100],[cap-1,cap]],"Cap applies to new growth without truncating existing over-cap EXP");
  let invoked=false;const ownerMap={};Object.defineProperty(ownerMap,String(actor.pvid),{enumerable:true,get(){invoked=true;return policy.passes[actor.pvid];}});
  assert.throws(()=>dispatchPolicy({...policy,passes:ownerMap}),/data fields/);assert.equal(invoked,false);
  const corrupt=JSON.parse(pending.toString());corrupt.dispatches[0][1].active.deck=[999999];writeFileSync(file,JSON.stringify(corrupt));const corruptBytes=readFileSync(file);
  assert.throws(()=>new ServerState("http://localhost",file,options),/commitment/);assert.deepEqual(readFileSync(file),corruptBytes);
  writeFileSync(file,endBytes);assert.throws(()=>new ServerState("http://localhost",file,{dispatchMode:"local-timed"}),/explicit/);
}finally{Date.now=realNow;rmSync(dir,{recursive:true,force:true});}
console.log("Local timed dispatch: earned stages/owned deck2/pass admission, AP debit and timer, restart/hydration, early refusal, Hunter commitment freeze, atomic Start/End rollback, capped EXP and configured awards, replay rebase/no duplicates and corrupt-save preservation passed; no native UI or original reward claim.");
