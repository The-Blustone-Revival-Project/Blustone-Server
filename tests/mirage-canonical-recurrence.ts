import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { repositoryPath } from "../src/paths.js";

const defaults = JSON.parse(readFileSync(repositoryPath("config/game-data.json"), "utf8"));
Object.assign(process.env, defaults.env);
const { createApp } = await import("../src/server.js");
const { ServerState } = await import("../src/state.js");
const temp = mkdtempSync(path.join(tmpdir(), "blustone-mirage-canonical-"));
const clock = Date.now;
try {
  let now = 1_800_000_000_000;
  Date.now = () => now;
  const act = (state: InstanceType<typeof ServerState>, auth: Record<string, unknown>, route: string, fields = {}) =>
    state.mirageAction("/mirage/" + route, { ...auth, ...fields }, {}) as any;
  const finish = (state: InstanceType<typeof ServerState>, auth: Record<string, unknown>, floor: number) => {
    const entry = act(state, auth, "GetInfo");
    assert.equal(entry.result_code, 1, JSON.stringify(entry));
    assert.equal(entry.ret_data.inst_base.floor, floor);
    const id = entry.ret_data.entry[0].id;
    let reward;
    for (let stair = 1; stair <= 3; stair++) {
      const registered = act(state, auth, "RegisterDeck", { inst_list: JSON.stringify([id]) });
      assert.equal(registered.result_code, 1, JSON.stringify(registered));
      const ended = act(state, auth, "End", {
        floor: String(floor), stair: String(stair), remain_deck_hp: JSON.stringify([{ inst_id: id, hp_percent: 10000 }]),
        remain_enemy_hp: "[0]",
      });
      assert.equal(ended.result_code, 1, JSON.stringify(ended));
      reward = act(state, auth, "Reward", { floor: String(floor), stair: String(stair) });
      assert.equal(reward.result_code, 1, JSON.stringify(reward));
      if (stair < 3) assert.equal(reward.ret_data.item, undefined);
    }
    assert.equal(reward.ret_data.item[0].ref_id, "EM02");
    assert.equal(reward.ret_data.item[0].added, 75);
    assert.equal(act(state, auth, "Reward", { floor: String(floor), stair: "3" }).ret_data.item, undefined);
    return reward;
  };

  const file = path.join(temp, "normal.json");
  let { state } = createApp({ stateFile: file });
  const guest = state.registerGuest({ device_id: "canonical-mirage-qa" }, {}).ret_data as Record<string, unknown>;
  const auth = { pvid: guest.pvid, otp: guest.otp };
  for (let floor = 1; floor <= 4; floor++) {
    finish(state, auth, floor);
    if (floor === 4) break;
    assert.equal(act(state, auth, "GetNextFloor").ret_data.next_floor, floor + 1);
    assert.equal(act(state, auth, "GetInfo", { reset: "1", stay: "0" }).ret_data.inst_base.floor, floor + 1);
  }
  const current = state.gameFor(state.accountFor(auth, {}));
  assert.equal(current.items.find(row => row.ref_id === "EM02")?.qty, 300);
  assert.equal(act(state, auth, "GetNextFloor").ret_data.next_floor, 4);
  assert.equal(act(state, auth, "GetInfo", { reset: "1", stay: "0" }).ret_data.inst_base.state, 0);
  const settled = readFileSync(file);
  ({ state } = createApp({ stateFile: file }));
  assert.deepEqual(readFileSync(file), settled);
  now += 86_400_000;
  assert.equal(act(state, auth, "GetNextFloor").ret_data.next_floor, 1);
  assert.equal(act(state, auth, "GetInfo", { reset: "1", stay: "0" }).ret_data.inst_base.floor, 1);
  finish(state, auth, 1);
  assert.equal(state.gameFor(state.accountFor(auth, {})).items.find(row => row.ref_id === "EM02")?.qty, 375);

  const oldFile = path.join(temp, "older.json");
  const oldPolicy = JSON.parse(defaults.env.BLUSTONE_MIRAGE_POLICY_JSON);
  oldPolicy.stairs[2].gold = 17;
  const old = new ServerState("http://localhost", oldFile, {
    mirageMode: "local-configured", miragePolicy: oldPolicy, mirageReentryPolicy: undefined, mirageReentryAdoption: "disabled",
  });
  const oldGuest = old.registerGuest({ device_id: "captured-mirage-qa" }, {}).ret_data as Record<string, unknown>;
  const legacy = { pvid: oldGuest.pvid, otp: oldGuest.otp };
  assert.equal(act(old, legacy, "GetInfo").ret_data.inst_base.floor, 1);
  const before = readFileSync(oldFile);
  const resumed = createApp({ stateFile: oldFile }).state;
  assert.deepEqual(readFileSync(oldFile), before);
  const priorGold = resumed.gameFor(resumed.accountFor(legacy, {})).gold;
  assert.equal(finish(resumed, legacy, 1).ret_data.user.gold.cur - priorGold, 17);
  assert.equal(act(resumed, legacy, "GetNextFloor").ret_data.next_floor, 2);
  assert.equal(act(resumed, legacy, "GetInfo", { reset: "1", stay: "0" }).ret_data.inst_base.floor, 2);
} finally {
  Date.now = clock;
  rmSync(temp, { recursive: true, force: true });
}
console.log("Canonical Mirage: four live floor transitions, daily fragments, quota, restart, next-day recurrence and old active run adoption passed.");

