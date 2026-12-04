import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmdirSync, rmSync } from "node:fs";
import path from "node:path";
import { tmpdir } from "node:os";
import { repositoryPath } from "../src/paths.js";

Object.assign(process.env, JSON.parse(readFileSync(repositoryPath("config/game-data.json"), "utf8")).env);
const { boutiqueTerms, weeklyBoutiqueAward } = await import("../src/boutique.js");
const { addEconomyItem } = await import("../src/economy-inventory.js");
const { ServerState } = await import("../src/state.js");
const { gameResponse } = await import("../src/game-routes.js");
const { starterReference } = await import("../src/bootstrap.js");

const dir = mkdtempSync(path.join(tmpdir(), "blustone-boutique-"));
try {
  const file = path.join(dir, "state.json");
  const state = new ServerState("http://localhost", file);
  const auth = state.registerGuest({device_id:"boutique-owner"},{}).ret_data as {pvid:number;otp:string};
  const other = state.registerGuest({device_id:"boutique-peer"},{}).ret_data as typeof auth;
  const account = state.accountFor(auth,{});
  const game = state.gameFor(account);
  const req = (route: string, data: Record<string, unknown> = {})=>gameResponse(state,route,{...auth,...data});
  const ref = req("/reference/GetSkinRef").ret_data as {skin:{ref_id:string;target_card:string;res_prefix:string;price:unknown[]}[];bonus:{target_cnt:number;hp:string;atk:string;def:string}[]};
  assert.equal(ref.skin.length, 50);
  assert.equal(ref.bonus[0].target_cnt, 50);
  assert.deepEqual([ref.bonus[0].hp,ref.bonus[0].atk,ref.bonus[0].def],["0","0","0"]);
  assert(ref.skin.every(row=>row.price.length===0 && starterReference.some(card=>card.id===row.target_card)));
  assert.deepEqual(req("/lobby/GetSkinInst").ret_data,{skin:[]});
  const proof = readFileSync(file);
  assert.equal(req("/skin/Buy",{ref_id:"local_outfit_c004a",type:1,value:30}).result_code,2001);
  assert.deepEqual(readFileSync(file),proof);

  const costume = ref.skin.find(row=>row.res_prefix==="C004A")!;
  const archivedStats = structuredClone(starterReference.find(card=>card.id==="004")!.stat);
  const untouchedCards = structuredClone(game.starter_cards);
  const buy = {id:"boutique-ticket",choice:costume.ref_id,sequence:0};
  assert.throws(()=>state.redeemWebExchange("invalid-token",buy));
  assert.equal(state.redeemWebExchange(account.webToken,buy).result_code,2001);
  addEconomyItem(game,boutiqueTerms.ticketId,30);
  const fault = (action:()=>unknown) => {
    const original = readFileSync(file);
    const before = structuredClone(game);
    mkdirSync(file+".tmp");
    try { assert.throws(action); } finally { rmdirSync(file+".tmp"); }
    assert.deepEqual(readFileSync(file),original);
    assert.deepEqual(game,before);
  };
  fault(()=>state.redeemWebExchange(account.webToken,buy));
  assert.equal(state.redeemWebExchange(account.webToken,buy).result_code,1);
  assert.equal(state.redeemWebExchange(account.webToken,buy).result_code,2001);
  const skin = game.skin_inventory![0];
  assert.equal(skin.ref_id,costume.ref_id);
  assert.equal(skin.is_seen,0);
  assert.equal(game.items.find(row=>row.ref_id===boutiqueTerms.ticketId)?.qty,0);
  assert.equal(req("/skin/PutOn",{target_card_ref:"009",inst_id:String(skin.inst_id)}).result_code,2001);
  assert.equal(gameResponse(state,"/skin/Seen",{...other,inst_id:String(skin.inst_id)}).result_code,2001);
  fault(()=>req("/skin/Seen",{inst_id:String(skin.inst_id)}));
  assert.equal(req("/skin/Seen",{inst_id:String(skin.inst_id)}).result_code,1);
  assert.equal(req("/skin/PutOn",{target_card_ref:"004",inst_id:String(skin.inst_id)}).result_code,1);
  assert.equal(game.starter_cards.find(card=>card.ref_id==="004")?.skin_ref_id,costume.ref_id);
  assert.equal(req("/skin/PutOn",{target_card_ref:"004",inst_id:"-1"}).result_code,1);
  assert.equal(game.starter_cards.find(card=>card.ref_id==="004")?.skin_ref_id,"Default_004");
  assert.deepEqual(starterReference.find(card=>card.id==="004")?.stat,archivedStats);
  assert.deepEqual(game.starter_cards.map(({skin_ref_id,skin_id,skin_total_count,...row})=>row),
    untouchedCards.map(({skin_ref_id,skin_id,skin_total_count,...row})=>row));

  game.gacha_free_qty=123;
  game.gacha_iap_qty=177;
  const bundle = {id:"boutique-manda",choice:"boutique-bundle",sequence:1};
  const random = Math.random;
  Math.random=()=>0;
  try {
    fault(()=>state.redeemWebExchange(account.webToken,bundle));
    assert.equal(state.redeemWebExchange(account.webToken,bundle).result_code,1);
    assert.equal(state.redeemWebExchange(account.webToken,bundle).result_code,2001);
  } finally { Math.random=random; }
  assert.equal(game.gacha_free_qty,0);
  assert.equal(game.gacha_iap_qty,0);
  assert.equal(game.skin_inventory?.length,2);
  assert.equal(game.items.find(row=>row.ref_id===boutiqueTerms.ticketId)?.qty,102);
  const persisted = readFileSync(file);
  const restored = new ServerState("http://localhost", file);
  assert.deepEqual(restored.skinAction("/lobby/GetSkinInst",auth,{}).ret_data,{skin:game.skin_inventory});
  assert.deepEqual(restored.skinAction("/lobby/GetSkinInst",other,{}).ret_data,{skin:[]});
  assert.deepEqual(readFileSync(file),persisted);
} finally {
  rmSync(dir,{recursive:true,force:true});
}

const streak: Record<string, number> = {};
const monday = Date.UTC(2026,10,30) / 86_400_000;
for (let day=0; day<5; day++) {
  assert.equal(weeklyBoutiqueAward(streak,monday+day),undefined);
  assert.equal(weeklyBoutiqueAward(streak,monday+day),undefined);
}
assert.deepEqual(weeklyBoutiqueAward(streak,monday+5),{ref_id:boutiqueTerms.ticketId,qty:5});
assert.equal(weeklyBoutiqueAward(streak,monday+6),undefined);
assert.equal(weeklyBoutiqueAward(streak,monday+7),undefined);
assert.equal(weeklyBoutiqueAward(streak,monday+9),undefined);
assert.equal(streak.boutiqueStreak,1);
console.log("Boutique art pins, paid/earned outfits, cosmetic equip/seen, weekly streak, and retry safety passed");
