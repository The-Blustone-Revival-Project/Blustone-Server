import assert from "node:assert/strict";
import { addEconomyItem } from "../src/economy-inventory.js";
import { createLocalGameState } from "../src/game.js";
import { marketItemReferences, marketReference, marketStock, transactMarket } from "../src/market-stock.js";
import { planResourcePurchase } from "../src/resource-purchase.js";

const morning = Date.UTC(2026, 11, 3, 8);
const afternoon = Date.UTC(2026, 11, 3, 18);
const game = createLocalGameState();
game.gold = 100_000;
game.honor = 1_000;
game.gacha_free_qty = 6;
game.gacha_iap_qty = 100;
const shopId = (tab: string) => "local_market_" + tab;
function list(tab: string, now: number) {
  return marketStock(game, now).list.find(row => row.shop_id === shopId(tab))!;
}
function offer(tab: string, id: string, now: number) {
  return list(tab, now).item_list.find(row => row.item_id === id)!;
}
function buy(tab: string, id: string, now: number, prior = offer(tab, id, now)) {
  return transactMarket("/shop/BuyItem", { shop_id: shopId(tab), item_id: id,
    serial: String(prior.serial), price: String(prior.price), cnt: "1" }, game, now);
}

assert.deepEqual(marketReference().list.map(row => row.type), [1, 2, 3, 7, 5, 8]);
assert.equal(marketReference().reset_price.length, 2);
assert.ok(marketItemReferences().some(row => row.id === "local_skill_metal_low" && !row.sell_price));
assert.equal(marketItemReferences().some(row => row.id === "901"), false, "Trainer IDs stay in the Hunter namespace");

const first = offer("rupee", "AIRSHIP_TICKET", morning);
assert.equal(first.qty, 6);
assert.ok(buy("rupee", "AIRSHIP_TICKET", morning));
assert.equal(game.gold, 90_000);
assert.ok(offer("rupee", "AIRSHIP_TICKET", morning).sold_out);
const afterFirst = structuredClone(game);
assert.equal(buy("rupee", "AIRSHIP_TICKET", morning, first), undefined);
assert.deepEqual(game, afterFirst);
assert.ok(buy("manda", "AIRSHIP_TICKET", morning));
assert.deepEqual([game.gacha_free_qty, game.gacha_iap_qty], [0, 94]);
assert.equal(game.items.find(row => row.ref_id === "AIRSHIP_TICKET")?.qty, 12);
assert.ok(offer("manda", "AIRSHIP_TICKET", morning).sold_out);

const refresh = transactMarket("/shop/Reset", { shop_id: shopId("rupee"), price: "5" }, game, morning);
assert.ok(refresh);
assert.equal(game.gacha_iap_qty, 89);
assert.equal(list("rupee", morning).refresh_datetime, afternoon / 1000 - 6 * 3600);
assert.ok(offer("rupee", "local_ap", morning));
assert.equal(list("fight_chips", morning).reset_cnt, 1);
assert.equal(transactMarket("/shop/Reset", { shop_id: shopId("fight_chips"), price: "5" }, game, morning), undefined);
assert.equal(list("mirage", morning).reset_cnt, 1);

const capsuleDay = structuredClone(game);
const nextDate = morning + 86_400_000;
assert.ok(buy("manda", "AIRSHIP_TICKET", nextDate));
assert.ok(offer("manda", "AIRSHIP_TICKET", morning).sold_out, "Rollback cannot reopen a prior daily cap");
Object.assign(game, capsuleDay);

game.fuel_shop = { day: Math.floor(afternoon / 86_400_000), gold: 2, manda: 0 };
const beforeAp = game.ap;
assert.ok(buy("rupee", "local_ap", afternoon));
assert.equal(game.ap, beforeAp + 60);
assert.equal(game.fuel_shop.gold, 3);
assert.throws(() => planResourcePurchase({target_ref_id:"local_ap",price_type:2,item_inst_id:0,qty:1}, game,
  {mode:"archive-2018-base-only",apDailyLimit:3,bpDailyLimit:3}, afternoon), /Shared resource purchase limit/);

assert.ok(buy("fight_chips", "local_library_trace_002", afternoon));
assert.equal(game.honor, 850);
for (const [tab, id, fund, spent] of [
  ["mirage","EM02",1_000,500], ["secret","LCOIN",20,5], ["medal","HMEDAL",100,20],
] as const) {
  addEconomyItem(game,id,fund);
  const originalQuote = offer(tab,"local_metron_crystal",afternoon);
  assert.ok(buy(tab,"local_metron_crystal",afternoon));
  assert.equal(game.items.find(row => row.ref_id === id)?.qty, fund-spent);
  const beforeReplay = structuredClone(game);
  assert.equal(buy(tab,"local_metron_crystal",afternoon,originalQuote), undefined);
  assert.deepEqual(game,beforeReplay);
}
assert.equal(game.items.find(row => row.ref_id === "local_metron_crystal")?.qty, 3);
const trainer = offer("secret", "903", afternoon);
assert.equal(trainer.product_type, 1);
assert.ok(buy("secret", "903", afternoon, trainer));
assert.equal(game.recruited_cards.at(-1)?.ref_id, "903");
assert.equal(game.recruited_cards.at(-1)?.rank, 3);
assert.equal(game.items.find(row => row.ref_id === "LCOIN")?.qty, 11);
game.gacha_free_qty = 1;
game.gacha_iap_qty = 1_000;
assert.equal(buy("manda","914",afternoon), undefined, "The ticket requires 300 Free Manda");
game.gacha_free_qty = 300;
assert.ok(buy("manda","914",afternoon));
assert.deepEqual([game.gacha_free_qty,game.gacha_iap_qty],[0,1_000]);
console.log("Market stock, grants, currency, replay, rotation, and shared caps pass");
