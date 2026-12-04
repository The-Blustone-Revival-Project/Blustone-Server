import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import path from 'node:path';

function installedSnapshot(root, manifest) {
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('BLUSTONE_')));
  const script = `
    import {starterReference, starterInventory, recruitBirthRanks} from './src/bootstrap.ts';
    import {itemReference, HUNTER_TRACE_ITEMS} from './src/hunter-traces.ts';
    console.log(JSON.stringify({references:starterReference, inventory:starterInventory,
      birthRanks:recruitBirthRanks, exchanges:HUNTER_TRACE_ITEMS, traces:itemReference().trace}));`;
  return JSON.parse(execFileSync(process.execPath, ['--import', 'tsx', '--input-type=module', '--eval', script], {
    cwd:root, env:{...env,...manifest.env}, encoding:'utf8', timeout:30_000, maxBuffer:8*1024*1024,
  }));
}

/** Old package selections remain inputs to the current installed build. They
 * can supply art and compatibility rows for existing Hunters. The installed
 * catalogue supplies their identities, birth rows and ordinary skill graphs. */
export function assertInstalledCatalogue(root, before, after, enabledEquipment = []) {
  const {references: oldReferences, ...oldOwnership} = installedSnapshot(root, before);
  const {references: newReferences, ...newOwnership} = installedSnapshot(root, after);
  assert.deepEqual(newOwnership, oldOwnership, 'Original package additions retain inventory and acquisition rules');

  const identities = JSON.parse(readFileSync(path.join(root, 'resources/reference/balance/hunter-catalogue.json'), 'utf8')).cards;
  const ordinary = newReferences.filter(row => row.base.is_source === 0);
  assert.deepEqual(ordinary.map(row => row.base.id), Object.keys(identities));
  assert.deepEqual(newReferences.filter(row => row.base.is_source === 1).map(row => row.base.id),
    ['901','902','903','904','912','913','914']);
  assert.deepEqual(newReferences.map(row => row.base.id), oldReferences.map(row => row.base.id));
  assert.deepEqual(ordinary.map(row => [row.base.name,row.base.role,row.base.attr,row.base.res_prefix]),
    Object.values(identities).map(row => [row.name,row.role,row.attr,row.art]));

  const installedEquipment = enabledEquipment.toSorted();
  assert.deepEqual(newReferences.filter((row, index) => row.equipment.length > oldReferences[index].equipment.length)
    .map(row => row.base.id).sort(), installedEquipment);
  for (const [index, reference] of newReferences.entries()) {
    const original = oldReferences[index];
    const id = reference.base.id;
    if (!installedEquipment.includes(id)) {
      assert.deepEqual(reference, original, `Unrelated reference ${id} is identical`);
      continue;
    }
    const {equipment, stat, ...definition} = reference;
    const {equipment: oldEquipment, stat: oldStats, ...oldDefinition} = original;
    assert.deepEqual(definition, oldDefinition, `Art selection preserves the identity and skills of ${id}`);
    assert.equal(oldEquipment.length, 0);
    assert.deepEqual(equipment.map(row => [row.type,row.rank,row.awk_step]),
      [1,2,3].flatMap(type => [1,2,3,4,5].map(rank => [type,rank,0])));
    assert.deepEqual(stat.slice(0, oldStats.length), oldStats, `Installed stat rows remain exact for ${id}`);
    assert.ok(stat.slice(oldStats.length).every(row => row.awk_step === 0 && row.rank < oldStats[0].rank),
      `Only legacy below-birth-rank compatibility rows may be appended for ${id}`);
  }
}
