import assert from 'node:assert/strict';
import { readFileSync,readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../',import.meta.url));
const dump = path.resolve(process.argv[2] ?? '../Blustone-DataDump','findings/balance');
const installed = path.join(root,'resources/reference/balance');
const jsonFiles = directory => readdirSync(directory).filter(file=>file.endsWith('.json')).sort();
const expected = jsonFiles(dump).filter(file=>file !== 'services.json');
assert.deepEqual(jsonFiles(installed),expected,'Complete set of installed game tables');
for (const file of expected) {
  assert.ok(readFileSync(path.join(installed,file)).equals(readFileSync(path.join(dump,file))),file);
}
const canonical = JSON.parse(readFileSync(path.join(root,'config/game-data.json'),'utf8'));
const service = JSON.parse(readFileSync(path.join(dump,'services.json'),'utf8'));
for (const [key,value] of Object.entries(service.runtimeEnv)) assert.equal(canonical.env[key],value,key);
console.log('Server balance tables and service settings match the DataDump.');
