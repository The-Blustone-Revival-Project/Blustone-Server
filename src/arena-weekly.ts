import type {LocalGameState} from "./game.js";
import {addEconomyItem} from "./economy-inventory.js";
import {arenaWeek,planArchivedWeeklyArenaReward} from "./arena.js";
const key=(week:number)=>"arenaWeek:"+week+":";
export function recordRankedMatch(game:LocalGameState,rival:number,now:number,seasonNo:number) {
  const week=arenaWeek(now),prefix=key(week),c=game.economy_counters??={};
  for(const id of Object.keys(c)) if(id.startsWith("arenaWeek:") && Number(id.split(":")[1])<week-1) delete c[id];
  c[prefix+"matches"]=(c[prefix+"matches"]??0)+1;
  c[prefix+"firstRival"]??=rival;
  if(c[prefix+"firstRival"]!==rival)c[prefix+"twoRivals"]=1;
  c[prefix+"rating"]=game.arena.rating_point;
  c[prefix+"league"]=game.arena.league_level;
  c[prefix+"season"]=seasonNo;
  if(c[prefix+"matches"]>=5 && c[prefix+"twoRivals"] && !c[prefix+"ticket"]){
    addEconomyItem(game,"local_bp_coupon",1);
    c[prefix+"ticket"]=1;
  }
}
export function weeklyArenaQuote(pvid:number,peers:{pvid:number;game:LocalGameState}[],now:number,seasonNo:number) {
  const week=arenaWeek(now)-1,prefix=key(week);
  const eligible=peers.filter(({game})=> (game.economy_counters?.[prefix+"matches"]??0)>=5 && game.economy_counters?.[prefix+"twoRivals"])
    .sort((a,b)=>b.game.economy_counters![prefix+"rating"]-a.game.economy_counters![prefix+"rating"] || a.pvid-b.pvid);
  const i=eligible.findIndex(row=>row.pvid===pvid);
  if(i<0)return undefined;
  const c=eligible[i].game.economy_counters!;
  if(c[prefix+"claimed"])return undefined;
  const metadata={ranking:i+1,season_no:c[prefix+"season"]??seasonNo,league_level:c[prefix+"league"],rating_point:c[prefix+"rating"]};
  const factor=i<Math.ceil(eligible.length/4)?2:1;
  const baseline={honor:100*factor,freeManda:15*factor};
  if(eligible.length>=100 && i>=10 && i<180) {
    const {user:{reward}}=planArchivedWeeklyArenaReward(metadata,{honor:0,free_iap:0});
    baseline.honor=reward.honor.cur;baseline.freeManda=reward.free_iap.cur;
  }
  return {metadata,...baseline,claimKey:prefix+"claimed"};
}

export function arenaWeeklyPreview(peers:LocalGameState[], now:number) {
  const prefix=key(arenaWeek(now));
  const eligible=peers.filter(game=>(game.economy_counters?.[prefix+"matches"]??0)>=5 && game.economy_counters?.[prefix+"twoRivals"]).length;
  const rows:{min_ranking:number;max_ranking:number;user_exp:number;gold:number;honor:number;free_iap:number;item_list:never[]}[]=[];
  for(let rank=1;rank<=Math.max(1,eligible);rank++){
    const factor=rank<=Math.max(1,Math.ceil(eligible/4))?2:1;
    let honor=100*factor,manda=15*factor;
    if(eligible>=100 && rank>=11 && rank<=180){
      const {user:{reward}}=planArchivedWeeklyArenaReward({ranking:rank,season_no:1,league_level:1,rating_point:0},{honor:0,free_iap:0});
      honor=reward.honor.cur;manda=reward.free_iap.cur;
    }
    const prior=rows.at(-1);
    if(prior && prior.honor===honor && prior.free_iap===manda)prior.max_ranking=rank;
    else rows.push({min_ranking:rank,max_ranking:rank,user_exp:0,gold:0,honor,free_iap:manda,item_list:[]});
  }
  return rows;
}
