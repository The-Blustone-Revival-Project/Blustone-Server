import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import type { LocalCardInstance } from "../src/game.js";
import { repositoryPath } from "../src/paths.js";

const config = JSON.parse(readFileSync(repositoryPath("config/game-data.json"), "utf8"));
Object.assign(process.env, config.env);
const { starterReference, starterStages, starterAreas } = await import("../src/bootstrap.js");
const { balanceOrdinaryHunters } = await import("../src/revival-balance.js");
const { ServerState, isAreaUnlocked, areaAchieveTotal } = await import("../src/state.js");
const { gameResponse } = await import("../src/game-routes.js");
const { trainingCurve } = await import("../src/training.js");
const { expeditionLevelAward, expeditionLevelTerms } = await import("../src/campaign-reward-policy.js");
const levelTerms = expeditionLevelTerms();
for (const [previous,current,fuel,capacity] of [
  [1,4,180,3],[3,5,90,2],[39,40,30,1],[40,41,10,0],[39,41,40,1],[99,100,10,0],[100,100,0,0],
]) assert.deepEqual(expeditionLevelAward(levelTerms,previous,current),{fuel,capacity});


type Row = Record<string, string | number>;
const core = (row: Row, level: number) =>
  ["hp", "atk", "def"].map(field => Number(row[field]) + level * Number(row[field + "_up"]));
const rowFor = (id: string, rank: number) =>
  starterReference.find(card => card.base.id === id)!.stat.find(row => row.rank === rank)!;
// The opening footage has no identified equipment or cardbook bonus. Compare
// the fresh party using the original attack, defense and skill-weight terms.
function openingStrength(card: LocalCardInstance) {
  const rank = Number(card.rank), level = trainingCurve(card)!.level;
  const row = rowFor(card.ref_id,rank);
  const [hp,atk,def] = core(row,level);
  const crit = Math.max(0,(Number(row.crt_dmg)-100)*Number(row.crt_chance)/100);
  const attack = atk*(8+2*rank)*(100+crit)*0.006;
  const defense = (hp+100)*def*(100+Number(row.block_chance))*(200+Number(row.block_dec_dmg))*2e-7;
  const skills = [10,10,15,20,25].reduce((sum,weight,i)=>sum+weight*Number(card[`skill_${i+1}_level`]),0);
  return Math.max(0,Math.trunc(Math.sqrt(attack*defense)+skills-335));
}
assert.equal(starterReference.length, 120);
assert.deepEqual(starterReference.filter(card => card.is_main === 1).map(card => card.id), ["009"]);
assert.equal(starterReference.find(card => card.id === "009")?.base.res_prefix, "C009");
assert.equal(starterReference.find(card => card.id === "001")?.stat[0].rank, 3);
assert.equal(starterReference.find(card => card.id === "001")?.base.name, "Lantern");
assert.deepEqual([1,2,3,4].map(level=>core(rowFor("009",1),level)[0]),[173,175,177,179]);
assert.equal(core(rowFor("032",2),1)[0],298);
assert.equal(core(rowFor("032",2),17)[0],330);
const akasha = rowFor("008", 3);
assert.deepEqual(core(akasha, 1), [543, 362, 372]);
assert.deepEqual([akasha.spd, akasha.crt_chance, akasha.crt_dmg, akasha.hp_regen], ["7", "12", "193", "15"]);
for (const [id, hpReadings] of [["001", [173, 175, 177, 179]], ["004", [156, 157, 158, 159]]] as const) {
  assert.deepEqual([1, 2, 3, 4].map(level => core(rowFor(id, 1), level)[0]), hpReadings);
}
assert.deepEqual(core(rowFor("004", 1), 1), [156, 174, 179]);
assert.deepEqual(core(rowFor("023", 3), 1), [637, 507, 358]);
assert.deepEqual(core(rowFor("001", 1), 1), [173, 154, 113]);
assert.equal(core(rowFor("009", 1), 25)[0], 221); // Recorded full party HP is 222.
assert.equal(core(rowFor("004", 1), 26)[0], 181);
for (const card of starterReference.filter(card => card.base.is_source === 0)) {
  const birth = card.stat[0].rank;
  for (const row of card.stat) {
    if (row.rank < birth) continue;
    if (row.awk_step !== 0) continue;
    for (const field of ["hp", "atk", "def", "hp_up", "atk_up", "def_up"] as const)
      assert.match(row[field], /^[1-9]\d*$/);
    const next = card.stat.find(other => other.rank === row.rank + 1 && other.awk_step === 0);
    if (next) assert.ok(core(row, 30).every((value, i) => value <= core(next, 1)[i]), card.base.id);
  }
}
const custom = {base: {id: "099", role: 1, res_prefix: "C002", is_main: 0}, stat: [{rank: 1, awk_step: 0}]};
assert.strictEqual(balanceOrdinaryHunters([custom])[0], custom);
const awake = {rank: 1, awk_step: 1, hp: "765"};
assert.strictEqual(balanceOrdinaryHunters([{...custom, base: {...custom.base, id: "002"}, stat: [awake]}])[0].stat[0], awake);

const dir = mkdtempSync(path.join(tmpdir(), "blustone-revival-balance-"));
try {
  const file = path.join(dir, "state.json");
  const state = new ServerState("http://localhost", file);
  const auth = state.registerGuest({device_id: "balance-test"}, {}).ret_data as {pvid: number; otp: string};
  const game = state.gameFor(state.accountFor(auth, {}));
  const owner = game.starter_cards[0];
  assert.equal(owner.ref_id, "009");
  assert.equal(owner.rank, 1);
  assert.equal(game.leader_inst_id, owner.inst_id);
  const startGold = game.gold;
  const earlyStages = starterStages.stage.slice(0, 7).map(row => row.id);
  const routedAreas = (gameResponse(state,"/reference/GetArea",auth,{}).ret_data as typeof starterAreas).area;
  const routedStages = gameResponse(state,"/reference/GetStage",auth,{}).ret_data as typeof starterStages.stage;
  assert.equal(routedAreas[0].resource_id,"LOCAL_MAP");
  assert.ok(routedStages.filter(row=>!/^n_/.test(row.id)).every(row=>row.item.length===0));
  const refs = state.itemReferenceDisplayRows();
  assert.equal(refs.item.find(row => row.id === "local_metron_fragment")?.thumbnail_id,"UI_ITM_8");
  assert.deepEqual(routedStages.find(row => row.id === "n_12_05")?.item,["local_metron_fragment","local_gerard_trace"]);
  const gerardSources = refs.trace.filter(row => row.type === 3 && row.item_id === "local_gerard_trace");
  assert.deepEqual(gerardSources.map(row => row.source_id),["n_01_07","n_12_05","n_12_10","n_13_10"]);
  assert.equal(new Set(gerardSources.map(row => row.order)).size,4);
  const {revivalCampaignMaterials} = await import("../src/revival-services.js");
  for (const [index, stage] of routedStages.filter(row => /^n_/.test(row.id)).entries()) {
    const region = Math.floor(index/10)+1;
    const awarded = new Set<string>();
    for (let win=1; win<=30; win++) {
      const attribute = stage.order === 10 ? ([1,2,3] as const)[(region-1)%3] : undefined;
      for (const row of revivalCampaignMaterials({region,stageOrdinal:index+1,familyWins:win,regionWins:win,
        attribute,bossAttributeWins:win})) awarded.add(row.ref_id);
    }
    const links = refs.trace.filter(row=>row.type===3 && row.source_id===stage.id && awarded.has(row.item_id));
    assert.deepEqual(new Set(links.map(row=>row.item_id)),awarded);
    assert.ok(links.every(row=>/^[CM][0-9]{3}_TH$/.test(row.thumb_id)));
    assert.deepEqual(stage.item, links.slice(0, stage.id === "n_12_05" ? 2 : 4).map(row=>row.item_id));
    assert.ok(stage.item.every(id=>refs.item.some(item=>item.id===id && item.thumbnail_id)));
    if ([76,81,86].includes(index+1)) assert.equal(stage.item[0],"local_skill_metal_low");
  }
  assert.deepEqual(routedAreas.slice(1).map(area=>area.title),["Midgard Snowfields","Glacier","Red Rock","Aurora Tundra","Deep Cavern","Wolf's Mouth","Silent Forest","Black Rock Mountain","Emerald Canyon","Crimson Chasm","Flamestone Basin","Non-melting Forest","Crescent Hill","Burned Forest","Blue Wing Valley","Forest of the Wanderers","Hawk Turn Highlands","West Forest Outskirts","Gray Valley"]);
  for (const [index,selector] of ["3","2","4","5","6","7","12","4","2","10","11","12","13","14","15","16","17","18","19"].entries()) {
    const area = routedAreas[index+1];
    const family = ["003","002","004","005","006","001","005","004","002","003","004","005","001","004","002","001","004","001","005"][index];
    assert.equal(area.resource_id,`ST${family}BG`);
    assert.equal(area.stage.length,10);
    for (const link of area.stage) {
      const stage = routedStages.find(row=>row.id===link.stage_id)!;
      assert.deepEqual([stage.title,stage.res_prefix,stage.thumb],[`Area ${index*10+link.serial}`,selector,`STI${family}B`]);
    }
  }
  const { searchStageReference } = await import("../src/search-stage.js");
  assert.equal(searchStageReference().res_prefix, "99");
  assert.equal(searchStageReference().thumb, "ST001");
  assert.equal(searchStageReference().power, 1);
  assert.equal(searchStageReference().enemy_hp_per, 100);
  const {starterStageMonstersByStageId, starterMonsterTable} = await import("../src/bootstrap.js");
  const power = starterStages.stage.slice(0, 8).map(stage => stage.power);
  assert.deepEqual(power, [1, 650, 800, 950, 1140, 1300, 1450, 1614]);
  for (const [index, stageId] of earlyStages.entries()) {
    const encounter = starterStageMonstersByStageId[stageId];
    const actors = encounter.wave_list.flat().map(monster => monster.ref_id);
    if (index === 0 || index === 4) {
      assert.deepEqual(actors, [index === 4 ? "017" : "M001"]);
    } else {
      assert.deepEqual(encounter.wave_list.map(wave => wave.length), [4, 1]);
      assert.deepEqual(encounter.wave_list.flat().map(row => row.group), [0, 0, 0, 0, 1]);
      assert.equal(actors.length, 5);
      assert.equal(encounter.show_thumbnail.length, 3);
      assert.equal(actors.at(-1), encounter.show_thumbnail.at(-1));
      for (const id of [...actors, ...encounter.show_thumbnail]) assert.equal(starterMonsterTable[id]._server, id);
    }
  }
  assert.equal(starterMonsterTable.M001.hp, "100");
  const payouts = [56, 54, 54, 54, 56, 52, 52];
  const dailyBounties = [2000, 0, 3000, 0, 0, 5000, 0];
  assert.deepEqual(starterStages.stage.slice(0, 8).map(stage => stage.gold), [...payouts,155]);
  assert.deepEqual(starterStages.stage.slice(0, 8).map(stage => stage.ap_cost), [6,6,6,6,6,6,6,6]);
  const play_info = JSON.stringify({clear: 1});
  const fuel = game.ap;
  assert.equal(fuel, 60);
  assert.deepEqual(starterStages.stage.slice(0,7).map(stage => stage.group_exp), [100,30,30,40,30,30,40]);
  assert.equal(starterMonsterTable["017"].res_prefix, "C017");
  assert.equal(starterMonsterTable["017"].hp, "2700");
  const first = { ...auth, stage_id: earlyStages[0], deck_inst_id_1: owner.inst_id };
  state.startMission(first, {});
  state.startMission(first, {});
  assert.equal(game.ap, fuel - 6);
  state.completeMission({...first, play_info: JSON.stringify({clear: 0})}, {});
  assert.equal(game.ap, fuel);
  for (const [i, stage_id] of earlyStages.entries()) {
    assert.equal(state.startMission({...first, stage_id}, {}).result_code, 1);
    assert.equal(game.active_battle?.enemy_count, [1, 5, 5, 5, 1, 5, 5][i]);
    const before: {ap:number; cap:number} = {ap: game.ap, cap: game.max_ap};
    const result = state.completeMission({...auth, stage_id, play_info}, {});
    const levelUp = [0,3,6].includes(i);
    assert.equal(game.ap, before.ap + (levelUp ? 60 : 0));
    assert.equal(game.max_ap, before.cap + Number(levelUp));
    const user = (result.ret_data as {user:{ap:unknown,exp:{max_ap:unknown}}}).user;
    assert.deepEqual(user.ap, {prev:before.ap, cur:game.ap});
    assert.deepEqual(user.exp.max_ap, {prev:before.cap, cur:game.max_ap});
    assert.equal((result.ret_data as {reward:{gold:number}}).reward.gold, payouts[i] + dailyBounties[i]);
  }
  assert.equal(game.gold, startGold + 10_378);
  const replay = {...first, stage_id: earlyStages[3]};
  assert.equal(state.startMission(replay, {}).result_code, 1);
  assert.equal(game.ap, fuel - 48 + 180);
  assert.equal((state.completeMission({...replay, play_info}, {}).ret_data as {reward:{gold:number}}).reward.gold, 55);
  assert.equal((state.completeMission({...replay, play_info}, {}).ret_data as {reward:{gold:number}}).reward.gold, 0);
  assert.equal(game.max_ap, 63);
  assert.equal(game.gold, startGold + 10_433);
  const trained = game.starter_cards.find(card => card.inst_id === owner.inst_id)!;
  assert.equal(trained.exp, 700);
  assert.equal(trainingCurve(trained)?.level, 8);
  const row = rowFor(trained.ref_id, Number(trained.rank));
  assert.ok(core(row, 2).every((value, i) => value > core(row, 1)[i]));
  const bytes = readFileSync(file);
  const cold = new ServerState("http://localhost", file);
  assert.deepEqual(gameResponse(cold, "/reference/GetCard", auth, {}).ret_data, starterReference);
  assert.deepEqual(readFileSync(file), bytes);

  // A disposable saved pre-baseline avatar retains its original ref, grade and EXP.
  const legacyPath = path.join(dir, "legacy-avatar.json");
  const legacySave = JSON.parse(bytes.toString());
  const legacyGame = legacySave.gameStates[0][1];
  legacyGame.starter_cards[0].ref_id = "001";
  legacyGame.card_book = legacyGame.card_book.map((entry: { ref_id: string }) =>
    entry.ref_id === "009" ? { ...entry, ref_id: "001" } : entry);
  writeFileSync(legacyPath, JSON.stringify(legacySave));
  const legacyBytes = readFileSync(legacyPath);
  const legacyState = new ServerState("http://localhost", legacyPath);
  const restoredLegacy = legacyState.gameFor(legacyState.accountFor(auth, {}));
  assert.equal(restoredLegacy.starter_cards[0].ref_id, "001");
  assert.equal(restoredLegacy.starter_cards[0].rank, 1);
  assert.equal(restoredLegacy.starter_cards[0].exp, trained.exp);
  assert.equal(restoredLegacy.leader_inst_id, owner.inst_id);
  assert.deepEqual(readFileSync(legacyPath), legacyBytes);

  const second = cold.registerGuest({device_id: "pending-quote"}, {}).ret_data as {pvid: number; otp: string};
  const stage_id = earlyStages[0];
  assert.equal(cold.startMission({...second, stage_id}, {}).result_code, 1);
  const stateUrl = new URL(import.meta.url.endsWith(".ts") ? "../src/state.ts" : "../src/state.js", import.meta.url);
  const input = JSON.stringify({file, second, stage_id, play_info});
  execFileSync(process.execPath, ["--import", "tsx", "--input-type=module", "-e", `
    import assert from "node:assert/strict";
    import {readFileSync} from "node:fs";
    const {ServerState} = await import(process.argv[1]);
    const {file, second, stage_id, play_info} = JSON.parse(readFileSync(0, "utf8"));
    const state = new ServerState("http://localhost", file);
    const result = state.completeMission({...second, stage_id, play_info}, {});
    assert.equal(result.ret_data.reward.gold, 2056);
    assert.equal(Object.values(result.ret_data.card)[0].cur, 100);
    assert.equal(state.completeMission({...second, stage_id, play_info}, {}).ret_data.reward.gold, 0);
    assert.equal(state.startMission({...second, stage_id: "n_01_02"}, {}).result_code, 1);
  `, stateUrl.href], {input});
  // Earn the tutorial through the same routes as a new Android guest.
  let guidedState = new ServerState("http://localhost", file);
  const novice = guidedState.registerGuest({device_id:"lapis-guide"}, {}).ret_data as typeof auth;
  const guide = {stage_id:"n_01_04", cnt:"20", deck_type:"2", is_tuto:"1"};
  const act = (route:string, body:Record<string,unknown>) =>
    gameResponse(guidedState, "/mission/" + route, {...novice,...body}, {});
  const snapshot = () => guidedState.gameFor(guidedState.accountFor(novice, {}));
  const clearGym = (step:number) => gameResponse(guidedState,"/tuto/Clear",{...novice,type:8,step},{});
  assert.equal(clearGym(0).result_code,2001);
  assert.equal(act("Entrust", guide).result_code, 2001);
  const tutorialFlags = (type:number) => {
    const data = guidedState.lobbyEnter(novice,{}).ret_data as {tuto:{type:number;step:number;is_cleared:number}[]};
    return data.tuto.filter(row => row.type === type && row.step <= (type === 2 ? 2 : 1))
      .sort((a,b) => a.step-b.step).map(row => row.is_cleared);
  };
  assert.equal(guidedState.baseInfo().tuto.find(row=>row.type===2 && row.step===2)?.is_cleared,0);
  assert.deepEqual(tutorialFlags(2),[1,0,0]);
  assert.deepEqual(tutorialFlags(8),[0,0]);
  assert.equal(guidedState.clearTutorial({...novice,type:2,step:0},{}).result_code,2001);
  const guideDraw = {cnt:"1",gacha_type:"1",bonus_level:"2",item_inst_id:"0"};
  assert.equal((guidedState.gachaPremium({...novice,...guideDraw},{}).ret_data as {cnt:number}).cnt,0);
  for (const stage_id of earlyStages.slice(0,3)) {
    assert.equal(act("Start",{stage_id}).result_code, 1);
    assert.equal(act("Complete",{stage_id,play_info}).result_code, 1);
  }
  const loss = {stage_id:"n_01_05",play_info:'{"clear":0}'};
  const clearGuide = (step:number) => guidedState.clearTutorial({...novice,type:2,step}, {});
  const request = {...novice,cnt:"1",gacha_type:"1",bonus_level:"2",item_inst_id:"0"};
  const draw = () => guidedState.gachaPremium(request,{}).ret_data as {
    cnt:number;card:{ref_id:string;rank:number;inst_id:number};user:{free_iap_qty:number};
  };
  assert.deepEqual(tutorialFlags(2),[0,0,0]);
  const beforeFunding = snapshot();
  assert.deepEqual(beforeFunding.starter_cards.map(row=>row.ref_id),["009","004"]);
  assert.ok(Number(beforeFunding.starter_cards[0].regdate) < Number(beforeFunding.starter_cards[1].regdate));
  assert.deepEqual(beforeFunding.decks[0].list.slice(0,2),beforeFunding.starter_cards.map(row=>row.inst_id));
  assert.equal(beforeFunding.gacha_free_qty,0);
  assert.equal(beforeFunding.gacha_iap_qty,0);
  assert.equal(beforeFunding.opening_recruit,-1);
  assert.equal(clearGuide(1).result_code,2001);
  const fault = (action:()=>unknown) => {
    const bytes = readFileSync(file);
    mkdirSync(file+".tmp");
    try { assert.throws(action); } finally { rmdirSync(file+".tmp"); }
    assert.deepEqual(readFileSync(file),bytes);
  };
  // A resumed client can request the earned draw without an intervening gift ACK.
  const resumedDraw = () => guidedState.gachaPremium({...auth,...guideDraw},{}).ret_data as ReturnType<typeof draw>;
  const existing = guidedState.gameFor(guidedState.accountFor(auth,{}));
  assert.equal(existing.opening_recruit,-1);
  const previouslyEarnedManda = existing.gacha_free_qty;
  assert.equal(previouslyEarnedManda, 15);
  fault(resumedDraw);
  assert.equal(existing.opening_recruit,-1);
  const combined = resumedDraw();
  assert.equal(combined.card.ref_id,"032");
  assert.equal(existing.gacha_free_qty,previouslyEarnedManda);
  assert.equal(resumedDraw().card.inst_id,combined.card.inst_id);
  assert.equal(guidedState.clearTutorial({...auth,type:2,step:0},{}).result_code,1);
  assert.equal(existing.gacha_free_qty,previouslyEarnedManda);
  fault(()=>clearGuide(0));
  assert.equal(beforeFunding.gacha_free_qty,0);
  assert.equal(clearGuide(0).result_code,1);
  assert.equal(clearGuide(0).result_code,1);
  assert.equal(snapshot().gacha_free_qty,30);
  fault(draw);
  assert.equal(snapshot().opening_recruit,0);
  assert.equal(snapshot().gacha_free_qty,30);
  const firstDraw = draw();
  assert.equal(firstDraw.user.free_iap_qty,0);
  assert.equal(firstDraw.card.ref_id,"032");
  assert.equal(firstDraw.card.rank,2);
  guidedState = new ServerState("http://localhost",file);
  assert.equal(draw().card.inst_id,firstDraw.card.inst_id);
  assert.equal(snapshot().recruited_cards.length,1);
  assert.equal(snapshot().gacha_free_qty,0);
  assert.equal(clearGuide(2).result_code,2001);
  assert.equal(clearGuide(1).result_code,1);
  assert.deepEqual(tutorialFlags(2),[1,1,0]);
  assert.equal(draw().cnt,0);
  const party = () => [...snapshot().starter_cards, ...snapshot().recruited_cards];
  const levels = () => party().map(card => trainingCurve(card)?.level);
  const formation = [{type:1, list:[...party().map(card => card.inst_id), 0]}];
  assert.equal(guidedState.setDeck({...novice, deck_info:JSON.stringify(formation)}, {}).result_code,1);
  const savedGuideGame = () => JSON.parse(readFileSync(file,"utf8")).gameStates.find(([id]:[number])=>id===novice.pvid)[1];
  const beforeGuideFinish = savedGuideGame();
  assert.deepEqual(clearGuide(2).ret_data,{type:2,step:2});
  guidedState = new ServerState("http://localhost",file);
  assert.deepEqual(clearGuide(2).ret_data,{type:2,step:2});
  assert.deepEqual({...savedGuideGame(),tutorial:beforeGuideFinish.tutorial},beforeGuideFinish);
  assert.deepEqual(tutorialFlags(2),[1,1,1]);
  assert.deepEqual(levels(), [4,4,1]);
  assert.deepEqual(party().map(openingStrength),[336,229,816]);
  assert.equal(act("Start", {stage_id:earlyStages[3]}).result_code,1);
  assert.equal(act("Complete", {stage_id:earlyStages[3],play_info}).result_code,1);
  assert.deepEqual(levels(), [5,5,2]);
  assert.deepEqual(party().map(openingStrength),[345,233,826]);
  const beforeLoss = snapshot().ap;
  assert.equal(act("Start",{stage_id:loss.stage_id}).result_code, 1);
  assert.equal(act("Complete",loss).result_code, 1);
  assert.equal(act("Complete",loss).result_code, 1);
  assert.equal(snapshot().ap, beforeLoss);
  assert.equal(snapshot().opening_dispatch, "ready");
  const beforeGuide = structuredClone(snapshot());
  for (const wrong of [{cnt:"1"},{stage_id:"n_01_05"},{is_tuto:0}])
    assert.equal(act("Entrust",{...guide,...wrong}).result_code,2001);
  const started = act("Entrust",guide);
  assert.equal(started.result_code,1);
  const {entrust_id} = started.ret_data as {entrust_id:number};
  assert.ok(entrust_id > 0);
  assert.equal((act("Entrust",guide).ret_data as {entrust_id:number}).entrust_id, entrust_id);
  guidedState = new ServerState("http://localhost",file);
  assert.equal(act("EndEntrust",{entrust_id}).result_code,2001);
  const skip = {entrust_id,serial:"-1",is_tuto:"1",is_iap_pass:"0",use_iap_qty:"19"};
  for (const wrong of [{entrust_id:"1"},{serial:"2"},{is_iap_pass:"1"},{use_iap_qty:"22"},{use_iap_qty:""}])
    assert.equal(act("SkipEntrust",{...skip,...wrong}).ret_data,null);
  assert.equal(act("SkipEntrust",skip).result_code,1);
  assert.equal(act("SkipEntrust",skip).result_code,1);
  guidedState = new ServerState("http://localhost",file);
  const pendingBytes = readFileSync(file);
  mkdirSync(file + ".tmp");
  try {
    assert.throws(() => act("EndEntrust",{entrust_id}));
  } finally {
    rmdirSync(file + ".tmp");
  }
  assert.deepEqual(readFileSync(file),pendingBytes);
  assert.equal(snapshot().opening_dispatch,"ready");
  assert.equal(snapshot().gold,beforeGuide.gold);
  // A pending Dispatch from the earlier release retains its captured common award.
  const legacyJob = JSON.parse(pendingBytes.toString());
  const active = legacyJob.dispatches.find(([pvid]: [number]) => pvid === novice.pvid)[1].active;
  assert.deepEqual(active.guided_scar_exp, {inst_id:firstDraw.card.inst_id,total:1500});
  delete active.guided_scar_exp;
  const pendingLegacyPath = path.join(dir,"pending-guided-legacy.json");
  writeFileSync(pendingLegacyPath,JSON.stringify(legacyJob));
  const priorState = new ServerState("http://localhost",pendingLegacyPath);
  assert.equal(gameResponse(priorState,"/mission/EndEntrust",{...novice,entrust_id},{}).result_code,1);
  assert.equal(priorState.gameFor(priorState.accountFor(novice,{})).recruited_cards[0].exp,2100);
  const firstEnd = act("EndEntrust",{entrust_id});
  assert.equal(firstEnd.result_code,1);
  guidedState = new ServerState("http://localhost",file);
  assert.equal(act("EndEntrust",{entrust_id}).result_code,1);
  const afterGuide = snapshot();
  assert.equal(afterGuide.gold,beforeGuide.gold+1098);
  assert.equal(afterGuide.ap,beforeGuide.ap);
  assert.equal(afterGuide.exp,beforeGuide.exp);
  assert.equal(afterGuide.max_ap,beforeGuide.max_ap);
  assert.equal(afterGuide.gacha_iap_qty,beforeGuide.gacha_iap_qty);
  assert.equal(afterGuide.gacha_free_qty,beforeGuide.gacha_free_qty);
  assert.deepEqual(afterGuide.cleared_stage_ids,earlyStages.slice(0,4));
  const members = beforeGuide.decks.find(row=>row.type===1)!.list;
  for (const card of beforeGuide.starter_cards) {
    const trained = afterGuide.starter_cards.find(row=>row.inst_id===card.inst_id)!;
    assert.equal(trained.exp,Number(card.exp)+(members.includes(card.inst_id)?2000:0));
  }
  assert.equal(act("Entrust",guide).result_code,2001);
  assert.deepEqual(levels(), [25,25,17]);
  assert.deepEqual(party().map(openingStrength),[536,318,970]);
  assert.equal(act("Start",{stage_id:loss.stage_id}).result_code,1);
  assert.equal((act("Complete",{stage_id:loss.stage_id,play_info}).ret_data as {reward:{gold:number}}).reward.gold,56);

  assert.deepEqual(levels(), [26,26,17]);
  for (const [stage_id, afterLevels] of [[earlyStages[5], [26,26,17]], [earlyStages[6], [27,27,18]]] as const) {
    assert.equal(act("Start",{stage_id}).result_code,1);
    assert.equal(act("Complete",{stage_id,play_info}).result_code,1);
    assert.deepEqual(levels(),afterLevels);
  }
  assert.equal(snapshot().ap,198);

  // Use the two native Clear handoffs, then enter the next area with the earned party.
  const beforeGym = structuredClone(snapshot());
  assert.deepEqual(party().map(openingStrength),[556,327,980]);
  const captainId = beforeGym.starter_cards[0].inst_id;
  const otherStarter = beforeGym.starter_cards[1];
  const scar = beforeGym.recruited_cards[0];
  const inventory = () => gameResponse(guidedState,"/lobby/GetCardInven",novice,{}).ret_data as typeof beforeGym.starter_cards;
  const gymRequest = (route:"LevelUp" | "RankUp",source:number,target = captainId) =>
    gameResponse(guidedState,"/gym/"+route,{...novice,is_tuto:"1",target_inst_id:target,source_inst_list:JSON.stringify([source])},{});
  const gymPartner = (step:number) => {
    const reply = clearGym(step);
    assert.equal(reply.result_code,1);
    const {card} = reply.ret_data as {card:typeof beforeGym.starter_cards};
    assert.equal(card.length,1);
    return card[0];
  };
  const restoreFrom = (name:string, data:Buffer) => {
    const save = path.join(dir,name+".json");
    writeFileSync(save,data);
    return new ServerState("http://localhost",save);
  };
  const interrupted = JSON.parse(readFileSync(file,"utf8"));
  const interruptedGame = interrupted.gameStates.find(([id]:[number]) => id === novice.pvid)[1];
  interruptedGame.tutorial.push({type:8,step:0,is_cleared:1});
  const interruptedGym = restoreFrom("interrupted-gym",Buffer.from(JSON.stringify(interrupted)));
  const readResumed = () => gameResponse(interruptedGym,"/lobby/GetCardInven",novice,{}).ret_data as typeof beforeGym.starter_cards;
  const resumedInventory = readResumed();
  assert.deepEqual(resumedInventory.map(card => card.ref_id),["009","004","032","902"]);
  assert.deepEqual(readResumed(),resumedInventory);

  const gymFault = (action:()=>unknown) => {
    const current = snapshot();
    const original = structuredClone(current);
    fault(action);
    assert.deepEqual(current,original);
  };
  assert.equal(clearGym(1).result_code,2001);
  gymFault(()=>clearGym(0));
  const trainer = gymPartner(0);
  assert.deepEqual(tutorialFlags(8),[1,0]);
  const checkTrainer = (card:typeof trainer, ref:string, rank:number) => {
    assert.deepEqual([card.ref_id,card.rank,card.lock,trainingCurve(card)?.level],[ref,rank,0,30]);
    const definition = starterReference.find(row => row.id === ref)!;
    assert.deepEqual([definition.base.res_prefix,definition.base.is_source,definition.base.attr],["C902",1,1]);
    assert.deepEqual(core(definition.stat[0],30),[0,0,0]);
    assert.deepEqual(inventory().at(-1),card);
  };
  checkTrainer(trainer,"902",2);
  const firstGrant = readFileSync(file);
  assert.equal(gymPartner(0).inst_id,trainer.inst_id);
  assert.deepEqual(readFileSync(file),firstGrant);
  assert.equal(clearGym(1).result_code,2001);
  assert.equal(gymRequest("LevelUp",trainer.inst_id,otherStarter.inst_id).result_code,2001);
  assert.equal(gymRequest("LevelUp",scar.inst_id).result_code,2001);
  const paid = restoreFrom("ordinary-gym",firstGrant);
  const ordinary = gameResponse(paid,"/gym/LevelUp",{...novice,is_tuto:0,target_inst_id:captainId,
    source_inst_list:JSON.stringify([trainer.inst_id])},{}).ret_data as {user:{gold:{prev:number;cur:number}}};
  assert.equal(ordinary.user.gold.prev-ordinary.user.gold.cur,200);
  gymFault(()=>gymRequest("LevelUp",trainer.inst_id));
  const raised = gymRequest("LevelUp",trainer.inst_id);
  assert.equal(raised.result_code,1);
  assert.equal(openingStrength(snapshot().starter_cards[0]),586);
  assert.deepEqual((raised.ret_data as {card:unknown}).card,{
    target_inst:{inst_id:captainId,exp:{prev:2600,cur:2900}},removed_inst_list:[{inst_id:trainer.inst_id}]});
  assert.equal(snapshot().gold,beforeGym.gold);
  assert.equal(gymRequest("LevelUp",trainer.inst_id).result_code,2001);
  // Lose the successful Raise reply before its guide callback can POST Clear8/1.
  const lostRaise = restoreFrom("lost-gym-raise-reply",readFileSync(file));
  const recoveredInventory = () => gameResponse(lostRaise,"/lobby/GetCardInven",novice,{}).ret_data as typeof beforeGym.starter_cards;
  const resumedParty = recoveredInventory();
  assert.deepEqual(resumedParty.map(card=>card.ref_id),["009","004","032","901"]);
  assert.deepEqual(recoveredInventory(),resumedParty);
  const recoveredGame = lostRaise.gameFor(lostRaise.accountFor(novice,{}));
  assert.ok(!recoveredGame.tutorial.some(row=>row.type===8 && row.step===1 && row.is_cleared));
  const lastPartner = resumedParty[3].inst_id;
  assert.equal(gameResponse(lostRaise,"/gym/RankUp",{...novice,is_tuto:"1",target_inst_id:captainId,
    source_inst_list:JSON.stringify([lastPartner])},{}).result_code,1);
  assert.deepEqual(recoveredInventory().map(card=>[card.ref_id,card.rank]),[["009",2],["004",1],["032",2]]);
  assert.equal(recoveredGame.gold,beforeGym.gold);
  assert.deepEqual(clearGym(0).ret_data,{type:8,step:0});
  gymFault(()=>clearGym(1));
  const advancementPartner = gymPartner(1);
  checkTrainer(advancementPartner,"901",1);
  assert.notEqual(advancementPartner.inst_id,trainer.inst_id);
  guidedState = new ServerState("http://localhost",file);
  assert.deepEqual(gymPartner(1),advancementPartner);
  assert.deepEqual(tutorialFlags(8),[1,1]);
  assert.equal(gymRequest("RankUp",otherStarter.inst_id).result_code,2001);
  gymFault(()=>gymRequest("RankUp",advancementPartner.inst_id));
  const promoted = gymRequest("RankUp",advancementPartner.inst_id);
  assert.equal(promoted.result_code,1);
  assert.deepEqual((promoted.ret_data as {card:unknown}).card,{
    target_inst:{inst_id:captainId,rank:{prev:1,cur:2},rank_up_cnt:{prev:0,cur:0},exp:{prev:2900,cur:0}},
    removed_inst_list:[advancementPartner.inst_id]});
  guidedState = new ServerState("http://localhost",file);
  const afterGym = snapshot();
  assert.equal(gymRequest("RankUp",advancementPartner.inst_id).result_code,2001);
  assert.deepEqual(clearGym(1).ret_data,{type:8,step:1});
  assert.deepEqual(inventory(),[{...beforeGym.starter_cards[0],rank:2,exp:0},otherStarter,scar]);
  assert.deepEqual(afterGym.decks,beforeGym.decks);
  assert.equal(afterGym.leader_inst_id,captainId);
  assert.equal(afterGym.gold,beforeGym.gold);
  assert.equal(afterGym.ap,beforeGym.ap);
  assert.deepEqual(levels(),[1,27,18]);
  assert.equal(openingStrength(inventory()[0]),799);
  for (const stage_id of ["n_01_08","n_01_09","n_01_10"]) {
    assert.equal(isAreaUnlocked(snapshot(),"n_02"),false);
    const fuelBefore = snapshot().ap;
    assert.equal(act("Start",{stage_id}).result_code,1);
    assert.equal(snapshot().ap,fuelBefore-6);
    assert.equal(act("Complete",{stage_id,play_info}).result_code,1);
  }
  guidedState = new ServerState("http://localhost",file);
  assert.equal(areaAchieveTotal(snapshot(),"n_01"),30);
  assert.equal(isAreaUnlocked(snapshot(),"n_02"),true);
  assert.equal(isAreaUnlocked(snapshot(),"n_03"),false);
  const fullChest = () => guidedState.requireAchieveReward({...novice,area_id:"n_01",target_achieve_cnt:"30"},{});
  const manda = snapshot().gacha_free_qty;
  assert.equal(fullChest().result_code,1);
  assert.equal(snapshot().gacha_free_qty,manda+30);
  fullChest();
  assert.equal(snapshot().gacha_free_qty,manda+30);
  const glacierFuel = snapshot().ap;
  assert.equal(act("Start",{stage_id:"n_02_01"}).result_code,1);
  assert.equal(snapshot().ap,glacierFuel-7);
  // Reload an earlier release's flat level reward on a copy of this same attempt.
  const reserved = JSON.parse(readFileSync(file,"utf8"));
  const pendingGame = reserved.gameStates.find(([pvid]:[number])=>pvid===novice.pvid)[1];
  const terms = pendingGame.active_battle.win_rewards;
  assert.equal(terms.level_terms.middleFuel,30);
  delete terms.level_terms;
  terms.level_up_fuel = 60;
  const legacyFuel = restoreFrom("legacy-level-reward",Buffer.from(JSON.stringify(reserved)));
  const finish = {stage_id:"n_02_01",play_info};
  const oldReply = legacyFuel.completeMission({...novice,...finish},{}).ret_data as {user:{ap:{prev:number;cur:number}}};
  assert.equal(oldReply.user.ap.cur-oldReply.user.ap.prev,60);
  guidedState = new ServerState("http://localhost",file);
  assert.equal(act("Complete",finish).result_code,1);
  assert.equal(snapshot().ap,glacierFuel-7+30);
  assert.equal(snapshot().max_ap,64);
  assert.equal(areaAchieveTotal(snapshot(),"n_02"),3);
  assert.equal(snapshot().starter_cards[0].rank,2);

  const beforeLocked = snapshot().ap;
  assert.equal(act("Start",{stage_id:"n_06_01"}).result_code,2001);
  assert.equal(snapshot().ap,beforeLocked);
  for (const stage of starterStages.stage.slice(11,50)) {
    const area = stage.id.slice(0,-3);
    assert.ok(isAreaUnlocked(snapshot(),area));
    const fuelBefore = snapshot().ap;
    assert.equal(act("Start",{stage_id:stage.id}).result_code,1);
    assert.equal(snapshot().ap,fuelBefore-stage.ap_cost);
    assert.equal(act("Complete",{stage_id:stage.id,play_info}).result_code,1);
    if (stage.order === 10) assert.equal(areaAchieveTotal(snapshot(),area),30);
  }
  const endgame = snapshot();
  assert.equal(endgame.cleared_stage_ids.length,50);
  const finalXP = endgame.exp;
  assert.equal(finalXP,2590);
  assert.equal(endgame.ap,500);
  assert.equal(endgame.max_ap,85);

  // A new UTC day's sixth win funds continued team growth after all first clears.
  const actualNow = Date.now, tomorrow = actualNow()+86_400_000;
  try {
    let campaignTime=tomorrow;
    Date.now = () => campaignTime;
    for (let win=1; win<=7; win++) {
      assert.equal(act("Start",{stage_id:"n_05_10"}).result_code,1);
      if (win===6) {
        guidedState = new ServerState("http://localhost",file);
        fault(()=>act("Complete",{stage_id:"n_05_10",play_info}));
        assert.equal(snapshot().exp,finalXP);
      }
      assert.equal(act("Complete",{stage_id:"n_05_10",play_info}).result_code,1);
      act("Complete",{stage_id:"n_05_10",play_info});
      assert.equal(snapshot().exp,finalXP+(win>=6 ? 50 : 0));
    }
    assert.equal(snapshot().max_ap,86);

    assert.equal(isAreaUnlocked(snapshot(),"n_06"),true);
    assert.equal(act("Start",{stage_id:"n_06_07"}).result_code,2001);
    assert.equal(act("Start",{stage_id:"n_10_10"}).result_code,2001);
    const recoverFuel=()=>{
      campaignTime+=86_400_000;
      assert.equal(gameResponse(guidedState,"/lobby/Enter",novice,{}).result_code,1);
      assert.equal(snapshot().ap,snapshot().max_ap);
    };
    for (const stage of starterStages.stage.slice(50)) {
      const region = Number(stage.id.slice(2,4));
      if (snapshot().ap<stage.ap_cost) {
        assert.equal(act("Start",{stage_id:stage.id}).result_code,2001);
        recoverFuel();
      }
      const before = snapshot().ap;
      assert.equal(stage.character_exp,[175,175,200,200,225,225,225,230,240,250,260,270,320,320][region-6]);
      assert.equal(act("Start",{stage_id:stage.id}).result_code,1);
      assert.equal(snapshot().ap,before-[6,7,8,8,8,9,9,9,10,10,10,10,12,12][region-6]);
      if (stage.id === "n_06_01" || stage.id === "n_10_10" || stage.id === "n_13_10" || stage.id === "n_16_10" || stage.id === "n_19_10") {
        assert.equal(act("Complete",{stage_id:stage.id,play_info:'{"clear":0}'}).result_code,1);
        assert.equal(snapshot().ap,before);
        assert.equal(act("Start",{stage_id:stage.id}).result_code,1);
      }
      assert.equal(act("Complete",{stage_id:stage.id,play_info}).result_code,1);
      guidedState = new ServerState("http://localhost",file);
    }
    assert.equal(snapshot().cleared_stage_ids.length,190);
    if (snapshot().ap<18) recoverFuel();
    const traceStage = {stage_id:"n_12_05",deck_type:"2",cnt:"2",is_tuto:"0"};
    const dropIds = ["local_metron_fragment","local_gerard_trace"];
    const balances = () => dropIds.map(id => snapshot().items.filter(item => item.ref_id===id).reduce((sum,item)=>sum+item.qty,0));
    const beforeDispatch = balances();
    const reserved = act("Entrust",traceStage);
    assert.equal(reserved.result_code,1);
    const job = reserved.ret_data as {entrust_id:unknown; list:{item:string}[]};
    const finishJob = {entrust_id:JSON.stringify(job.entrust_id)};
    assert.deepEqual(job.list.map(row=>JSON.parse(row.item)),[dropIds,dropIds]);
    guidedState = new ServerState("http://localhost",file);
    campaignTime+=301_000;
    // A job reserved at Area 100 before the trace update keeps its original quote.
    const oldSave = JSON.parse(readFileSync(file,"utf8"));
    const pending = oldSave.dispatches.find(([pvid]:[number]) => pvid === novice.pvid)[1].active;
    pending.snapshot.stage_id = "n_10_10";
    assert.throws(()=>restoreFrom("wrong-stage-trace",Buffer.from(JSON.stringify(oldSave))),/Dispatch/);
    delete pending.items_per_run;
    pending.gold = 440;
    for (const row of pending.snapshot.list) {row.item = "[]"; row.gold = 440;}
    const earlier = restoreFrom("old-area100-dispatch",Buffer.from(JSON.stringify(oldSave)));
    const oldSettlement = gameResponse(earlier,"/mission/EndEntrust",{...novice,...finishJob},{});
    assert.equal(oldSettlement.result_code,1);
    const oldAwards = (oldSettlement.ret_data as {result:{item:unknown[]; gold:{prev:number;cur:number}}}).result;
    assert.deepEqual(oldAwards.item,[]);
    assert.equal(oldAwards.gold.cur-oldAwards.gold.prev,880);
    fault(()=>act("EndEntrust",finishJob));
    assert.deepEqual(balances(),beforeDispatch);
    assert.equal(act("EndEntrust",finishJob).result_code,1);
    guidedState = new ServerState("http://localhost",file);
    assert.equal(act("EndEntrust",finishJob).result_code,1);
    assert.deepEqual(balances(),beforeDispatch.map(n=>n+2));

    for (const area of ["n_06","n_07","n_08","n_09","n_10","n_11","n_12","n_13","n_14","n_15","n_16","n_17","n_18","n_19"]) assert.equal(areaAchieveTotal(snapshot(),area),30);

  } finally {Date.now=actualNow;}

  const winner = guidedState.registerGuest({device_id:"first-lapis-win"},{}).ret_data as typeof auth;
  const winAct = (route:string, body:Record<string,unknown>) =>
    gameResponse(guidedState,"/mission/"+route,{...winner,...body},{});
  for (const stage_id of earlyStages.slice(0,5)) {
    assert.equal(winAct("Start",{stage_id}).result_code,1);
    assert.equal(winAct("Complete",{stage_id,play_info}).result_code,1);
    if (stage_id === "n_01_03") {
      assert.equal((guidedState.gachaPremium({...winner,...guideDraw},{}).ret_data as {cnt:number}).cnt,1);
      assert.equal(guidedState.clearTutorial({...winner,type:2,step:1},{}).result_code,1);
    }
  }
  const victoryTraining = winAct("Entrust",guide);
  assert.equal(victoryTraining.result_code,1);
  guidedState = new ServerState("http://localhost",file);
  const loadedWinner = guidedState.gameFor(guidedState.accountFor(winner,{}));
  assert.ok(loadedWinner.cleared_stage_ids.includes("n_01_05"));
  assert.equal(loadedWinner.opening_dispatch,"ready");
  const winningJob = (victoryTraining.ret_data as {entrust_id:number}).entrust_id;
  assert.equal(winAct("SkipEntrust",{...skip,entrust_id:winningJob}).result_code,1);
  assert.equal(winAct("EndEntrust",{entrust_id:winningJob}).result_code,1);
  assert.equal(winAct("Entrust",guide).result_code,2001);

  const priorQuoteSave = JSON.parse(readFileSync(file, "utf8"));
  const priorQuoteGame = priorQuoteSave.gameStates.find(([pvid]: [number]) => pvid === second.pvid)[1];
  const priorQuote = priorQuoteGame.missions.find((mission: {stage_id: string}) => mission.stage_id === "n_01_02");
  assert.equal(priorQuote.reward_gold, 54);
  priorQuote.reward_gold = 10;
  writeFileSync(file, JSON.stringify(priorQuoteSave));
  const resumed = new ServerState("http://localhost", file);
  const legacy = resumed.completeMission({...second, stage_id: "n_01_02", play_info}, {});
  assert.equal((legacy.ret_data as {reward: {gold: number}}).reward.gold, 10);
} finally {
  rmSync(dir, {recursive: true, force: true});
}
console.log("All 190 Expedition settlements and the post-campaign daily team XP passed, including Scar recruitment, Dispatch and the two free Gym lessons with restart and rollback.");
