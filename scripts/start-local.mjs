import { readFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { parseArgs } from 'node:util';
import { preflight } from './resources/verify.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const { values } = parseArgs({ options: {
  port: { type: 'string' }, host: { type: 'string' }, 'base-url': { type: 'string' },
  'state-file': { type: 'string' }, dev: { type: 'boolean' }, 'resource-snapshot': { type: 'boolean' }
} });
const data = JSON.parse(readFileSync(path.join(root, 'config/game-data.json'), 'utf8'));
preflight(root, data);
const env = { ...process.env, ...data.env };
env.BLUSTONE_PORT = values.port ?? process.env.BLUSTONE_PORT ?? '8080';
env.BLUSTONE_BIND_HOST = values.host ?? process.env.BLUSTONE_BIND_HOST ?? env.BLUSTONE_BIND_HOST;
env.BLUSTONE_BASE_URL = values['base-url'] ?? process.env.BLUSTONE_BASE_URL ?? env.BLUSTONE_BASE_URL;
env.BLUSTONE_STATE_FILE = path.resolve(root, values['state-file'] ?? process.env.BLUSTONE_STATE_FILE ?? env.BLUSTONE_STATE_FILE);
if (values['resource-snapshot']) env.BLUSTONE_RESOURCE_SNAPSHOT = '1';
mkdirSync(path.dirname(env.BLUSTONE_STATE_FILE), { recursive: true });
console.log('Serving %d resource packages, stamp %s, port %s', data.expectedPackages, data.resourceStamp, env.BLUSTONE_PORT);
const command = values.dev ? ['--import', 'tsx', 'src/server.ts'] : ['dist/src/server.js'];
const child = spawn(process.execPath, command, { cwd: root, env, stdio: 'inherit' });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
child.once('error', error => { console.error(error); process.exitCode = 1; });
child.once('exit', (code, signal) => { process.exitCode = code ?? (signal ? 1 : 0); });
