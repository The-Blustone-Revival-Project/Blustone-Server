import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {repositoryPath} from "../src/paths.js";

const result=spawnSync(process.execPath,[repositoryPath("scripts/verify-independent.mjs")],{stdio:"inherit",timeout:60_000});
assert.equal(result.status,0,result.error?.message ?? "Independent server verification failed");
