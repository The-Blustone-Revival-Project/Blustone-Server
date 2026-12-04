import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { ServerState } from "./legacy-state-fixture.js";
import { gameResponse } from "../src/game-routes.js";
import { normalizeLocalGameState } from "../src/game.js";

const directory = mkdtempSync(path.join(tmpdir(), "blustone-decks-"));
try {
  const filename = path.join(directory, "state.json");
  const state = new ServerState("http://localhost", filename);
  const guest = state.registerGuest({ device_id: "deck-persistence" }, {}).ret_data as { otp: string };
  const auth = { otp: guest.otp };
  assert.deepEqual(state.gameFor(state.accountFor(auth, {})).decks[0].list, [1, 2, 0, 0, 0],
    "fresh accounts lead with the Captain followed by Tyltyl");
  const save = (rows: unknown) => gameResponse(state, "/world/SetDeck", { ...auth, deck_info: JSON.stringify(rows) });
  assert.equal(save([{ type: 1, list: [2, 1, 0, 0] }]).result_code, 1, "native four-slot request expands to five lobby fields");
  const restored = new ServerState("http://localhost", filename);
  const game = restored.gameFor(restored.accountFor(auth, {}));
  assert.deepEqual(game.decks, [{ type: 1, list: [2, 1, 0, 0, 0] }]);
  const lobby = restored.lobbyEnter(auth, {}).ret_data as Record<string, any>;
  assert.deepEqual(lobby.deck, [{ type: 1, inst_id_1: 2, inst_id_2: 1, inst_id_3: 0, inst_id_4: 0, inst_id_5: 0 }]);
  assert.equal(lobby.inst_id_1, 2);
  assert.equal(lobby.ref_id_1, "004");
  assert.equal(lobby.inst_id_2, 1);
  assert.equal(lobby.ref_id_2, "009");
  const battle = restored.startMission({ ...auth, stage_id: "n_01_01" }, {}).ret_data as any;
  assert.deepEqual(battle.battle.deck_inst_ids, [2, 1]);
  restored.toggleCardLock({ ...auth, target_inst_id: 2 }, {});
  assert.notEqual(restored.trainCard({ ...auth, target_inst_id: 1, source_inst_list: "[2]" }, {}).result_code, 1,
    "saved party source remains protected even when unlocked");
  for (const rows of [
    [{ type: 1, list: [2, 2, 0, 0] }], [{ type: 1, list: [999, 0, 0, 0] }],
    [{ type: 1, list: [0, 0, 0, 0] }],
    [{ type: 1, list: [1, 0, 0, 0] }, { type: 4, list: [999, 0, 0, 0] }],
  ]) assert.notEqual(save(rows).result_code, 1);
  assert.deepEqual(new ServerState("http://localhost", filename).gameFor(state.accountFor(auth, {})).decks,
    [{ type: 1, list: [2, 1, 0, 0, 0] }], "invalid batch cannot partially rewrite saved party");
  const refs = gameResponse(state, "/reference/GetCard", {}).ret_data as Array<any>;
  assert.equal(refs.find((card) => card.base.id === "009").base.role, 2);
  assert.equal(refs.find((card) => card.base.id === "004").base.attr, 1);
  const legacy = normalizeLocalGameState({ starter_cards: game.starter_cards.filter((card) => card.inst_id === 1), recruited_cards: [] });
  assert.deepEqual(legacy.decks[0].list, [1, 0, 0, 0, 0], "migration cannot recreate a previously consumed frontliner");
  restored.completeMission({ ...auth, stage_id: "n_01_01", play_info: '{"clear":1,"clear_time":20,"dead_cnt":0}' }, {});
  const sparse = [{ type: 1, list: [2, 0, 0, 0, 1] }];
  assert.equal(restored.setDeck({ ...auth, deck_info: sparse }, {}).result_code, 1);
  const sparseBattle = restored.startMission({ ...auth, stage_id: "n_01_02" }, {}).ret_data as any;
  assert.deepEqual(sparseBattle.battle.deck_inst_ids, [2], "the fallback reads ordinary slots one through four before filtering zeros");
  restored.completeMission({ ...auth, stage_id: "n_01_02", play_info: '{"clear":1,"clear_time":20,"dead_cnt":0}' }, {});
  const cold = new ServerState("http://localhost", filename);
  assert.deepEqual(cold.gameFor(cold.accountFor(auth, {})).decks, sparse);
  assert.equal((cold.lobbyEnter(auth, {}).ret_data as any).deck[0].inst_id_5, 1);
  const explicitBattle = cold.startMission({ ...auth, stage_id: "n_01_03", deck_inst_id_4: 1 }, {}).ret_data as any;
  assert.deepEqual(explicitBattle.battle.deck_inst_ids, [1], "the explicit native roster takes precedence over the fallback");
  console.log("Deck persistence: native shapes, four/five slots, profiles, protection and atomic refusal passed.");
} finally { rmSync(directory, { recursive: true, force: true }); }
