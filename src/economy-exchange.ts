import {eventChoices,eventItem,exchangeEventTokens} from "./expedition-event.js";
import { targetedSearchTraceReferences } from "./targeted-search.js";
import { cardInstance } from "./bootstrap.js";
import { hunterCapacity } from "./dorm-expansion.js";
import { canonicalRecruitRank, rollCouponRecruit } from "./hunter-catalogue.js";
import { CARD_INSTANCE_LIMIT } from "./card-instance-namespace.js";
import { hunterRegistrationTime } from "./hunter-registration.js";
import { mergeCardBook, type LocalGameState } from "./game.js";
import { addEconomyItem } from "./economy-inventory.js";
import { readBalanceTable } from "./economy-data.js";
import { CRYSTAL_CRAFT, debitProgressionMaterials, METRON_CRYSTAL, METRON_FRAGMENT, transcendenceTickets } from "./hunter-progression.js";

const {redemptionRows: terms, myTraceExchange} = readBalanceTable<{
  redemptionRows: [string,string,number,string][];
  myTraceExchange: {quantity: number; hunters: {id: string; name: string}[]};
}>("estimated-offers-and-rewards");
const choices = ["metal","shell","flamestone","herb"].map(family => "local_skill_" + family + "_high");
export function exchangeChoices(refId:string) {
  if (refId === eventItem.id) return eventChoices();
  if (refId === "STP1") return targetedSearchTraceReferences().map(trace => ({id:trace.id,label:trace.name}));
  if (refId === METRON_FRAGMENT) return [{id:"craft_crystal",label:"30 Fragments + 1,000 Rupees → 1 Metron Crystal"}];
  if (Object.hasOwn(transcendenceTickets, refId)) {
    const {rank} = transcendenceTickets[refId];
    return [{id:"transcendence_partner",label:`Redeem ★${rank} Transcendence partner`}];
  }
  if (refId === "local_my_trace") return myTraceExchange.hunters.map(({id,name}) =>
    ({id, label: `${myTraceExchange.quantity} My Traces → ${name}`}));
  if (refId === "local_evaluation_request") return [{id:"evaluation",label:"Recruit one 1-star Hunter"}];
  if (refId === "local_special_request") return [{id:"special",label:"Recruit one 3-star Hunter"}];
  if (refId === "GC10") return [{id:"bundle",label:"Recruit 11 Hunters"}];
  const row = terms.find(([id]) => id === refId);
  if (!row) return [];
  const [,kind,count] = row;
  if (kind === "ordinary_single_draw") return [{id:"draw",label:"Recruit one Hunter"}];
  if (kind === "choice_of_high_grade_skill_material") return choices.map((id,i)=>({id,label:["Unusual Metal Piece","Invincible Shell","Scorching Flamestone","Fruit-bearing Herb"][i]}));
  return kind === "metron_crystal" ? [{id:"local_metron_crystal",label:"1 Metron Crystal"}] :
    [{id:"local_toolbox_advanced",label:String(count)+" advanced toolbox"+(count===1?"":"es")}];
}

export function nextHunterIdentity(game:LocalGameState, count:number) {
  if (game.starter_cards.length + game.recruited_cards.length + count > hunterCapacity(game)) throw new Error("Hunter dorm is full");
  const next = Math.max(game.next_card_inst_id,...game.starter_cards.map(x=>x.inst_id+1),...game.recruited_cards.map(x=>x.inst_id+1));
  if (!Number.isSafeInteger(next) || next < 1 || next + count > CARD_INSTANCE_LIMIT) throw new Error("Hunter capacity reached");
  return next;
}

export function grantCouponHunters(game:LocalGameState,count:number,rank?:number,chosen?:string) {
  const next = nextHunterIdentity(game,count);
  const previous = new Set(game.card_book.map(row=>row.ref_id));
  const regdate = hunterRegistrationTime(Date.now());
  const result = Array.from({length:count},(_,i)=>{
    const draw = chosen ? {refId:chosen,rank:canonicalRecruitRank(chosen)!} : rollCouponRecruit(rank === undefined && count === 11 && i === 10 ? (Math.random()<0.95 ? 3 : 4) : rank);
    const instance = {...cardInstance(next+i,draw.refId,draw.rank),regdate};
    const duplicate = previous.has(draw.refId);
    previous.add(draw.refId);
    game.recruited_cards.push(instance);
    return {...instance,index_id:i,is_duplicate:Number(duplicate),reward:{ref_id:draw.refId,qty:1}};
  });
  game.card_book = mergeCardBook(game.card_book,result);
  game.next_card_inst_id = next + count;
  return result;
}

export function exchangeChapterItem(game:LocalGameState, instance:string, choice:string, sequence:number) {
  const matches = game.items.filter(row=>String(row.inst_id)===instance);
  const row = matches[0];
  if (!row || matches.length!==1 || row.lock || !Number.isSafeInteger(row.qty) || row.qty<1 ||
      !exchangeChoices(row.ref_id).some(option=>option.id===choice)) throw new Error("Exchange unavailable");
  if (sequence !== (game.economy_counters?.exchange ?? 0) || !Number.isSafeInteger(sequence+1))
    throw new Error("Exchange has changed. Reopen the page.");
  if (choice === "craft_crystal") {
    if (!Number.isSafeInteger(game.gold) || game.gold < CRYSTAL_CRAFT.gold) throw new Error("Insufficient crafting Rupees");
    const {items} = debitProgressionMaterials(game, [{ref_id:METRON_FRAGMENT,qty:CRYSTAL_CRAFT.fragments}]);
    const planned = {...game, items};
    const reward = addEconomyItem(planned,METRON_CRYSTAL,1).ref_id;
    game.items = planned.items;
    game.next_item_inst_id = planned.next_item_inst_id;
    game.gold -= CRYSTAL_CRAFT.gold;
    game.economy_counters = {...game.economy_counters,exchange:sequence+1};
    return reward;
  }
  if (choice === "transcendence_partner") {
    const next = nextHunterIdentity(game,1);
    const {rank} = transcendenceTickets[row.ref_id];
    const partner = {...cardInstance(next,row.ref_id,rank),regdate:hunterRegistrationTime(Date.now())};
    game.recruited_cards.push(partner);
    game.next_card_inst_id = next + 1;
    row.qty--;
    game.economy_counters = {...game.economy_counters,exchange:sequence+1};
    return row.ref_id;
  }
  if (row.ref_id === eventItem.id) {
    const result=exchangeEventTokens(game,row,choice);
    game.economy_counters={...game.economy_counters,exchange:sequence+1};
    return result;
  }
  const cost = row.ref_id === "local_my_trace" ? myTraceExchange.quantity : 1;
  if (row.qty < cost) throw new Error("Insufficient exchange items");
  const quantity = terms.find(([id])=>id===row.ref_id)?.[2] ?? 1;
  const reward = row.ref_id === "local_my_trace" ? grantCouponHunters(game,1,undefined,choice)[0].ref_id :
    ["draw","special","evaluation","bundle"].includes(choice) ?
      grantCouponHunters(game,choice==="bundle"?11:1,choice==="special"?3:choice==="evaluation"?1:undefined).map(card=>card.ref_id).join(", ") :
      addEconomyItem(game,choice,quantity).ref_id;
  row.qty -= cost;
  game.economy_counters = {...game.economy_counters,exchange:sequence+1};
  return reward;
}
