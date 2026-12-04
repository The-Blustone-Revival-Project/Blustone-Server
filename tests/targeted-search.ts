import assert from "node:assert/strict";

const { createLocalGameState } = await import("../src/game.js");
const { addEconomyItem } = await import("../src/economy-inventory.js");
const { hunterSearchReference } = await import("../src/hunter-search.js");
const { normalizeSearch, searchBattleRequest } = await import("../src/search-battle.js");
const { searchStageMonsters, searchStageReference } = await import("../src/search-stage.js");
const { TARGETED_SEARCH_STAGE_ID, TARGETED_SEARCH_TIERS, targetedTraceDefinition, targetedSearchTraceReferences, hunterSearchTerms } = await import("../src/targeted-search.js");
const { exchangeHunterTraces } = await import("../src/trace-exchange.js");

let now = Date.UTC(2026, 11, 3, 8);
const clock = Date.now;
Date.now = () => now;
try {
  const game = createLocalGameState();
  const refId = "local_search_card_006";
  const traceId = "local_sylvester_trace";
  const ref = hunterSearchReference().ref.find(row => row.id === refId)!;
  assert.deepEqual([ref.cost, ref.max_play_cnt, ref.target_stage_id], [2, 5, TARGETED_SEARCH_TIERS[0]]);
  assert.equal(searchStageMonsters(TARGETED_SEARCH_STAGE_ID).wave_list.length, 4);
  const {starterStages} = await import("../src/bootstrap.js");
  for (const [index, anchorId] of ["n_01_07", "n_01_10", "n_02_10", "n_04_10"].entries()) {
    const anchor = starterStages.stage.find(row => row.id === anchorId)!;
    const stage = searchStageReference(TARGETED_SEARCH_TIERS[index]);
    assert.deepEqual([stage.power, stage.res_prefix, stage.thumb, stage.ap_cost], [anchor.power, anchor.res_prefix, anchor.thumb, 0]);
  }
  assert.equal(targetedTraceDefinition("local_library_trace_901"), undefined);
  addEconomyItem(game, "AIRSHIP_TICKET", 30);
  game.gacha_free_qty = 12;
  game.gacha_iap_qty = 33;
  const packet = { owner: "0", type: "1", ref_id: refId, inst_id: "0", friend_pvid: "0", friend_leader_id: "0",
    vfid: "", wave_info: "1" };
  const request = (route: string, payload: Record<string, unknown> = {}) =>
    searchBattleRequest("/explore/" + route, payload, game, () => undefined);
  function begin() {
    const result = request("Begin", packet);
    assert.ok("data" in result);
    return result.data;
  }
  function end(log: unknown, waves: number) {
    const result = request("End", { log_id: log, cleared_wave: waves, play_info: { clear: Number(waves === 4), item_use: [] } });
    assert.ok("data" in result);
    return result.data;
  }

  const { artwork, hunterTraceSprite } = await import("../src/economy-data.js");
  const hunterIds = Object.keys(artwork.hunters);
  assert.equal(hunterIds.length, 98);
  const packs = new Set(["UI_ITEM_CHA.jet", ...hunterIds.map(id => "C" + id + "_Q.jet")]);
  const sprites = hunterIds.map(id => hunterTraceSprite(id, packs));
  assert.ok(sprites.every(sprite => typeof sprite === "string" && sprite.length > 0));
  assert.equal(new Set(sprites).size, 98);
  assert.equal(hunterTraceSprite("086", new Set(["C086_Q.jet"])), "IT_CHA_C086");
  const previousPacks = process.env.BLUSTONE_PACKAGE_NAMES;
  try {
    process.env.BLUSTONE_PACKAGE_NAMES = "C066_Q.jet";
    const maryIcon = () => targetedSearchTraceReferences().find(row => row.effect === "066")!.thumbnail_id;
    assert.equal(maryIcon(), "IT_CHA_066");
    process.env.BLUSTONE_PACKAGE_NAMES = "UI_ITEM_CHA.jet";
    assert.notEqual(maryIcon(), "IT_CHA_066");
  } finally {
    if (previousPacks === undefined) delete process.env.BLUSTONE_PACKAGE_NAMES;
    else process.env.BLUSTONE_PACKAGE_NAMES = previousPacks;
  }

  const mary = structuredClone(game);
  const {campaignStageIds} = await import("../src/campaign.js");
  mary.cleared_stage_ids = campaignStageIds.slice(0, 40);
  addEconomyItem(mary, "AIRSHIP_TICKET", 60);
  for (const expected of [[1,1,1,2], [10,10,10,1]]) {
    const start = searchBattleRequest("/explore/Begin", {...packet,ref_id:"local_search_card_066"}, mary, () => undefined);
    assert.ok("data" in start);
    mary.search = normalizeSearch(mary.search);
    const finish = searchBattleRequest("/explore/End", {log_id:start.data.log_id,cleared_wave:4,
      play_info:{clear:1,item_use:[]}}, mary, () => undefined);
    assert.ok("data" in finish);
    assert.deepEqual((finish.data.reward_item as {qty:number}[]).map(box=>box.qty), expected);
  }
  assert.equal(mary.items.find(row=>row.ref_id==="local_library_trace_066")?.qty, 6);
  assert.equal(mary.items.find(row=>row.ref_id==="local_metron_fragment")?.qty, 30);
  assert.deepEqual(normalizeSearch(mary.search), mary.search);

  const beforeGate = structuredClone(game);
  assert.ok("error" in request("Begin", packet));
  assert.deepEqual(game, beforeGate);
  game.cleared_stage_ids.push(...Array.from({length:7}, (_,i) => "n_01_0" + (i+1)));
  const fragment = {ref_id: "local_metron_fragment", qty: 1}, trace = {ref_id: traceId, qty: 1};
  const first = begin();
  assert.deepEqual(first.reward_cnt, [1, 1, 1, 1]);
  assert.deepEqual((first.wave_info as {enemy_hp_per: number}[]).map(w => w.enemy_hp_per), [150,240,360,550]);
  for (const row of hunterSearchReference().ref.slice(1)) {
    const terms = hunterSearchTerms(row.target_card_id)!;
    assert.equal(terms.waves!.length, 4);
    assert.ok(terms.waves!.every((wave, i, waves) => i === 0 || wave.hp > waves[i-1].hp && wave.atk > waves[i-1].atk));
  }
  assert.deepEqual(hunterSearchTerms("047")!.boxes, [1,1,1,1]);

  // Already paid under the previous balance. Both cold replay and settlement must use its old quote.
  const old = structuredClone(game);
  const captured = old.search.active!.targeted!;
  old.search.active!.stage_id = TARGETED_SEARCH_STAGE_ID;
  assert.equal(hunterSearchReference(old.search.active).ref.find(row => row.id === refId)!.target_stage_id, TARGETED_SEARCH_STAGE_ID);
  delete captured.waves;
  delete captured.nonTraceBoxItem;
  delete captured.nonTraceBoxQty;
  captured.enemyHp = 100;
  captured.enemyAtk = 100;
  old.search = normalizeSearch(old.search);
  const resume = searchBattleRequest("/explore/Begin", packet, old, () => undefined);
  assert.ok("data" in resume);
  assert.deepEqual(resume.data.reward_cnt, [0,1,0,1]);
  assert.ok((resume.data.wave_info as {enemy_hp_per:number}[]).every(w => w.enemy_hp_per === 100));
  const oldResult = searchBattleRequest("/explore/End", {log_id:first.log_id, cleared_wave:2,
    play_info:{clear:0, item_use:[]}}, old, () => undefined);
  assert.ok("data" in oldResult);
  assert.deepEqual(oldResult.data.reward_item, [trace]);
  assert.deepEqual(normalizeSearch(old.search), old.search);

  const overflow = structuredClone(game);
  addEconomyItem(overflow, traceId, 1);
  overflow.items.find(row => row.ref_id === traceId)!.qty = 0xffffffff;
  const unchanged = structuredClone(overflow);
  assert.ok("error" in searchBattleRequest("/explore/End", {log_id:first.log_id, cleared_wave:2,
    play_info:{clear:0, item_use:[]}}, overflow, () => undefined));
  assert.deepEqual(overflow, unchanged);
  assert.equal(game.items[0].qty, 28);
  assert.equal(game.search.active?.targeted?.cost, 2);
  assert.equal(game.search.targeted?.pinnedTarget, refId);
  game.search = normalizeSearch(JSON.parse(JSON.stringify(game.search)));
  assert.deepEqual(begin(), { ...first, consume_result: [] });
  const partial = end(first.log_id, 2);
  assert.deepEqual(partial.reward_item, [fragment, trace]);
  assert.equal(game.items.find(row => row.ref_id === fragment.ref_id)?.qty, 1);
  assert.equal(game.items.find(row => row.ref_id === traceId)?.qty, 1);
  assert.deepEqual(end(first.log_id, 2).item, []);
  assert.equal(game.search.cleared_explore, undefined);
  assert.ok("error" in request("Begin", {...packet,ref_id:"local_search_card_004"}), "A second same-tier Hunter cannot replace the daily pin");

  for (let play = 0; play < 4; play++) {
    const next = begin();
    assert.deepEqual(end(next.log_id, 4).reward_item, [fragment, trace, fragment, trace]);
  }
  assert.equal(game.items.find(row => row.ref_id === traceId)?.qty, 9);
  assert.deepEqual(game.search.cleared_explore, [refId]);
  assert.ok("error" in request("Begin", packet));
  const retry = { ref_id:refId, price:10, price_type:1 };
  assert.ok("data" in request("Retry", retry));
  assert.ok("data" in request("Retry", retry));
  assert.equal(game.gacha_free_qty, 2, "paid retry replay does not spend twice");
  end(begin().log_id, 4);
  assert.ok("error" in request("Retry", retry));
  const reset = { price:30, price_type:1 };
  assert.ok("data" in request("Reset", reset));
  assert.ok("data" in request("Reset", reset));
  assert.deepEqual([game.gacha_free_qty, game.gacha_iap_qty], [0, 5]);
  assert.deepEqual(normalizeSearch(JSON.parse(JSON.stringify(game.search))), game.search);

  const crossing = begin();
  now += 86_400_000;
  end(crossing.log_id, 0);
  const freshDay = request("GetInst");
  assert.ok("data" in freshDay);
  assert.deepEqual(freshDay.data.play_log, []);
  const traces = game.items.find(row => row.ref_id === traceId)!;
  const definition = targetedTraceDefinition(traceId)!;
  addEconomyItem(game, traceId, definition.collect_qty - traces.qty);
  const exchange = exchangeHunterTraces({ item_inst_id: traces.inst_id, cnt: 1 }, game, () => undefined);
  assert.ok("data" in exchange);
  assert.equal(game.recruited_cards.at(-1)?.ref_id, "006");
  assert.equal(traces.qty, 0);
  console.log("Targeted Search tiers, gate, captured attempts, partial drops, repeat, rollover and trace exchange pass");
} finally {
  Date.now = clock;
}
