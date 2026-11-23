import { revivalBalanceEnabled } from "./revival-balance.js";

/** Local first-clear policy, not recovered original reward balance.
 * Reference preview and settlement must use the same amount. */
export const LOCAL_CAMPAIGN_FIRST_CLEAR_TEAM_EXP = 30;

// Settled September 2019 Midgard Snowfields results. Treating the sampled
// outcomes as fixed first-clear payouts is an explicit revival choice.
const snowfieldRupees: Record<string, number> = { n_01_01: 56, n_01_02: 54, n_01_03: 54 };
export function campaignFirstClearGold(stageId: string, balanced = revivalBalanceEnabled): number {
  return balanced && Object.hasOwn(snowfieldRupees, stageId) ? snowfieldRupees[stageId] : 10;
}
