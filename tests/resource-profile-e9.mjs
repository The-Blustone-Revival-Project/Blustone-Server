import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,writeFileSync,mkdtempSync,mkdirSync,copyFileSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {prepareE9Profile,writeE9Candidate,episode09Originals,E9_ORIGINAL_NAMES} from './historical-resources/prepare-e9.mjs';
import {restorationOriginals} from './historical-resources/prepare-restoration.mjs';
import {episode08Originals} from './historical-resources/prepare-e8.mjs';
import {assertInstalledCatalogue} from './historical-resources/installed-catalogue.mjs';
import {preflight} from '../scripts/resources/verify.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const oldProfiles=new Map(readdirSync(path.join(root,'tests/fixtures/historical-game-data')).filter(name=>name.endsWith('.json'))
  .map(name=>[name,readFileSync(path.join(root,'tests/fixtures/historical-game-data',name))]));
const read=name=>JSON.parse(readFileSync(path.join(root,name),'utf8'));
const sourceFile=path.join(root,'tests/fixtures/historical-game-data/current-e8.json'),sourceBytes=readFileSync(sourceFile);
const outputFile=path.join(root,'tests/fixtures/historical-game-data/current-e9.json'),outputBytes=readFileSync(outputFile);
const source=read('tests/fixtures/historical-game-data/current-e8.json'),before=structuredClone(source),originals=episode09Originals();
const fixtureOptions={sourceProfiles:[]};
const prior=[...restorationOriginals(),...episode08Originals()],pins=[...prior,...originals],candidate=prepareE9Profile(source,fixtureOptions);
assert.equal(originals.length,22);assert.equal(pins.length,68);assert.equal(new Set(pins.map(p=>p.name)).size,68);
assert.equal(originals.reduce((sum,row)=>sum+row.bytes,0),20_045_894);
assert.equal(candidate.expectedPackages,205);assert.equal(candidate.resourceStamp,'1634690');assert.equal(candidate.preparedOnly,true);
assert.deepEqual(candidate.env.BLUSTONE_PACKAGE_NAMES.split(','),[...source.env.BLUSTONE_PACKAGE_NAMES.split(','),...E9_ORIGINAL_NAMES]);
const stampKeys=['BLUSTONE_RESOURCE_VERSION','BLUSTONE_RESLIST_STAMP','BLUSTONE_RESLIST_HEADER_STAMP'];
const unchanged=env=>Object.fromEntries(Object.entries(env).filter(([key])=>!stampKeys.includes(key)&&key!=='BLUSTONE_PACKAGE_NAMES'));
assert.deepEqual(unchanged(candidate.env),unchanged(source.env));assert.deepEqual(source,before);
assert.deepEqual(prepareE9Profile(candidate,fixtureOptions),candidate);assert.deepEqual(read('tests/fixtures/historical-game-data/current-e9.json'),candidate);
preflight(root,candidate);

// Pin both E09 battle descriptors, including power, parties and outcome routes.
const episodePath = 'resources/reference/episodes/';
const chapter = read(episodePath + 'EPISODE_S01.json').childs.find(row => row.id === 'E09');
const actors = read(episodePath + 'EPISODE_STAT_ACTORS.json');
for (const [id, storyId, entry, actorRefs, sha256] of [
  ['CB0901', 'E09_S03', 'EP_1603A', ['024', '021', '039', '014'],
    '7f0a7f22354ec406a764f79e5adc478509a43a736ca23aa256a101e5e199d110'],
  ['CB0902', 'E09_S06', 'EP_1606A', ['041', '020'],
    '7f48da9b08c36a54e1eba4d5917868038d4cf063ec3a5cb7abfaf9c215707d61'],
]) {
  const story = chapter.childs.find(row => row.id === storyId);
  assert.equal(story.entrypoint, entry, storyId);
  assert.equal(story.battle, true, storyId);
  assert.equal(story.linkedcombatonlyforref, id, storyId);

  const bytes = readFileSync(path.join(root, episodePath, `EPISODE_COMBAT_${id}.json`));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), sha256, id);
  for (const ref of actorRefs) {
    const actorId = `${id}_${ref}_1`;
    const matches = actors.filter(row => row.id === actorId);
    assert.equal(matches.length, 1, actorId);
    assert.deepEqual([matches[0].ref_id, matches[0].res_id], [ref, `C${ref}`], actorId);
  }
}

// Keep this reviewed publication fixture stable when later chapters appear;
// the real default path must independently advance beyond every current peer.
const freshDefault=prepareE9Profile(source);
for(const [filename,bytes] of oldProfiles)if(/^current.*\.json$/.test(filename)&&filename!=='current-e9.json') {
  const peer=JSON.parse(bytes.toString('utf8'));
  assert.ok(Number(freshDefault.resourceStamp)>Number(peer.resourceStamp??peer.env.BLUSTONE_RESOURCE_VERSION),
    'Fresh E9 preparation must not collide with a newer repository profile');
}

assertInstalledCatalogue(root, source, candidate, ['020','021','024','039','041']);
const setStamp=(profile,n)=>{profile.resourceStamp=String(n);for(const key of stampKeys)profile.env[key]=String(n);return profile;};
const future=setStamp(structuredClone(source),1634800);
assert.equal(prepareE9Profile(future,{sourceProfiles:[]}).resourceStamp,'1634801');
const peer=setStamp(structuredClone(source),1634900);
assert.equal(prepareE9Profile(candidate,{sourceProfiles:[peer]}).resourceStamp,'1634901','A completed union cannot collide with a future different source profile');
const advanced=prepareE9Profile(candidate,{sourceProfiles:[peer]});assert.deepEqual(prepareE9Profile(advanced,{sourceProfiles:[peer]}),advanced);
assert.equal(prepareE9Profile(setStamp(structuredClone(candidate),2147483647),{sourceProfiles:[]}).resourceStamp,'2147483647');
assert.throws(()=>prepareE9Profile(setStamp(structuredClone(source),2147483647),{sourceProfiles:[]}),/overflow/);
assert.throws(()=>prepareE9Profile(candidate,{sourceProfiles:[setStamp(structuredClone(source),2147483647)]}),/overflow/);
for(const bad of ['0','01','-1','2147483648','NaN',1,undefined]) {
  const p=structuredClone(source);p.env.BLUSTONE_RESOURCE_VERSION=bad;
  assert.throws(()=>prepareE9Profile(p,{sourceProfiles:[]}));
}
for(const mutate of [p=>delete p.resourceStamp,p=>p.resourceStamp='1634684',p=>p.expectedPackages=182,
  p=>p.env.BLUSTONE_PACKAGE_NAMES+=',C024.jet',p=>p.env.BLUSTONE_PACKAGE_NAMES=p.env.BLUSTONE_PACKAGE_NAMES.split(',').reverse().join(','),
  p=>p.env.BLUSTONE_RESOURCE_ASSET_NAMES='C024.jet',p=>delete p.env.BLUSTONE_CARD_REFERENCE_PROFILE,
  p=>p.env.BLUSTONE_GEM_POLISH_MODE='local-supplied-sequence']) {
  const p=structuredClone(source);mutate(p);assert.throws(()=>prepareE9Profile(p,{sourceProfiles:[]}));
}
const directory=mkdtempSync(path.join(tmpdir(),'blustone-e9-profile-'));
try {
  const assets=path.join(directory,source.env.BLUSTONE_RESOURCE_ASSET_DIR),packages=path.join(directory,source.env.BLUSTONE_PACKAGE_DIR);
  mkdirSync(assets,{recursive:true});mkdirSync(packages,{recursive:true});
  for(const pin of pins)copyFileSync(path.join(root,pin.destination),path.join(assets,pin.name));
  const options={resourceRoot:directory,sourceProfiles:[]};
  assert.deepEqual(prepareE9Profile(source,options),candidate);
  const output=path.join(directory,'candidate.json');writeE9Candidate(candidate,output);const saved=readFileSync(output);
  writeE9Candidate(candidate,output);assert.deepEqual(readFileSync(output),saved);
  assert.throws(()=>writeE9Candidate(advanced,output),/refusing overwrite/);assert.deepEqual(readFileSync(output),saved);
  const selected=originals[0],file=path.join(assets,selected.name);
  rmSync(file);assert.throws(()=>prepareE9Profile(source,options),/Missing E9 original/);
  copyFileSync(path.join(root,selected.destination),file);writeFileSync(file,Buffer.from('corrupt'));
  assert.throws(()=>prepareE9Profile(source,options),/bytes\/hash conflict/);copyFileSync(path.join(root,selected.destination),file);
  const preferred=path.join(packages,selected.name);writeFileSync(preferred,Buffer.from('bad preferred copy'));
  assert.throws(()=>prepareE9Profile(source,options),/bytes\/hash conflict/);rmSync(preferred);
  copyFileSync(path.join(root,selected.destination),preferred);writeFileSync(file,Buffer.from('bad fallback behind good preferred'));
  assert.throws(()=>prepareE9Profile(source,options),/bytes\/hash conflict/);rmSync(preferred);copyFileSync(path.join(root,selected.destination),file);
  const old=prior[0],oldFile=path.join(assets,old.name);writeFileSync(oldFile,Buffer.from('corrupt prior original'));
  assert.throws(()=>prepareE9Profile(source,options),/bytes\/hash conflict/);copyFileSync(path.join(root,old.destination),oldFile);
  const ledger=read('resources/manifests/imported-files.json');
  assert.throws(()=>prepareE9Profile(source,{...options,ledger:ledger.filter(row=>row.destination!==selected.destination)}),/provenance/);
  assert.throws(()=>prepareE9Profile(source,{...options,ledger:[...ledger,ledger.find(row=>row.destination===selected.destination)]}),/provenance/);
  const altered=structuredClone(originals);altered[0].source='guessed-source';
  assert.throws(()=>prepareE9Profile(source,{...options,originals:altered}),/pinned source/);
  const inspected=spawnSync(process.execPath,[path.join(root,'tests/historical-resources/prepare-e9.mjs'),'--inspect-only'],{cwd:directory,encoding:'utf8',timeout:20_000});
  assert.equal(inspected.status,0,inspected.stderr);assert.equal(JSON.parse(inspected.stdout).inspectOnly,true);
  assert.equal(existsSync(path.join(directory,'config')),false,'Inspect-only never creates output under the caller directory');
} finally {rmSync(directory,{recursive:true,force:true});}
assert.deepEqual(readFileSync(sourceFile),sourceBytes);assert.deepEqual(readFileSync(outputFile),outputBytes);
for(const [name,bytes] of oldProfiles)assert.deepEqual(readFileSync(path.join(root,'tests/fixtures/historical-game-data',name)),bytes,'Every existing profile remains byte-identical');
console.log('E9 profile:183 to205 exact ordered groups/22 new originals/68 checked provenance pins,installed catalogue and five restored equipment sets, future stamp collision/idempotence/overflow, all existing profiles preserved, missing/corrupt/conflicting copies and ledger refusal passed; inactive/no native activation.');
