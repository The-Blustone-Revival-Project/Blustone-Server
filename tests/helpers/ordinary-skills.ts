import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { repositoryPath } from "../../src/paths.js";
import type { HunterCatalogueReference } from "../../src/hunter-catalogue.js";
import type { EpisodeSkill } from "../../src/material-skill-projection.js";

const read = (path: string) => JSON.parse(readFileSync(repositoryPath("resources/reference/" + path + ".json"), "utf8"));
const text = read("episodes/SKILL_REF");
const signatures: Record<string, number[]> = {
  "Increases the attack of self by [value]% when the battle starts.": [2,14,8,0.4],
  "Increases the defense of self by [value]% when the battle starts.": [2,4,8,0.4],
  "Increases all teammates’ maximum HP by [value]% when the battle starts.": [3,2,4,0.2],
  "Increases all teammates’ attack by [value]% when the battle starts.": [3,14,4,0.2],
};

export function checkRankThreeAura(card: HunterCatalogueReference) {
  const slot = card.skill[2];
  const expected = signatures[text[card.id + "|3|0"].EN];
  if (!expected) {
    if (card.id === "043") {
      assert.equal(slot.target_rank,3);
      assert.deepEqual(slot.effect.map(e=>[e.serial,e.effect_type,e.target_stat,e.duration,e.interval]),
        [[0,2,17,500,3000],[2,5,16,1000,0]]);
    }
    else {
      assert.ok(["036", "051"].includes(card.id));
      assert.equal(slot.effect[0].interval, 3000);
    }
    return;
  }
  const [target,stat,base,growth] = expected;
  assert.equal(slot.target_rank, 3);
  assert.equal(slot.effect.length, 1);
  const [effect] = slot.effect;
  assert.deepEqual([effect.serial,effect.effect_type,effect.target_type,effect.target_stat,effect.duration,effect.interval],
    [0,2,target,stat,300,0]);
  if (effect.up_number === 0) {
    assert.ok(["001","034","060","072","078"].includes(card.id));
    assert.ok([5,10].includes(effect.base_number));
  } else assert.deepEqual([effect.base_number, effect.up_number], [base,growth]);
}

const fifthTable = read("balance/fifth-skills");
const secondTable = read("balance/second-skills");
const primaryTable = read("balance/primary-skills");
const fourthTable = read("balance/fourth-skills");

export function ordinaryChance(id: string) {
  const chance = fourthTable.startingChance[id];
  assert.equal(text[id+"|4|0"].EN, "This effect has a "+chance+"% chance to activate when using a skill.");
  return chance;
}

function checkReconstructedSlot(card: HunterCatalogueReference, rank: 1 | 2 | 4 | 5) {
  const slot = card.skill[rank-1];
  const table = ({1: primaryTable, 2: secondTable, 4: fourthTable, 5: fifthTable})[rank];
  const expected = table.cards[card.id];
  assert.equal(slot.type,rank);
  assert.ok(slot.effect.length,card.id+" skill "+rank);
  if (!expected) {
    assert.ok(table.existingEncounterRefs.includes(card.id));
    return;
  }
  assert.equal(slot.target_rank,rank);
  assert.equal(slot.name,expected.name);
  assert.deepEqual(slot.effect.map(e=>[e.serial,e.effect_type,e.target_type,e.target_stat,e.refer_target_type,
    e.refer_target_stat,e.base_number,e.up_number,e.duration,e.interval]),expected.effects);
  assert.equal(new Set(slot.effect.map(e=>e.serial)).size,slot.effect.length);
  for (const [key,clause] of Object.entries(text) as [string,{EN:string;SUB_SERIAL:string}][]) {
    if (!key.startsWith(card.id+"|"+rank+"|") || !clause.EN.includes("[") || expected.pending?.includes(key)) continue;
    const entry=slot.effect.find(e=>e.serial===Number(clause.SUB_SERIAL));
    assert.ok(entry,key+" display serial");
    if(clause.EN.includes("[duration]")) assert.ok(entry.duration>0,key);
  }
}

export function checkFourthSkill(card: HunterCatalogueReference) {
  checkReconstructedSlot(card,4);
}

export function checkFifthSkill(card: HunterCatalogueReference) {
  checkReconstructedSlot(card,5);
}

export function checkOrdinarySkills(refs: HunterCatalogueReference[]) {
  const catalogue = read("balance/hunter-catalogue").cards;
  const actors = read("episodes/EPISODE_STAT_ACTORS");
  const selections = read("balance/ordinary-skills").actors;
  const ordinary = refs.filter(card => Object.hasOwn(catalogue, card.id));
  assert.equal(ordinary.length,113);
  assert.equal(Object.keys(selections).length,18);
  for (const card of ordinary) {
    assert.equal(text[card.id+"|1|0"].EN, "Uses " + card.skill[0].cost + " Rage Gauge when using a skill.");
    checkRankThreeAura(card);
    assert.equal(card.skill[0].crt_chance,ordinaryChance(card.id));
    checkReconstructedSlot(card,1);
    checkFourthSkill(card);
    checkFifthSkill(card);
    checkReconstructedSlot(card,2);
    const selection = selections[card.id];
    if (!selection) continue;
    const actor = actors[selection.sourceIndex];
    assert.deepEqual([actor.id,actor.ref_id,actor.res_id,actor.role,actor.attr],
      [selection.actorId,card.id,card.base.res_prefix,card.base.role,card.base.attr]);
    for (const [type,name] of Object.entries(selection.slots)) {
      const slot=card.skill[Number(type)-1];
      const source: EpisodeSkill=actor.skill.find((s: EpisodeSkill) => s.type === slot.type);
      assert.deepEqual([slot.name,slot.icon_id,slot.target_rank,slot.cost,slot.crt_chance,slot.cool_time],
        [name,"C"+card.id+"_SI"+type,source.target_rank,source.cost??0,slot.type===1?ordinaryChance(card.id):source.crt_chance??0,source.cool_time??0]);
      assert.deepEqual(slot.effect,source.effect.map((e,serial)=>({...e,serial,up_number:0,
        duration_up:0,value_calc:"",effect_desc:[]})));
    }
  }
  const findSlot = (id: string, type: number) => ordinary.find(card=>card.id===id)!.skill[type-1];
  const effects = (id: string,type: number) => findSlot(id,type).effect.map(e=>
    [e.serial,e.target_type,e.target_stat,e.refer_target_type,e.refer_target_stat,e.base_number,e.duration,e.interval]);
  // Enemy-scaled effects read two different actor selectors. The stat lookup is
  // scaled attack in both cases. Preserve fractional raw Rage and native units.
  assert.deepEqual(effects("048",5),[[0,1,4,2,2,-5,300,0]]);
  assert.deepEqual(effects("076",5)[0],[0,2,6,3,2,200,300,0]);
  assert.deepEqual(effects("009_1",5).find(row=>row[2]===22)?.slice(5),[0.2,300,3000]);
  assert.deepEqual(effects("010_1",5).find(row=>row[2]===22)?.slice(5),[-0.15,300,1000]);
  assert.deepEqual(effects("049",5)[0].slice(1,5),[3,1,2,4]);
  assert.deepEqual(findSlot("096",5).effect.map(e=>[e.effect_type,e.target_stat]),[[2,17],[6,9],[6,6],[2,12]]);
  assert.deepEqual(findSlot("071",5).effect.map(e=>[e.effect_type,e.target_stat]),[[2,19],[7,14],[2,19],[7,4],[2,12]]);
  for (const type of [1,4]) {
    assert.deepEqual(effects("016",type),[[0,4,1,1,3,20,4100,1000]]);
    assert.deepEqual(effects("060",type)[0],[0,3,1,1,3,30,0,0]);
    assert.deepEqual(effects("060",type)[1].slice(0,3),[1,type===1?4:3,19]);
  }
  assert.deepEqual(effects("047",1),[[0,2,1,2,4,5,4100,1000],[1,2,5,2,0,20,4000,0]]);
  for (const id of ["016","047","060"]) assert.equal(findSlot(id,1).cool_time,5000);
  assert.deepEqual(effects("071",1),[[2,1,1,1,1,-2200,0,0],[0,1,20,2,0,1,0,0]]);
  assert.equal(findSlot("020",1).cost,4);
  assert.deepEqual(findSlot("020",1).effect.map(e=>[e.serial,e.target_stat,e.base_number]),[[1,16,-3],[0,1,-1800]]);
  assert.deepEqual(effects("030",1),[[0,4,1,1,3,22,4100,1000]]);
  assert.deepEqual(findSlot("067",1).effect.map(e=>[e.target_type,e.target_stat,e.duration,e.interval]),[[5,1,4100,1000]]);
  for (const id of ["067","072","083","087"]) {
    const fixed = findSlot(id,4).effect.find(e=>e.target_stat===1)!;
    assert.deepEqual([fixed.target_type,fixed.refer_target_type,fixed.refer_target_stat,fixed.base_number,fixed.up_number],
      [1,2,3,-222222.22,0]);
  }
  assert.deepEqual(findSlot("069",4).effect.map(e=>[e.target_type,e.target_stat,e.refer_target_type,e.refer_target_stat]),
    [[3,14,2,3],[3,6,2,3],[3,7,2,3]]);
  assert.deepEqual(findSlot("079",4).effect.slice(1).map(e=>[e.serial,e.effect_type,e.target_stat,e.duration]),
    [[2,1,14,0],[3,1,5,0],[1,1,10,0]]);
  assert.deepEqual(effects("078",2),[[0,4,6,2,0,10,999000,0]]);
  assert.deepEqual(effects("082",2),[[0,1,10,2,0,-12,4000,0]]);
  assert.deepEqual(effects("047",2),[[1,1,1,1,1,-250,4100,1000],[0,1,15,2,0,1,1500,0]]);
  assert.deepEqual(effects("055",2).map(row=>row.slice(0,3)),[[0,4,14],[1,1,18]]);
  assert.deepEqual(effects("090",2).map(row=>row.slice(0,3)),[[0,1,1],[2,1,13],[1,1,12]]);
  assert.deepEqual(effects("087",2),[[0,5,15,2,0,1,1000,0],[1,2,22,1,0,1,0,0]]);
  for (const id of ["081","011_1"]) {
    const basic = findSlot(id,5).effect.find(e=>e.target_stat === 24)!;
    assert.deepEqual([basic.effect_type,basic.target_type,basic.refer_target_stat,basic.up_number],[2,2,0,0]);
    assert.equal(999-basic.base_number/100,3);
  }
  const counter = findSlot("081",2).effect.find(e=>e.target_stat === 24)!;
  assert.deepEqual([counter.serial,counter.effect_type,counter.target_type,counter.refer_target_stat,counter.duration],[2,3,2,0,4000]);
  assert.equal(3-counter.base_number/100,2.25);
  const penalty = findSlot("053",2).effect[0];
  assert.equal(penalty.base_number + 50 * penalty.up_number,-5);
}
