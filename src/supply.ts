/** AP-only revival Supply. Native shapes/statuses are recovered; its id,
 * quantity and UTC daily schedule are local fixtures, not original balance.
 * Evidence: supply-refresh-contract.md; ghidra-supply-fuel-ui.txt. */
import { emptyLoginBonus, loginBonusInstance, loginBonusReference, type LoginBonusState } from "./login-bonus.js";
export const FIXTURE_FUEL_ID = "local_fuel_0";
export const FIXTURE_FUEL_AP = 20;
export const SECOND_FUEL_ID = "local_fuel_1";
const DAY_MS = 86_400_000;

export function fuelCycle(now: number) {
  if (!Number.isSafeInteger(now) || now < 0) throw new Error("Invalid Supply clock");
  const day = Math.floor(now / DAY_MS);
  const refreshUtc = (day + 1) * DAY_MS / 1000;
  // CSRSyncSupply::Refresh compares the deadline with server time as signed words.
  if (refreshUtc > 0x7fffffff) throw new Error("Supply clock exceeds native deadline capacity");
  return { day, refreshUtc };
}

/** 0=unavailable,1=claimable,2=received in native fuel UI. Future persisted
 * claims remain received after clock rollback; do not reopen a paid cycle. */
export function fuelStatus(lastClaimDay: number, now: number): 1 | 2 {
  return lastClaimDay >= fuelCycle(now).day ? 2 : 1;
}

export function supplyReference() {
  return {
    attend: [], attend_progress: [], attend_newbie: [], login_bonus: loginBonusReference(),
    activity: [FIXTURE_FUEL_ID,SECOND_FUEL_ID].map(id=>({ id, start_time: "00:00", end_time: "23:59",
      ap: FIXTURE_FUEL_AP, gold: 0, group_exp: 0, item_list: [], card_list: [] })),
  };
}

export function supplyActivities(lastClaimDay: number, now: number, counters:Record<string,number> = {}) {
  const {day,refreshUtc} = fuelCycle(now);
  const last = counters.activityTimestamp;
  const ready = last === undefined || now >= last + 6 * 3600_000;
  const received = lastClaimDay === day;
  const nextStatus = !received || !ready || day < lastClaimDay ? 0 : 1;
  const deadline = !ready && last !== undefined ? Math.min(refreshUtc,Math.ceil((last+6*3600_000)/1000)) : refreshUtc;
  return {activity:[{id:FIXTURE_FUEL_ID,status:lastClaimDay>=day ? 2 : Number(ready)},
    {id:SECOND_FUEL_ID,status:counters.secondActivityDay===day ? 2 : nextStatus}],activity_refresh_utc:deadline};
}

/** ParseSupplyInfo's attendance parent is an object, unlike reference arrays.
 * Omit it so the explicit native null guard skips unreconstructed attendance. */
export function supplyInstances(lastClaimDay: number, now: number, bonus: LoginBonusState = emptyLoginBonus(), counters:Record<string,number> = {}) {
  return { ...supplyActivities(lastClaimDay, now,counters),
    login_bonus: loginBonusInstance(bonus) };
}
