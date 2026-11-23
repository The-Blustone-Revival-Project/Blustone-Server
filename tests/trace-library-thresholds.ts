import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {spawnSync} from "node:child_process";
import {repositoryPath} from "../src/paths.js";

const profile=JSON.parse(readFileSync(repositoryPath("config/profiles/current-e6.json"),"utf8"));
function inspect(historical:boolean, resourceProfile=profile){
  const env={...process.env,...resourceProfile.env,BLUSTONE_CARD_REFERENCE_PROFILE:"materials"};
  delete env.BLUSTONE_TRACE_THRESHOLD_PROFILE;
  delete env.BLUSTONE_LOCAL_MOWGLI_TRACE_EXCHANGE;
  delete env.BLUSTONE_LOCAL_RIKO_TRACE_EXCHANGE;
  delete env.BLUSTONE_LOCAL_AKASHA_TRACE_EXCHANGE;
  if(historical)env.BLUSTONE_TRACE_THRESHOLD_PROFILE="archive-images-2017-2018";
  const child=spawnSync(process.execPath,["--import","tsx","--input-type=module","--eval",`
    import {starterReference,starterInventory,recruitBirthRanks} from './src/bootstrap.ts';
    import {itemReference,HUNTER_TRACE_ITEMS,libraryNavigationTraceItems} from './src/hunter-traces.ts';
    import {historicalTraceQuantity,traceThresholdEvidence} from './src/trace-threshold-evidence.ts';
    const evidence=traceThresholdEvidence();evidence.requirements[0].collect_qty=999;
    console.log(JSON.stringify({refs:starterReference,inventory:starterInventory,birth:recruitBirthRanks,
      items:itemReference(),exchange:HUNTER_TRACE_ITEMS,navigation:libraryNavigationTraceItems(),
      evidence:traceThresholdEvidence(),detached:historicalTraceQuantity('002'),
      unresolved:['001','010','049','999'].map(id=>historicalTraceQuantity(id)??null)}));
  `],{cwd:repositoryPath(),env,encoding:"utf8",timeout:30_000});
  assert.equal(child.status,0,child.stderr);return JSON.parse(child.stdout);
}
const local=inspect(false),historical=inspect(true);
const expected:Record<string,number>={"002":40,"003":80,"004":20,"005":40,"006":20,"008":80,"009":20,"012":80,"013":40,"017":20,"024":40,"036":80,"040":80};
assert.equal(historical.detached,40,"Audit callers cannot mutate the retained evidence");
assert.deepEqual(historical.unresolved,[null,null,null,null],"Conflicting/single-observation/unknown identities stay unresolved");
assert.deepEqual(Object.fromEntries(historical.evidence.requirements.map((row:any)=>[row.ref_id,row.collect_qty])),expected);
assert.deepEqual(historical.evidence.excluded.map((row:any)=>row.ref_id),["001","010","049"]);
assert.equal(historical.navigation.length,12);
for(const card of historical.refs){
  const bindings=historical.items.item.filter((row:any)=>row.use_type===3&&row.effect===card.base.id);
  assert.equal(bindings.length,1,"Exactly one native item effect binding per published Hunter");
  assert.equal(bindings[0].collect_qty,expected[card.base.id]??1);
}
for(const row of historical.evidence.requirements){
  const card=historical.refs.find((card:any)=>card.base.id===row.ref_id);
  if(!["008","024"].includes(row.ref_id)) assert.equal(card.base.name,row.hunter,"Bind observations to actual published identities, never a recalled numeric order");
  assert.ok(row.observations.length>=2);
  for(const id of row.observations){
    const observation=historical.evidence.observations.find((o:any)=>o.id===id);
    assert.ok(observation);assert.match(historical.evidence.sources[observation.source].sha256,/^[a-f0-9]{64}$/);
    assert.equal(Number(observation.raw_tsv.split("\t")[0]),observation.idx);
  }
}
assert.deepEqual(historical.refs,local.refs,"Reference stats, skills and roster coverage do not change");
assert.deepEqual(historical.inventory,local.inventory,"Historical display requirements grant nothing");
assert.deepEqual(historical.birth,local.birth,"No extra Hunter becomes recruitable");
assert.deepEqual(historical.items.trace,local.items.trace,"No new acquisition sources or stage bindings");
assert.deepEqual(historical.items.global_item,local.items.global_item,"No new shop offers");
assert.deepEqual(historical.exchange.map((row:any)=>row.cardId),["005","006"],"Library-only bindings are not added to the exchange whitelist");
assert.deepEqual(historical.items.item.map((row:any)=>row.id),local.items.item.map((row:any)=>row.id));
for(const row of historical.navigation){
  const prior=local.navigation.find((item:any)=>item.id===row.id);
  assert.deepEqual({...row,collect_qty:prior.collect_qty},prior,"Only the selected historical denominator changes");
}
const expandedProfile = JSON.parse(readFileSync(repositoryPath("config/profiles/current-later-episodes-skills.json"), "utf8"));
const expanded = inspect(true, expandedProfile);
const riko = expanded.refs.find((card:any) => card.base.id === "024");
assert.equal(riko.base.name, "Riko");
const rikoBindings = expanded.items.item.filter((row:any) => row.use_type === 3 && row.effect === "024");
assert.equal(rikoBindings.length, 1);
assert.equal(rikoBindings[0].collect_qty, 40);
const akasha = expanded.refs.find((card:any) => card.base.id === "008");
assert.equal(akasha.base.name, "Akasha");
const akashaBindings = expanded.items.item.filter((row:any) => row.use_type === 3 && row.effect === "008");
assert.equal(akashaBindings.length, 1);
assert.equal(akashaBindings[0].collect_qty, 80);
assert.deepEqual(expanded.exchange.map((row:any)=>row.cardId), ["005", "006"]);
console.log("Historical library requirements: 13 exact named identities, 3 explicit holds, pinned detached observations, unchanged stats/ownership/exchange whitelist/acquisition/shop and local fallback passed.");

function verifyMowgliExchange(enabled: boolean) {
  const env = {
    ...process.env,
    ...profile.env,
    BLUSTONE_CARD_REFERENCE_PROFILE: "materials",
    BLUSTONE_TRACE_THRESHOLD_PROFILE: "archive-images-2017-2018",
    BLUSTONE_LOCAL_MOWGLI_TRACE_EXCHANGE: enabled ? "1" : "0",
    BLUSTONE_LOCAL_RIKO_TRACE_EXCHANGE: "0", BLUSTONE_LOCAL_AKASHA_TRACE_EXCHANGE: "0",
  };
  const child = spawnSync(process.execPath, ["--import", "tsx", "--input-type=module", "--eval", `
    import assert from 'node:assert/strict';
    import {createLocalGameState} from './src/game.ts';
    import {itemReference} from './src/hunter-traces.ts';
    import {exchangeHunterTraces} from './src/trace-exchange.ts';

    const ref = itemReference().item.find(row => row.id === 'local_library_trace_002');
    assert.equal(ref.collect_qty, 40);
    const game = createLocalGameState();
    const item = {inst_id: 990001, ref_id: ref.id, qty: 40, lock: 0};
    game.items.push(item);
    const request = {item_inst_id: String(item.inst_id), cnt: '1'};
    const before = JSON.stringify(game);
    if (!${enabled}) {
      assert.match(exchangeHunterTraces(request, game, () => assert.fail()).error, /unlocked hunter traces/);
      assert.equal(JSON.stringify(game), before);
    } else {
      assert.throws(() => exchangeHunterTraces(request, game, () => { throw new Error('write fault'); }), /write fault/);
      assert.equal(JSON.stringify(game), before);
      assert.equal(game.items.at(-1), item);
      const {data} = exchangeHunterTraces(request, game, () => {});
      assert.equal(data.card[0].ref_id, '002');
      assert.equal(data.card[0].rank, 2);
      assert.deepEqual(data.consumed_inst_list, [{inst_id: item.inst_id, qty: 40}]);
      assert.equal(item.qty, 0);
      assert.match(exchangeHunterTraces(request, game, () => assert.fail()).error, /Insufficient traces/);
    }
  `], {cwd: repositoryPath(), env, encoding: "utf8", timeout: 30_000});
  assert.equal(child.status, 0, child.stderr);
}

verifyMowgliExchange(false);
verifyMowgliExchange(true);
console.log("Mowgli trace option: default refusal, published threshold, rollback, exact award and exhausted retry passed.");

const market = spawnSync(process.execPath, ["--import", "tsx", "--input-type=module", "--eval", `
  import assert from 'node:assert/strict';
  import {mkdtempSync, mkdirSync, readFileSync, rmSync, rmdirSync, writeFileSync} from 'node:fs';
  import {tmpdir} from 'node:os';
  import {join} from 'node:path';
  import {ServerState} from './src/state.ts';
  import {gameResponse} from './src/game-routes.ts';

  const dir = mkdtempSync(join(tmpdir(), 'blustone-fight-chip-'));
  const file = join(dir, 'state.json');
  const realNow = Date.now;
  let now = 1_800_000_000_000;
  Date.now = () => now;
  try {
    let state = new ServerState('http://localhost', file);
    const auth = state.registerGuest({device_id:'fight-chip-owner'}, {}).ret_data;
    const peerAuth = state.registerGuest({device_id:'fight-chip-peer'}, {}).ret_data;
    const loadGame = credentials => state.gameFor(state.accountFor(credentials, {}));
    let game = loadGame(auth);
    const peer = loadGame(peerAuth);
    const peerBefore = JSON.stringify(peer);
    game.honor = 1500;
    state.persist();

    const request = (route, fields = {}) => gameResponse(state, route, {...auth, ...fields}, {});
    const stock = () => request('/lobby/GetShopInst').ret_data.list[0];
    const buy = current => request('/shop/BuyItem', {
      shop_id: current.shop_id, item_id: current.item_list[0].item_id,
      serial: String(current.item_list[0].serial), price: '75', cnt: '1',
    });
    const first = stock();
    const traceId = first.item_list[0].item_id;
    const marketTrace = server => server.itemReferenceDisplayRows().item.find(row => row.id === traceId);
    assert.equal(marketTrace(state).thumbnail_id, 'C002_THN');
    assert.match(marketTrace(state).desc, /Collect 40/);
    assert.deepEqual(state.itemReferenceDisplayRows().trace.filter(row => row.item_id === traceId),
      [{item_id: traceId, order: 1, type: 2, source_id: first.shop_id, thumb_id: 'C002_TH'}]);
    assert.equal(marketTrace(new ServerState()).thumbnail_id, '');
    const before = JSON.stringify(game);
    const bytes = readFileSync(file);
    const items = game.items;
    mkdirSync(file + '.tmp');
    assert.throws(() => buy(first), {code: 'EISDIR'});
    assert.equal(JSON.stringify(game), before);
    assert.equal(game.items, items);
    assert.deepEqual(readFileSync(file), bytes);
    rmdirSync(file + '.tmp');

    const receipt = buy(first);
    assert.equal(receipt.result_code, 1);
    assert.equal(receipt.ret_data.user.honor.cur, 1425);
    assert.equal(JSON.parse(readFileSync(file, "utf8")).version, 21);
    const award = receipt.ret_data.add_result.item[0];
    assert.equal(award.added, 2);
    assert.equal(buy(first).result_code, 2001);
    assert.equal(JSON.stringify(peer), peerBefore);

    const savedBytes = readFileSync(file);
    process.env.BLUSTONE_LOCAL_FIGHT_CHIP_MARKET = "0";
    const legacyFile = join(dir, 'legacy.json');
    const prePurchase = JSON.parse(bytes);
    const committed = JSON.parse(savedBytes);
    prePurchase.gameStates = committed.gameStates;
    writeFileSync(legacyFile, JSON.stringify(prePurchase));
    const upgraded = new ServerState('http://localhost', legacyFile);
    const upgradedBytes = readFileSync(legacyFile);
    assert.equal(JSON.parse(upgradedBytes).version, 21);
    assert.deepEqual(JSON.parse(upgradedBytes).gameStates, committed.gameStates);
    assert.equal(upgraded.gameFor(upgraded.accountFor(auth, {})).fight_chip_market_serial,
      first.item_list[0].serial);

    const malformedFile = join(dir, 'malformed.json');
    const missingHistory = {...committed, gameStates: JSON.parse(bytes).gameStates};
    writeFileSync(malformedFile, JSON.stringify(missingHistory));
    assert.throws(() => new ServerState('http://localhost', malformedFile), /Schema21 requires/);
    assert.equal(readFileSync(malformedFile, 'utf8'), JSON.stringify(missingHistory));
    state = new ServerState('http://localhost', file);
    assert.deepEqual(request('/lobby/GetShopInst').ret_data.list, []);
    assert.equal(marketTrace(state).thumbnail_id, '');
    assert.equal(state.itemReferenceDisplayRows().trace.some(row => row.item_id === traceId), false);
    assert.deepEqual(readFileSync(file), savedBytes);
    process.env.BLUSTONE_LOCAL_FIGHT_CHIP_MARKET = "1";
    game = loadGame(auth);
    assert.equal(stock().item_list[0].sold_out, true);
    now = first.refresh_datetime * 1000;
    assert.equal(buy(first).result_code, 2001);
    const second = request('/shop/Refresh', {shop_id:first.shop_id}).ret_data;
    assert.equal(second.item_list[0].sold_out, false);
    assert.equal(buy(second).ret_data.add_result.item[0].inst_id, award.inst_id);
    assert.equal(game.honor, 1350);
    assert.deepEqual(game.items.filter(row => row.ref_id === award.ref_id).map(row => row.qty), [4]);

    const redeem = () => request('/shop/PieceExchange', {item_inst_id: String(award.inst_id), cnt: '1'});
    assert.notEqual(redeem().result_code, 1);
    for (let bundles = 2; bundles < 20; bundles++) {
      now = stock().refresh_datetime * 1000;
      const next = buy(stock());
      assert.equal(next.result_code, 1);
      assert.equal(next.ret_data.add_result.item[0].inst_id, award.inst_id);
    }
    assert.equal(game.honor, 0);
    assert.deepEqual(game.items.filter(row => row.ref_id === award.ref_id).map(row => row.qty), [40]);
    const exchange = redeem();
    assert.equal(exchange.result_code, 1);
    assert.equal(exchange.ret_data.card[0].ref_id, '002');
    assert.equal(exchange.ret_data.card[0].rank, 2);
    assert.deepEqual(exchange.ret_data.consumed_inst_list, [{inst_id: award.inst_id, qty: 40}]);
    assert.notEqual(redeem().result_code, 1);

    state = new ServerState('http://localhost', file);
    game = loadGame(auth);
    assert.equal(game.recruited_cards.filter(card => card.ref_id === '002' && card.rank === 2).length, 1);
    assert.equal(game.items.find(row => row.inst_id === award.inst_id).qty, 0);
    const savedPeer = snapshot => snapshot.gameStates.find(([pvid]) => pvid === peerAuth.pvid);
    assert.ok(savedPeer(committed));
    assert.deepEqual(savedPeer(JSON.parse(readFileSync(file, 'utf8'))), savedPeer(committed));
  } finally {
    Date.now = realNow;
    rmSync(dir, {recursive:true});
  }
`], {
  cwd: repositoryPath(),
  env: {
    ...process.env, ...profile.env, BLUSTONE_CARD_REFERENCE_PROFILE: "materials",
    BLUSTONE_TRACE_THRESHOLD_PROFILE: "archive-images-2017-2018",
    BLUSTONE_LOCAL_MOWGLI_TRACE_EXCHANGE: "1", BLUSTONE_LOCAL_FIGHT_CHIP_MARKET: "1",
    BLUSTONE_LOCAL_RIKO_TRACE_EXCHANGE: "0", BLUSTONE_LOCAL_AKASHA_TRACE_EXCHANGE: "0",
  },
  encoding: "utf8",
  timeout: 30_000,
});
assert.equal(market.status, 0, market.stderr);
console.log("Fight Chip Market: failed-save rollback, peer isolation, schema upgrade, restart, 20 rotations and purchase-to-redemption passed.");

for (const balanceMode of ["off", "blustone-2"]) {
const rotation = spawnSync(process.execPath, ["--import", "tsx", "--input-type=module", "--eval", `
  import assert from 'node:assert/strict';
  import {mkdtempSync, rmSync} from 'node:fs';
  import {tmpdir} from 'node:os';
  import {join} from 'node:path';
  import {gameResponse} from './src/game-routes.ts';
  import {ServerState} from './src/state.ts';
  import {ARENA_RIVAL_PVID} from './src/arena.ts';

  const dir = mkdtempSync(join(tmpdir(), 'blustone-market-rotation-'));
  const file = join(dir, 'state.json');
  const realNow = Date.now;
  const day = 86_400_000;
  let now = 20770 * day;
  Date.now = () => now;
  try {
    let state = new ServerState('http://localhost', file);
    const auth = state.registerGuest({device_id: 'market-rotation'}, {}).ret_data;
    const account = () => state.accountFor(auth, {});
    let game = state.gameFor(account());
    assert.equal(game.honor, 0);
    const request = (route, extra = {}) => gameResponse(state, route, {...auth, ...extra}, {});
    assert.equal(request('/arena/Enter').result_code, 1);
    const rival = {target_pvid: ARENA_RIVAL_PVID, is_revenge: 0};
    const start = {...rival, bid: 0, is_friendship: 0};
    const playInfo = {is_win: 1, clear_time: 2, dead_cnt: 0, player_total_hp: 100,
      player_total_hp_max: 100, enemy_total_hp: 0, enemy_total_hp_max: 300,
      atk_max: 181, atk_total: 300, atk_cnt: 2};
    const secondEra = process.env.BLUSTONE_REVIVAL_BALANCE === 'blustone-2';
    const wins = secondEra ? 53 : 45;
    for (let win = 1; win <= wins; win++) {
      assert.equal(request('/arena/BattleStart', start).result_code, 1);
      const result = request('/arena/BattleComplete', {...rival, play_info: JSON.stringify(playInfo)});
      assert.equal(result.result_code, 1);
      assert.equal(result.ret_data.user.honor.cur, win * 10);
      now += day / 24;
    }
    assert.equal(game.honor, wins * 10);
    now = 20778 * day;
    const stock = () => request('/lobby/GetShopInst').ret_data.list[0];
    for (const [id, price, qty] of [['002', 75, 2], ['024', 75, 2], ['008', secondEra ? 375 : 300, secondEra ? 5 : 4]]) {
      const current = stock();
      const offer = current.item_list[0];
      assert.deepEqual([offer.item_id, offer.price, offer.qty], ['local_library_trace_' + id, price, qty]);
      const fields = {shop_id: current.shop_id, item_id: offer.item_id, serial: String(offer.serial),
        price: String(price), cnt: '1'};
      if (id === '008') assert.equal(request('/shop/BuyItem', {...fields, price: secondEra ? '300' : '375'}).result_code, 2001);
      const purchase = request('/shop/BuyItem', fields);
      assert.equal(purchase.result_code, 1);
      assert.equal(purchase.ret_data.add_result.item[0].added, qty);
      assert.equal(request('/shop/BuyItem', fields).result_code, 2001);
      now += day;
    }

    state = new ServerState('http://localhost', file);
    game = state.gameFor(account());
    assert.equal(game.honor, secondEra ? 5 : 0);
    for (const [id, balance, threshold, rank] of [['024', 2, 40, 2], ['008', secondEra ? 5 : 4, 80, 3]]) {
      const stack = game.items.find(item => item.ref_id === 'local_library_trace_' + id);
      assert.equal(stack.qty, balance);
      stack.qty = threshold;
      const exchange = request('/shop/PieceExchange', {item_inst_id: String(stack.inst_id), cnt: '1'});
      assert.equal(exchange.result_code, 1);
      assert.equal(stack.qty, 0);
      assert.deepEqual(exchange.ret_data.card.map(card => [card.ref_id, card.rank]), [[id, rank]]);
    }

    state = new ServerState('http://localhost', file);
    game = state.gameFor(account());
    assert.deepEqual(game.recruited_cards.map(card => [card.ref_id, card.rank]), [['024', 2], ['008', 3]]);
  } finally {
    Date.now = realNow;
    rmSync(dir, {recursive: true});
  }
`], {
  cwd: repositoryPath(),
  env: {
    ...process.env, ...expandedProfile.env, BLUSTONE_REVIVAL_BALANCE: balanceMode, BLUSTONE_CARD_REFERENCE_PROFILE: "materials",
    BLUSTONE_HUNTER_MIN_RANK_PROFILE: "fight-chip-catalogue-birth-rank-projection",
    BLUSTONE_TRACE_THRESHOLD_PROFILE: "archive-images-2017-2018",
    BLUSTONE_LOCAL_MOWGLI_TRACE_EXCHANGE: "1", BLUSTONE_LOCAL_RIKO_TRACE_EXCHANGE: "1",
    BLUSTONE_LOCAL_AKASHA_TRACE_EXCHANGE: "1", BLUSTONE_LOCAL_FIGHT_CHIP_MARKET: "1",
  },
  encoding: "utf8",
  timeout: 30_000,
});
assert.equal(rotation.status, 0, rotation.stderr);
}
console.log("Fight Chip rotation: earned Arena chips, all three quotes, stale price refusal, independent stacks and reloaded Riko/Akasha ownership passed.");
