/** Native 28-day Login Bonus reference page. The seven-slot revival reward
 * pattern repeats within each page. Eligibility advances on observed UTC
 * visits, and a new page keeps its own native cycle and claim log. */
import { RESOURCE_SHOP_COUPON_IDS } from "./resource-shop.js";

export const LOGIN_BONUS_DAYS = 28;
export const LOGIN_BONUS_GOLD = 100;
// Original RequestLoginReward Gf49624/f49626 captures SRREWARD_INFO VIP delta20.
export const LOGIN_BONUS_VIP_EXP = 20;
export interface LoginBonusState {
  last_visit_day: number;
  eligible: number;
  claimed: number[];
  /** Existing saved calendars without a cycle field are still on page one. */
  cycle?: number;
}
export const emptyLoginBonus = (): LoginBonusState => ({ last_visit_day: -1, eligible: 0, claimed: [] });

export function normalizeLoginBonus(raw: unknown): LoginBonusState {
  if (raw === undefined) return emptyLoginBonus();
  const row = raw as LoginBonusState;
  if (!row || !Number.isSafeInteger(row.last_visit_day) || row.last_visit_day < -1 ||
      !Number.isSafeInteger(row.eligible) || row.eligible < 0 || row.eligible > LOGIN_BONUS_DAYS ||
      !Array.isArray(row.claimed) || new Set(row.claimed).size !== row.claimed.length ||
      row.claimed.some((day) => !Number.isSafeInteger(day) || day < 1 || day > row.eligible) ||
      (row.last_visit_day === -1) !== (row.eligible === 0) ||
      (row.cycle !== undefined && (!Number.isInteger(row.cycle) || row.cycle < 1 ||
        row.cycle > 0xffffffff || (row.cycle > 1 && row.eligible === 0))))
    throw new Error("Malformed login bonus state");
  return structuredClone(row);
}

export function loginBonusAward(target: number) {
  const weekday = (target - 1) % 7 + 1;
  return {
    gold: LOGIN_BONUS_GOLD,
    veteranExp: LOGIN_BONUS_VIP_EXP,
    freeManda: weekday === 7 ? 30 : 5,
    coupon: weekday === 4 ? RESOURCE_SHOP_COUPON_IDS.ap : undefined,
  };
}

export function loginBonusReference() {
  return Array.from({ length: LOGIN_BONUS_DAYS }, (_, index) => {
    const target_cnt = index + 1;
    const reward = loginBonusAward(target_cnt);
    return {
      target_cnt, gold: reward.gold, free_iap: reward.freeManda,
      // ParseLoginBonusRef performs from_json<string> then JSON::parse.
      item_list: JSON.stringify(reward.coupon ? [{ ref_id: reward.coupon, qty: 1 }] : []),
      card_list: "[]",
    };
  });
}

export function observeLoginBonus(state: LoginBonusState, now: number): boolean {
  if (!Number.isSafeInteger(now) || now < 0) throw new Error("Invalid login bonus clock");
  const day = Math.floor(now / 86_400_000);
  if (day <= state.last_visit_day) return false;
  if (state.eligible === LOGIN_BONUS_DAYS && state.cycle === undefined && !state.claimed.includes(LOGIN_BONUS_DAYS)) {
    // A journal from the old one-page service may still have its final
    // reward open. Let that account claim the offer before rotating it.
    state.last_visit_day = day;
    return true;
  }
  if (state.eligible === LOGIN_BONUS_DAYS) {
    const nextCycle = (state.cycle ?? 1) + 1;
    if (nextCycle > 0xffffffff) throw new Error("Login bonus cycle capacity exceeded");
    state.cycle = nextCycle;
    state.eligible = 0;
    state.claimed = [];
  }
  if (state.eligible === 0 && state.cycle === undefined) state.cycle = 1;
  state.last_visit_day = day;
  state.eligible++;
  return true;
}

export const loginBonusInstance = (state: LoginBonusState) => ({
  cur_value: state.eligible, cycle: state.cycle ?? 1, cycle_log: [...state.claimed],
});
