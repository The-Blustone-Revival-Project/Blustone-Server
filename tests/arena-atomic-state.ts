import assert from "node:assert/strict";
import {mkdtempSync,readFileSync,mkdirSync,rmdirSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
import {ServerState} from "../src/state.js";
import {gameResponse} from "../src/game-routes.js";
import {RESOURCE_REFRESH_SECONDS} from "../src/game.js";
import {CARD_INSTANCE_LIMIT} from "../src/card-instance-namespace.js";

const directory=mkdtempSync(path.join(tmpdir(),"blustone-arena-atomic-"));
const realNow=Date.now;Date.now=()=>1_800_000_000_000;
try {
  const file=path.join(directory,"state.json");
  const state=new ServerState("http://localhost",file);
  const auth=state.registerGuest({device_id:"arena-atomic-owner"},{}).ret_data as any;
  const peer=state.registerGuest({device_id:"arena-atomic-peer"},{}).ret_data as any;
  assert.equal(state.arenaAction("/arena/Enter",peer,{}).result_code,1);
  const games=(state as any).gameByPvid as Map<number,any>,game=games.get(auth.pvid);
  const highHunterId = CARD_INSTANCE_LIMIT - 1;
  const hunter = game.starter_cards[0];
  const originalHunterId = hunter.inst_id;
  hunter.inst_id = highHunterId;
  if (game.leader_inst_id === originalHunterId) game.leader_inst_id = highHunterId;
  for (const deck of game.decks)
    deck.list = deck.list.map((id: number) => id === originalHunterId ? highHunterId : id);
  game.next_card_inst_id = CARD_INSTANCE_LIMIT;
  (state as any).persist();
  const action=(route:string,extra={})=>gameResponse(state,"/arena/"+route,{...auth,...extra}) as any;
  const start={target_pvid:peer.pvid,bid:0,is_revenge:0,is_friendship:0};
  const metrics={is_win:1,clear_time:10,dead_cnt:0,player_total_hp:100,player_total_hp_max:100,
    enemy_total_hp:0,enemy_total_hp_max:300,atk_max:181,atk_total:300,atk_cnt:2};
  const complete={target_pvid:peer.pvid,is_revenge:0,play_info:JSON.stringify(metrics)};
  const snapshot=()=>({bytes:readFileSync(file),value:structuredClone([...games]),refs:[...games],
    children:[...games].map(([_id,g])=>Object.entries(g)),arena:game.arena,active:game.arena.active,
    last:game.arena.last_result,decks:game.decks,rows:[...game.decks],lists:game.decks.map((d:any)=>d.list)});
  const unchanged=(before:ReturnType<typeof snapshot>)=>{
    assert.deepEqual([...games],before.value);assert.deepEqual(readFileSync(file),before.bytes);
    [...games].forEach(([_id,g],index)=>{
      assert.equal(g,before.refs[index][1]);
      before.children[index].forEach(([key,ref])=>{if(ref!==null&&typeof ref==="object")assert.equal(g[key],ref);});
    });
    assert.equal(game.arena,before.arena);assert.equal(game.arena.active,before.active);
    assert.equal(game.arena.last_result,before.last);assert.equal(game.decks,before.decks);
    game.decks.forEach((row:any,index:number)=>{assert.equal(row,before.rows[index]);assert.equal(row.list,before.lists[index]);});
  };
  const failedWrites=(operation:()=>unknown)=>{
    const before=snapshot();
    mkdirSync(file+".tmp");
    try{assert.throws(operation,/EISDIR|EPERM|EACCES|illegal operation/);}finally{rmdirSync(file+".tmp");}
    unchanged(before);
    const blocked=path.join(directory,"rename-blocked");mkdirSync(blocked);(state as any).stateFile=blocked;
    try{assert.throws(operation,/EISDIR|EPERM|EEXIST|rename/);}finally{(state as any).stateFile=file;rmdirSync(blocked);}
    unchanged(before);
  };
  failedWrites(()=>action("Enter"));
  assert.equal(game.decks.some((d:any)=>d.type===4||d.type===5),false);
  const idle = snapshot();
  assert.equal(action("BattleComplete", complete).result_code, 2001);
  unchanged(idle);
  game.ap_updated_at = Date.now() - 10_000;
  game.bp_updated_at = Date.now() - 20_000;
  (state as any).persist();
  const capped = snapshot();
  assert.notEqual(action("BattleStart", { ...start, bid: 1 }).result_code, 1);
  unchanged(capped);
  // Start may initialize the attack deck without an earlier Enter.
  failedWrites(()=>action("BattleStart",start));
  // A due point must survive a successful retry, but must not appear on a
  // failed persistence attempt or clear the partial interval.
  game.ap = 0;
  game.ap_updated_at = Date.now() - (RESOURCE_REFRESH_SECONDS.ap + 1) * 1000;
  game.bp = 0;
  game.bp_updated_at = Date.now() - 1_923_001;
  const recoveredAnchor = game.bp_updated_at + 1_800_000;
  (state as any).persist();
  failedWrites(() => action("BattleStart", start));
  const write = (state as any).persist;
  let writes = 0;
  (state as any).persist = () => { writes++; write.call(state); };
  const started = action("BattleStart", start);
  (state as any).persist = write;
  assert.equal(writes, 1);
  assert.equal(started.ret_data.user.ap, 1);
  assert.equal(started.result_code, 1);
  assert.equal(game.bp, 0);
  assert.equal(game.bp_updated_at, recoveredAnchor);
  assert.equal(started.ret_data.user.bp_charge_time, 1_800_001_677);
  assert.deepEqual(action("BattleStart", start).ret_data, started.ret_data);
  assert.equal(game.decks.some((d:any)=>d.type===4),true);
  assert.equal(game.decks.some((d:any)=>d.type===5),false);
  const beforeTraining = snapshot();
  const activeTarget = {...auth, target_inst_id: game.arena.active.deck_inst_ids[0]};
  assert.equal((state.trainCard(activeTarget, {}).ret_data as {error: string}).error, "training target is in an active battle");
  assert.equal((state.rankUpCard(activeTarget, {}).ret_data as {error: string}).error, "advancement target is in an active battle");
  unchanged(beforeTraining);
  const startClocks = [game.ap, game.ap_updated_at, game.bp, game.bp_updated_at];
  game.ap_updated_at -= 300_000;
  game.bp_updated_at -= 1_800_000;
  (state as any).persist();
  const due = snapshot();
  mkdirSync(file + ".tmp");
  try {
    assert.equal(action("FindRival").result_code, 1);
  } finally {
    rmdirSync(file + ".tmp");
  }
  unchanged(due);
  failedWrites(()=>action("Enter")); // Preserve the existing attack row/list and due clocks.
  const dueClocks = [game.ap, game.ap_updated_at, game.bp, game.bp_updated_at];
  assert.equal(action("Enter").result_code,1);
  assert.deepEqual([game.ap, game.ap_updated_at, game.bp, game.bp_updated_at], dueClocks);
  const afterEntry = snapshot();
  mkdirSync(file + ".tmp");
  try {
    assert.equal(action("Enter").result_code, 1);
  } finally {
    rmdirSync(file + ".tmp");
  }
  unchanged(afterEntry);
  [game.ap, game.ap_updated_at, game.bp, game.bp_updated_at] = startClocks;
  (state as any).persist();
  const honor=game.honor;
  const attackDeck = game.decks.find((row: {type: number}) => row.type === 4);
  const committedList = attackDeck.list;
  attackDeck.list = [0, 0, 0, 0, 0];
  (state as any).persist();
  const mismatchedDeck = snapshot();
  assert.equal(action("BattleStart", start).result_code, 2001);
  assert.equal(action("BattleComplete", complete).result_code, 2001);
  unchanged(mismatchedDeck);
  const mismatchedRestart = new ServerState("http://localhost", file);
  assert.equal(gameResponse(mismatchedRestart, "/arena/BattleComplete", { ...auth, ...complete }).result_code, 2001);
  unchanged(mismatchedDeck);
  const repair = () => gameResponse(state, "/world/SetDeck", {
    ...auth, deck_info: JSON.stringify([{ type: 4, list: committedList }]),
  }) as any;
  assert.equal(state.setDeck({ ...auth, deck_info: [{ type: 4, list: [game.starter_cards[1].inst_id] }] }, {}).result_code, 2001);
  unchanged(mismatchedDeck);
  failedWrites(repair);
  const repaired = repair();
  assert.equal(repaired.result_code, 1);
  assert.deepEqual(repaired.ret_data.deck.find((row: { type: number }) => row.type === 4), {
    type: 4,
    ...Object.fromEntries(committedList.map((id: number, index: number) => [`inst_id_${index + 1}`, id])),
  });
  const repairedSave = snapshot();
  const repairedRestart = new ServerState("http://localhost", file);
  assert.deepEqual(gameResponse(repairedRestart, "/arena/BattleStart", { ...auth, ...start }).ret_data, started.ret_data);
  unchanged(repairedSave);
  game.ap = 0;
  game.ap_updated_at = Date.now() - 3_600_000;
  game.bp_updated_at = Date.now() - 3_600_000;
  const clocks = () => [game.ap, game.ap_updated_at, game.bp, game.bp_updated_at];
  const beforeCompletionClocks = clocks();
  game.arena.rating_point = 0x7fff_ffff - 9;
  (state as any).persist();
  const ratingAtLimit = snapshot();
  assert.equal(action("BattleComplete", complete).result_code, 2001);
  unchanged(ratingAtLimit);
  game.arena.rating_point = 0x7fff_ffff - 10;
  (state as any).persist();
  failedWrites(()=>action("BattleComplete",complete));
  assert.ok(game.arena.active,"A failed win retains its original retryable attempt");
  assert.equal(game.arena.win,0);assert.equal(game.honor,honor);
  const won=action("BattleComplete",complete);assert.equal(won.result_code,1);
  assert.deepEqual(won.ret_data.card[String(highHunterId)], { prev: hunter.exp, cur: hunter.exp });
  assert.equal(won.ret_data.card[String(originalHunterId)], undefined);
  assert.deepEqual(won.ret_data.user.battle.rating_point, {
    prev: 0x7fff_ffff - 10,
    cur: 0x7fff_ffff,
  });
  assert.equal(game.arena.win,1);assert.equal(game.honor,honor+25);assert.equal(game.arena.active,null);
  assert.deepEqual(clocks(), beforeCompletionClocks);
  const settled=snapshot();
  mkdirSync(file+".tmp");
  try {
    assert.deepEqual(action("BattleComplete", complete), won);
    const unmatched = { ...complete, play_info: JSON.stringify({ ...metrics, clear_time: 11 }) };
    assert.equal(action("BattleComplete", unmatched).result_code, 2001);
  } finally { rmdirSync(file+".tmp"); }
  unchanged(settled);
  game.honor -= 25;
  (state as any).persist();
  const afterSpend = snapshot();
  assert.equal(action("BattleComplete", complete).result_code, 2001);
  const afterSpendRestart = new ServerState("http://localhost", file);
  assert.equal(gameResponse(afterSpendRestart, "/arena/BattleComplete", {...auth, ...complete}).result_code, 2001);
  unchanged(afterSpend);
  game.honor += 25;
  const originalExp = hunter.exp;
  hunter.exp = Number(originalExp) + 1;
  (state as any).persist();
  const afterTraining = snapshot();
  assert.equal(action("BattleComplete", complete).result_code, 2001);
  unchanged(afterTraining);
  hunter.exp = originalExp;
  game.bp = 1;
  game.bp_updated_at = Date.now();
  (state as any).persist();
  assert.equal(action("BattleStart",start).result_code,1);
  const lost={...complete,play_info:JSON.stringify({...metrics,is_win:0,enemy_total_hp:100})};
  game.arena.lose = 0xffff_ffff;
  (state as any).persist();
  const lossesAtLimit = snapshot();
  assert.equal(action("BattleComplete", lost).result_code, 2001);
  unchanged(lossesAtLimit);
  game.arena.lose--;
  (state as any).persist();
  failedWrites(()=>action("BattleComplete",lost));
  assert.equal(action("BattleComplete",lost).result_code,1);
  assert.equal(game.arena.win,1);assert.equal(game.arena.lose,0xffff_ffff);
  assert.equal(game.arena.rating_point,0x7fff_ffff-10);
  assert.equal(game.honor,honor+25);assert.equal(game.bp,0);
  const bytes=readFileSync(file),restart=new ServerState("http://localhost",file);
  assert.deepEqual((restart as any).gameByPvid.get(auth.pvid),game);assert.deepEqual(readFileSync(file),bytes);
  assert.equal(gameResponse(restart,"/arena/BattleComplete",{...auth,...lost}).result_code,1);
  assert.deepEqual(readFileSync(file),bytes);
}finally{Date.now=realNow;rmSync(directory,{recursive:true,force:true});}
console.log("Arena atomic transitions: real write/rename failures restore exact entry decks, Start BP/attempt, win/loss counters, honor and prior receipts; retries/replays/restart and unrelated games preserved.");
