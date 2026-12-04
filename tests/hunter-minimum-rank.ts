import assert from "node:assert/strict";
import {withPaidHunter} from "./hunter-recruitment-fixture.js";
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
const {ServerState}=await import("../src/state.js");
const {gameResponse}=await import("../src/game-routes.js");
const {starterReference,cardInstance,referenceRecruitRank}=await import("../src/bootstrap.js");
const {projectHunterMinimumRanks,catalogueBirthRanks}=await import("../src/hunter-minimum-rank.js");
const {searchHelperReference}=await import("../src/search-helpers.js");
const directory=mkdtempSync(path.join(tmpdir(),"blustone-min-rank-")),clock=Date.now;
Date.now=()=>1_800_000_000_000;
try {
  const ranks=[1,2,3,4,5].map(rank=>({rank,awk_step:0,hp:"unchanged"}));
  const references=[{base:{id:"003",is_main:0},stat:structuredClone(ranks)},
    {base:{id:"001",is_main:1},stat:structuredClone(ranks)},
    {base:{id:"001_1",is_main:0},stat:structuredClone(ranks)},
    {base:{id:"999",is_main:0},stat:structuredClone(ranks)}];
  const before=structuredClone(references),projected=projectHunterMinimumRanks(references,"catalogue-birth-rank-projection");
  assert.deepEqual(projected[0].stat,ranks.slice(2));assert.deepEqual(projected.slice(1),references.slice(1),"Main alias, awakened and unknown identities stay unchanged");
  assert.deepEqual(references,before);assert.notEqual(projected[0].stat[0],references[0].stat[2]);
  assert.deepEqual(projectHunterMinimumRanks(references,"legacy"),references);
  assert.throws(()=>projectHunterMinimumRanks(references,"unknown"));
  assert.throws(()=>projectHunterMinimumRanks([{base:{id:"003"},stat:ranks.slice().reverse()}],"catalogue-birth-rank-projection"),/ordered/);
  assert.throws(()=>projectHunterMinimumRanks([{base:{id:"003"},stat:ranks.filter(row=>row.rank!==4)}],"catalogue-birth-rank-projection"),/coverage/);
  const births=catalogueBirthRanks();assert.equal(births.get("002"),2);assert.equal(births.get("003"),3);
  for(const [id,first] of [["001",3],["002",2],["003",3],["004",1],["005",2],["006",1],["009",1]] as const) {
    const ref=starterReference.find(row=>row.base.id===id)!;assert.equal(ref.stat[0].rank,first);
    assert.equal(referenceRecruitRank(id),first);
  }
  assert.equal(cardInstance(777,"001",1).rank,1,"Legacy Captain rank retains its exact stat lookup");
  assert.equal(searchHelperReference().virtual_friend[0].rank,1,"Fixed Search helper retains its independent rank");
  const file=path.join(directory,"canonical.json"),state=new ServerState("http://localhost",file);
  const actor=state.registerGuest({device_id:"minimum-owner"},{}).ret_data as any;
  const game=state.gameFor(state.accountFor(actor,{}));
  assert.deepEqual(game.starter_cards.map(card=>[card.ref_id,card.rank]),[["009",1],["004",1]]);
  assert.deepEqual(gameResponse(state,"/reference/GetCard",{}).ret_data,starterReference);
  game.gacha_free_qty=60;
  for(const [id,rank] of [["002",2],["003",3]] as const) {
    const pull=(await withPaidHunter(id,()=>state.gachaPremium({...actor,cnt:1},{}))).ret_data as any;
    assert.equal(pull.cnt,1);assert.equal(pull.card.ref_id,id);assert.equal(pull.card.rank,rank);
  }
  const snapshot=structuredClone(game),bytes=readFileSync(file);
  const restored=new ServerState("http://localhost",file);
  assert.deepEqual(restored.gameFor(restored.accountFor(actor,{})),snapshot);assert.deepEqual(readFileSync(file),bytes);
  const legacy=path.join(directory,"legacy.json");
  const migration=JSON.parse(bytes.toString()),oldGame=migration.gameStates[0][1];
  oldGame.starter_cards[0]=cardInstance(oldGame.starter_cards[0].inst_id,"001",1);
  oldGame.recruited_cards[0]=cardInstance(oldGame.recruited_cards[0].inst_id,"002",1);
  oldGame.card_book.push({ref_id:"001",rank:1});oldGame.card_book.sort((a:any,b:any)=>a.ref_id.localeCompare(b.ref_id));
  writeFileSync(legacy,JSON.stringify(migration));
  const predecessor=readFileSync(legacy),loaded=new ServerState("http://localhost",legacy);
  const existing=loaded.gameFor(loaded.accountFor(actor,{}));
  assert.deepEqual(existing.starter_cards,oldGame.starter_cards);
  assert.deepEqual(existing.recruited_cards,oldGame.recruited_cards);
  assert.deepEqual(readFileSync(legacy),predecessor);
  oldGame.recruited_cards[0].rank=6;writeFileSync(legacy,JSON.stringify(migration));
  const invalid=readFileSync(legacy);
  assert.throws(()=>new ServerState("http://localhost",legacy),/minimum-rank projection.*Refusing/);
  assert.deepEqual(readFileSync(legacy),invalid);
  console.log("Hunter minimum ranks: historical source validation, canonical birth grades, fresh paid recruits and lossless legacy ownership passed.");
}finally{Date.now=clock;rmSync(directory,{recursive:true,force:true});}
