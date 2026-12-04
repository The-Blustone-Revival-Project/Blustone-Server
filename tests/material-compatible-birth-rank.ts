import assert from "node:assert/strict";
import {mkdtempSync,readFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {repositoryPath} from "../src/paths.js";
import {MATERIAL_CATALOGUE_BIRTH_IDS,projectHunterMinimumRanks} from "../src/hunter-minimum-rank.js";
import {withPaidHunter} from "./hunter-recruitment-fixture.js";
import {MATERIAL_ARCHIVE_IDS} from "../src/material-stat-projection.js";

const mode="material-catalogue-birth-rank-projection",directory=mkdtempSync(path.join(tmpdir(),"blustone-material-birth-"));
try {
  const fullPath=repositoryPath("tests/fixtures/historical-game-data/current-e6-materials-progression.json"),fullBytes=readFileSync(fullPath);
  const full=JSON.parse(fullBytes.toString("utf8")),candidate=JSON.parse(readFileSync(repositoryPath("tests/fixtures/historical-game-data/current-e6-materials-compatible-progression.json"),"utf8"));
  assert.deepEqual({...candidate,name:full.name,source:full.source,env:{...candidate.env,BLUSTONE_HUNTER_MIN_RANK_PROFILE:full.env.BLUSTONE_HUNTER_MIN_RANK_PROFILE}},full,
    "Only name/source and the explicit partial minimum-rank mode change");
  assert.equal(candidate.expectedPackages,139);assert.equal(candidate.resourceStamp,"1634683");assert.equal(candidate.preparedOnly,true);
  assert.deepEqual(MATERIAL_CATALOGUE_BIRTH_IDS,MATERIAL_ARCHIVE_IDS);assert.equal(MATERIAL_CATALOGUE_BIRTH_IDS.length,8);
  assert.throws(()=>{(MATERIAL_CATALOGUE_BIRTH_IDS as any).push("002");});
  const ranks=[1,2,3,4,5].map(rank=>({rank,awk_step:0,hp:"source value",hp_up:"unchanged growth"}));
  const otherRefs=[{base:{id:"001",is_main:1},stat:structuredClone(ranks)},{base:{id:"002",is_main:0},stat:structuredClone(ranks)},
    {base:{id:"003",is_main:0},stat:structuredClone(ranks)},{base:{id:"004",is_main:0},stat:structuredClone(ranks)},
    {base:{id:"005",is_main:0},stat:structuredClone(ranks)},{base:{id:"006",is_main:0},stat:structuredClone(ranks)},
    {base:{id:"999",is_main:0},stat:structuredClone(ranks)},{base:{id:"013_1",is_main:0},stat:structuredClone(ranks)}];
  const unchanged=projectHunterMinimumRanks(otherRefs,mode);
  assert.deepEqual(unchanged,otherRefs);unchanged.forEach((row,index)=>assert.equal(row,otherRefs[index],"Unselected references remain the same objects"));
  assert.throws(()=>projectHunterMinimumRanks(otherRefs,"unknown"),/Unknown/);
  for(const stat of [ranks.filter(row=>row.rank!==3),[...ranks].reverse(),ranks.filter(row=>row.rank<2)])
    assert.throws(()=>projectHunterMinimumRanks([{base:{id:"013",is_main:0},stat}],mode),/ordered|coverage/);

  const baseline=JSON.parse(readFileSync(repositoryPath("tests/fixtures/historical-game-data/current-e6-materials.json"),"utf8"));
  const compiled=import.meta.url.endsWith(".js"),prefix=compiled?"dist/":"",extension=compiled?"js":"ts";
  const source=(module:string)=>`./${prefix}src/${module}.${extension}`;
  const file=path.join(directory,"three-legacy-owners.json");
  const run=(profile:any,code:string)=>spawnSync(process.execPath,
    [...(compiled?[]:["--import","tsx"]),"--input-type=module","--eval",code],
    {cwd:repositoryPath(),env:{...process.env,...profile.env},encoding:"utf8",timeout:30_000,maxBuffer:4*1024*1024});
  const seed=run(baseline,`
    import {ServerState} from '${source("state")}';
    import {starterReference,cardInstance} from '${source("bootstrap")}';
    import {mergeCardBook} from '${source("game")}';
    Date.now=()=>1800000000000;
    const state=new ServerState('http://localhost',${JSON.stringify(file)});
    const auth=[0,1,2].map(index=>state.registerGuest({device_id:'material-legacy-'+index},{}).ret_data);
    for(const actor of auth) {
      const game=state.gameFor(state.accountFor(actor,{}));
      game.starter_cards=[cardInstance(game.starter_cards[0].inst_id,'001',1),cardInstance(game.starter_cards[1].inst_id,'002',1)];
      game.card_book=mergeCardBook(game.starter_cards);
      game.gacha_free_qty=30;
    }
    state.persist();
    console.log(JSON.stringify(auth));`);
  assert.equal(seed.status,0,seed.stderr);
  const auth=JSON.parse(seed.stdout),legacyBytes=readFileSync(file),legacyState=JSON.parse(legacyBytes.toString());
  const snapshot=`
    import {ServerState} from '${source("state")}';
    import {starterReference,referenceRecruitRank} from '${source("bootstrap")}';
    new ServerState('http://localhost',${JSON.stringify(file)});
    console.log(JSON.stringify({refs:starterReference,births:Object.fromEntries(${JSON.stringify([...MATERIAL_CATALOGUE_BIRTH_IDS])}.map(id=>[id,referenceRecruitRank(id)]))}));`;
  const readOnly=run(candidate,snapshot),global=run(full,snapshot);
  assert.equal(readOnly.status,0,readOnly.stderr);assert.equal(global.status,0,global.stderr);
  assert.equal(readOnly.stdout,global.stdout,"Former full and selective policy switches leave canonical data identical");
  assert.deepEqual(readFileSync(file),legacyBytes,"Three historical owners load without an ownership rewrite");
  assert.deepEqual(JSON.parse(readOnly.stdout).births,{"009":1,"010":4,"012":3,"013":2,"017":1,"036":3,"040":3,"049":3});
  const {ServerState}=await import("../src/state.js");
  const originalClock=Date.now;Date.now=()=>1800000000000;
  try {
    const state=new ServerState("http://localhost",file),actor=auth[0];
    const draw=await withPaidHunter("013",()=>state.gachaPremium({...actor,cnt:1,item_inst_id:0},{}));
    assert.equal(draw.result_code,1);
    const card=(draw.ret_data as any).card;assert.equal(card.ref_id,"013");assert.equal(card.rank,2);
    const earnedBytes=readFileSync(file),earned=JSON.parse(earnedBytes.toString());
    for(const [pvid,prior] of legacyState.gameStates) {
      const after=earned.gameStates.find(([id]:any)=>id===pvid)[1];
      if(pvid!==actor.pvid){assert.deepEqual(after,prior);continue;}
      assert.deepEqual(after.starter_cards,prior.starter_cards);assert.deepEqual(after.decks,prior.decks);
      assert.equal(after.recruited_cards.at(-1).inst_id,card.inst_id);
      assert.equal(after.gacha_free_qty,prior.gacha_free_qty-30);assert.equal(after.gacha_iap_qty,prior.gacha_iap_qty);
      assert.equal(after.gold,prior.gold);assert.equal(after.exp,prior.exp);
    }
    new ServerState("http://localhost",file);
    assert.deepEqual(readFileSync(file),earnedBytes,"Canonical acquisition retains all old owned rows on restart");
  } finally {Date.now=originalClock;}
  assert.deepEqual(readFileSync(fullPath),fullBytes,"Historical profile fixture remains exact");
}finally{rmSync(directory,{recursive:true,force:true});}
console.log("Compatible material birth grades: historical partial source validation, former switch invariance, three legacy owners and real paid 013 at grade 2 passed.");
