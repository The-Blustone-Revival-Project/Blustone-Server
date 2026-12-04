import assert from "node:assert/strict";
import {starterReference} from "../src/bootstrap.js";
import {HUNTER_TRACE_ITEMS,libraryNavigationTraceItems} from "../src/hunter-traces.js";
import {marketTraceDefinition} from "../src/market-stock.js";
import {targetedTraceDefinition} from "../src/targeted-search.js";
import {historicalTraceQuantity} from "../src/trace-threshold-evidence.js";
import {ServerState} from "../src/state.js";
import {gameResponse} from "../src/game-routes.js";

const state = new ServerState("http://localhost");
const inventory = state.registerGuest({device_id:"library-reference-only"}, {}).ret_data as {otp:string};
const game = state.gameFor(state.accountFor(inventory, {}));
const before = structuredClone(game);
const {item,trace} = gameResponse(state,"/reference/GetItem",{}).ret_data as ReturnType<ServerState["itemReferenceDisplayRows"]>;
const navigation = libraryNavigationTraceItems();
const ordinary = new Set<string>(HUNTER_TRACE_ITEMS.map(row=>row.cardId));
assert.equal(navigation.length, starterReference.filter(row => !ordinary.has(row.base.id)).length);
assert.equal(new Set(item.map(row=>row.id)).size, item.length);
for (const card of starterReference) {
  const matches = item.filter(row=>row.use_type===3 && row.effect===card.base.id);
  assert.equal(matches.length, 1, "native PostProcess associates one trace item with each Hunter");
  const ref = matches[0];
  const live = marketTraceDefinition(ref.id) ?? targetedTraceDefinition(ref.id);
  assert.equal(ref.collect_qty, live?.collect_qty ?? historicalTraceQuantity(card.base.id) ?? 1);
  if (!live && !ordinary.has(card.base.id)) assert.equal(trace.some(row=>row.item_id===ref.id), false);
  assert.equal(ref.sell_price, 0);
}
for (const role of [1,2,3,4])
  assert.ok(starterReference.some(card=>card.base.role===role && card.base.is_source===0 &&
    item.some(row=>row.use_type===3 && row.effect===card.base.id && row.collect_qty>0)),
  `native Library role ${role} requires a populated list`);
assert.deepEqual(game, before);
console.log("Canonical Library catalog has one positive trace binding per Hunter, all four roles, exact exchange denominators and no reference-read grants.");
