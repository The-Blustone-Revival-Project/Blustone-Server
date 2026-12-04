import assert from "node:assert/strict";
import { starterReference, starterStages } from "../src/bootstrap.js";
import { HUNTER_TRACE_ITEMS, HUNTER_TRACE_STAGE, itemReference } from "../src/hunter-traces.js";
import { revivalMaterialItemReferences } from "../src/revival-services.js";
import { SEARCH_CAPSULE_ID } from "../src/search-capsules.js";
import { ServerState } from "./legacy-state-fixture.js";
import { gameResponse } from "../src/game-routes.js";

const state = new ServerState("http://localhost");
const auth = state.registerGuest({ device_id: "source-reference" }, {}).ret_data as { otp: string };
const game = state.gameFor(state.accountFor(auth, {}));
const before = structuredClone(game);
const read = () => gameResponse(state, "/reference/GetItem", {}).ret_data as ReturnType<typeof state.itemReferenceDisplayRows>;
const packageNames = process.env.BLUSTONE_PACKAGE_NAMES;
try {
  const lookup = (id:string): {thumbnail_id:string} => read().item.find(row => row.id === id)!;
  process.env.BLUSTONE_PACKAGE_NAMES = "UI_ITEM.jet,C006_Q.jet,C002_Q.jet";
  assert.equal(lookup("local_sylvester_trace").thumbnail_id, "C006_THN");
  assert.equal(lookup("local_library_trace_002").thumbnail_id, "C002_THN");
  process.env.BLUSTONE_PACKAGE_NAMES += ",UI_ITEM_CHA.jet";
  assert.equal(lookup("local_sylvester_trace").thumbnail_id, "IT_CHA_006");
  assert.equal(lookup("local_library_trace_002").thumbnail_id, "IT_CHA_002");
  lookup("local_sylvester_trace").thumbnail_id = "";
  assert.equal(lookup("local_sylvester_trace").thumbnail_id, "IT_CHA_006");
} finally {
  if (packageNames === undefined) delete process.env.BLUSTONE_PACKAGE_NAMES;
  else process.env.BLUSTONE_PACKAGE_NAMES = packageNames;
}
const reference=read();
assert.deepEqual(game,before);
assert.ok(reference.global_item.some(row=>row.item_id==="local_ap"));
for(const [id,art] of [["RP1","IT_CO"],["VIP1","ICON_VE"]]){
  const rows=reference.item.filter(row=>row.id===id);
  assert.equal(rows.length,1);
  assert.deepEqual([rows[0].thumbnail_id,rows[0].use_type,rows[0].effect,rows[0].sell_price,rows[0].collect_qty],[art,0,"",0,0]);
  assert.equal(reference.trace.some(row=>row.item_id===id),false);
  assert.equal(game.items.some(row=>row.ref_id===id),false);
}
const veteranDisplay:{thumbnail_id:string}=reference.item.find(row=>row.id==="VIP1")!;
veteranDisplay.thumbnail_id="caller-only";
assert.equal(itemReference().item.find(row=>row.id==="VIP1")!.thumbnail_id,"ICON_VE");
for (const item of HUNTER_TRACE_ITEMS) {
  const row=reference.item.find(row=>row.id===item.id)!;
  assert.deepEqual([row.use_type,row.effect,row.collect_qty],[3,item.cardId,item.collect_qty]);
  const card=starterReference.find(row=>row.base.id===item.cardId)!;
  assert.equal(Math.min(...card.stat.map(row=>row.rank)),item.rank);
}
const stageExists=starterStages.stage.some(stage=>stage.id===HUNTER_TRACE_STAGE);
const materials = new Set(revivalMaterialItemReferences().map(row=>row.id));
const campaign=reference.trace.filter(row=>row.type===3 && !materials.has(row.item_id));
assert.equal(campaign.filter(row=>row.item_id===SEARCH_CAPSULE_ID).length,stageExists?1:0);
const regionalSources: Record<string,string[]> = {
  local_library_trace_013: ["n_10_10","n_11_10"],
  local_gerard_trace: ["n_12_05","n_12_10","n_13_10"],
  local_library_trace_015: ["n_14_10","n_15_10"],
  local_library_trace_032: ["n_16_10","n_17_10"],
  local_library_trace_030: ["n_18_10","n_19_10"],
  local_metron_fragment: ["n_12_05"],
};
for (const [id, sources] of Object.entries(regionalSources)) {
  const rows = campaign.filter(row => row.item_id===id && row.source_id!==HUNTER_TRACE_STAGE);
  assert.deepEqual(rows.map(row=>row.source_id),sources.filter(source=>starterStages.stage.some(stage=>stage.id===source)));
}
for(const row of reference.trace){
  assert.deepEqual(Object.keys(row).sort(),["item_id","order","source_id","thumb_id","type"]);
  assert.ok(reference.item.some(item=>item.id===row.item_id));
  if(row.type===3) {
    assert.ok(starterStages.stage.some(stage=>stage.id===row.source_id));
    if (!materials.has(row.item_id) && row.source_id!==HUNTER_TRACE_STAGE) assert.ok(regionalSources[row.item_id]?.includes(row.source_id));
  }
}
assert.ok(!campaign.some(row=>row.source_id==="n_01_08"));
console.log("Hunter Trace references use dedicated served art, preserve ordinary thresholds, provide capsule source details and leave inventory unchanged.");
