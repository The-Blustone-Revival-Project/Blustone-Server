import assert from "node:assert/strict";
import crypto from "node:crypto";
import { mkdtempSync, mkdirSync, readFileSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import type { LocalGameState } from "../src/game.js";
import { repositoryPath } from "../src/paths.js";

const { env } = JSON.parse(readFileSync(repositoryPath("config/game-data.json"), "utf8"));
Object.assign(process.env, env);
const { ServerState } = await import("../src/state.js");
const { gameResponse } = await import("../src/game-routes.js");
const temp = mkdtempSync(path.join(tmpdir(), "blustone-guild-social-economy-"));
const file = path.join(temp, "state.json");
const clock = Date.now;
let now = Date.UTC(2026, 11, 3, 12);
Date.now = () => now;
try {
  const seeded = new ServerState("http://localhost", file);
  const actors = Array.from({ length: 8 }, (_, index) => {
    const { pvid, otp } = seeded.registerGuest({ device_id: "guild-social-" + index }, {}).ret_data as {pvid:number;otp:string};
    return { pvid, otp };
  });
  const data = JSON.parse(readFileSync(file, "utf8"));
  const member = (index:number, role:number) => ({pvid:actors[index].pvid,role,newbie:0,contribution:0,fc_point:0});
  const guild = (id:number, members:ReturnType<typeof member>[]) => ({id,name:"Guild "+id,desc:"",type:1,
    fc_point_limit:0,region:"EN",emblem_id:"GD_IMG_1",contribution:0,rank:0,gvg_win_cnt:0,gvg_inf_win_cnt:0,members});
  data.guilds = [guild(1,[member(0,1), ...[1,2,3,4,5,6].map(index=>member(index,3))]),guild(2,[member(7,1)])];
  data.gameStates[0][1].gold = 200_000;
  data.gameStates[1][1].gold = 200_000;
  writeFileSync(file, JSON.stringify(data));
  // Simulate an already-paid week from the older direct-to-inventory implementation.
  const legacyFile = path.join(temp,"direct-reward.json");
  const legacy = structuredClone(data);
  const legacyOwner = legacy.gameStates[0][1];
  const legacyWeek = Math.floor((Math.floor(now / 86_400_000) + 3) / 7);
  legacyOwner.economy_counters = {...legacyOwner.economy_counters,socialObjectivePaidWeek:legacyWeek};
  legacyOwner.items.push({ref_id:"GC6",qty:1,inst_id:legacyOwner.next_item_inst_id++,lock:0});
  writeFileSync(legacyFile,JSON.stringify(legacy));
  const previous = new ServerState("http://localhost",legacyFile);
  for (const peer of actors.slice(1,4)) {
    assert.equal(gameResponse(previous,"/relation/ToggleLike",{...actors[0],target_pvid:peer.pvid}).result_code,1);
  }
  const previousGame = previous.gameFor(previous.accountFor(actors[0],{}));
  assert.equal(previousGame.items.find(item=>item.ref_id==="GC6")?.qty,1);
  assert.deepEqual(previousGame.mail.received,[]);

  let state = new ServerState("http://localhost", file);
  const game = (index:number):LocalGameState => state.gameFor(state.accountFor(actors[index], {}));
  const request = (route:string, index:number, fields:Record<string,unknown> = {}) =>
    gameResponse(state, route, {...actors[index],...fields}) as any;
  function headers(index:number) {
    const pair = crypto.generateKeyPairSync("ec", {namedCurve:"secp384r1"});
    const {accessToken} = state.exchangeSecret({publicKey:pair.publicKey.export({format:"der",type:"spki"}).toString("base64url")});
    const reply = {"pv-accesstoken":accessToken,"x-pv-accesstoken":accessToken};
    state.accountFor(actors[index],reply);
    return reply;
  }
  let ownerHeaders = headers(0);
  const donorHeaders = headers(1);
  const fuelRequest = () => state.guildFuelChat(ownerHeaders, 11010, "");
  const requestFrom = (index:number) => state.guildFuelChat(headers(index), 11010, "");
  const support = (requestId:number, actor:number) => request("/guild/SupportFuel", actor, {request_id:requestId});
  const like = (actor:number, target:number) => request("/relation/ToggleLike", actor, {target_pvid:actors[target].pvid});
  const tickets = (index:number) => game(index).items.find(item => item.ref_id==="GC6")?.qty ?? 0;
  const messages = (index:number) => request("/message/GetReceivedList",index).ret_data.list;
  const claim = (index:number,id:number) => request("/message/TakeAttachment",index,{message_id:String(id)});
  const medals = (index:number) => game(index).items.find(item => item.ref_id==="HMEDAL")?.qty ?? 0;
  const donate = (index:number, amount:number) => request("/guild/Donate", index, {amount});

  const priorContributorGold = game(2).gold, nonContributorGold = game(6).gold;
  const ownerBefore = game(0);
  const ownerAp = ownerBefore.ap, ownerBp = ownerBefore.bp, donorAp = game(1).ap;
  const fuel = fuelRequest();
  const row = request("/guild/GetFuelRequests",1).ret_data.fuel_requests[0];
  assert.equal(row.expdate, Date.UTC(2026,11,4)/1000);
  assert.throws(fuelRequest,/cooldown/);
  assert.equal(support(fuel.requestId,0).result_code,2001);
  assert.equal(support(fuel.requestId,7).result_code,2001);

  const preSupport = readFileSync(file), ownerSnapshot = structuredClone(ownerBefore);
  mkdirSync(file+".tmp");
  try { assert.throws(()=>support(fuel.requestId,1),/EISDIR|EPERM|EACCES/); }
  finally { rmdirSync(file+".tmp"); }
  assert.ok(readFileSync(file).equals(preSupport));
  assert.deepEqual(ownerBefore,ownerSnapshot);
  const paidSupport = support(fuel.requestId,1);
  assert.equal(paidSupport.result_code,1);
  assert.equal(game(0).ap,ownerAp+12);
  const relayMessage = JSON.stringify({...paidSupport.ret_data.fuel_requests[0],type:11011});
  const relay = state.guildFuelChat(donorHeaders,11011,relayMessage);
  assert.equal(JSON.parse(state.guildFuelPayloadFor(relay,actors[0].pvid).message).supports,1);
  assert.equal(game(0).ap,ownerAp+12,"relaying the acknowledged support does not credit Fuel again");
  assert.throws(()=>state.guildFuelChat(donorHeaders,11011,relayMessage),/receipt/);
  for (let donor=2;donor<=5;donor++) assert.equal(support(fuel.requestId,donor).result_code,1);
  assert.equal(support(fuel.requestId,1).result_code,2001);
  assert.equal(support(fuel.requestId,6).result_code,2001);
  assert.equal(game(0).ap,ownerAp+60);
  assert.equal(game(0).bp,ownerBp);
  assert.equal(game(1).ap,donorAp);
  const hydrated = request("/lobby/GetGuildInfo",0).ret_data.user;
  assert.equal(hydrated.ap.cur,ownerAp+60);
  assert.equal(hydrated.ap.prev,ownerAp+60);
  assert.equal(hydrated.free_iap_qty,game(0).gacha_free_qty);
  assert.equal(hydrated.iap_qty,game(0).gacha_iap_qty);
  const persisted = readFileSync(file);
  assert.throws(fuelRequest,/cooldown/);
  assert.ok(readFileSync(file).equals(persisted));

  assert.equal(like(1,2).result_code,1);
  assert.equal(like(1,2).result_code,1);
  assert.equal(like(1,2).result_code,1);
  assert.equal(tickets(1),0, "repeat interactions with one peer do not advance the distinct-peer goal");
  const preLike = readFileSync(file);
  mkdirSync(file+".tmp");
  try { assert.equal(like(1,3).result_code,2001); }
  finally { rmdirSync(file+".tmp"); }
  assert.ok(readFileSync(file).equals(preLike));
  assert.equal(tickets(1),0);
  assert.deepEqual(messages(1),[]);
  assert.equal(like(1,3).result_code,1);
  assert.equal(tickets(1),0);
  const [coupon] = messages(1);
  const earned = JSON.parse(readFileSync(file,"utf8"));
  assert.equal(earned.version,22);
  const mislabeled = path.join(temp,"invalid-version.json");
  writeFileSync(mislabeled,JSON.stringify({...earned,version:20}));
  assert.throws(()=>new ServerState("http://localhost",mislabeled),/coupon mailbox/);
  assert.deepEqual(coupon.attachment.item_list,[{code:"GC6",quantity:1}]);
  assert.equal(coupon.is_attachment_taken,0);
  assert.equal(claim(2,coupon.id).result_code,2001);
  for (const [operation,target_list] of [["Archive",String(coupon.id)],["RemoveReceived",coupon.id+","]])
    assert.equal(request("/message/"+operation,1,{target_list}).result_code,2001);
  assert.equal(request("/message/Read",1,{target_list:String(coupon.id)}).result_code,1);
  assert.equal(tickets(1),0);
  assert.equal(claim(1,coupon.id).result_code,1);
  assert.equal(messages(1)[0].is_attachment_taken,1);
  assert.equal(messages(1)[0].attachment,null);
  assert.equal(tickets(1),1);
  assert.equal(like(1,4).result_code,1);
  assert.equal(tickets(1),1, "one award per week");
  assert.equal(tickets(2),0, "unrelated Guild donors do not receive the actor's social reward");
  const ask = request("/relation/FriendRequest",7,{target_pvid:actors[6].pvid});
  assert.equal(ask.result_code,1);
  const accept = () => request("/relation/FriendReqAccept",6,{target_friend_id:ask.ret_data.friend_id});
  assert.equal(accept().result_code,1);
  assert.equal(accept().result_code,1);
  assert.equal(like(6,2).result_code,1);
  assert.equal(tickets(6),0);
  assert.equal(like(6,3).result_code,1);
  assert.equal(claim(6,messages(6)[0].id).result_code,1);
  assert.equal(tickets(6),1,"the verified friend acceptance counts exactly one distinct partner");

  assert.equal(donate(0,50_000).result_code,1);
  assert.equal(game(0).gold,150_000);
  assert.equal(game(1).gold,200_000);
  const beforeMilestone = readFileSync(file);
  mkdirSync(file+".tmp");
  try { assert.throws(()=>donate(1,50_000),/EISDIR|EPERM|EACCES/); }
  finally { rmdirSync(file+".tmp"); }
  assert.ok(readFileSync(file).equals(beforeMilestone));
  assert.equal(game(0).gold,150_000);
  assert.equal(game(1).gold,200_000);
  assert.equal(donate(1,50_000).ret_data.user.gold.cur,151_000);
  assert.equal(game(0).gold,151_000);
  assert.equal(game(2).gold,priorContributorGold+1_000, "accepted support contributed to the same weekly milestone");
  assert.equal(game(6).gold,nonContributorGold, "a member without earned contribution is excluded");
  assert.equal(donate(0,50_000).result_code,1);
  assert.equal(donate(0,1_000).result_code,2001);
  assert.equal(game(0).gold,101_000, "the same weekly milestone does not pay twice");

  const secondOwner = requestFrom(2), thirdOwner = requestFrom(3), extraOwner = requestFrom(4);
  assert.equal(support(secondOwner.requestId,1).result_code,1);
  assert.equal(support(secondOwner.requestId,1).result_code,2001);
  assert.equal(medals(1),0);
  const beforeMedals = readFileSync(file), thirdOwnerAp = game(3).ap;
  mkdirSync(file+".tmp");
  try { assert.throws(()=>support(thirdOwner.requestId,1),/EISDIR|EPERM|EACCES/); }
  finally { rmdirSync(file+".tmp"); }
  assert.ok(readFileSync(file).equals(beforeMedals));
  assert.equal(medals(1),0);
  assert.equal(game(3).ap,thirdOwnerAp);
  assert.equal(support(thirdOwner.requestId,1).result_code,1);
  assert.equal(medals(1),30);
  assert.equal(support(thirdOwner.requestId,1).result_code,2001);
  assert.equal(support(extraOwner.requestId,1).result_code,1);
  assert.equal(medals(1),30,"a fourth different guildmate cannot trigger another reward");
  assert.equal(medals(3),0,"only the donor earns the co-op Medals");

  state = new ServerState("http://localhost",file);
  ownerHeaders = headers(0);
  assert.equal(game(0).ap,ownerAp+60);
  assert.equal(tickets(1),1);
  assert.equal(medals(1),30);
  assert.equal(donate(0,1_000).result_code,2001, "daily donation history survives reload");
  assert.equal(support(fuel.requestId,6).result_code,2001, "completed request survives reload");
  assert.equal(request("/gvg/GetResult",0).result_code,2001);
  assert.equal(game(0).items.some(item=>item.ref_id==="HMEDAL"),false);
  now = Date.UTC(2026,11,4,1);
  assert.notEqual(fuelRequest().requestId,fuel.requestId);
  assert.equal(donate(0,1_000).result_code,1);

  now = Date.UTC(2026,11,7,1);
  for (const peer of [2,3,4]) {
    assert.equal(like(1,peer).result_code,1);
    assert.equal(like(1,peer).result_code,1);
  }
  // The first message remains claimed after a cold reload and the week rollover.
  assert.equal(claim(1,coupon.id).result_code,1);
  assert.equal(tickets(1),1);
  assert.equal(messages(1).length,2);
  const nextCoupon = messages(1)[0];
  assert.ok(nextCoupon.id > coupon.id);
  assert.equal(claim(1,nextCoupon.id).result_code,1);
  assert.equal(tickets(1),2, "the next Monday starts a new distinct-peer objective");
  for (const peer of [0,2,3]) assert.equal(support(requestFrom(peer).requestId,1).result_code,1);
  assert.equal(medals(1),60,"the next Monday restarts the three-support co-op objective");
  const medalShop = request("/lobby/GetShopInst",1).ret_data.list.find((row:{shop_id:string})=>row.shop_id==="local_market_medal");
  const crystal = medalShop.item_list.find((row:{item_id:string})=>row.item_id==="local_metron_crystal");
  assert.equal(request("/shop/BuyItem",1,{shop_id:medalShop.shop_id,serial:crystal.serial,
    item_id:crystal.item_id,price:crystal.price,cnt:1}).result_code,1);
  assert.equal(medals(1),40,"earned HMEDAL spends through the normal Medal Market");
  assert.equal(game(1).items.find(item=>item.ref_id==="local_metron_crystal")?.qty,1);
  console.log("Canonical Guild and social economy: Fuel, relay isolation, weekly ticket, donation milestone and co-op Medal awards, Medal Market redemption, rollback and reload pass");
} finally {
  Date.now = clock;
  rmSync(temp, {recursive:true,force:true});
}
