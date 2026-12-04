import { existsSync, readFileSync, realpathSync } from "node:fs";
import path from "node:path";
import { repositoryPath } from "./paths.js";

// Apply the same installed data before any reference or state module initializes.
// Deployment settings belong to the host. Rule and catalogue settings belong to the game.
const argument = process.argv[1];
const entry = argument && existsSync(argument) ? realpathSync(argument) : "";
const executable = [repositoryPath("src/server.ts"),repositoryPath("dist/src/server.js")].includes(entry);
const data = JSON.parse(readFileSync(repositoryPath("config/game-data.json"),"utf8")) as {env:Record<string,string>};
const deployment = new Set([
  "BLUSTONE_BASE_URL", "BLUSTONE_BIND_HOST", "BLUSTONE_PORT", "BLUSTONE_STATE_FILE",
  "BLUSTONE_AUTO_LOGIN", "BLUSTONE_PV_URL", "BLUSTONE_LAUNCHER_STATE", "BLUSTONE_PUBLIC_CHAT_MODE",
  "BLUSTONE_REQUEST_LOG_FILE", "BLUSTONE_TRACE_CONNECTIONS", "BLUSTONE_LOG_GAME_VALUES",
  "BLUSTONE_DUMP_CARD_REFERENCE", "BLUSTONE_DUMP_RESPONSES", "BLUSTONE_KEEPALIVE_MS",
  "BLUSTONE_HEADERS_MS", "BLUSTONE_RESOURCE_SNAPSHOT", "BLUSTONE_FORCE_PACKAGE_RANGE",
]);
// An exported variable from an older launcher must not silently replace the
// installed campaign, encounters, prices or inventory. The instrumented lab
// still owns its explicit per-guest experiments and transport diagnostics.
if (executable) {
  for (const key of Object.keys(process.env)) {
    if (!key.startsWith("BLUSTONE_") || key in data.env || deployment.has(key)) continue;
    if (key.startsWith("BLUSTONE_DIAGNOSTIC_") || key.startsWith("BLUSTONE_LAB_")) continue;
    if (process.env.LAB_DEV_SHORTCUTS === "1" && (
      (process.env.LAB_TIMED_DISPATCH_PVID && key.startsWith("BLUSTONE_DISPATCH_")) ||
      (process.env.LAB_FISHING_TUTORIAL_PVID && key.startsWith("BLUSTONE_FISHING_")) ||
      key === "BLUSTONE_LABEL_FIXTURE_STAGES")) continue;
    delete process.env[key];
  }
}
for (const [key,value] of Object.entries(data.env)) {
  if (executable) {
    if (!deployment.has(key) || process.env[key] === undefined) process.env[key] = value;
  } else if (/^BLUSTONE_(PACKAGE_|RESOURCE_ASSET_DIR|ACTIVE_SKILLS|SNOWFIELD_)/.test(key)) {
    process.env[key] ??= value;
  }
}
for (const key of ["BLUSTONE_PACKAGE_DIR","BLUSTONE_PACKAGE_TREE_DIR","BLUSTONE_RESOURCE_ASSET_DIR","BLUSTONE_CATALOG_PATH"]) {
  if (process.env[key]) process.env[key] = path.resolve(repositoryPath(),process.env[key]!);
}
if (executable) process.env.BLUSTONE_STATE_FILE = path.resolve(repositoryPath(),process.env.BLUSTONE_STATE_FILE!);
