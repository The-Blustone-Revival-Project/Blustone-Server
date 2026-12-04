import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {repositoryPath} from "../src/paths.js";
Object.assign(process.env,JSON.parse(readFileSync(repositoryPath("config/game-data.json"),"utf8")).env);
const {jewelMineCombinations,jewelMineReferences,planJewelMine}=await import("../src/jewel-mine.js");
const {createLocalGameState}=await import("../src/game.js");
const {GEM_STAT_KEYS,parseGemCombinations,calculateGemSets}=await import("../src/gem-combinations.js");
const {blitzParty}=await import("../src/guild-blitz-party.js");
const {expeditionPartyStrength}=await import("../src/hunter-strength.js");
const {starterReference,cardInstance}=await import("../src/bootstrap.js");
const {parseGvgInstance}=await import("../src/gvg-instance.js");
const artwork=JSON.parse(readFileSync(repositoryPath("resources/reference/balance/icon-assignments.json"),"utf8"));
const refs=jewelMineReferences(), rows=jewelMineCombinations();
const combinations=parseGemCombinations({result_code:1,ret_data:rows});
assert.equal(new Set(refs.map(ref=>ref.id)).size,180);
assert.equal(new Set(refs.map(ref=>ref.res_id)).size,75);
for(const ref of refs) assert.ok(artwork.gemRankArt.spriteToImage[ref.res_id]);
const fields=["hp","atk","def","crt_chance","crt_dmg","block_chance","block_dec_dmg","attr_enhance","attr_resist","spd","hp_regen","penetration"] as const;
const values=[.06,.06,.06,6,60,5,10,35,35,1.72,30,16];
const counts=[2,2,2,2,4,2,4,4,4,4,4,4];
const game=createLocalGameState();
game.gacha_free_qty=250;
const captain=cardInstance(game.next_card_inst_id++,"009",1);
game.starter_cards=[captain];
game.decks.find(d=>d.type===1)!.list=[captain.inst_id,0,0,0,0];
const select=()=>blitzParty(game,refs,rows).find(c=>c.ref_id===captain.ref_id)!;
const base=select();
for (const [index,field] of fields.entries()) {
  const id=index+1;
  assert.equal(combinations[index].count,counts[index]);
  for(let n=0;n<=6;n++) {
    const stats=calculateGemSets(Array(n).fill(id),combinations).stats;
    for (const key of GEM_STAT_KEYS)
      assert.equal(stats[key],key===field ? Math.floor(n/counts[index])*values[index] : 0);
  }
  for (let slot=0;slot<3;slot++) {
    for (let rank=1;rank<=5;rank++) {
      const premium=rank>3;
      const rolls=[slot,index,[0,70,95,80,98][rank-1]];
      const route=premium ? "/gem/PaidGacha" : "/gem/DailyFreeGacha";
      const params=premium ? {pool_id:1,price_type:1,repat_count:1} : {effect_id:1};
      const drop=planJewelMine(game,refs,route,params,Date.UTC(2026,11,9),()=>rolls.shift()!).gems[0];
      assert.equal(drop.ref_id,"local_jewel_"+(slot+1)+"_"+id+"_"+rank);
      const main:Record<string,unknown>=drop.abilities.main;
      assert.ok(Number(main[field])>0);
    }
  }
}
const bundleForm={pool_id:1,price_type:1,repat_count:10};
const day=Date.UTC(2026,11,9);
for (const [firstRankRoll,lastRankRoll,expected] of [[0,0,4],[80,0,3],[0,98,5]]) {
  let rankRoll=0;
  const draw=planJewelMine(game,refs,"/gem/PaidGacha",bundleForm,day,max=>
    max!==100 ? 0 : (++rankRoll===1 ? firstRankRoll : rankRoll===11 ? lastRankRoll : 0));
  assert.equal(draw.gems.length,11);
  assert.equal(draw.gems[10].rank,expected);
  assert.equal(draw.gacha_free_qty,0);
  assert.equal(new Set(draw.gems.map(g=>g.inst_id)).size,11);
  assert.equal(draw.counters["jewelMine:paid"],10);
  assert.equal(draw.counters["jewelMine:nextId"],draw.gems[10].inst_id+1);
}
const freeRoll=planJewelMine(game,refs,"/gem/DailyFreeGacha",{effect_id:1},day,max=>max===100 ? 99 : 0);
assert.equal(freeRoll.gems[0].rank,4);
function mount(slot:number,position:number,inst:number,target=captain.inst_id,familyIndex=0) {
  const rolls=[slot,familyIndex,0];
  const drop=planJewelMine(game,refs,"/gem/DailyFreeGacha",{effect_id:1},Date.UTC(2026,11,9),()=>rolls.shift()!).gems[0];
  return {...drop,position,inst_id:inst,target_inst_id:target};
}
const spare={...captain,inst_id:game.next_card_inst_id++};
game.recruited_cards.push(spare);
game.owned_gems=[mount(0,1,1),mount(1,1,2,spare.inst_id)];
assert.equal(Number(select().hp),Number(base.hp)+3);
game.owned_gems[1].target_inst_id=captain.inst_id;
assert.equal(Number(select().hp),Math.fround(Math.fround(Number(base.hp)+Math.fround(Number(base.hp)*.06))+6));
assert.equal(select().cp,expeditionPartyStrength(game,refs,rows));
game.owned_gems=[];
game.recruited_cards=[];
// Three parts supply their first socket. Rank-three gear supplies a fourth on the weapon.
captain.weapon_rank=3;
const geared=select();
const flat=[3,1,1,1,1,1,1,1,1,.05,1,1];
for(const [index,field] of fields.entries()) {
  const count=counts[index];
  game.owned_gems=Array.from({length:count},(_,n)=>mount(n%3,n<3?1:2,n+1,captain.inst_id,index));
  const full=select();
  const bonus=index<3 ? Number(base[field])*values[index] : values[index];
  assert.ok(Math.abs(Number(full[field])-Number(geared[field])-flat[index]*count-bonus)<0.0001,field);
  assert.equal(full.cp,expeditionPartyStrength(game,refs,rows));
}
game.owned_gems=[];
const combatants=starterReference.filter(r=>!r.base.is_source);
assert.equal(combatants.length,113);
for(const ref of combatants) {
  const form=ref.stat[0];
  const card={...cardInstance(captain.inst_id,ref.id,form.rank),awk_step:form.awk_step};
  game.starter_cards=[card];
  const frozen=blitzParty(game,refs,rows)[0];
  assert.equal(frozen.cp,expeditionPartyStrength(game,refs,rows));
  const decoded=parseGvgInstance({result_code:1,ret_data:{enemy_guild_id:0,inf_gvg:0,auto_register:0,
    user:{guild_id:1,total_cp:frozen.cp,offense_point:0,defense_point:0,commander:"0"},
    card_list:[frozen],deployed_list:[]}});
  assert.equal(decoded.card_list[0].cp,frozen.cp);
}
console.log("Twelve Jewel sets, six sockets, 180 references, 75 artwork bindings and owned Hunter Strength across modes passed");
