import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=name=>JSON.parse(readFileSync(path.join(root,name),'utf8'));
const audit=spawnSync(process.platform==='win32'?'python':'python3',['-B',path.join(root,'scripts/resources/audit-later-episodes.py')],
  {cwd:root,encoding:'utf8',timeout:30000,maxBuffer:3*1024*1024});
assert.equal(audit.status,0,audit.stderr);const report=JSON.parse(audit.stdout);
assert.equal(report.season_sha256,'c5d70b11fbbc5c38ba608bfd73f45a50213ca7686aa8d0f32ab96a25e66f4bb0');
assert.equal(report.episode_pack_sha256,'7f4362cdf80545a6da937444094837f334c8aae4f9f791d6ff4161948d98a01e');
assert.equal(report.actor_table_sha256,'f3b8cb90372c89490467e75ed0564bfc3f8a4d094370264caa2c821b0eb13b56');
assert.equal(report.environment_table_sha256,'0c9e214daae929e264083329dc8fdd7f0b02b4f438ec159080a82d6264da1b4c');
assert.equal(report.dialogue_pack_sha256,'a79ea5c803b1dc747a052e5a438c521e4e5617932d67990d6ec4d44e75a3a3c0');
assert.deepEqual(report.chapters.map(c=>[c.id,c.stories,c.declared_combats,c.combats,c.dialogs.length]),[
  ['E11',8,2,2,10],['E12',7,2,2,9],['E13',8,3,5,13],['E14',7,2,2,9],
  ['E15',8,2,2,10],['E16',9,4,4,13],['E17',9,4,6,15],['E18',5,0,0,5],
]);
assert.equal(report.dialogues,84);assert.equal(report.reachable_nodes,2027);assert.equal(report.combat_count,23);
assert.ok(report.chapters.every(c=>c.dialogs.every(d=>d.nodes===d.reachable)));
assert.deepEqual(report.shared_loss_dialogues.map(d=>[d.name,d.nodes,d.reachable]),[['EP_0000A',28,28],['EP_0000B',22,22]]);
const descriptors=report.chapters.flatMap(c=>c.combat_descriptors);
assert.deepEqual(descriptors.filter(d=>!d.directly_declared).map(d=>d.id).sort(),['CB1304','CB1305','CB1704','CB1705']);
assert.equal(descriptors.find(d=>d.id==='CB1303').lose_dialog,'EP_2007B','Original outcome can continue a scripted chain regardless of battle result');
const e15=report.chapters.find(chapter=>chapter.id==='E15');
for(const [dialog,nodes] of [['EP_2202A',[]],['EP_2205A',[]],['EP_2202B',['21']],['EP_2205B',['17']]])
  assert.deepEqual(e15.dialogs.find(row=>row.name===dialog).episode_clear_nodes,nodes);
assert.ok(report.shared_loss_dialogues.every(row=>row.episode_clear_nodes.length===0));

const e15Battles=[
  ['CB1501','E15_S02_TITLE','115000','EP_2202B','9c51e45aee7013b863a5a19a305294fb264662a3b1440e4e7d4a474d98907774'],
  ['CB1502','E15_S05_TITLE','120000','EP_2205B','1f905195762deed4de2653f510339c123d5ea2f74aec183f393ed04531c27e33'],
];
for(const [id,stage,power,win,sha256] of e15Battles) {
  const descriptor=e15.combat_descriptors.find(row=>row.id===id);
  const source=read(`resources/reference/episodes/EPISODE_COMBAT_${id}.json`);
  assert.equal(descriptor.sha256,sha256);
  assert.equal(source.stage_name,stage);
  assert.equal(source.power,power);
  assert.deepEqual(source.left,[[{},{},{},{},{}]],'E15 uses five dynamic player slots');
  assert.deepEqual([source.win_dialog,source.lose_dialog,source.lose_dialog2],[win,'EP_0000A','EP_0000B']);
}
const cb1502=read('resources/reference/episodes/EPISODE_COMBAT_CB1502.json');
const actors=read('resources/reference/episodes/EPISODE_STAT_ACTORS.json');
const season = read('resources/reference/episodes/EPISODE_S01.json');
const e06 = season.childs.find(row => row.id === 'E06');
const e06Battles = e06.childs.filter(row => row.battle);
assert.deepEqual(e06Battles.map(row => [row.id, row.entrypoint, row.linkedcombatonlyforref]), [
  ['E06_S02', 'EP_1201C', 'CB0601'],
  ['E06_S04', 'EP_1204A', 'CB0602'],
]);
const cb0602 = read('resources/reference/episodes/EPISODE_COMBAT_CB0602.json');
assert.deepEqual([cb0602.stage_name, cb0602.win_dialog, cb0602.lose_dialog, cb0602.lose_dialog2],
  ['E05_S05_TITLE', 'EP_1204B', 'EP_0000A', 'EP_0000B'],
  'The combat display label is independent of the actual E06 story link');
assert.deepEqual(cb0602.left[0].slice(0, 4), [{}, {}, {}, {}]);
assert.equal(cb0602.left[0][4].actor_id, 'CB0601_012_1');
assert.deepEqual(cb0602.right[0].map(row => row.actor_id),
  ['CB0602_M1', 'CB0602_M1', 'CB0602_M1', 'CB0602_M1', 'CB0602_040_1']);
assert.deepEqual(report.e06_s04_dialogues.map(row =>
  [row.name, row.nodes, row.reachable, row.scripted_combat_ids, row.episode_clear_nodes]), [
  ['EP_1204A', 10, 10, ['CB0602'], []],
  ['EP_1204B', 14, 14, [], ['23']],
  ['EP_0000A', 28, 28, [], []],
  ['EP_0000B', 22, 22, [], []],
]);
const repeatedKarl = actors.filter(row => row?.id === cb0602.left[0][4].actor_id);
assert.deepEqual(repeatedKarl.map(row => [row.res_id, row.stat.def, row.skill[0].cool_time]),
  [['C012', '550', 5000], ['C012', '533', 6000]],
  'Preserve both original definitions in first-insertion order');
assert.equal(actors.find(row => row?.id === 'CB0602_M1').res_id, 'M024');
assert.equal(actors.find(row => row?.id === 'CB0602_040_1').res_id, 'C040');

assert.deepEqual(cb1502.right[0].map(({actor_id,skill})=>{
  const actor=actors.find(row=>row?.id===actor_id);
  assert.ok(actor, `Missing fixed actor ${actor_id}`);
  return [actor_id,actor.res_id,actor.role,actor.stat.hp,skill,actor.skill.map(row=>row.type)];
}),[
  ['CB1502_071','C071',1,'14000',[1,1,0,1,1],[1,2,4]],
  ['CB1502_017','C017',1,'9000',[1,1,0,1,0],[1,2,4]],
  ['CB1502_016','C016',4,'8600',[1,1,0,1,0],[1,2,4]],
  ['CB1502_054','C054',3,'7500',[1,1,0,1,1],[1,2,4,5]],
  ['CB1502_054_1','C054',3,'7500',[0,0,0,0,0],[]],
], 'CB1502 preserves independent fixed actor rows, including the unbound Anemone slot and skillless second Dino');

const cb1602=read('resources/reference/episodes/EPISODE_COMBAT_CB1602.json');
assert.equal(descriptors.find(row=>row.id==='CB1602').sha256,
  '018390a7ff0de299b76f172f892ffd56506d312a9bb7f55b05dba105841e48aa');
assert.deepEqual(cb1602.left[0].slice(0,4),[{},{},{},{}]);
assert.deepEqual(cb1602.left[0][4],{
  type:'hunter',actor_id:'CB1602_C056',
  thumb:{level:30,rank:5,hyper:2,attr:2},skill:[1,1,0,1,1],
});
const fixedGenovia=actors[41];
assert.equal(fixedGenovia.id,cb1602.left[0][4].actor_id);
assert.deepEqual(
  [fixedGenovia.ref_id,fixedGenovia.res_id,fixedGenovia.stat.rank,fixedGenovia.stat.atk],
  ['056','C056','5','1800'],
);
const fixedActive=fixedGenovia.skill.find(row=>row.type===1);
assert.deepEqual([fixedActive.cost,fixedActive.cool_time,fixedActive.effect[0].base_number],[3,5000,-1800]);
const fixedFollowUp=fixedGenovia.skill.find(row=>row.type===4);
assert.deepEqual(fixedFollowUp.effect.map(effect=>
  [effect.effect_type,effect.target_stat,effect.base_number,effect.duration]),[
  [4,10,-100,100],
  [1,1,-1800,0],
]);
assert.deepEqual(cb1602.right[0].map(row=>row.actor_id),
  ['CB1601_C023','CB1602_C054','CB1602_C068','CB1602_C064','CB1602_C004']);
const fixedTyltyl=actors.find(row=>row?.id==='CB1602_C004');
assert.deepEqual(cb1602.right[0][4].skill,[1,1,0,1,1]);
assert.deepEqual(fixedTyltyl.skill.map(row=>[row.type,row.effect.map(effect=>
  [effect.target_stat,effect.base_number,effect.duration,effect.interval])]),[
  [1,[[1,160,0,0]]],
  [2,[[6,30,4500,0]]],
  [4,[[19,10,4000,0],[1,24,0,0]]],
]);
const e16=report.chapters.find(chapter=>chapter.id==='E16');
assert.deepEqual(e16.dialogs.find(row=>row.name===cb1602.win_dialog).episode_clear_nodes,['24']);

const cb1603=read('resources/reference/episodes/EPISODE_COMBAT_CB1603.json');
assert.equal(descriptors.find(row=>row.id==='CB1603').sha256,
  '3137ece5a7f761fa1ea87b26e0c83044dfc294d4fa1c5868f88a2dd9d10642b3');
assert.deepEqual(cb1603.left[0].map(row=>[row.actor_id,row.state.init_hpratio,row.skill]),[
  ['CB1601_C009',0.4,[1,1,0,1,0]],
  ['CB1602_C056',0.4,[1,1,0,1,1]],
]);
assert.deepEqual(cb1603.right[0].map(row=>[row.actor_id,row.skill]),[
  ['CB1603_C010',[1,1,0,1,0]],
]);
assert.deepEqual([cb1603.win_dialog,cb1603.lose_dialog,cb1603.lose_dialog2],
  ['EP_2307B','EP_2307B','EP_2307B']);
assert.deepEqual(e16.dialogs.find(row=>row.name==='EP_2307A').scripted_combat_ids,['CB1603']);
assert.deepEqual(e16.dialogs.find(row=>row.name==='EP_2307B').episode_clear_nodes,['24']);

const cb1604=read('resources/reference/episodes/EPISODE_COMBAT_CB1604.json');
assert.equal(descriptors.find(row=>row.id==='CB1604').sha256,
  '0e9006fe77ba00764fb1f370d69fb896b6b4f542701a9e4b63f3c91e8dc119a2');
assert.deepEqual(cb1604.left[0].map(row=>[row.actor_id,row.thumb.attr,row.state.init_hpratio,row.skill]),[
  ['CB1604_C009',1,0.3,[1,1,0,1,1]],
]);
assert.deepEqual(cb1604.right[0],cb1603.right[0]);
assert.deepEqual([actors[60].id,actors[60].ref_id,actors[60].res_id,actors[60].attr],
  ['CB1604_C009','009','C009',1]);
assert.equal(actors[59].attr,3,'The previous fixed C009 retains its separate Lightning variant');
assert.deepEqual([cb1604.win_dialog,cb1604.lose_dialog,cb1604.lose_dialog2],
  ['EP_2308B','EP_0000A','EP_0000B']);
assert.deepEqual(e16.dialogs.find(row=>row.name==='EP_2308A').scripted_combat_ids,['CB1604']);
assert.deepEqual(e16.dialogs.find(row=>row.name==='EP_2308B').episode_clear_nodes,['24']);

const e17=report.chapters.find(chapter=>chapter.id==='E17');
for(const name of ['EP_2401A','EP_2402A']) {
  const opening=e17.dialogs.find(row=>row.name===name);
  assert.deepEqual(opening.scripted_combat_ids,[]);
  assert.deepEqual(opening.episode_clear_nodes,['24']);
}
const cb1701=read('resources/reference/episodes/EPISODE_COMBAT_CB1701.json');
assert.equal(descriptors.find(row=>row.id==='CB1701').sha256,
  '49ed8bc71967fe28feee0bd99bfc02d87235b4f52ef691ba563842d0d1f80432');
assert.deepEqual(cb1701.left[0].slice(0,4),[{},{},{},{}]);
assert.equal(cb1701.left[0][4].actor_id,'CB1601_C009');
assert.equal(cb1701.right[0][0].actor_id,'CB1701_C510');
assert.deepEqual([cb1701.win_dialog,cb1701.lose_dialog,cb1701.lose_dialog2],
  ['EP_2403B','EP_2403B','EP_2403B']);
assert.deepEqual(e17.dialogs.find(row=>row.name==='EP_2403B').episode_clear_nodes,['24']);

const cb1702=read('resources/reference/episodes/EPISODE_COMBAT_CB1702.json');
assert.equal(descriptors.find(row=>row.id==='CB1702').sha256,
  '6baea7e99ed21e3a713785b849db8d6ba4e59d175a08335ce8b75a031642f379');
assert.deepEqual(cb1702.left[0].slice(0,4),[{},{},{},{}]);
assert.equal(cb1702.left[0][4].actor_id,'CB1702_C509');
assert.equal(cb1702.right[0][0].actor_id,'CB1702_C510');
assert.deepEqual([actors[26].ref_id,actors[26].res_id,actors[25].ref_id,actors[25].res_id],
  ['009','C509','010','C510']);
assert.deepEqual([24,25].map(index=>actors[index].skill.find(row=>row.type===5).effect
  .find(effect=>effect.target_stat===22).base_number),[-0.4,-0.1]);
const activeEffects=actor=>actor.skill.find(row=>row.type===1).effect.map(effect=>
  [effect.effect_type,effect.target_type,effect.target_stat,effect.base_number,effect.duration]);
assert.deepEqual(activeEffects(actors[26]),[[1,1,1,-3000,0],[4,1,16,-3,10000]]);
assert.deepEqual(activeEffects(actors[25]),[[1,1,1,-4000,0],[4,1,16,-3,10000]]);
assert.deepEqual(actors[25].skill.find(row=>row.type===2).effect.map(effect=>
  [effect.effect_type,effect.target_type,effect.target_stat,effect.base_number,effect.duration]),[
  [3,2,16,1,4000],
  [3,2,5,30,4000],
]);
assert.deepEqual([cb1702.win_dialog,cb1702.lose_dialog,cb1702.lose_dialog2],
  ['EP_2404B','EP_0000A','EP_0000B']);
assert.deepEqual(e17.dialogs.find(row=>row.name==='EP_2404A').scripted_combat_ids,['CB1702']);
assert.deepEqual(e17.dialogs.find(row=>row.name==='EP_2404B').episode_clear_nodes,['24']);

for(const [entry,combat,outcome,hpRatio] of [
  ['EP_2407A','CB1703','EP_2407B',undefined],
  ['EP_2407B','CB1704','EP_2407C',0.7],
  ['EP_2407C','CB1705','EP_2407D',0.4],
]) {
  const dialogue=e17.dialogs.find(row=>row.name===entry);
  assert.deepEqual(dialogue.scripted_combat_ids,[combat]);
  assert.deepEqual(dialogue.episode_clear_nodes,[]);
  const stage=read('resources/reference/episodes/EPISODE_COMBAT_'+combat+'.json');
  assert.deepEqual([stage.win_dialog,stage.lose_dialog,stage.lose_dialog2],[outcome,outcome,outcome]);
  assert.deepEqual(stage.left[0].map(row=>[row.actor_id,row.state?.init_hpratio]),[['CB1601_C009',hpRatio]]);
  assert.deepEqual(stage.right[0].map(row=>row.actor_id),['CB1702_C510']);
}
const e17Story07Outcome=e17.dialogs.find(row=>row.name==='EP_2407D');
assert.deepEqual(e17Story07Outcome.scripted_combat_ids,[]);
assert.deepEqual(e17Story07Outcome.episode_clear_nodes,['24']);

const cb1706=read('resources/reference/episodes/EPISODE_COMBAT_CB1706.json');
assert.equal(descriptors.find(row=>row.id==='CB1706').sha256,
  '7536ea0e86c23d85a5e4db6ebd320913793d590dc2b085d18f6105ae3aaac63e');
assert.deepEqual(cb1706.left[0].map(row=>[row.actor_id,row.state]),[['CB1706_C509',undefined]]);
assert.deepEqual(cb1706.right[0],cb1702.right[0]);
assert.deepEqual([actors[27].id,actors[27].stat.hp,actors[27].stat.atk,actors[27].stat.def],
  ['CB1706_C509','5000','1400','2100']);
assert.deepEqual([cb1706.win_dialog,cb1706.lose_dialog,cb1706.lose_dialog2],
  ['EP_2408B','EP_0000A','EP_0000B']);
assert.deepEqual(e17.dialogs.find(row=>row.name==='EP_2408A').scripted_combat_ids,['CB1706']);
assert.deepEqual(e17.dialogs.find(row=>row.name==='EP_2408B').episode_clear_nodes,['24']);
assert.deepEqual(e17.dialogs.find(row=>row.name==='EP_2409A').scripted_combat_ids,[]);
assert.deepEqual(e17.dialogs.find(row=>row.name==='EP_2409A').episode_clear_nodes,['24']);

const epilogue=report.chapters.find(chapter=>chapter.id==='E18');
assert.deepEqual(epilogue.combat_descriptors,[]);
assert.deepEqual(epilogue.dialogs.map(row=>[row.name,row.scripted_combat_ids,row.episode_clear_nodes]),[
  ['EP_2501A',[],['24']],
  ['EP_2502A',[],['24']],
  ['EP_2503A',[],['24']],
  ['EP_2504A',[],['24']],
  ['EP_2505A',[],['24']],
]);

const candidate=read('tests/fixtures/historical-game-data/current-later-episodes.json'),selected=new Set(candidate.env.BLUSTONE_PACKAGE_NAMES.split(','));
assert.equal(selected.size,280);
assert.equal(Object.keys(report.literal_resource_owners).length,47,'45 entry/outcome literals plus two shared-loss literals');
for(const owners of Object.values(report.literal_resource_owners)) {
  assert.equal(owners.length,1,'Scoped original literal owner is unambiguous');assert.ok(selected.has(owners[0]));
}
assert.deepEqual(report.literal_resource_owners.CUTIN_E1801,['CUT_E1801.jet']);
assert.deepEqual(report.literal_resource_owners.CUTIN_E1802,['CUT_E1801.jet']);
assert.deepEqual(report.literal_resource_owners.CUTIN003,['CUT_002.jet']);
assert.deepEqual(report.literal_resource_owners.N010_BG,['N010.jet']);
assert.deepEqual(report.literal_resource_owners.BG011_1,['DIAL_BG011.jet']);
for(const [type,id] of report.actors) {
  if(type==='Char')for(const suffix of ['','_Q','_EFT','_SND'])assert.ok(selected.has('C'+id+suffix+'.jet'));
  else {assert.equal(type,'NPC');assert.ok(selected.has('N'+id+'.jet'));}
}
const monsterOwners=Object.fromEntries(read('resources/reference/monster-art-namespaces.json').packs.flatMap(pack=>Object.keys(pack.namespaces).map(id=>[id,pack.package])));
const environments={STI001:'ST001.jet',STI003:'ST003.jet',STI007:'ST007.jet',STI099:'ST099.jet',STI901:'ST901.jet',STI902:'ST902.jet'};
for(const descriptor of descriptors) {
  assert.ok(selected.has(environments[descriptor.environment_prefix]));
  if(descriptor.game_res_id==='7')assert.equal(descriptor.environment_prefix,'STI001');
  if(descriptor.game_res_id==='200')assert.equal(descriptor.environment_prefix,'STI007');
  for(const actor of descriptor.actor_bindings) {
    const owner=actor.res_id.startsWith('M')?monsterOwners[actor.res_id]:actor.res_id+'.jet';
    assert.ok(owner&&selected.has(owner),'Every fixed actor has selected original art');
    if(actor.res_id==='C509')assert.equal(actor.ref_id,'009');
    if(actor.res_id==='C510')assert.equal(actor.ref_id,'010');
  }
}
const inspect=spawnSync(process.platform==='win32'?'python':'python3',['-B','-c',`
import importlib.util,json
from pathlib import Path
s=importlib.util.spec_from_file_location('j','scripts/resources/jet-index.py');j=importlib.util.module_from_spec(s);s.loader.exec_module(j)
result={}
for name in ['M100.jet','M014.jet','N502.jet','CUT_E1801.jet','ST001.jet','ST003.jet','ST007.jet','ST099.jet','ST901.jet','ST902.jet']:
 data=(Path('resources/runtime/assets')/name).read_bytes();idx=j.index_jet(data)
 row={'exact_eof':idx['exact_eof']==len(data),'names':[r['name'] for r in idx['resources']]}
 if name=='M100.jet':
  at=next(r for r in idx['resources'] if r['name']=='M100_R1')['atprojection']
  sprite=next(r for r in idx['resources'] if r['name']==at['frames'][0]['sprite_name'])['s2projection']
  row.update(at_supported=at['supported'],sprite=at['frames'][0]['sprite_name'],sprite_projection=sprite['supported'],rectangles=sprite['rectangles'])
 result[name]=row
print(json.dumps(result))`],{cwd:root,encoding:'utf8',timeout:30000,maxBuffer:1024*1024});
assert.equal(inspect.status,0,inspect.stderr);const indexed=JSON.parse(inspect.stdout);
assert.ok(Object.values(indexed).every(row=>row.exact_eof));
for(const [prefix,owner] of Object.entries(environments))assert.ok(indexed[owner].names.some(name=>name.startsWith(prefix)));
assert.ok(indexed['N502.jet'].names.includes('N502_DLG01'));
assert.ok(indexed['CUT_E1801.jet'].names.includes('CUTIN_E1802'));
assert.equal(indexed['M100.jet'].at_supported,true);assert.equal(indexed['M100.jet'].sprite,'M100_R01');
assert.equal(indexed['M100.jet'].sprite_projection,true);
assert.deepEqual(indexed['M100.jet'].rectangles,[{left:-100,top:-247,right:100,bottom:1}]);
console.log('Later Episode closure:61 stories/84 entry-outcome XMLs/2027 nodes plus50 shared-loss nodes,23 battles including4 transitive stages,47 exact literal owners, original actor/environment/aggregate bindings and selected280 art passed; native play remains unverified.');
