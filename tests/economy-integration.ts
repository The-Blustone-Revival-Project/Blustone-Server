import assert from "node:assert/strict";
import {mkdtempSync,readFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
import {repositoryPath} from "../src/paths.js";

const data = JSON.parse(readFileSync(repositoryPath("config/game-data.json"),"utf8"));
Object.assign(process.env,data.env);
const {ServerState} = await import("../src/state.js");
const {gameResponse} = await import("../src/game-routes.js");
const {episodeChapters,episodeStoryIds} = await import("../src/episode-progress.js");
const dir = mkdtempSync(path.join(tmpdir(),"blustone-economy-"));
try {
  const file=path.join(dir,"state.json");
  let state = new ServerState("http://127.0.0.1",file);
  const auth=state.registerGuest({device_id:"canonical-economy"},{}).ret_data as {otp:string};
  const call=(route:string,params:Record<string,unknown>={})=>gameResponse(state,route,{...auth,...params},{}) as any;
  const game=()=>state.gameFor(state.accountFor(auth,{}));
  const owner=state.accountFor(auth,{});
  assert.deepEqual(game().starter_cards.map(row=>row.ref_id),["009","004"]);
  assert.equal(game().gacha_free_qty,0);
  const shops=call("/reference/GetShop").ret_data.list;
  assert.equal(shops.length,6);
  assert.equal(call("/lobby/GetShopInst").ret_data.list.length,6);
  const refs=call("/reference/GetItem").ret_data.item as {id:string;thumbnail_id:string}[];
  assert.equal(new Set(refs.map(row=>row.id)).size,refs.length);
  assert.equal(refs.find(row=>row.id==="local_library_trace_002")?.thumbnail_id,"IT_CHA_002");
  for (const chapter of episodeChapters.values()) {
    assert.notEqual(call("/episode/Reward",{id:chapter.id}).result_code,1);
    for (const id of episodeStoryIds(chapter)) assert.equal(call("/episode/Read",{id}).result_code,1);
    const reply=call("/episode/Reward",{id:chapter.id});
    assert.equal(reply.result_code,1,chapter.id);
    for(const row of chapter.reward?.item??[]) assert.ok(refs.find(ref=>ref.id===row.ref_id)?.thumbnail_id,row.ref_id);
    assert.deepEqual(call("/episode/Reward",{id:chapter.id}).ret_data.item,[]);
  }
  assert.equal(game().gold,110000);
  assert.equal(game().gacha_free_qty,30);
  let web=state.webExchanges(owner.webToken);
  const cerum=web.rows.find(row=>row.name==="CERUM03")!;
  const plan={id:cerum.id,choice:cerum.choices[0].id,sequence:web.sequence};
  assert.equal(state.redeemWebExchange(owner.webToken,plan).result_code,1);
  assert.notEqual(state.redeemWebExchange(owner.webToken,plan).result_code,1);
  assert.equal(game().items.find(row=>row.ref_id==="local_toolbox_advanced")?.qty,3);
  const premium=call("/shop/GachaPremium",{cnt:"1",gacha_type:"1"});
  assert.equal(premium.ret_data.cnt,1);
  assert.equal(game().gacha_free_qty,0);
  const pity=game().economy_counters?.pity;
  for(const [id,type] of [["GC2","1"],["GC8","4"],["GC11","8"]]) {
    const stack=game().items.find(row=>row.ref_id===id)!;
    const qty=stack.qty;
    const draw=call("/shop/GachaPremium",{cnt:"1",gacha_type:type,item_inst_id:String(stack.inst_id)});
    assert.equal(draw.ret_data.cnt,1,id);
    assert.equal(stack.qty,qty-1);
    assert.equal(game().economy_counters?.pity,pity);
  }
  web=state.webExchanges(owner.webToken);
  const choice=web.rows.find(row=>row.name==="SK13")!;
  assert.equal(choice.choices.length,4);
  assert.equal(state.redeemWebExchange(owner.webToken,{id:choice.id,choice:choice.choices[3].id,sequence:web.sequence}).result_code,1);
  const {addEconomyItem} = await import("../src/economy-inventory.js");
  const {eventEarned,eventChoices,eventItem,exchangeEventTokens} = await import("../src/expedition-event.js");
  addEconomyItem(game(),"STP1",1);
  web=state.webExchanges(owner.webToken);
  const magnifier=web.rows.find(row=>row.name==="STP1")!;
  assert.equal(magnifier.choices.length,77);
  const trace=magnifier.choices.find(row=>row.id==="local_gerard_trace")!;
  const oldTraces=game().items.find(row=>row.ref_id===trace.id)?.qty ?? 0;
  const magnifierClaim={id:magnifier.id,choice:trace.id,sequence:web.sequence};
  assert.equal(state.redeemWebExchange(owner.webToken,magnifierClaim).result_code,1);
  assert.notEqual(state.redeemWebExchange(owner.webToken,magnifierClaim).result_code,1);
  assert.equal(game().items.find(row=>row.ref_id===trace.id)?.qty,oldTraces+1);

  const counter=game().economy_counters!;
  let earned=0;
  for (let day=1;day<=5;day++) {
    for (let stage=1;stage<=6;stage++) {
      earned+=eventEarned(counter,String(stage),day);
      assert.equal(eventEarned(counter,String(stage),day),0);
    }
    assert.equal(earned,day*50);
  }
  assert.equal(eventEarned(counter,"7",4),0);
  addEconomyItem(game(),eventItem.id,earned);
  web=state.webExchanges(owner.webToken);
  const festival=web.rows.find(row=>row.name===eventItem.id)!;
  assert.equal(festival.choices.length,2);
  const oldChoice=eventChoices(Date.now()-7*86_400_000)[0].id;
  assert.throws(()=>exchangeEventTokens(game(),game().items.find(row=>row.ref_id===eventItem.id)!,oldChoice),/selection has changed/);
  for (const option of festival.choices) {
    const seq=state.webExchanges(owner.webToken).sequence;
    assert.equal(state.redeemWebExchange(owner.webToken,{id:festival.id,choice:option.id,sequence:seq}).result_code,1);
  }
  assert.equal(game().items.find(row=>row.ref_id===eventItem.id)?.qty,0);
  assert.ok(game().skin_inventory?.some(row=>row.ref_id===festival.choices[1].id.slice("costume:".length)));
  const before=structuredClone(game());
  state = new ServerState("http://127.0.0.1",file);
  assert.deepEqual(game().items,before.items);
  assert.deepEqual(game().skin_inventory,before.skin_inventory);
  assert.deepEqual(game().recruited_cards,before.recruited_cards);
  assert.deepEqual(game().economy_counters,before.economy_counters);
  assert.deepEqual(game().episode_progress,before.episode_progress);
  console.log("Canonical data: 18 earned Episode claims, six Markets, paid/coupon recruitment, item choices, duplicate protection and save reload passed.");
} finally { rmSync(dir,{recursive:true,force:true}); }
