import { deliverSocialCoupon } from "./mail.js";
import { addEconomyItem } from "./economy-inventory.js";
import { regenerateResources, resourceChargeTime, type LocalGameState } from "./game.js";

export const GUILD_FUEL_PER_SUPPORT = 12;
export const GUILD_DONATION_DAILY_CAP = 100_000;
export const GUILD_WEEKLY_CONTRIBUTION = 10_000;
export const GUILD_WEEKLY_RUPEES = 1_000;
export const SOCIAL_WEEKLY_PEERS = 3;
export const GUILD_SUPPORT_MEDAL_PEERS = 3;
export const GUILD_SUPPORT_MEDALS = 30;
const dayMilliseconds = 86_400_000;
const maxWallet = 0xffff_ffff;

function day(now: number) {
  if (!Number.isSafeInteger(now) || now < 0) throw new RangeError("Invalid Guild economy clock");
  return Math.floor(now / dayMilliseconds);
}

export function guildEconomyWeek(now: number) { return Math.floor((day(now) + 3) / 7); }

export function grantGuildFuel(game: LocalGameState, now: number) {
  const projection = { ...game };
  regenerateResources(projection, now, false);
  const ap = projection.ap + GUILD_FUEL_PER_SUPPORT;
  const charge = resourceChargeTime(projection, "ap");
  if (!Number.isSafeInteger(projection.ap) || projection.ap < 0 || ap > maxWallet ||
      !Number.isSafeInteger(charge) || charge < 0 || charge > maxWallet)
    throw new RangeError("Guild Fuel credit exceeds the recipient AP capacity");
  game.ap = ap;
  game.ap_updated_at = projection.ap_updated_at;
}

export function recordGuildDonation(game: LocalGameState, amount: number, now: number) {
  const counters = game.economy_counters ??= {};
  const bucket = Math.max(day(now), counters.guildDonationDay ?? 0);
  const spent = counters.guildDonationDay === bucket ? counters.guildDonationRupees ?? 0 : 0;
  if (!Number.isSafeInteger(amount) || amount < 1 || spent + amount > GUILD_DONATION_DAILY_CAP)
    throw new RangeError("Guild donation UTC-day limit reached");
  counters.guildDonationDay = bucket;
  counters.guildDonationRupees = spent + amount;
}

export function recordGuildContribution(game: LocalGameState, guildId: number, points: number, week: number) {
  if (points === 0) return;
  if (!Number.isSafeInteger(points) || points < 1) throw new RangeError("Invalid earned Guild contribution");
  const counters = game.economy_counters ??= {};
  if ((counters.guildContributionWeek ?? 0) > week) return;
  const prior = counters.guildContributionWeek === week && counters.guildContributionGuild === guildId ?
    counters.guildContributionPoints ?? 0 : 0;
  const total = Math.min(GUILD_WEEKLY_CONTRIBUTION, prior + points);
  counters.guildContributionWeek = week;
  counters.guildContributionGuild = guildId;
  counters.guildContributionPoints = total;
}

export function guildContributorPoints(game: LocalGameState, guildId: number, week: number) {
  const counters = game.economy_counters;
  return counters?.guildContributionGuild === guildId && counters.guildContributionWeek === week ?
    counters.guildContributionPoints ?? 0 : 0;
}

export function markGuildMilestone(game: LocalGameState, week: number) {
  const counters = game.economy_counters ??= {};
  if ((counters.guildMilestoneSettledWeek ?? -1) >= week) return;
  const pendingWeek = counters.guildMilestoneDueWeek;
  // A full wallet can leave more than one earned week deferred. Accumulate
  // only distinct week awards and leave the owner entitled until capacity frees.
  if (pendingWeek === undefined || pendingWeek < week) {
    counters.guildMilestoneDueWeek = week;
    counters.guildMilestonePendingRupees = (counters.guildMilestonePendingRupees ?? 0) + GUILD_WEEKLY_RUPEES;
  }
  settleGuildMilestone(game);
}

export function settleGuildMilestone(game: LocalGameState) {
  const counters = game.economy_counters;
  const amount = counters?.guildMilestonePendingRupees;
  if (!counters || counters.guildMilestoneDueWeek === undefined || !amount ||
      !Number.isSafeInteger(game.gold) || game.gold < 0 || game.gold + amount > maxWallet) return false;
  game.gold += amount;
  counters.guildMilestoneSettledWeek = counters.guildMilestoneDueWeek;
  delete counters.guildMilestoneDueWeek;
  delete counters.guildMilestonePendingRupees;
  return true;
}

function recordWeeklyPeer(game: LocalGameState, peerPvid: number, now: number,
    objective: { prefix: string; distinctPeers: number; guildId?: number }) {
  if (!Number.isSafeInteger(peerPvid) || peerPvid < 1) throw new RangeError("Invalid weekly objective peer");
  const week = guildEconomyWeek(now);
  const weekKey = objective.prefix + "Week", paidKey = objective.prefix + "PaidWeek", guildKey = objective.prefix + "Guild";
  const existing = game.economy_counters;
  if ((existing?.[weekKey] ?? -1) > week || (existing?.[paidKey] ?? -1) >= week) return;
  const counters = game.economy_counters ??= {};
  const keys = Array.from({ length: objective.distinctPeers }, (_, index) => objective.prefix + "Peer" + index);
  if (counters[weekKey] !== week || objective.guildId !== undefined && counters[guildKey] !== objective.guildId) {
    for (const key of keys) delete counters[key];
    counters[weekKey] = week;
    if (objective.guildId !== undefined) counters[guildKey] = objective.guildId;
  }
  if (keys.some(key => counters[key] === peerPvid)) return;
  const slot = keys.find(key => counters[key] === undefined);
  if (!slot) return;
  counters[slot] = peerPvid;
  if (keys.every(key => counters[key] !== undefined)) {
    counters[paidKey] = week;
    return true;
  }
}

/** Only authenticated, committed interactions advance the weekly objective. */
export function recordSocialPeer(game: LocalGameState, peerPvid: number, now: number) {
  if (recordWeeklyPeer(game,peerPvid,now,{prefix:"socialObjective",distinctPeers:SOCIAL_WEEKLY_PEERS}))
    game.mail = deliverSocialCoupon(game.mail,now);
}

/** Authored co-op source. Only the successfully supported request's owner
 * and captured Guild qualify. The paid-week marker follows the donor. */
export function recordGuildSupportMedals(game: LocalGameState, guildId: number, ownerPvid: number, now: number) {
  if (recordWeeklyPeer(game,ownerPvid,now,{prefix:"guildSupportMedals",distinctPeers:GUILD_SUPPORT_MEDAL_PEERS,guildId})) {
    game.items = game.items.map(row => ({ ...row }));
    addEconomyItem(game,"HMEDAL",GUILD_SUPPORT_MEDALS);
  }
}
