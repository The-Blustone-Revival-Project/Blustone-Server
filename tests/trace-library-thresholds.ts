import assert from "node:assert/strict";
import {mkdtempSync,mkdirSync,readFileSync,rmdirSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
import {starterReference} from "../src/bootstrap.js";
import {historicalTraceQuantity,traceThresholdEvidence} from "../src/trace-threshold-evidence.js";
import {ServerState} from "../src/state.js";
import {gameResponse} from "../src/game-routes.js";
import {exchangeHunterTraces} from "../src/trace-exchange.js";
import {createLocalGameState} from "../src/game.js";

const expected:Record<string,number>={"002":40,"003":80,"004":20,"005":40,"006":20,"008":80,"009":20,"012":80,"013":40,"017":20,"024":40,"036":80,"040":80};
const evidence=traceThresholdEvidence();
evidence.requirements[0].collect_qty=999;
assert.equal(historicalTraceQuantity("002"),40);
const retained=traceThresholdEvidence();
assert.deepEqual(Object.fromEntries(retained.requirements.map(row=>[row.ref_id,row.collect_qty])),expected);
assert.deepEqual(retained.excluded.map(row=>row.ref_id),["001","010","049"]);
assert.deepEqual(["001","010","049","999"].map(historicalTraceQuantity),[undefined,undefined,undefined,undefined]);
for(const row of retained.requirements){
  assert.equal(starterReference.find(card=>card.base.id===row.ref_id)?.base.name,row.hunter);
  assert.ok(row.observations.length>=2);
  for(const id of row.observations){
    const observation=retained.observations.find(candidate=>candidate.id===id)!;
    assert.match(retained.sources[observation.source].sha256,/^[a-f0-9]{64}$/);
    assert.equal(Number(observation.raw_tsv.split("\t")[0]),observation.idx);
  }
}

for (const [id,threshold,rank] of [["002",40,2],["024",40,2],["008",80,3]] as const) {
  const game=createLocalGameState();
  const stack={inst_id:990001,ref_id:"local_library_trace_"+id,qty:threshold-1,lock:0};
  game.items.push(stack);
  const request={item_inst_id:String(stack.inst_id),cnt:"1"};
  assert.ok("error" in exchangeHunterTraces(request,game,()=>assert.fail("Unfunded exchange persisted")));
  stack.qty++;
  const before=structuredClone(game);
  assert.throws(()=>exchangeHunterTraces(request,game,()=>{throw new Error("write fault");}),/write fault/);
  assert.deepEqual(game,before);
  assert.equal(game.items.at(-1),stack);
  const result=exchangeHunterTraces(request,game,()=>{});
  assert.ok("data" in result);
  assert.deepEqual(result.data.consumed_inst_list,[{inst_id:stack.inst_id,qty:threshold}]);
  assert.deepEqual(game.recruited_cards.map(card=>[card.ref_id,card.rank]),[[id,rank]]);
}

const dir=mkdtempSync(path.join(tmpdir(),"blustone-fight-chip-"));
const file=path.join(dir,"state.json");
const clock=Date.now, packs=process.env.BLUSTONE_PACKAGE_NAMES;
let now=Date.UTC(2026,11,3,8);
Date.now=()=>now;
try {
  let state=new ServerState("http://localhost",file);
  const auth=state.registerGuest({device_id:"fight-chip-owner"},{}).ret_data as {pvid:number;otp:string};
  const peer=state.registerGuest({device_id:"fight-chip-peer"},{}).ret_data as {pvid:number;otp:string};
  const load=()=>state.gameFor(state.accountFor(auth,{}));
  let game=load();
  const peerBefore=structuredClone(state.gameFor(state.accountFor(peer,{})));
  assert.equal(state.arenaAction("/arena/Enter",peer,{}).result_code,1);
  const req=(route:string,extra={})=>gameResponse(state,route,{pvid:auth.pvid,otp:auth.otp,...extra}) as any;
  const stock=()=>req("/lobby/GetShopInst").ret_data.list.find((shop:any)=>shop.shop_id==="local_market_fight_chips").item_list;
  const target_pvid=peer.pvid;
  const metrics={is_win:1,clear_time:2,dead_cnt:0,player_total_hp:100,player_total_hp_max:100,
    enemy_total_hp:0,enemy_total_hp_max:100,atk_max:40,atk_total:100,atk_cnt:3};
  const buy=(offer:any,price=offer.price)=>req("/shop/BuyItem",{shop_id:"local_market_fight_chips",item_id:offer.item_id,
    serial:String(offer.serial),price:String(price),cnt:"1"});
  const mowgli="local_library_trace_002";
  const ref=()=>state.itemReferenceDisplayRows().item.find(row=>row.id===mowgli)!;
  process.env.BLUSTONE_PACKAGE_NAMES="UI_ITEM.jet,C002_Q.jet";
  assert.equal(ref().thumbnail_id,"C002_THN");
  assert.match(ref().desc,/Collect 40/);
  assert.deepEqual(state.itemReferenceDisplayRows().trace.filter(row=>row.item_id===mowgli),
    [{item_id:mowgli,order:1,type:2,source_id:"local_market_fight_chips",thumb_id:"C002_TH"}]);
  process.env.BLUSTONE_PACKAGE_NAMES+=",UI_ITEM_CHA.jet";
  assert.equal(ref().thumbnail_id,"IT_CHA_002");
  assert.deepEqual(stock().filter((offer:any)=>offer.item_id==="local_library_trace_008").map((offer:any)=>[offer.price,offer.qty]),[[375,5]]);
  assert.equal(stock().some((offer:any)=>offer.item_id===mowgli),false);

  let itemId:number|undefined;
  for(let day=0;day<8;day++){
    now=Date.UTC(2026,11,3+day,12);
    for(let i=0;i<6;i++){
      assert.equal(req("/arena/BattleStart",{target_pvid,bid:0,is_revenge:0,is_friendship:0}).result_code,1);
      assert.equal(req("/arena/BattleComplete",{target_pvid,is_revenge:0,play_info:metrics}).result_code,1);
      now+=30*60_000;
    }
    assert.equal(game.honor,150);
    const offer=stock().find((row:any)=>row.item_id===mowgli);
    assert.deepEqual([offer.price,offer.qty],[150,5]);
    if(day===0){
      const before=structuredClone(game), bytes=readFileSync(file), items=game.items;
      assert.equal(buy(offer,75).result_code,2001);
      mkdirSync(file+".tmp");
      try { assert.throws(()=>buy(offer),{code:"EISDIR"}); } finally { rmdirSync(file+".tmp"); }
      assert.deepEqual(game,before);
      assert.equal(game.items,items);
      assert.deepEqual(readFileSync(file),bytes);
    }
    const receipt=buy(offer);
    assert.equal(receipt.result_code,1);
    assert.equal(receipt.ret_data.user.honor.cur,0);
    const added=receipt.ret_data.add_result.item[0];
    assert.equal(added.added,5);
    itemId??=added.inst_id;
    assert.equal(added.inst_id,itemId);
    assert.equal(buy(offer).result_code,2001);
    if(day===3){
      state=new ServerState("http://localhost",file);
      game=load();
      assert.equal(stock().find((row:any)=>row.item_id===mowgli).sold_out,true);
    }
  }
  assert.equal(game.items.find(row=>row.inst_id===itemId)?.qty,40);
  const exchange=()=>req("/shop/PieceExchange",{item_inst_id:String(itemId),cnt:"1"});
  const redeemed=exchange();
  assert.equal(redeemed.result_code,1);
  assert.deepEqual(redeemed.ret_data.card.map((card:any)=>[card.ref_id,card.rank]),[["002",2]]);
  assert.deepEqual(redeemed.ret_data.consumed_inst_list,[{inst_id:itemId,qty:40}]);
  assert.equal(exchange().result_code,2001);
  const restored=new ServerState("http://localhost",file);
  const earned=restored.gameFor(restored.accountFor(auth,{}));
  assert.equal(earned.items.find(row=>row.inst_id===itemId)?.qty,0);
  assert.equal(earned.recruited_cards.at(-1)?.ref_id,"002");
  const peerAfter=restored.gameFor(restored.accountFor(peer,{}));
  assert.deepEqual(peerAfter.items,peerBefore.items);
  assert.equal(peerAfter.honor,peerBefore.honor);
  console.log("Historical trace thresholds and canonical Arena-to-Market redemption passed with art, rollback, rotation, account isolation and restart.");
} finally {
  Date.now=clock;
  if(packs===undefined)delete process.env.BLUSTONE_PACKAGE_NAMES;
  else process.env.BLUSTONE_PACKAGE_NAMES=packs;
  rmSync(dir,{recursive:true,force:true});
}
