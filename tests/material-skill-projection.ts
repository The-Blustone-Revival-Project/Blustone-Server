import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {spawnSync} from "node:child_process";
import {ordinaryChance,checkFourthSkill,checkFifthSkill,checkRankThreeAura} from "./helpers/ordinary-skills.js";
import {repositoryPath} from "../src/paths.js";
import {MATERIAL_SKILL_DONORS,validateMaterialSkillSources} from "../src/material-skill-projection.js";

const episodeBytes=readFileSync(repositoryPath("resources/reference/episodes/EPISODE_STAT_ACTORS.json"));
const symbolicBytes=readFileSync(repositoryPath("resources/reference/episodes/SKILL_REF.json"));
const original=JSON.parse(episodeBytes.toString("utf8"));
const brightText=JSON.parse(symbolicBytes.toString("utf8"))["049|1|1"];
assert.equal(brightText.SUB_SERIAL,"0");
assert.equal(brightText.FORMULAR,"stat*(value+value_up*skill_level)*5/100");
assert.equal(brightText.IS_FLOAT,"0");
const bibiText=JSON.parse(symbolicBytes.toString("utf8"))["040|1|1"];
assert.equal(bibiText.SUB_SERIAL,"0");
assert.equal(bibiText.FORMULAR,"(-1*(stat*(8+2*rank))*(value+value_up*skill_level)/10000)*5");
assert.equal(bibiText.IS_FLOAT,"0");
const valid=validateMaterialSkillSources(episodeBytes,symbolicBytes);
const iconResources=spawnSync(process.platform==="win32"?"python":"python3",["-B",repositoryPath("tests/material-skill-icon-resources.py")],
  {cwd:repositoryPath(),encoding:"utf8",timeout:30_000});
assert.equal(iconResources.status,0,iconResources.stderr||iconResources.stdout);
assert.equal(valid.length,8);
for(const row of valid)assert.deepEqual(row.skills,original[row.sourceIndex].skill);
valid[0].skills[0].effect[0].base_number=999999;
assert.deepEqual(validateMaterialSkillSources(episodeBytes,symbolicBytes)[0].skills,original[13].skill);
for(const [episode,symbolic] of [[Buffer.concat([episodeBytes,Buffer.from("\n")]),symbolicBytes],
  [episodeBytes,Buffer.concat([symbolicBytes,Buffer.from("\n")])]])
  assert.throws(()=>validateMaterialSkillSources(episode,symbolic),/source pin/);
assert.throws(()=>{(MATERIAL_SKILL_DONORS[0] as any).sourceIndex=144;});
const baseline=JSON.parse(readFileSync(repositoryPath("tests/fixtures/historical-game-data/current-e6-materials.json"),"utf8"));
const profile=JSON.parse(readFileSync(repositoryPath("tests/fixtures/historical-game-data/current-e6-materials-skills.json"),"utf8"));
const envWithout={...profile.env};delete envWithout.BLUSTONE_MATERIAL_SKILL_PROFILE;
assert.deepEqual(envWithout,baseline.env);assert.equal(profile.resourceStamp,baseline.resourceStamp);
assert.equal(profile.expectedPackages,139);assert.equal(profile.preparedOnly,true);
const compiled=import.meta.url.endsWith(".js");
const run=(mode:string|undefined,cardMode="materials")=>{
  const env={...process.env,...baseline.env,BLUSTONE_CARD_REFERENCE_PROFILE:cardMode,
    BLUSTONE_MATERIAL_SKILL_PROFILE:mode};
  if(mode===undefined)delete env.BLUSTONE_MATERIAL_SKILL_PROFILE;
  const code=`
    import assert from 'node:assert/strict';
    import fs from 'node:fs';
    import {starterReference,recruitBirthRanks} from './${compiled?"dist/":""}src/bootstrap.${compiled?"js":"ts"}';
    import {fixtureSkillSlots} from './${compiled?"dist/":""}src/skills.${compiled?"js":"ts"}';
    import {materialSkillProjectionProvenance} from './${compiled?"dist/":""}src/material-skill-projection.${compiled?"js":"ts"}';
    if(process.env.BLUSTONE_MATERIAL_SKILL_PROFILE==='episode-indexed-projection') {
      const sources=JSON.parse(fs.readFileSync('resources/reference/episodes/EPISODE_STAT_ACTORS.json','utf8'));
      for(const p of materialSkillProjectionProvenance()) {
        const before=fixtureSkillSlots(p.refId),a=before[0].effect[0].base_number;
        before[0].effect[0].base_number=999999;before[0].effect[0].effect_desc.push('mutated');
        assert.equal(fixtureSkillSlots(p.refId)[0].effect[0].base_number,a);
        assert.deepEqual(fixtureSkillSlots(p.refId)[0].effect[0].effect_desc,[]);
      }
    }
    console.log(JSON.stringify({refs:starterReference,births:recruitBirthRanks,provenance:materialSkillProjectionProvenance()}));`;
  return spawnSync(process.execPath,[...(compiled?[]:["--import","tsx"]),"--input-type=module","--eval",code],
    {cwd:repositoryPath(),env,encoding:"utf8",timeout:30_000,maxBuffer:3*1024*1024});
};
const implicit=run(undefined),neutral=run("neutral"),active=run("episode-indexed-projection");
for(const output of [implicit,neutral,active])assert.equal(output.status,0,output.stderr);
assert.equal(implicit.stdout,neutral.stdout,"Default publication stays byte-equivalent");
const before=JSON.parse(neutral.stdout),after=JSON.parse(active.stdout);
assert.equal(after.refs.length,120);assert.equal(after.provenance.length,24);assert.deepEqual(after,before);
const selected=new Map(MATERIAL_SKILL_DONORS.map(d=>[d.refId,d]));
for(const ref of after.refs) {
  const donor=selected.get(ref.base.id);
  if(!donor)continue;
  const source=original[donor.sourceIndex];
  assert.equal(ref.base.role,source.role);assert.equal(ref.base.attr,source.attr);
  assert.equal(ref.skill.length,5);
  for(let type=1;type<=5;type++) {
    const slot=ref.skill[type-1],native=source.skill.find((row:any)=>row.type===type);
    assert.equal(slot.type,type);assert.equal(slot.cut_in_id,"");assert.equal(slot.icon_id,`C${ref.base.id}_SI${type}`);
    if(type===3 && (!native || ref.base.id==="040")){checkRankThreeAura(ref);continue;}
    if(type===4 && !native){checkFourthSkill(ref);continue;}
    if(type===5 && !native){checkFifthSkill(ref);continue;}
    if(!native){assert.deepEqual(slot.effect,[],"A source without this slot contributes no effects");continue;}
    assert.equal(slot.target_rank,native.target_rank);assert.equal(slot.cost,native.cost??0);
    assert.equal(slot.cool_time,native.cool_time??0);assert.equal(slot.crt_chance,type===1?ordinaryChance(ref.base.id):native.crt_chance??0);
    assert.deepEqual(slot.effect,native.effect.map((effect:any,index:number)=>({...effect,
      serial:((ref.base.id==="049"||ref.base.id==="040")&&type===1)||(ref.base.id==="009"&&type===2)?0:index+1,
      up_number:0,duration_up:0,value_calc:"",effect_desc:[]})),"Exact graph order/selectors/floating coefficients/raw timing plus explicit local wrapper");
  }
}
const scar=after.refs.find((r:any)=>r.base.id==="032");
assert.deepEqual(after.provenance.at(-1).actorId,"EVCB0201_032");
for(const slot of scar.skill) {
  const source=original[6].skill.find((s:any)=>s.type===slot.type);
  if(slot.type===3){checkRankThreeAura(scar);continue;}
  if(slot.type===5){checkFifthSkill(scar);continue;}
  if(!source){assert.deepEqual(slot.effect,[]);continue;}
  assert.deepEqual([slot.target_rank,slot.cost,slot.crt_chance,slot.cool_time],
    [source.target_rank,source.cost??0,slot.type===1?ordinaryChance(scar.base.id):source.crt_chance??0,source.cool_time??0]);
  assert.deepEqual(slot.effect,source.effect.map((effect:any)=>({...effect,serial:0,
    up_number:0,duration_up:0,value_calc:"",effect_desc:[]})));
}
const captainBlock=after.refs.find((r:any)=>r.base.id==="009").skill[1];
assert.deepEqual([captainBlock.name,captainBlock.icon_id,captainBlock.target_rank],
  ["Increased Block Chance","C009_SI2",2]);
const karl=after.refs.find((r:any)=>r.base.id==="012").skill;
assert.equal(karl[0].cool_time,5000);assert.equal(karl[3].effect[0].base_number,1);
assert.equal(after.refs.find((r:any)=>r.base.id==="049").skill[0].crt_chance,40,"Bright ordinary bonus chance comes from her skill text");
assert.deepEqual(after.refs.find((r:any)=>r.base.id==="049").skill.slice(0,2).map((slot:any)=>slot.effect.map((effect:any)=>effect.serial)),
  [[0],[1]],"Only Bright active's sole effect binds the original description SUB_SERIAL; skill2 retains its wrapper identity");
assert.deepEqual(after.refs.find((r:any)=>r.base.id==="040").skill.map((slot:any)=>slot.effect.map((effect:any)=>effect.serial)),
  [[0],[1],[0],[1],[1]],"Bibi uses the ordinary attack aura and its display serial");
checkFourthSkill(after.refs.find((r:any)=>r.base.id==="049"));
for(const [mode,card] of [["unknown","materials"],["episode-indexed-projection","starter"]]) {
  const invalid=run(mode,card);assert.equal(invalid.status,0,invalid.stderr);assert.equal(invalid.stdout,active.stdout);
}
console.log("Material skill projection:8 exact indexed/pinned encounter graphs, literal costs, five-slot/tier/effect-order/raw timing, local no-growth wrappers, default isolation, variant separation, obsolete selector invariance and caller-copy safety passed; native ordinary execution unverified.");
