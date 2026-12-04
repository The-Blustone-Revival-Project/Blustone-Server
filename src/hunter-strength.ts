import {starterReference} from "./bootstrap.js";
import {rankUpRows,trainingCurve} from "./training.js";
import type {LocalGameState,LocalCardInstance} from "./game.js";
import {readBalanceTable} from "./economy-data.js";
import {parseHunterEquipment,calculateHunterEquipment} from "./hunter-equipment.js";
import {parseGemInstances,projectGemStats,type GemReference} from "./gem-instances.js";
import {calculateGemSets,parseGemCombinations,GEM_STAT_KEYS,type GemSetStats} from "./gem-combinations.js";
import type {HunterOvercomePolicy} from "./hunter-overcome-reference.js";

const awakened = readBalanceTable<{gym:{awakenedTranscendence:{effectPercent:number[]}}}>("economy-model").gym.awakenedTranscendence;
const emptyStats=()=>Object.fromEntries(GEM_STAT_KEYS.map(k=>[k,0])) as GemSetStats;

function hunterLoadouts(game:LocalGameState, gemRefs:readonly GemReference[], comboRows:readonly unknown[], policy?:HunterOvercomePolicy) {
  const roster=[...game.starter_cards,...game.recruited_cards];
  const gems=parseGemInstances({result_code:1,ret_data:game.owned_gems ?? []},gemRefs,new Set(roster.map(c=>String(c.inst_id))));
  const combos=comboRows.length ? parseGemCombinations({result_code:1,ret_data:comboRows}) : [];
  return (card:LocalCardInstance, ref:(typeof starterReference)[number]) => {
    const gear=emptyStats(),mounted=emptyStats();
    const equipment=ref.equipment.length ? ref.equipment : starterReference.find(r=>r.id===ref.id.split("_")[0])?.equipment ?? [];
    const rows=equipment.length ? parseHunterEquipment(equipment) : [];
    for (const [i,slot] of (["weapon","armor","accessory"] as const).entries()) {
      const grade=Number(card[slot+"_rank"]),lv=Number(card[slot+"_level"]);
      if (!rows.length && grade===1 && lv===1) continue;
      const bonus=calculateHunterEquipment(rows,i as 0|1|2,grade,lv).stats;
      for (const k of GEM_STAT_KEYS) gear[k]+=bonus[k];
    }
    const familyIds:number[]=[];
    for (const gem of gems.filter(g=>g.target_inst_id===String(card.inst_id))) {
      const effect=projectGemStats(gem,gemRefs);
      familyIds.push(effect.familyId);
      for (const k of GEM_STAT_KEYS) mounted[k]+=effect.stats[k];
    }
    const sets=calculateGemSets(familyIds,combos).stats;
    const overcome_cnt=Number(card.overcome_cnt),awk_overcome=Number(card.awk_overcome);
    const regular=policy?.effect.find(row=>row.cnt===overcome_cnt);
    if (overcome_cnt && !regular) throw new RangeError("Hunter transcendence effect unavailable");
    const extra = awk_overcome ? awakened.effectPercent[awk_overcome-1] : 0;
    return {gear,mounted,sets,regular,extra};
  };
}

// The client rounds intermediate arithmetic to single precision before truncating each Hunter.
const f=Math.fround;
const weights=[10,10,15,20,25];

/** Resolve loadouts once per roster. Frozen Blitz cards carry the effective stats in
 * native mode-1 units. Search uses the same card Strength before summing its party. */
export function createHunterProjection(game:LocalGameState, gemRefs:readonly GemReference[], comboRows:readonly unknown[],
    policy?:HunterOvercomePolicy) {
  const loadout=hunterLoadouts(game,gemRefs,comboRows,policy);
  return (card:LocalCardInstance, ref:(typeof starterReference)[number]) => {
    const rank=Number(card.rank);
    const stat=ref.stat.find(row=>row.rank===rank && row.awk_step===Number(card.awk_step));
    const level=trainingCurve(card)?.level;
    if (!stat || !level) throw new RangeError("Missing Hunter progression");
    const {gear,mounted,sets,regular,extra}=loadout(card,ref);
    const bonus=rankUpRows.find(row=>row.rank===rank)?.stat_bonus ?? 0;
    const growth=f(1+f(f(bonus/100)*Number(card.rank_up_cnt)));
    const core=(k:"hp"|"atk"|"def")=>{
      const percent=f(Number(regular?.[`${k}_percent`] ?? 0)+extra);
      const levelStat=Math.trunc(Number(stat[k]))+level*Math.trunc(Number(stat[`${k}_up`]));
      const overcome=f(1+f(percent*f(.01)));
      const base=f(overcome*f(growth*levelStat));
      const withSet=f(base+f(base*f(sets[k])));
      return f(f(withSet+f(mounted[k]))+f(gear[k]));
    };
    const critical=(k:"crt_chance"|"crt_dmg")=>
      f(f(f(f(Number(stat[k]))+f(gear[k]))+f(mounted[k]))+f(sets[k]));
    // Block comes from the aggregated decimal card snapshot. Critical stats use the float getter.
    const aggregate=(k:keyof GemSetStats)=>f(Number(stat[k])+mounted[k]+sets[k]+gear[k]);
    const excess=f(f(f(critical("crt_dmg")-100)*critical("crt_chance"))*f(.01));
    const hp=core("hp"), atk=core("atk"), def=core("def");
    const rankAttack=f((rank*2+8)*atk);
    const attack=f(f(f(100+Math.max(0,excess))*rankAttack)*f(.006));
    const defense=f(f(hp+100)*def);
    const block=f(defense*f(aggregate("block_chance")+100));
    const guard=f(f(block*f(aggregate("block_dec_dmg")+200))*f(2e-7));
    const levels=weights.map((_,i)=>Number(card["skill_"+(i+1)+"_level"]));
    const skills=weights.reduce((sum,w,i)=>sum+w*levels[i],0);
    const statPower=f(Math.sqrt(f(attack*guard)));
    const strength=Math.trunc(Math.max(0,f(f(statPower+skills)-335)));
    if (!Number.isSafeInteger(strength) || strength>0xffffffff) throw new RangeError("Invalid Hunter Strength");
    const stats={hp,atk,def,spd:aggregate("spd"),crt_chance:critical("crt_chance"),crt_dmg:critical("crt_dmg"),
      penetration:aggregate("penetration"),block_chance:aggregate("block_chance"),block_dec_dmg:aggregate("block_dec_dmg"),
      attr_enhance:aggregate("attr_enhance"),attr_resist:aggregate("attr_resist"),hp_regen:aggregate("hp_regen"),
      hp_up:0,atk_up:0,def_up:0} satisfies GemSetStats;
    return {strength,stats,level,levels};
  };
}

export function expeditionPartyStrength(game:LocalGameState, gemRefs:readonly GemReference[], comboRows:readonly unknown[], policy?:HunterOvercomePolicy) {
  const project=createHunterProjection(game,gemRefs,comboRows,policy);
  const roster=[...game.starter_cards,...game.recruited_cards];
  const deck=game.decks.find(row=>row.type===1)?.list.filter(id=>id>0) ?? [];
  const selected=new Set<string>();
  if (!deck.length || deck.length>5) throw new RangeError("Invalid Search party");
  let total=0;
  for (const id of deck) {
    const card=roster.find(row=>row.inst_id===id);
    const ref=starterReference.find(row=>row.id===card?.ref_id);
    if (!card || !ref || ref.base.is_source || selected.has(ref.id)) throw new RangeError("Invalid Search Hunter");
    selected.add(ref.id);
    total=f(total+project(card,ref).strength);
  }
  return Math.trunc(total);
}
