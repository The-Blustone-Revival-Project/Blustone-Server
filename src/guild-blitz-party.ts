import {starterReference} from "./bootstrap.js";
import type {LocalGameState} from "./game.js";
import {createHunterProjection} from "./hunter-strength.js";
import type {GemReference} from "./gem-instances.js";
import type {HunterOvercomePolicy} from "./hunter-overcome-reference.js";
import type {GvgCard} from "./gvg-instance.js";

export function blitzParty(game:LocalGameState, gemRefs:readonly GemReference[], comboRows:readonly unknown[], policy?:HunterOvercomePolicy) {
  const roster=[...game.starter_cards,...game.recruited_cards];
  const project=createHunterProjection(game,gemRefs,comboRows,policy);
  const strongest = new Map<string,GvgCard>();
  for (const card of roster) {
    const ref=starterReference.find(r=>r.id===card.ref_id);
    if (!ref) throw new RangeError("Blitz Hunter reference unavailable");
    if (ref.base.is_source) continue;
    const {strength:cp,stats,level,levels}=project(card,ref);
    const snapshot={...Object.fromEntries(Object.entries(stats).map(([k,v])=>[k,String(v)])),ref_id:ref.id,
      skin_id:String(card.skin_id),skill_level:JSON.stringify(levels),level,rank:Number(card.rank),
      overcome_cnt:Number(card.overcome_cnt),awk_step:Number(card.awk_step),awk_overcome:Number(card.awk_overcome),cp} as GvgCard;
    const prior=strongest.get(ref.id);
    if (!prior || cp>prior.cp) strongest.set(ref.id,snapshot);
  }
  return [...strongest.values()];
}
