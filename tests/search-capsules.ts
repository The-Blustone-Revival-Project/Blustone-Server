import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { ServerState } from "./legacy-state-fixture.js";
import { SEARCH_CAPSULE_ID, explicitSearchCapsuleVictory } from "../src/search-capsules.js";
import { itemReference } from "../src/hunter-traces.js";

const folder = mkdtempSync(path.join(tmpdir(), "blustone-search-capsules-"));
const file = path.join(folder, "state.json");
const DAY = 86_400_000, clock = Date.now;
let now = Date.UTC(2026, 11, 3, 12);
Date.now = () => now;
type Delta = {inst_id:number;ref_id:string;added:number};
try {
  let state = new ServerState("http://localhost", file);
  const auth = state.registerGuest({device_id:"capsule-earn"}, {}).ret_data as {otp:string};
  let game = state.gameFor(state.accountFor(auth, {}));
  const capsule = () => game.items.find(row => row.ref_id === SEARCH_CAPSULE_ID);
  const count = () => capsule()?.qty ?? 0;
  const start = (credentials = auth) => assert.equal(state.startMission({...credentials,stage_id:"n_01_01"}, {}).result_code, 1);
  const complete = (clear: number, stage_id="n_01_01", credentials=auth) =>
    state.completeMission({...credentials,stage_id,play_info:JSON.stringify({clear,clear_time:10,dead_cnt:0})}, {});
  const finish = (clear: number, stage_id="n_01_01", credentials=auth) =>
    (complete(clear,stage_id,credentials).ret_data as {item:Delta[]}).item.filter(row => row.ref_id === SEARCH_CAPSULE_ID);
  assert.equal(count(), 0);
  for (const raw of [undefined, "bad JSON", "{}", [], null, {clear:2}])
    assert.equal(explicitSearchCapsuleVictory(raw), false);
  assert.ok(itemReference().item.some(row => row.id === SEARCH_CAPSULE_ID));
  assert.deepEqual(finish(1), []);
  start();
  assert.deepEqual(finish(0), []);
  start();
  assert.deepEqual(finish(1,"n_01_02"), []);
  const [first] = finish(1);
  assert.equal(first.added, 4);
  assert.equal(count(), 4);
  assert.deepEqual(finish(1), []);
  start();
  assert.deepEqual(finish(1), [], "ordinary repeat between milestones earns no capsules");
  now += DAY;
  start();
  const [replay] = finish(1);
  assert.equal(replay.inst_id, first.inst_id);
  assert.equal(replay.added, 4, "native AddItem consumes the award, never the balance");
  assert.equal(count(), 8);

  state = new ServerState("http://localhost", file);
  game = state.gameFor(state.accountFor(auth, {}));
  assert.equal(count(), 8);
  const other = state.registerGuest({device_id:"capsule-other"}, {}).ret_data as {otp:string};
  const peer = state.gameFor(state.accountFor(other, {}));
  assert.equal(peer.items.length, 0);
  const reject = (check:()=>void) => {
    const bytes = readFileSync(file);
    const before = structuredClone([game,peer]);
    check();
    assert.deepEqual([game,peer], before);
    assert.deepEqual(readFileSync(file), bytes);
  };

  capsule()!.qty = 0xffffffff - 3;
  now += DAY;
  start();
  reject(() => assert.equal(complete(1).result_code,2001));
  capsule()!.qty = 10;
  assert.equal(finish(1)[0].added, 4);

  peer.next_item_inst_id = Number.MAX_SAFE_INTEGER;
  start(other);
  reject(() => assert.equal(complete(1,"n_01_01",other).result_code,2001));
  peer.next_item_inst_id = 1;
  peer.items.push({inst_id:1,ref_id:"AP1",qty:1,lock:0});
  assert.notEqual(finish(1,"n_01_01",other)[0].inst_id, 1, "bounty allocator reserves occupied IDs");

  const stack = capsule()!, wide = "9007199254741001";
  Object.assign(stack, {inst_id:wide,qty:2});
  game.items.push({...stack,ref_id:"AP1"});
  now += DAY;
  start();
  reject(() => assert.throws(() => complete(1), /Duplicate owned item identity/));
  game.items.pop();
  assert.match(JSON.stringify(finish(1)), /"inst_id":9007199254741001[,}]/);
  assert.equal(stack.qty, 6);
  assert.equal(stack.inst_id, wide);
  console.log("Canonical capsule milestones and additive deltas passed with restart, identity isolation, duplicate/overflow rejection and atomic rollback.");
} finally {
  Date.now = clock;
  rmSync(folder, {recursive:true,force:true});
}
