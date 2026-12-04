import {METRON_FRAGMENT} from "./hunter-progression.js";

export const SPECIAL_CLEAR_GOLD = 10;
export interface SpecialSupplyRow { id: number; stage_id: string; gold: number; claimed: boolean; blitz?:{available:number;fragments:number} }
export interface SpecialSupplyState { next_id: number; rows: SpecialSupplyRow[] }
export const emptySpecialSupply = (): SpecialSupplyState => ({ next_id: 1, rows: [] });
// Original Special Supply IDs are uint64. Ordinary generated IDs occupy the low 32 bits.
export function blitzSupplyId(season:string) {
  if (!/^blitz-\d{4}-\d{2}-\d{2}$/.test(season)) throw new TypeError("Invalid Blitz season");
  const date=new Date(season.slice(6)+"T00:00:00Z");
  if (date.getUTCDay()!==1 || date.toISOString().slice(0,10)!==season.slice(6)) throw new TypeError("Invalid Blitz Monday");
  return 0x100000000+date.getTime()/86400000;
}
function validSupplySource(row:SpecialSupplyRow,nextId:number) {
  if (typeof row.stage_id!=="string") return false;
  if (!row.blitz) return row.blitz===undefined && /^(?:n_\d+_\d+|daily_\d+)$/.test(row.stage_id) && row.id<nextId;
  const id=blitzSupplyId(row.stage_id), start=(id-0x100000000)*86400;
  return row.id===id && Number.isSafeInteger(row.blitz.available) && row.blitz.available>start && row.blitz.available<=start+604800 &&
    Number.isSafeInteger(row.blitz.fragments) && row.blitz.fragments>0 && row.blitz.fragments<=0x7fffffff;
}
export function normalizeSpecialSupply(raw: unknown): SpecialSupplyState {
  if (raw === undefined) return emptySpecialSupply();
  const state = raw as SpecialSupplyState;
  if (!state || !Number.isSafeInteger(state.next_id) || state.next_id < 1 || state.next_id > 0xffffffff || !Array.isArray(state.rows) || state.rows.filter(row=>!row?.blitz).length > 100 ||
      state.rows.some((row) => !row || !Number.isSafeInteger(row.id) || row.id < 1 || !validSupplySource(row,state.next_id) ||
        !Number.isSafeInteger(row.gold) || row.gold <= 0 || row.gold > 0xffffffff || typeof row.claimed !== "boolean") ||
      new Set(state.rows.map((row) => row.id)).size !== state.rows.length ||
      new Set(state.rows.map((row) => row.stage_id)).size !== state.rows.length)
    throw new Error("Malformed Special Supply state");
  return structuredClone(state);
}
export function earnSpecialSupply(state: SpecialSupplyState, stage: string) {
  if (state.rows.some((row) => row.stage_id === stage) || state.rows.filter(row=>!row.blitz).length >= 100 || state.next_id >= 0xffffffff) return;
  state.rows.push({ id: state.next_id++, stage_id: stage, gold: SPECIAL_CLEAR_GOLD, claimed: false });
}
export function specialSupplyIds(raw: unknown): number[] | null {
  if (typeof raw !== "string" || raw.length > 2048) return null;
  try {
    const ids: unknown = JSON.parse(raw);
    return Array.isArray(ids) && ids.length > 0 && ids.length <= 100 &&
      ids.every((id) => Number.isSafeInteger(id) && id > 0) && new Set(ids).size === ids.length ? ids : null;
  } catch { return null; }
}
export function specialSupplyList(state: SpecialSupplyState,now=Date.now()) {
  return state.rows.filter((row) => !row.claimed && (!row.blitz || row.blitz.available<=Math.floor(now/1000))).map((row) => ({ id: row.id,
    // PushList loads npc_id+'_TH'; C001_TH is served Lantern art.
    // Native expire_date==0 displays unlimited (9999 days).
    expire_date: 0, npc_id: "C001", title: row.blitz ? "Weekly Guild Blitz reward" : row.stage_id.startsWith("daily_") ? "Daily Rupee parcel" : `First-clear bonus: ${row.stage_id}`,
    gold: row.gold, ap: 0, bp: 0, honor: 0, free_iap: 0, iap: 0, user_exp: 0, vip_exp: 0,
    is_skin_duplicate: 0, str_id: "", str_param: "", item_list: row.blitz ? JSON.stringify([{id:METRON_FRAGMENT,qty:row.blitz.fragments}]) : [], card_list: [], gem_list: [], skin_list: [] }));
}
