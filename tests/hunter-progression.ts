import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmdirSync, rmSync } from "node:fs";
import path from "node:path";
import { tmpdir } from "node:os";
import { repositoryPath } from "../src/paths.js";

Object.assign(process.env, JSON.parse(readFileSync(repositoryPath("config/game-data.json"), "utf8")).env);
const { cardInstance, starterReference, starterLevels } = await import("../src/bootstrap.js");
const { METRON_CRYSTAL, METRON_FRAGMENT } = await import("../src/hunter-progression.js");
const { addEconomyItem } = await import("../src/economy-inventory.js");
const { expeditionIncome } = await import("../src/expedition-income.js");
const { ServerState } = await import("../src/state.js");
const { mergeCardBook } = await import("../src/game.js");
const { gameResponse } = await import("../src/game-routes.js");

const directory = mkdtempSync(path.join(tmpdir(), "blustone-hunter-progression-"));
try {
  const file = path.join(directory, "state.json");
  const state = new ServerState("http://localhost", file);
  const auth = state.registerGuest({ device_id: "progression-fixture" }, {}).ret_data as { pvid: number; otp: string };
  const peer = state.registerGuest({ device_id: "progression-peer" }, {}).ret_data as typeof auth;
  const peerGame = state.gameFor(state.accountFor(peer, {}));
  const peerBefore = structuredClone(peerGame);
  const bossTest = structuredClone(peerGame);
  const monday = Date.UTC(2026, 10, 30);
  const gained = ["n_01_10", "n_01_10", "n_02_10", "n_03_10", "n_04_10", "n_05_10"]
    .map(stage => expeditionIncome(bossTest, stage, monday));
  assert.equal(gained[0].item.find(item => item.ref_id === METRON_FRAGMENT)?.added, 10);
  assert.equal(gained[3].item.find(item => item.ref_id === "local_sparkling_heart")?.added, 1);
  assert.equal(gained[5].item.find(item => item.ref_id === METRON_CRYSTAL)?.added, 1);
  assert.equal(gained.slice(0, 3).flatMap(result => result.item).filter(item => item.ref_id.endsWith("_heart")).length, 0);
  assert.equal(expeditionIncome(bossTest,"n_01_10",monday + 7 * 86_400_000).item.some(item => item.ref_id.endsWith("_heart")), false);
  const account = state.accountFor(auth, {});
  const game = state.gameFor(account);
  const run = (route: string, data: Record<string, unknown> = {}) =>
    gameResponse(state, route, { pvid: auth.pvid, otp: auth.otp, ...data });
  const fault = (action: () => unknown) => {
    const before = structuredClone(game);
    const bytes = readFileSync(file);
    mkdirSync(file + ".tmp");
    try { assert.throws(action); } finally { rmdirSync(file + ".tmp"); }
    assert.deepEqual(game, before);
    assert.deepEqual(readFileSync(file), bytes);
  };

  const recipes = state.hunterOvercomeReference()!;
  assert.equal(recipes.src.length, 12);
  const grade3 = recipes.src.find(row => row.target_base_rank === 3 && row.overcome_cnt === 1)!;
  assert.deepEqual(grade3, {
    target_base_rank: 3, overcome_cnt: 1, card_required_rank: 3, card_cnt: 1, gold: 9000,
    item_list: [{ ref_id: METRON_CRYSTAL, qty: 9 }, { ref_id: METRON_FRAGMENT, qty: 90 }],
  });
  const captain = game.starter_cards.find(card => card.ref_id === "009")!;
  captain.rank = 5;
  captain.exp = 2900;
  const hunter = cardInstance(game.next_card_inst_id++, "010", 4);
  game.recruited_cards.push(hunter);
  game.card_book = mergeCardBook(game.card_book,[hunter]);
  game.gold = 100_000;
  addEconomyItem(game, METRON_CRYSTAL, 50);
  for (const qty of [22, 140]) {
    const row = addEconomyItem(game, METRON_FRAGMENT, qty);
    if (qty === 22) game.items.find(item => item.inst_id === row.inst_id)!.lock = 1;
  }
  addEconomyItem(game, "local_burning_heart", 3);
  addEconomyItem(game, "local_sparkling_heart", 3);
  const ticket = addEconomyItem(game, "914", 1);
  const fragment = game.items.find(row => row.ref_id === METRON_FRAGMENT && row.lock === 0)!;
  const token = account.webToken;
  const payment = { id: String(fragment.inst_id), sequence: 0, choice: "craft_crystal" };
  assert.throws(() => state.redeemWebExchange("other", payment));
  fault(() => state.redeemWebExchange(token, payment));
  assert.equal(state.redeemWebExchange(token, payment).result_code, 1);
  assert.equal(state.redeemWebExchange(token, payment).result_code, 2001);
  assert.equal(game.gold, 99_000);
  assert.deepEqual(game.items.filter(row => row.ref_id === METRON_FRAGMENT).map(row => row.qty), [22, 110]);
  assert.equal(game.items.find(row => row.ref_id === METRON_CRYSTAL)?.qty, 51);

  const redeem = { id: String(ticket.inst_id), sequence: 1, choice: "transcendence_partner" };
  fault(() => state.redeemWebExchange(token, redeem));
  assert.equal(state.redeemWebExchange(token, redeem).result_code, 1);
  assert.equal(state.redeemWebExchange(token, redeem).result_code, 2001);
  const partner = game.recruited_cards.find(card => card.ref_id === "914")!;
  assert.equal(partner.rank, 4);
  assert.equal(run("/world/SetDeck", {deck_info: JSON.stringify([{type:1,list:[partner.inst_id]}])}).result_code, 2001);
  assert.equal(run("/card_handler/SetLeader", {target_inst_id: partner.inst_id}).result_code, 2001);
  assert.equal(run("/mission/Start", {stage_id:"n_01_01",deck_inst_id_1:partner.inst_id}).result_code, 2001);
  assert.equal(starterReference.find(row => row.id === "914")?.base.is_source, 1);
  assert.equal(game.items.find(row => row.inst_id === ticket.inst_id)?.qty, 0);
  const transcend = { target_inst_id: String(hunter.inst_id), src_inst_id_list: JSON.stringify([partner.inst_id]) };
  assert.equal(run("/gym/Overcome", transcend).result_code, 2001);
  assert.equal(run("/card_handler/ToggleLock", { target_inst_id: partner.inst_id }).result_code, 1);
  addEconomyItem(game, METRON_FRAGMENT, 10);
  fault(() => run("/gym/Overcome", transcend));
  assert.equal(run("/gym/Overcome", transcend).result_code, 1);
  assert.equal(game.recruited_cards.find(card => card.inst_id === hunter.inst_id)?.overcome_cnt, 1);
  assert(!game.recruited_cards.some(card => card.inst_id === partner.inst_id));
  assert.equal(game.gold, 87_000);
  assert.equal(run("/gym/Overcome", transcend).result_code, 2001);

  const awakeReference = state.hunterAwakeningReference();
  assert.equal(awakeReference.base.length, 45);
  assert.equal(starterLevels.card_awk.length, 90);
  const firstAwakening = awakeReference.base.find(row => row.card_ref_id === "009" && row.awk_step === 1)!;
  assert.equal(firstAwakening.res_prefix, "C009");
  assert.equal(firstAwakening.src_list.item_list[1].ref_id, "local_sparkling_heart");
  assert.equal(run("/gym/Awaken", { target_inst_id: String(captain.inst_id), target_step: 2 }).result_code, 2001);
  const awake = { target_inst_id: String(captain.inst_id), target_step: 1 };
  fault(() => run("/gym/Awaken", awake));
  const receipt = run("/gym/Awaken", awake);
  assert.equal(receipt.result_code, 1);
  assert.deepEqual((receipt.ret_data as {card:unknown}).card, {awaken: {inst_id: captain.inst_id, step: 1, exp: 2900}});
  const awakenedCaptain = game.starter_cards.find(card => card.inst_id === captain.inst_id)!;
  assert.equal(awakenedCaptain.awk_step, 1);
  assert.equal(awakenedCaptain.exp, 2900);
  assert.equal(game.gold, 57_000);
  assert.equal(game.items.find(row => row.ref_id === "local_sparkling_heart")?.qty, 0);
  assert.equal(game.items.find(row => row.ref_id === "local_burning_heart")?.qty, 3);
  assert.equal(run("/gym/Awaken", awake).result_code, 2001);

  const ascend = (data: Record<string,unknown>) => run("/gym/AwakenOvercome", data);
  // Buy the normal page-B offer across 24 daily rotations, one purchase per issuance.
  const clock = Date.now;
  const {marketStock} = await import("../src/market-stock.js");
  try {
    for (let day=0;day<24;day++) {
      Date.now=()=>Date.UTC(2026,11,3+day,18);
      const shop=(run("/lobby/GetShopInst").ret_data as ReturnType<typeof marketStock>).list
        .find(row=>row.shop_id==="local_market_rupee")!;
      const lot=shop.item_list.find(row=>row.item_id==="local_my_trace")!;
      assert.deepEqual([lot.price,lot.qty],[1500,3]);
      const buy={shop_id:shop.shop_id,serial:String(lot.serial),item_id:lot.item_id,price:String(lot.price),cnt:"1"};
      assert.equal(run("/shop/BuyItem",buy).result_code,1);
    }
  } finally { Date.now=clock; }
  const myTraces = game.items.find(row=>row.ref_id==="local_my_trace")!;
  assert.equal(myTraces.qty,72);
  assert.equal(game.gold,57000-36000);
  const partners:number[] = [];
  for (let n=0;n<7;n++) {
    const choice={id:String(myTraces.inst_id),sequence:game.economy_counters!.exchange,choice:"009"};
    if (!n) fault(()=>state.redeemWebExchange(token,choice));
    assert.equal(state.redeemWebExchange(token,choice).result_code,1);
    const partner=game.recruited_cards.at(-1)!;
    assert.equal(partner.ref_id,"009");
    assert.equal(partner.rank,1);
    assert.equal(run("/card_handler/ToggleLock",{target_inst_id:partner.inst_id}).result_code,1);
    partners.push(partner.inst_id);
  }
  assert.equal(game.items.find(row=>row.inst_id===myTraces.inst_id)!.qty,2);
  // Seed the six trained partners and funds for the ordinary post-Awakening route.
  for (const id of partners.slice(0,6)) game.recruited_cards.find(card=>card.inst_id===id)!.rank=3;
  game.gold=80000;
  addEconomyItem(game,METRON_CRYSTAL,100);
  addEconomyItem(game,METRON_FRAGMENT,700);
  const captainTier={target_inst_id:String(captain.inst_id),target_cnt:"1",src_inst_id_list:JSON.stringify(partners.slice(6))};
  let used=0;
  for (const count of [1,2,3]) {
    assert.equal(ascend(captainTier).result_code,2001,"Hunter Details requires three ordinary tiers");
    const fields={target_inst_id:captainTier.target_inst_id,src_inst_id_list:JSON.stringify(partners.slice(used,used+count))};
    assert.equal(run("/gym/Overcome",fields).result_code,1);
    used+=count;
    assert.equal(game.starter_cards.find(card=>card.inst_id===captain.inst_id)!.awk_step,1);
  }
  const beforeTier = game.gold;
  for (const invalid of [{...captainTier,target_cnt:"2"},{...captainTier,src_inst_id_list:"null"},
      {...captainTier,item_list:[]},{...captainTier,src_inst_id_list:undefined}])
    assert.equal(ascend(invalid).result_code,2001);
  fault(()=>ascend(captainTier));
  assert.equal(ascend(captainTier).result_code,1);
  assert.equal(game.gold,beforeTier-5000);
  assert.ok(!game.recruited_cards.some(card=>partners.includes(card.inst_id)));
  const leveled = game.starter_cards.find(card=>card.inst_id===captain.inst_id)!;
  assert.deepEqual([leveled.awk_overcome,leveled.awk_step,leveled.overcome_cnt],[1,1,3]);
  assert.equal(ascend(captainTier).result_code,2001);

  // A limited Hunter whose duplicate is outside the permanent pool has a material-only recipe.
  const seasonal = {...cardInstance(game.next_card_inst_id++,"038",5),awk_step:1,overcome_cnt:3,exp:2900};
  game.recruited_cards.push(seasonal);
  game.card_book=mergeCardBook(game.card_book,[seasonal]);
  const seasonalTier={target_inst_id:String(seasonal.inst_id),target_cnt:"1",src_inst_id_list:"null"};
  const crystalBalance=()=>game.items.filter(i=>i.ref_id===METRON_CRYSTAL).reduce((n,i)=>n+i.qty,0);
  const crystalBefore=crystalBalance();
  assert.equal(ascend(seasonalTier).result_code,1);
  assert.equal(crystalBalance(),crystalBefore-15);
  assert.equal(seasonal.awk_overcome,1);
  assert.equal(awakeReference.overcome_src_list.length,awakeReference.base.length);
  assert.equal(new Set(awakeReference.overcome_src_list.map(row=>row.card_ref_id + ":" + row.cnt)).size,45);
  const {hunterSearchTerms} = await import("../src/targeted-search.js");
  for (const row of awakeReference.overcome_src_list) {
    const search = hunterSearchTerms(row.card_ref_id);
    assert.equal(row.src_card_cnt,search || row.card_ref_id === "009" ? 1 : 0);
  }
  const saved = readFileSync(file);
  const loaded = new ServerState("http://localhost", file);
  assert.deepEqual(readFileSync(file), saved);
  assert.deepEqual(JSON.parse(saved.toString()).gameStates.find(([pvid]: [number]) => pvid === peer.pvid)[1], peerBefore);
  const restored = loaded.gameFor(loaded.accountFor(auth, {}));
  assert.deepEqual(restored.starter_cards, game.starter_cards);
  assert.deepEqual(restored.recruited_cards, game.recruited_cards);
  assert.deepEqual(restored.items, game.items);
  assert.equal(restored.gold, game.gold);
} finally {
  rmSync(directory, { recursive: true, force: true });
}
console.log("Hunter progression passed, including the Captain trace exchange, all three ordinary tiers after Awakening, and partner and seasonal Awakened Transcendence bills");
