import { planSearchDispatch } from "./search-dispatch.js";
import { expeditionPartyStrength } from "./hunter-strength.js";
import {blitzSideResult,blitzAward,blitzResultView} from "./guild-blitz-result.js";
import type {BlitzParticipant} from "./guild-blitz-field.js";
import {planBlitzCombat} from "./guild-blitz-combat.js";
import {blitzCalendar,blitzInstance,blitzMatch,blitzOpponents,blitzReference,validateBlitzEntry} from "./guild-blitz.js";
import {blitzCampId,blitzSlot,blitzSlotOwner,blitzCampCapacity,blitzGuildSummary,blitzCampList,blitzCampLog,
  blitzDefensePoints,reserveBlitzSlot,deployBlitzTeam,blitzOrders,blitzOrderRows,updateBlitzOrder} from "./guild-blitz-field.js";
import {blitzParty} from "./guild-blitz-party.js";
import {gvgPhaseAt} from "./gvg-phase.js";
import {normalizeGuildFuelLedger,reconcileGuildFuelMembership,planGuildFuelCreate,planGuildFuelSupport,planGuildFuelRelay,guildFuelRows,guildFuelWireMessage,
  type GuildFuelLedger,type GuildFuelEvent} from "./guild-fuel-ledger.js";
import { grantGuildFuel, guildEconomyWeek, guildContributorPoints, GUILD_WEEKLY_CONTRIBUTION, markGuildMilestone,
  recordGuildContribution, recordGuildDonation, recordGuildSupportMedals, recordSocialPeer, settleGuildMilestone } from "./guild-economy.js";
import {planSequentialDispatchSkip,replayDispatchRowSkips,projectSequentialFinish} from "./dispatch-row-skips.js";
import {configuredGemPolish,normalizeGemPolish,sameGemPolishPolicy,validateGemPolishHistory,planGemPolish,polishIdentity,type GemPolishJournal} from "./gem-polish.js";
import {globalArenaPage} from "./arena-global-rankings.js";
import {configuredMirageReentry,createMirageSeries,adoptTerminalMirageSeries,normalizeMirageSeries,proposeMirageReentry,consumeMirageReentry,mirageReentryBeginTime,type MirageReentryPolicy,type MirageSeries} from "./mirage-reentry.js";
import {planMirageRevive} from "./mirage-revive.js";
import {validatedMiragePolicy,createMirageRun,normalizeMirageRun,advanceMirageReward,abandonMirageRun,type MiragePolicy,type MirageRun} from "./mirage-run.js";
import {mirageRuntimeContext} from "./mirage-runtime-context.js";
import {mirageCacheWire,parseMirageCache,requireMirageReferenceCache} from "./mirage-cache.js";
import {planMirageRegisterDeck,mirageRegisterDeckWire} from "./mirage-register.js";
import {planMirageEnd,parseMirageEnd} from "./mirage-end.js";
import {configuredHunterOvercome,hunterOvercomeWire,hunterOvercomeItems,hunterOvercomeFingerprint,type HunterOvercomePolicy} from "./hunter-overcome-reference.js";
import {planHunterOvercome} from "./hunter-overcome.js";
import { boutiqueExchangeRows, boutiqueInstances, boutiqueItemReference, boutiqueReference, buyCostumeWithTickets, drawCostumes, equipCostume, markCostumeSeen } from "./boutique.js";
import { METRON_FRAGMENT,awakeningReference, ordinaryTranscendenceCandidate, planAwakening, planAwakenedTranscendence, transcendenceTickets } from "./hunter-progression.js";
import {DORM_SHOP_ID,configuredDormExpansion,hunterCapacity,dormExpansionReferences,dormPurchaseInventory,planDormExpansion,type DormExpansionPolicy} from "./dorm-expansion.js";
import {HUNTER_MIN_RANK_PROFILE} from "./hunter-minimum-rank.js";
import {hunterRegistrationTime} from "./hunter-registration.js";
import {quickAdvancementMode,quickAdvancementReferences,planQuickAdvancement} from "./quick-advancement.js";
import {friendlyTargetPvid,friendlyBattleRival,friendlyBattleAttackReady,ownedDefenseRival} from "./friendly-battle.js";
import crypto from "node:crypto";
import { guildLobby,type GuildRecord } from "./guild-lobby.js";
import { establishedGuildRecords } from "./guild-records.js";
import {parseGuildInfoQuery} from "./guild-info-query.js";
import {guildDetailRows} from "./guild-detail-rows.js";
import {parseGuildUserQuery,guildUserRows} from "./guild-user-query.js";
import {parseGuildDiscoveryRequest,guildDiscoveryRows} from "./guild-discovery.js";
import {guildRankingRows} from "./guild-ranking.js";
import {guildActionPrices,type GuildActionPrice} from "./guild-prices.js";
import {planLocalGuildFound} from "./guild-local-found.js";
import {planLocalGuildUpdate} from "./guild-local-update.js";
import {planLocalGuildDonate} from "./guild-local-donate.js";
import {nativeGuildSaleValue} from "./equipment-fee.js";
import {parseExpeditionEntrustRequest} from "./expedition-entrust.js";
import {planPaidDispatchFinish,projectPaidDispatchFinish} from "./dispatch-paid-finish.js";
import {dispatchPolicy,normalizeDispatch,openingDispatchJob,dispatchFutureProjection,planDispatchStart,dispatchId,dispatchStartWire,dispatchEndResult,dispatchEndWire,applyDispatchItems,campaignDispatchTerms,dispatchStageCleared,NO_DISPATCH_PASS,
  type DispatchPolicy,type DispatchJournal,type DispatchJob} from "./local-dispatch.js";
import {guildWalletReceipt} from "./guild-wallet-receipt.js";
import {guildMembershipPolicy,type GuildMembershipPolicy} from "./guild-membership-policy.js";
import {guildApplications,guildPendingLobby,guildApplicantRows,type GuildApplication} from "./guild-applications.js";
import {planLocalGuildMembership} from "./guild-local-membership.js";
import {guildRolePolicy,type GuildRolePolicy,planLocalGuildAppoint} from "./guild-local-roles.js";
import {planLocalGuildBanish} from "./guild-local-banish.js";
import {guildNotificationState,guildNotificationRows,planGuildNotificationChange,type GuildNotification} from "./guild-notification-state.js";
import {guildInvitationState,planLocalGuildInvitation,reconcileGuildInvitationJoins,type GuildInvitation} from "./guild-invitations.js";
import {guildLevelBenefits,guildBenefitStrings,guildContributionPoints,guildContributionRewards,selectedGuildBenefit,
  type GuildLevelBenefit,type GuildBenefitStrings,type GuildContributionReward} from "./guild-progression-reference.js";
import {BADWORD_SOURCE,originalBadwordMatcher} from "./badword-source.js";
import { GUILD_SPRITE_EMBLEMS,GUILD_EMBLEM_SOURCE,verifyGuildEmblemSource } from "./guild-emblems.js";
import {repositoryPath} from "./paths.js";
import { campaignFirstClearGold, expeditionLevelAward, expeditionLevelTerms, openingProgressionEnabled, snowfieldStarterPartyEnabled, LOCAL_CAMPAIGN_FIRST_CLEAR_TEAM_EXP, snowfieldBattleTerms } from "./campaign-reward-policy.js";
import { LEGACY_PAD_NODE_IDS, RECOVERED_CAMPAIGN_STAGE_IDS, campaignStageIds } from "./campaign.js";
import type { CampaignTraceContext } from "./campaign-receipt-trace.js";
import { mirageLobby, mirageFriendFloors,mirageEndRefusal } from "./mirage.js";
import {configuredFishingItems,type FishingItemReference} from "./fishing-item-references.js";
import {configuredResourceShop,resourceShopReferences,type ResourceShopPolicy} from "./resource-shop.js";
import {planResourcePurchase} from "./resource-purchase.js";
import {configuredRupeeShop,normalizeRupeeShopCounter,rupeeShopReferences,rupeePurchaseInventory,planRupeePurchase,RUPEE_SHOP_ID,RUPEE_COUPON_ID,RUPEE_COUPON_REFERENCE,type RupeeShopCounter,type RupeeShopPolicy} from "./rupee-shop.js";
import {configuredVeteranGift,veteranGiftItem,planVeteranGift,type VeteranGiftPolicy} from "./veteran-gift.js";
import {normalizeProfileSettings,planProfileSettings,profileEditView,validateProfileNickname,type ProfileSettings} from "./profile-settings.js";
import {configuredBaitShop,normalizeBaitShopCounter,baitShopReferences,baitPurchaseInventory,planBaitPurchase,type BaitShopCounter,type BaitShopPolicy} from "./fishing-bait-shop.js";
import {configuredFishingCatalogue,fishingPoolRows,fishingPriceRows,type FishingCatalogue} from "./fishing-catalogue.js";
import {ownedFishingInventory} from "./fishing-inventory.js";
import {localQuestPolicy,localQuestJournal,beginLocalQuests,localQuestProgress,localQuestReferenceWire,recordLocalQuestWin,planLocalQuestClaim,planLocalLinearClaim,type LocalQuestPolicy,type LocalQuestJournal} from "./local-quests.js";
import {fishingSaleBindings,planFishingSale,type FishingSaleBindings} from "./fishing-sale.js";
import {configuredFishingCasts,normalizeFishingCasts,fishingReferenceHash,fishingCastBindings,validateFishingCastStock,planFishingBegin,planFishingEnd,parseFishingEnd,fishingCastRecordRows,type FishingCastPolicy,type FishingCastJournal} from "./fishing-casts.js";
import {configuredFishingTutorial,normalizeFishingTutorial,fishingTutorialReferenceHash,validateFishingTutorialStock,validateFishingTutorialEnd,planFishingTutorial,type FishingTutorialPolicy,type FishingTutorialJournal} from "./fishing-tutorial.js";
import { changeSocialBlocks, socialBlockRows, type SocialBlocks } from "./social-blocks.js";
import { emptySocialFriends, normalizeSocialFriends, planSocialFriend, planSocialFriendRemoval, receivedSocialFriendCount, socialFriendList, type SocialFriends } from "./social-friends.js";
import { socialDiscovery } from "./social-discovery.js";
import {friendMissionRecords} from "./friend-mission-records.js";
import {syncOwnedCards} from "./inventory-card-sync.js";
import {exactItemIdentity, syncOwnedItems, wireItemInstance} from "./inventory-item-sync.js";
import {parseUserDetailTargets,ownedUserDetail} from "./user-details.js";
import {planLeaderSelection} from "./leader-selection.js";
import {normalizeArenaComments,planArenaComments,type ArenaComments} from "./arena-comments.js";
import {localArenaStandings,friendArenaRanking,parseArenaPreviousStandings} from "./arena-rankings.js";
import {ARENA_RIVAL_PVID,arenaRival,arenaProfile,arenaPeerMirrorBase,matchesArenaAttempt,type ArenaOpponent} from "./arena.js";
import {LOCAL_MAIL_SENDER} from "./mail.js";
import { emptySocialLikes, normalizeSocialLikes, planSocialLikeToggle, readSocialLikeCount, socialLikeProjection, type SocialLikes } from "./social-likes.js";
import { planGroupRankUp } from "./group-rank-up.js";
import { cardSellProfitRows, planHunterSale, type CardSellProfit } from "./hunter-sale.js";
import {equipmentLevelPrices as parseEquipmentLevelPrices, equipmentRankPrices as parseEquipmentRankPrices,
  type EquipmentLevelPrice, type EquipmentRankPrice} from "./equipment-prices.js";
import {planEquipmentUpgrade} from "./equipment-upgrade.js";
import {configuredGemReferences} from "./gem-reference-profile.js";
import {parseGemInstances,type GemReference} from "./gem-instances.js";
import {planPaidGemMount} from "./gem-paid-mount.js";
import {gemRemovalPrices,type GemRemovalPrice} from "./gem-removal-prices.js";
import {gemSalePrices,planGemSale,type GemSalePrice} from "./gem-sale.js";
import {gemLevelPrices as parseGemLevelPrices,gemLevelPriceAt,type GemLevelPrice} from "./gem-level-prices.js";
import {configuredGemCombinations} from "./gem-combination-reference.js";
import { JEWEL_POLISH_MATERIAL_ID, jewelMineInstance, jewelMineLevelPrices, jewelMineReference, jewelMineCombinations, jewelMineReferences, jewelMineSalePrices, planJewelMine, planJewelPolish } from "./jewel-mine.js";
import {gemWireRows,parseStateWithGemIds} from "./gem-wire.js";
import { episodeChapters, episodeLog, episodeStoryIds, recordEpisodeProgress } from "./episode-progress.js";
import { SEARCH_CAPSULE_ID } from "./search-capsules.js";
import { blitzSupplyId,type SpecialSupplyRow,specialSupplyIds, specialSupplyList } from "./special-supply.js";
import { exchangeHunterTraces } from "./trace-exchange.js";
import { hunterSearchReference } from "./hunter-search.js";
import { addEconomyItem } from "./economy-inventory.js";

import { arenaWeeklyPreview, recordRankedMatch, weeklyArenaQuote } from "./arena-weekly.js";
import { eventItem } from "./expedition-event.js";
import { expeditionIncome } from "./expedition-income.js";
import { exchangeChapterItem, exchangeChoices, grantCouponHunters } from "./economy-exchange.js";
import { dailyMirageFragments, revivalEquipmentLevelPrices, revivalEquipmentRankPrices, revivalSkillMaterialIds, revivalCampaignMaterials, revivalWorkshopQuote } from "./revival-services.js";
import { artwork } from "./economy-data.js";
import { targetedSearchTraceReferences } from "./targeted-search.js";
import { marketReference, marketStock, transactMarket, marketItemReferences, marketTraceSources } from "./market-stock.js";
import { rollPaidRecruitment, recruitableIdsByRank } from "./hunter-catalogue.js";
import { EPISODE_COUPON_DISPLAY_REFERENCES, EPISODE_SHOP_CURRENCY_DISPLAY_REFERENCES, FREE_MANDA_DISPLAY_REFERENCE, HUNTER_TRACE_ITEMS, itemReference } from "./hunter-traces.js";
import { LOCAL_MAIL_PORTRAIT_PATH, deliverPlayerMail, validatePlayerMailOwners, mailboxRequest, ownedSocialCoupon, recordVictoryNotice, SOCIAL_COUPON, unread } from "./mail.js";
import { loginBonusAward, loginBonusInstance, observeLoginBonus } from "./login-bonus.js";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { isOpeningGymPair, openingGymCaptain, openingGymPartner } from "./opening-gym.js";
import { raisePrice, rankUpPrice, rankUpRows, rankUpTransition, trainingCurve } from "./training.js";
import { completionOrders, earnedStageOrders } from "./progression.js";
import { mergeTutorialRows } from "./tutorial.js";
import { arenaRequest } from "./arena-service.js";
import { matchesSearchParty, searchBattleRequest, usedSearchHelpers } from "./search-battle.js";
import { teamLevel } from "./team-level.js";
import { explicitSearchCapsuleVictory } from "./search-capsules.js";
import { skillLevelLimit, skillUpPrice,skillLevelRows } from "./skill-training.js";
import {planSkillMaterials,skillMaterialRequirements} from "./skill-materials.js";
import { FIXTURE_FUEL_AP, FIXTURE_FUEL_ID, fuelCycle, supplyActivities, supplyInstances } from "./supply.js";
import { BP_SHOP_ID, fuelPurchaseInventory, settleFuelShop } from "./shop-fuel.js";
import { completeTutorialList, createLocalGameState, GACHA_COST, GACHA_SINGLE_COST, mergeCardBook, normalizeLocalGameState, regenerateResources, resourceChargeTime, type LocalGameState, type LocalTutorialState } from "./game.js";
import { CARD_INSTANCE_BASE, CARD_INSTANCE_LIMIT, migrateCardInstanceNamespace, validateRawCardInstanceRoster } from "./card-instance-namespace.js";
import {
  FIXTURE_CHEST_COUNT,
  FIXTURE_GACHA_CARD,
  areaAchieveRewardEntry,
  areaAchieveRewardList,
  areaRecord,
  areaStageCount,
  cardInstance,
  starterLevels,
  linkedStageIds,
  partyProfile,
  referenceRecruitRank,
  starterAreas,
  starterReference,
  starterStageMonstersByStageId,
  starterStages,
} from "./bootstrap.js";

/**
 * Draw-count bounds for `/shop/GachaPremium`.
 *
 * **[RECOVERED]** `cnt` is the only draw-count field on the request: the
 * observed 10+1 button posts `cnt: "11"`
 * (`analysis/research/in-game-stats.md` §5.3). **[FIXTURE]** the defaults for a
 * request that omits or mangles it, and the 11 ceiling - the result grid draws
 * ten cards plus one bonus, so anything above 11 has nowhere to go.
 */
const DEFAULT_GACHA_DRAWS = 1;
const MAX_GACHA_DRAWS = 11;

/** Check saved ownership against the published reference and other saved
 * instances. Unused slots in the fresh starter template have no ownership. */
function assertOwnedCardCompatibility(game: LocalGameState): void {
  const ids = new Set(game.starter_cards.map((entry) => entry.inst_id));
  const refs = new Set(starterReference.map((entry) => entry.base.id));
  for (const card of game.recruited_cards) {
    if (ids.has(card.inst_id)) {
      throw new Error("Saved starter roster conflicts with a persisted recruited card ID. Refusing to overwrite ownership.");
    }
    if (!refs.has(card.ref_id)) {
      throw new Error("Persisted recruited card has no published reference. Refusing to overwrite ownership.");
    }
    ids.add(card.inst_id);
  }
  const ownedIds = new Set<number>();
  for (const card of [...game.starter_cards, ...game.recruited_cards]) {
    if (ownedIds.has(card.inst_id) || !refs.has(card.ref_id)) {
      throw new Error("Invalid persisted owned card IDs/references. Refusing to overwrite ownership.");
    }
    if(HUNTER_MIN_RANK_PROFILE!=="legacy"&&!starterReference.find(row=>row.base.id===card.ref_id)?.stat.some(row=>row.rank===card.rank&&row.awk_step===card.awk_step))
      throw new Error("Hunter minimum-rank projection lacks an owned rank/awakening row; restore legacy. Refusing to overwrite ownership.");
    ownedIds.add(card.inst_id);
  }
  const deckTypes = new Set<number>();
  for (const deck of game.decks) {
    const members = deck.list.filter((id) => id !== 0);
    if (deckTypes.has(deck.type) || new Set(members).size !== members.length || members.some((id) => !ownedIds.has(id))) {
      throw new Error("Persisted deck contains duplicate or unowned cards; refusing to overwrite ownership.");
    }
    deckTypes.add(deck.type);
  }
}

/** Keep flat profile EXP synchronized with the owned instance the existing
 * fixture profile names. Otherwise lobby reload would publish trained exp100
 * in inventory alongside exp0 in its leader/numbered profile fields. */
function ownedPartyProfile(pvid: number, game: LocalGameState) {
  const profile = partyProfile(pvid);
  profile.group_exp = game.exp;
  profile.league_level = game.arena.league_level;
  profile.rating_point = game.arena.rating_point;
  profile.inst_id_leader = game.leader_inst_id;
  const inventory = [...game.starter_cards, ...game.recruited_cards];
  for (const suffix of ["leader", "1", "2", "3", "4"]) {
    if (suffix !== "leader") {
      const id = game.decks.find((deck) => deck.type === 1)?.list[Number(suffix) - 1] ?? 0;
      // Empty numbered profile slots remain the existing compatibility leader
      // fallback; the actual deck five-field array carries authoritative zeros.
      profile[`inst_id_${suffix}`] = id > 0 ? id : game.leader_inst_id;
    }
    const card = inventory.find((entry) => entry.inst_id === Number(profile[`inst_id_${suffix}`]));
    if (card) {
      profile[`ref_id_${suffix}`] = card.ref_id;
      for (const key of ["exp", "rank", "rank_up_cnt", "awk_step", "overcome_cnt", "awk_overcome", "skin_ref_id",
        "skill_1_level", "skill_2_level", "skill_3_level", "skill_4_level", "skill_5_level"]) {
        if (card[key] !== undefined) profile[`${key}_${suffix}`] = card[key];
      }
    }
  }
  return profile;
}

/** The per-pull price, overridable for A/B. See `GACHA_COST` in game.ts. */
function gachaCost(draws: number): number | null {
  return draws === 1 ? GACHA_SINGLE_COST : draws === MAX_GACHA_DRAWS ? GACHA_COST : null;
}

export interface Account {
  pvid: number;
  deviceId: string;
  nickname: string;
  token: string;
  webToken: string;
  serverId: number;
  snsId: string;
  pushToken: string;
  extraData: Record<string, unknown>;
  email: string;
  isGuest: boolean;
  vsToken: string;
  otp: string;
  snsList: Record<string, string>;
  beginUtc: number;
  lastLoginAt: number;
  passwordHash: string;
  socialBlocks?: SocialBlocks;
  arenaComments?:ArenaComments;
  baitShopCounter?:BaitShopCounter;
  profileSettings?:ProfileSettings;
  rupeeShopCounter?:RupeeShopCounter;
}

export class NativeAuthError extends Error {
  constructor(public readonly code: number, message: string) {
    super(message);
    this.name = "NativeAuthError";
  }
}

export interface BaseInfo {
  pv_url: string;
  country_code: string;
  url_list: Array<{ url_key: string; address: string; param_format: string }>;
  auto_login: number;
  client_option: Record<string, unknown>;
  hash_tag: Record<string, unknown>;
  app_srv_list: Array<Record<string, unknown>>;
  app_srv_name_list: Array<{ srv_id: number; lang: string; name: string; desc: string }>;
  state: number;
  recommend_server: number;
  server_url: string;
  res_ver: number;
  new_res_ver: number;
  /**
   * Tutorial completion list. Advertised by the launcher so the title scene
   * and the area-selection scene are not gated on tutorial battles the
   * replica does not implement. See `completeTutorialList`.
   */
  tuto: LocalTutorialState[];
}

/**
 * The five-slot deck.
 *
 * `CSRSyncMStage` builds five battle participants and `MakeStageInst` calls
 * `CSRCard::SetRefID` with each instance's ref_id, so a slot that cannot be
 * resolved to a card asserts. `BLUSTONE_PARTY_SIZE` fills the remaining slots
 * with extra instances of the same card, so the experiment does not also
 * depend on art that the replica is not serving.
 *
 * Default 1: leader only, exactly as before this switch existed.
 */
function partyDeck(game: LocalGameState): Array<Record<string, number>> {
  return game.decks.map((deck) => Object.fromEntries([
    ["type", deck.type], ...deck.list.map((id, index) => [`inst_id_${index + 1}`, id]),
  ]));
}

/**
 * Default idempotency window for `/mission/Start`, in seconds.
 *
 * **[POLICY DECISION - NOT RECOVERED BEHAVIOUR.]** Nothing in the native
 * binary, and nothing in the community Go private server
 * (`recovered-assets/community-notes-2026-09-30/`), states how long the
 * original server considered a started battle "the same attempt". The only
 * recovered fact is that the CLIENT can re-issue a request:
 * `CPVHTTPRequest::GetRetryCnt()` (ELF 0x151773) and
 * `CPVHTTPRequest::IsEqual(std::string const&)` (ELF 0x1517c3) show the
 * transport keeps a per-request retry count and compares requests, so a
 * dropped response is retried by the client. That justifies having a window
 * at all; it does not fix its length.
 *
 * 30 s is chosen to cover a human double tap on Begin Battle (well under 1 s)
 * plus a transport-level retry, with a wide margin, while being short enough
 * that any deliberate new attempt is treated as a new battle. Override with
 * `BLUSTONE_MISSION_START_IDEMPOTENCY_SECONDS`:
 *   - `0`      - no idempotency at all; every start is a fresh battle. This
 *                is what a device run wants for a guaranteed-fresh response.
 *   - `forever` - the pre-2026-10-02 behaviour: an active battle for the stage
 *                is replayed regardless of age, including across a process
 *                restart. Kept so the r010-r015 confound stays reproducible.
 */
const DEFAULT_MISSION_START_IDEMPOTENCY_SECONDS = 30;

/**
 * Resolve the `/mission/Start` idempotency window in milliseconds.
 *
 * Returns `Infinity` for the documented "forever" modes. An unparseable or
 * negative value falls back to the default rather than silently disabling the
 * guard, so a typo cannot quietly reintroduce the double-charge the window
 * exists to prevent.
 */
function missionStartIdempotencyMs(): number {
  const raw = process.env.BLUSTONE_MISSION_START_IDEMPOTENCY_SECONDS;
  if (raw === undefined) return DEFAULT_MISSION_START_IDEMPOTENCY_SECONDS * 1000;
  const trimmed = raw.trim();
  if (trimmed === "") return DEFAULT_MISSION_START_IDEMPOTENCY_SECONDS * 1000;
  if (/^(forever|persistent|infinite|never)$/i.test(trimmed)) return Infinity;
  const seconds = Number(trimmed);
  if (!Number.isFinite(seconds) || seconds < 0) return DEFAULT_MISSION_START_IDEMPOTENCY_SECONDS * 1000;
  return seconds * 1000;
}

/**
 * Is the persisted battle the SAME attempt as the request being handled now?
 *
 * Under the `forever` window this is unconditionally true for any existing
 * battle, which reproduces the pre-2026-10-02 behaviour exactly. Under a
 * finite window a battle with no usable `started_at` (a legacy or hand-written
 * state row) is never "fresh enough": it cannot be shown to be recent, so it
 * is treated as stale.
 */
function battleIsWithinWindow(battle: { started_at: number } | null | undefined, windowMs: number, now: number): boolean {
  if (!battle) return false;
  if (!Number.isFinite(windowMs)) return true;
  if (!Number.isFinite(battle.started_at) || battle.started_at <= 0) return false;
  return now - battle.started_at < windowMs;
}

/**
 * **[FIXTURE]** economy and progression values published by `/mission/Complete`.
 *
 * None of these is recovered production data (AGENTS.md §15). What IS recovered is
 * the mechanism each one travels through:
 *   - `FIXTURE_STAGE_CLEAR_STARS` -> the length of `ret_data.achieve[]`, whose
 *     entries become `CSRPlayData::SetStageAchieve(stage_id, order)`. Native has THREE flags
 *     at indices0..2. Historical1..3 included an out-of-bounds write.
 *   - level follows the published EXP thresholds using the native getter.
 *     Native reads level and max_ap INSIDE user.exp; old root aliases were
 *     ignored. Original thresholds/AP-cap scaling remain unreconstructed.
 */
const FIXTURE_STAGE_CLEAR_EXP = LOCAL_CAMPAIGN_FIRST_CLEAR_TEAM_EXP;
const FIXTURE_STAGE_CLEAR_STARS = 3;

/** Diagnostic seeded flags are opt-in, default0. Nonzero values grant
 * compatibility credit, not recovered earned achievements. */
const FIXTURE_SEED_STAGE_STARS = resolveSeedStageStars();

function resolveSeedStageStars(): number {
  const raw = process.env.BLUSTONE_SEED_STAGE_STARS;
  if (raw === undefined) return 0;
  const trimmed = raw.trim();
  if (trimmed === "") return 0;
  const parsed = Number(trimmed);
  if (!Number.isSafeInteger(parsed) || parsed < 0) {
    throw new Error(`BLUSTONE_SEED_STAGE_STARS="${raw}" must be a non-negative integer `
      + `(0..${FIXTURE_STAGE_CLEAR_STARS}). It is the star floor published for an uncleared stage.`);
  }
  return Math.min(parsed, FIXTURE_STAGE_CLEAR_STARS);
}

/** ParseMissionInfo reads achieve as STRING then parses embedded JSON.
 * {order:0..2} sets one of THREE flags; empty array text gives zero. Numeric
 * counts become singleton primitives and falsely set flag0. Native proof:
 * analysis/research/stage-achievement-contract.md. */
function stageAchieveList(game: LocalGameState): Array<{ stage_id: string; achieve: string }> {
  return starterStages.stage.map((stage) => {
    const earned = earnedStageOrders(game, stage.id);
    const orders = [...new Set([...earned, ...Array.from({ length: FIXTURE_SEED_STAGE_STARS }, (_, order) => order)])].sort();
    // ParseMissionInfo reads STRING, parses embedded JSON, then writes flags.
    // Numeric counts become primitive singleton loops and falsely grantflag0.
    return { stage_id: stage.id, achieve: JSON.stringify(orders.map((order) => ({ order }))) };
  });
}

/**
 * The expedition-map progress TOTAL for one area, in the replica's own terms.
 *
 * **[RECOVERED]** it is `Σ GetStageAchieveCnt(link)` over the area's links.
 * The client computes it from its own copy of `stage[]`, so this is the value
 * the server *believes* it is, not one it can observe; it exists so the claim
 * handler and the tests can reason about reachability and so a mismatch is
 * obvious.
 */
export function areaAchieveTotal(game: LocalGameState, areaId: string): number {
  const area = areaRecord(areaId);
  if (!area) return 0;
  const byStage = new Map(stageAchieveList(game).map((entry) => [entry.stage_id, JSON.parse(entry.achieve).length as number]));
  return area.stage.reduce((total, link) => total + (byStage.get(link.stage_id) ?? 0), 0);
}

/** Has this account already opened the chest identified by this reward value? */
export function isAreaRewardClaimed(game: LocalGameState, areaId: string, achieveCnt: number): boolean {
  return game.claimed_area_rewards.some((claim) => claim.area_id === areaId && claim.achieve_cnt === achieveCnt);
}

/**
 * The `stage[]` ids every area links to, for diagnostics and tests.
 * Re-exported so callers do not have to reach into bootstrap for one list.
 */
export const EXPEDITION_LINKED_STAGE_IDS = linkedStageIds();

/**
 * The chest count and per-area thresholds, for diagnostics and tests.
 * `Map<area_id, [S, 2S, 3S]>`.
 */
export const EXPEDITION_CHEST_THRESHOLDS: Record<string, number[]> = Object.fromEntries(
  starterAreas.area.map((area) => [area.id, areaAchieveRewardList(area.id).map((reward) => reward.achieve_cnt)]),
);

/**
 * **[RECOVERED] THE CRUISE DESTINATION LIST.**
 *
 * `CSRSceneAreaSel::SetData(AREA_INFO::TYPE type)` (0xe7360c) does
 *
 * ```
 * *(int *)(this + 0x658) = type;                       // :221
 * uVar5 = GetAreaCnt(type);                             // :268
 * *(uint *)(this + 0x65c) = uVar5;                      // :269
 * ```
 *
 * and `CSRSceneAreaSel::OnButtonClick` (0xe741dc `:553-555`) always enters the
 * cruise with `SetData(this, 1)`. `SetMarker` (0xe74804 `:433`) then loops
 * `i in [0, this->0x65c)` calling `GetAreaData(type, i)` and
 * `CMUpdatable::SetVisible(button, i != 0)` (`:337`) - **ordinal 0 is the
 * origin node and is deliberately hidden.**
 *
 * **=> The cruise offers exactly one button per published area of `type == 1`,
 * minus the ordinal-0 origin.** Before 2026-10-03 the replica published TWO
 * type-1 areas, so the airport offered exactly ONE destination, and that
 * destination's three stages led nowhere. This is the whole "cannot progress in
 * the cruise" report, and it is CONTENT, not shape: no response shape change
 * could fix it.
 */
export const EXPEDITION_CRUISE_AREAS = starterAreas.area
  .filter((area) => area.type === 1)
  .sort((left, right) => left.serial - right.serial)
  .map((area) => area.id);

/** The cruise buttons the client will actually draw: ordinals `1..N-1`. */
export const EXPEDITION_CRUISE_DESTINATIONS = EXPEDITION_CRUISE_AREAS.slice(1);

/**
 * **[RECOVERED] WHAT GATES PROGRESSION - the answer is "no server-side route".**
 *
 * `CSRSceneAreaSel::SetAreaState(const AREA_INFO& area, uint index)`
 * (0xe75cdc `:952-1011`) is the ONLY gate, and it is computed entirely on the
 * client from reference data plus the player's own star counts:
 *
 * ```
 * if (area.id.empty())                    -> RMTrace warn, skip;      // :928-950
 * if (CSRPlayData::GetUserLevel() < area.level_limit)                 // :965
 *      unlocked[area.serial] = false;                                 // LOCKED
 * else if (index < 2)
 *      unlocked[area.serial] = true;                                  // first two always open
 * else {
 *      prev   = GetAreaData(this->0x658 (the type), index - 1);       // :986
 *      links  = GetStageLinks(prev);                                  // :989
 *      last   = *(string*)(links.end() - 0xc);   // the LAST link's id  :992
 *      count  = CSRPlayData::GetStageAchieveCnt(last);                 // :995
 *      unlocked[area.serial] = (count != 0);                            // :1011
 * }
 * ```
 *
 * **There is no route to add, and nothing in `/lobby/Enter` is consulted as an
 * unlock flag.** The chain is:
 *
 *  1. `GetStageAchieveCnt(stage_id)` reads `CSRPlayData+0x27c`, a
 *     `std::map<std::string,STAGE_INFO>` keyed by stage id, which
 *     `/lobby/Enter`'s `stage: [{stage_id, achieve}]` fills and
 *     `/mission/Complete`'s `achieve[].order` grows (see `completeMission`);
 *  2. the "previous area" is `GetAreaData(type, index - 1)` - the previous
 *     AREA's last `stage[]` link, i.e. `n_0X_10`;
 *  3. so **area `n_0X+1` opens the moment the player has at least one star on
 *     `n_0X_10`.**
 *
 * `level_limit` is the second recovered gate and is neutralised by publishing
 * `0` (see `FIXTURE_AREA_LEVEL_LIMIT`), because `/lobby/Enter` publishes no
 * `level` key and `GetUserLevel()` is therefore unmodelled.
 *
 * `index < 2` is what makes this reachable at all: ordinals 0 and 1 - the
 * origin node and the FIRST expedition area - are unconditionally unlocked, so
 * `n_01` is always open and `n_02` is the first one that has to be earned.
 *
 * ## The star floor, and why it is a fixture
 *
 * `BLUSTONE_SEED_STAGE_STARS` defaults0. Nonzero diagnostic values grant
 * compatibility flags and may open areas prematurely. Normal progression: `n_02` then
 * stays locked until `n_01_10` is cleared through `/mission/Complete`.
 *
 * ## Why this mirrors the client rather than replacing it
 *
 * The client computes the gate itself; the server cannot refuse a locked area
 * because it never sees the request. This function therefore exists so the
 * tests can assert the SAME arithmetic the client performs, and so a divergence
 * between "what the server thinks is cleared" and "what `/lobby/Enter` publishes
 *" is caught immediately - `stageAchieveList` is the single source for both.
 */
export function isAreaUnlocked(game: LocalGameState, areaId: string): boolean {
  const cruise = EXPEDITION_CRUISE_AREAS;
  const index = cruise.indexOf(areaId);
  if (index < 0) return false;
  const current = areaRecord(areaId);
  if (!current || current.level_limit > teamLevel(game.exp)) return false;
  // Native checks the CURRENT area's level gate before ordinal0/1 shortcut.
  if (index < 2) return true;
  const previous = areaRecord(cruise[index - 1]);
  if (!previous) return false;
  // [RECOVERED] the previous area's LAST stage link must carry a star.
  const lastLink = previous.stage[previous.stage.length - 1];
  if (!lastLink) return false;
  const earned = stageAchieveList(game).find((entry) => entry.stage_id === lastLink.stage_id);
  return earned ? JSON.parse(earned.achieve).length > 0 : false;
}

/**
 * Read the client's own win byte out of `play_info.clear`.
 *
 * **[RECOVERED]** `play_info` is one of the eight form fields of
 * `CSRSyncMStage::RequestComplete` (0xb3aba8) and is a JSON *string* of
 * `CSRGameBase::MISSIONPLAY_INFO` (`nlohmann::json::dump()`, not a nested form
 * field). `clear` sits at struct offset `+0x28` and is filled from
 * `CSRMStage::OnFinish`'s `param_1`, which `CSRGameBase::ProcessFinish` sets to
 * `left.remain != 0` - the player camp still has a living actor
 * (analysis/research/battle-completion.md §3.3-§3.4). It is therefore the client's
 * own win/loss verdict, and the replica has no better source for one.
 *
 * The field is a byte, so the client may serialise it as `true`/`false` or as
 * `1`/`0`; both are accepted. An already-decoded object is accepted too, because
 * the replica's own JSON callers send one.
 *
 * **[FIXTURE]** An absent or unreadable `play_info` is treated as a WIN. The
 * native client always sends the field, so this default only affects hand-made
 * calls, and defaulting to a loss would silently make them reward-free.
 */
function playInfoClearFlag(raw: unknown): number {
  let info: unknown = raw;
  if (typeof raw === "string") {
    try {
      info = JSON.parse(raw);
    } catch {
      return 1;
    }
  }
  if (!info || typeof info !== "object" || Array.isArray(info)) return 1;
  const value = (info as Record<string, unknown>).clear;
  if (value === false || value === 0 || value === "0") return 0;
  return 1;
}

export class ServerState {
  private readonly previousArenaStandings = parseArenaPreviousStandings(process.env.BLUSTONE_LAB_ARENA_PREVIOUS_STANDINGS_JSON);
  readonly arenaWeeklyPreview = process.env.BLUSTONE_LAB_ARENA_WEEKLY_PREVIEW === "1";
  private readonly freeMandaDisplay = process.env.BLUSTONE_LAB_EPISODE_MANDA_DISPLAY === "1" || this.arenaWeeklyPreview;
  private readonly episodeShopCurrencyDisplay = process.env.BLUSTONE_LAB_EPISODE_SHOP_CURRENCY_DISPLAY === "1";
  private readonly chestTicketDisplay = process.env.BLUSTONE_LAB_CHEST_TICKET_DISPLAY === "1";
  private readonly episodeCouponDisplay = process.env.BLUSTONE_LAB_EPISODE_COUPON_DISPLAY === "1";
  private readonly selectionFixtureOwner = process.env.BLUSTONE_LAB_SELECTION_PVID;
  private readonly selectionFixtureRedemption = process.env.BLUSTONE_LAB_SELECTION_REDEEM === "1";
  private nextPvid = 1_000_001;
  private readonly accountsByDevice = new Map<string, Account>();
  private readonly accountsByToken = new Map<string, Account>();
  private readonly accountsByPvid = new Map<number, Account>();
  private readonly accountsByEmail = new Map<string, Account>();
  private readonly gameByPvid = new Map<number, LocalGameState>();
  private readonly pendingGameMigrations = new Set<number>();
  private readonly sharedSecretsByAccessToken = new Map<string, Buffer>();
  private readonly sessionPvidByAccessToken = new Map<string, number>();
  private selectedServer = 1;
  private socialFriends?: SocialFriends;
  private socialLikes?: SocialLikes;
  private guilds?: GuildRecord[];
  private readonly nextBlitzAutoCheck=new Map<number,number>();
  private guildFuelLedger?:GuildFuelLedger;
  private readonly guildFuelMode:"disabled"|"local-requests"|"local-ap-credit";
  private readonly guildEconomyEnabled:boolean;
  private readonly socialObjectiveEnabled:boolean;
  private readonly guildFuelRequestSeconds?:number;
  private nextGuildId?:number;
  private guildPending?:GuildApplication[];
  private guildNotifications?:GuildNotification[];
  private guildInvitations?:GuildInvitation[];
  private nextGuildNotificationId?:number;
  private readonly hunterSaleProfits: readonly CardSellProfit[];
  private readonly equipmentLevelPrices: readonly EquipmentLevelPrice[];
  private readonly equipmentRankPrices: readonly EquipmentRankPrice[];
  private readonly jewelMineEnabled = process.env.BLUSTONE_JEWEL_MINE === "1";
  private readonly gemReferences: readonly GemReference[];
  private readonly gemCombinations: readonly Readonly<Record<string,string|number>>[];
  private readonly gemDisassemblePrices: readonly GemRemovalPrice[];
  private readonly gemSellPrices: readonly GemSalePrice[];
  private readonly gemPolishJournals=new Map<number,GemPolishJournal>();
  private readonly gemPolishMode:"disabled"|"local-supplied-sequence";
  private readonly gemPolishPolicies?:ReadonlyMap<number,GemPolishJournal>;
  private readonly gemLevelPrices: readonly GemLevelPrice[];
  private readonly fishingItems: readonly Readonly<FishingItemReference>[];
  private readonly skillMaterialIds:ReadonlySet<string>;
  private readonly fishingCatalogue?: FishingCatalogue;
  private readonly baitShopPolicy?:BaitShopPolicy;
  private readonly rupeeShopPolicy?:RupeeShopPolicy;
  private readonly resourceShopPolicy?:ResourceShopPolicy;
  private readonly dormExpansionPolicy?:DormExpansionPolicy;
  private readonly quickAdvancement:"disabled"|"local-owned-tickets";
  private readonly friendlyBattleMode:"disabled"|"local-owned-defense";
  private readonly hunterOvercomeMode:"disabled"|"local-configured";
  private configuredOvercomePolicy?:HunterOvercomePolicy;
  private capturedOvercomePolicy?:HunterOvercomePolicy;
  private readonly mirageRuns=new Map<number,MirageRun>();
  private readonly mirageSeries=new Map<number,MirageSeries>();
  private readonly mirageReentryPolicy?:MirageReentryPolicy;
  private readonly preserveCapturedMiragePolicy: boolean;
  private readonly mirageReentryAdoption:"disabled"|"terminal-local";
  private readonly mirageMode:"disabled"|"local-configured";
  private readonly miragePolicy?:MiragePolicy;
  private readonly veteranGiftPolicy?:VeteranGiftPolicy;
  private readonly profileMode:"disabled"|"archive-profile-projection";
  private readonly fishingCasts=new Map<number,FishingCastJournal>();
  private readonly fishingTutorials=new Map<number,FishingTutorialJournal>();
  private readonly labFishingTutorialOwner?: string;
  private readonly labFishingCastOwner?: string;
  private readonly fishingTutorialMode:"disabled"|"local-first-catch";
  private readonly fishingTutorialPolicy?:FishingTutorialPolicy;
  private readonly fishingCastMode:"disabled"|"local-configured";
  private readonly fishingCastPolicy?:FishingCastPolicy;
  private readonly fishingSaleMode:"disabled"|"local-bound";
  private readonly fishingBindings?:FishingSaleBindings;
  private readonly guildChatMode:"disabled"|"local-memory";
  private readonly publicChatMode:"disabled"|"local-memory";
  private readonly dispatchMode:"disabled"|"local-timed"|"campaign-timed";
  private readonly dispatchSkipMode:"disabled"|"local-manda-all"|"local-manda-sequential";
  private readonly dispatchInstantMode:"disabled"|"local-entitled";
  private readonly dispatchPolicy?:DispatchPolicy;
  private dispatches=new Map<number,DispatchJournal>();
  private quests=new Map<number,LocalQuestJournal>();
  private readonly questMode:"disabled"|"local-fixed";
  private readonly questPolicy?:LocalQuestPolicy;
  private readonly guildPrices: readonly GuildActionPrice[];
  private readonly guildCreationMode:"disabled"|"local-gold";
  private readonly guildUpdateMode:"disabled"|"local-manda-free-first";
  private readonly guildDonationMode:"disabled"|"local-gold";
  private readonly guildBadwordCheck?: (text:string)=>boolean;
  private readonly guildMembershipMode:"disabled"|"local-public-approval";
  private readonly guildMembershipPolicy?:Readonly<GuildMembershipPolicy>;
  private readonly guildManagementMode:"disabled"|"local-management";
  private readonly guildRolePolicy?:Readonly<GuildRolePolicy>;
  private readonly guildInvitationMode:"disabled"|"local-invitations";
  private readonly guildLevels?:readonly GuildLevelBenefit[];
  private readonly guildBenefitText?:GuildBenefitStrings;
  private readonly guildPoints?:Readonly<Record<string,number>>;
  private readonly guildRewards?:readonly GuildContributionReward[];

  constructor(public baseUrl = "http://127.0.0.1:8080", private readonly stateFile?: string,
    private readonly options: { legacyCardIds?: boolean; hunterSaleProfits?: unknown;
      equipmentLevelPrices?: unknown; equipmentRankPrices?: unknown; gemReferences?:unknown; gemCombinations?:unknown;
      gemPolishMode?:"disabled"|"local-supplied-sequence";gemPolishPolicy?:unknown;
      gemDisassemblePrices?:unknown; gemSellPrices?:unknown; gemLevelPrices?:unknown; guildPrices?:unknown;
      guildFuelMode?:"disabled"|"local-requests"|"local-ap-credit";guildFuelRequestSeconds?:unknown;guildCreationMode?:"disabled"|"local-gold";guildUpdateMode?:"disabled"|"local-manda-free-first";
      guildEconomyMode?:"disabled"|"local-weekly";socialObjectiveMode?:"disabled"|"local-weekly";
      guildDonationMode?:"disabled"|"local-gold";
      guildMembershipMode?:"disabled"|"local-public-approval";guildMembershipPolicy?:unknown;
      guildManagementMode?:"disabled"|"local-management";guildRolePolicy?:unknown;
      guildInvitationMode?:"disabled"|"local-invitations";guildLevelBenefits?:unknown;guildBenefitStrings?:unknown;
      guildContributionPoints?:unknown;guildContributionRewards?:unknown;
      dormExpansionMode?:"disabled"|"local-priced";dormExpansionPrices?:unknown;
      quickAdvancementMode?:"disabled"|"local-owned-tickets";
      friendlyBattleMode?:"disabled"|"local-owned-defense";
      hunterOvercomeMode?:"disabled"|"local-configured";hunterOvercomePolicy?:unknown;
      mirageMode?:"disabled"|"local-configured";miragePolicy?:unknown;mirageReentryPolicy?:unknown;mirageReentryAdoption?:"disabled"|"terminal-local";
      resourceShopMode?:"disabled"|"archive-2018-base-only";resourceApDailyLimit?:unknown;resourceBpDailyLimit?:unknown;
      rupeeShopMode?:"disabled"|"archive-2017-base-only"|"archive-2021-base-only";rupeeShopDailyLimit?:unknown;
      veteranGiftMode?:"disabled"|"local-points";veteranPointsPerTicket?:unknown;
      profileMode?:"disabled"|"archive-profile-projection";
      baitShopMode?:"disabled"|"archive-2018-projection";baitShopDailyLimit?:unknown;
      fishingCastMode?:"disabled"|"local-configured";fishingCastPolicy?:unknown;
      fishingTutorialMode?:"disabled"|"local-first-catch";fishingTutorialPolicy?:unknown;
      fishingItems?:unknown;fishingCatalogue?:unknown;fishingSaleMode?:"disabled"|"local-bound";fishingSaleBindings?:unknown;guildChatMode?:"disabled"|"local-memory";publicChatMode?:"disabled"|"local-memory";
      dispatchMode?:"disabled"|"local-timed"|"campaign-timed";dispatchPolicy?:unknown;dispatchInstantMode?:"disabled"|"local-entitled";dispatchSkipMode?:"disabled"|"local-manda-all"|"local-manda-sequential";questMode?:"disabled"|"local-fixed";questPolicy?:unknown } = {}) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
    const mirageMode=options.mirageMode??process.env.BLUSTONE_MIRAGE_MODE??"disabled";
    if(mirageMode!=="disabled"&&mirageMode!=="local-configured")throw new TypeError("Unknown Mirage mode");
    this.mirageMode=mirageMode;
    const rawMirage=Object.hasOwn(options,"miragePolicy")?options.miragePolicy:process.env.BLUSTONE_MIRAGE_POLICY_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_MIRAGE_POLICY_JSON);
    if(mirageMode==="local-configured")this.miragePolicy=validatedMiragePolicy(rawMirage);
    else if(rawMirage!==undefined)throw new TypeError("Mirage policy requires local-configured mode");
    const rawReentry=Object.hasOwn(options,"mirageReentryPolicy")?options.mirageReentryPolicy:process.env.BLUSTONE_MIRAGE_REENTRY_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_MIRAGE_REENTRY_JSON);
    if(rawReentry!==undefined) {
      if(!this.miragePolicy||mirageMode!=="local-configured")throw new TypeError("Mirage re-entry requires configured base policy");
      this.mirageReentryPolicy=configuredMirageReentry(rawReentry,this.miragePolicy);
    }
    const adoption=Object.hasOwn(options,"mirageReentryAdoption")?options.mirageReentryAdoption:process.env.BLUSTONE_MIRAGE_REENTRY_ADOPTION??"disabled";
    if(adoption!=="disabled"&&adoption!=="terminal-local")throw new TypeError("Unknown Mirage re-entry adoption mode");
    if(adoption==="terminal-local"&&(!this.mirageReentryPolicy||mirageMode!=="local-configured"))
      throw new TypeError("Terminal Mirage adoption requires explicit configured re-entry");
    this.mirageReentryAdoption=adoption;
    this.preserveCapturedMiragePolicy = process.env.BLUSTONE_MIRAGE_PRESERVE_CAPTURED === "1" &&
      !Object.hasOwn(options,"miragePolicy") && !Object.hasOwn(options,"mirageReentryPolicy");
    const explicitOvercomeMode = Object.hasOwn(options,"hunterOvercomeMode") || process.env.BLUSTONE_HUNTER_OVERCOME_MODE !== undefined;
    const overcomeMode=Object.hasOwn(options,"hunterOvercomeMode")?options.hunterOvercomeMode:process.env.BLUSTONE_HUNTER_OVERCOME_MODE??"local-configured";
    if(overcomeMode!=="disabled"&&overcomeMode!=="local-configured")throw new TypeError("Unknown Hunter transcendence mode");
    this.hunterOvercomeMode=overcomeMode;
    const friendlyMode=Object.hasOwn(options,"friendlyBattleMode")?options.friendlyBattleMode:process.env.BLUSTONE_FRIENDLY_BATTLE_MODE??"disabled";
    if(friendlyMode!=="disabled"&&friendlyMode!=="local-owned-defense")throw new TypeError("Unknown friendly battle mode");
    this.friendlyBattleMode=friendlyMode;
    this.quickAdvancement=quickAdvancementMode(Object.hasOwn(options,"quickAdvancementMode")?options.quickAdvancementMode:process.env.BLUSTONE_QUICK_ADVANCEMENT_MODE??"disabled");
    if (this.quickAdvancement !== "disabled" &&
        HUNTER_MIN_RANK_PROFILE !== "catalogue-birth-rank-projection" &&
        HUNTER_MIN_RANK_PROFILE !== "expanded-material-catalogue-birth-rank-projection")
      throw new TypeError("Local quick advancement requires the catalogue minimum-rank profile or its expanded material variant");
    this.dormExpansionPolicy=configuredDormExpansion(Object.hasOwn(options,"dormExpansionMode")?options.dormExpansionMode:process.env.BLUSTONE_DORM_EXPANSION_MODE??"disabled",
      Object.hasOwn(options,"dormExpansionPrices")?options.dormExpansionPrices:process.env.BLUSTONE_DORM_EXPANSION_PRICES_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_DORM_EXPANSION_PRICES_JSON));
    this.resourceShopPolicy=configuredResourceShop(Object.hasOwn(options,"resourceShopMode")?options.resourceShopMode:process.env.BLUSTONE_RESOURCE_SHOP_MODE??"disabled",
      Object.hasOwn(options,"resourceApDailyLimit")?options.resourceApDailyLimit:process.env.BLUSTONE_RESOURCE_AP_DAILY_LIMIT,
      Object.hasOwn(options,"resourceBpDailyLimit")?options.resourceBpDailyLimit:process.env.BLUSTONE_RESOURCE_BP_DAILY_LIMIT);
    // The shared Dispatch slider is a run limit and does not alter shop prices or caps.
    const hasShopBenefits = starterLevels.vip_group.length > 0 ||
      starterLevels.vip.some(level => level.benefit.some(benefit => benefit.benefit_id !== "UNLOCK_ENTRUST_RELAY"));
    if (this.resourceShopPolicy && hasShopBenefits)
      throw new TypeError("Historical resource shop currently requires neutral VIP benefits");
    this.rupeeShopPolicy=configuredRupeeShop(Object.hasOwn(options,"rupeeShopMode")?options.rupeeShopMode:process.env.BLUSTONE_RUPEE_SHOP_MODE??"disabled",
      Object.hasOwn(options,"rupeeShopDailyLimit")?options.rupeeShopDailyLimit:process.env.BLUSTONE_RUPEE_SHOP_DAILY_LIMIT);
    if(this.rupeeShopPolicy && hasShopBenefits)
      throw new TypeError("Local Rupee shop currently requires neutral VIP benefits");
    this.veteranGiftPolicy=configuredVeteranGift(Object.hasOwn(options,"veteranGiftMode")?options.veteranGiftMode:process.env.BLUSTONE_VETERAN_GIFT_MODE??"disabled",
      Object.hasOwn(options,"veteranPointsPerTicket")?options.veteranPointsPerTicket:process.env.BLUSTONE_VETERAN_POINTS_PER_TICKET);
    const profileMode=Object.hasOwn(options,"profileMode")?options.profileMode:process.env.BLUSTONE_PROFILE_MODE??"archive-profile-projection";
    if(profileMode!=="disabled"&&profileMode!=="archive-profile-projection")throw new TypeError("Unknown local profile mode");
    this.profileMode=profileMode;
    this.baitShopPolicy=configuredBaitShop(Object.hasOwn(options,"baitShopMode")?options.baitShopMode:process.env.BLUSTONE_BAIT_SHOP_MODE??"disabled",
      Object.hasOwn(options,"baitShopDailyLimit")?options.baitShopDailyLimit:process.env.BLUSTONE_BAIT_SHOP_DAILY_LIMIT);
    const questMode=Object.hasOwn(options,"questMode")?options.questMode:process.env.BLUSTONE_QUEST_MODE??"disabled";
    if(questMode!=="disabled"&&questMode!=="local-fixed")throw new TypeError("Unknown quest mode");this.questMode=questMode;
    const questPolicy=Object.hasOwn(options,"questPolicy")?options.questPolicy:process.env.BLUSTONE_QUEST_POLICY_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_QUEST_POLICY_JSON);
    if(questPolicy!==undefined)this.questPolicy=localQuestPolicy(questPolicy,new Set(starterStages.stage.filter(row=>row.id.startsWith("n_")).map(row=>row.id)));
    if(questMode!=="disabled"&&!this.questPolicy)throw new TypeError("Local fixed quests require explicit policy");
    const dispatchMode=Object.hasOwn(options,"dispatchMode")?options.dispatchMode:process.env.BLUSTONE_DISPATCH_MODE??"campaign-timed";
    if(dispatchMode!=="disabled"&&dispatchMode!=="local-timed"&&dispatchMode!=="campaign-timed")throw new TypeError("Unknown dispatch mode");
    this.dispatchMode=dispatchMode;
    const policy=Object.hasOwn(options,"dispatchPolicy")?options.dispatchPolicy:process.env.BLUSTONE_DISPATCH_POLICY_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_DISPATCH_POLICY_JSON);
    if(policy!==undefined)this.dispatchPolicy=dispatchPolicy(policy);
    if(dispatchMode==="local-timed"&&!this.dispatchPolicy)throw new TypeError("Local timed dispatch requires explicit reward/pass policy");
    const instantMode=options.dispatchInstantMode??process.env.BLUSTONE_DISPATCH_INSTANT_MODE??"disabled";
    if(instantMode!=="disabled"&&instantMode!=="local-entitled")throw new TypeError("Unknown instant dispatch mode");
    if(instantMode!=="disabled"&&(dispatchMode==="disabled"||!this.dispatchPolicy))throw new TypeError("Instant dispatch requires configured timed dispatch with an explicit pass policy");
    this.dispatchInstantMode=instantMode;
    const skipMode=options.dispatchSkipMode??process.env.BLUSTONE_DISPATCH_SKIP_MODE??"disabled";
    if(skipMode!=="disabled"&&skipMode!=="local-manda-all"&&skipMode!=="local-manda-sequential")throw new TypeError("Unknown paid dispatch finish mode");
    if(skipMode!=="disabled"&&dispatchMode==="disabled")throw new TypeError("Paid dispatch finish requires configured timed dispatch");
    this.dispatchSkipMode=skipMode;

    const chatMode=options.guildChatMode??process.env.BLUSTONE_GUILD_CHAT_MODE??"disabled";
    if(chatMode!=="disabled"&&chatMode!=="local-memory") throw new TypeError("Unknown Guild Chat mode");
    this.guildChatMode=chatMode;
    const publicMode=options.publicChatMode??process.env.BLUSTONE_PUBLIC_CHAT_MODE??"disabled";
    if(publicMode!=="disabled"&&publicMode!=="local-memory") throw new TypeError("Unknown public Chat mode");
    this.publicChatMode=publicMode;
    const donationMode=Object.hasOwn(options,"guildDonationMode")?options.guildDonationMode:process.env.BLUSTONE_GUILD_DONATION_MODE??"disabled";
    if(donationMode!=="disabled"&&donationMode!=="local-gold")throw new TypeError("Unknown Guild donation mode");
    if(donationMode!=="disabled") {
      if(!["pkgi1","pkgi1-tree"].includes(process.env.BLUSTONE_PACKAGE_MODE??"")||!(process.env.BLUSTONE_PACKAGE_NAMES??"").split(",").includes("GUILD.jet"))
        throw new TypeError("Local Guild donation requires selected original Guild resource profile");
      verifyGuildEmblemSource(readFileSync(repositoryPath(GUILD_EMBLEM_SOURCE.path)));
    }
    this.guildDonationMode=donationMode;
    this.chatUrls(); // Validate enabled URLs before account/save operations.
    // Explicit local economy opt-in; no original profit rows are recovered.
    // Snapshot once so GetExtra and settlement cannot disagree after env edits.
    const configured = Object.hasOwn(options, "hunterSaleProfits") ? options.hunterSaleProfits : (process.env.BLUSTONE_CARD_SELL_PROFIT_JSON === undefined
      ? [] : JSON.parse(process.env.BLUSTONE_CARD_SELL_PROFIT_JSON));
    this.hunterSaleProfits = Object.freeze(cardSellProfitRows(configured).map((row) => Object.freeze(row)));
    const readPrices = (key: "equipmentLevelPrices" | "equipmentRankPrices", envName: string): unknown =>
      Object.hasOwn(options,key) ? options[key] : process.env[envName]===undefined ? (key === "equipmentLevelPrices" ? revivalEquipmentLevelPrices() : revivalEquipmentRankPrices()) : JSON.parse(process.env[envName]!);
    const knownItems = new Set(itemReference().item.map(item=>item.id));
    this.skillMaterialIds=new Set([SEARCH_CAPSULE_ID,...HUNTER_TRACE_ITEMS.map(row=>row.id),...revivalSkillMaterialIds()].filter(id=>knownItems.has(id)));
    for(const price of skillLevelRows)skillMaterialRequirements([price],this.skillMaterialIds); // Before restore/private save writes.
    const fishItems=Object.hasOwn(options,"fishingItems")?options.fishingItems:
      process.env.BLUSTONE_FISHING_ITEMS_JSON===undefined?[]:JSON.parse(process.env.BLUSTONE_FISHING_ITEMS_JSON);
    this.fishingItems=configuredFishingItems(fishItems,new Set([...knownItems,"LU001","LU003","GC6","SU1","SU2",DORM_SHOP_ID,RUPEE_SHOP_ID,RUPEE_COUPON_ID,...starterReference.map(row=>row.base.id)]));
    const fishCatalogue=Object.hasOwn(options,"fishingCatalogue")?options.fishingCatalogue:
      process.env.BLUSTONE_FISHING_CATALOGUE_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_FISHING_CATALOGUE_JSON);
    if(fishCatalogue!==undefined) this.fishingCatalogue=configuredFishingCatalogue(fishCatalogue,new Set(this.fishingItems.map(row=>row.id)));
    const fishSaleMode=Object.hasOwn(options,"fishingSaleMode")?options.fishingSaleMode:process.env.BLUSTONE_FISHING_SALE_MODE??"disabled";
    if(fishSaleMode!=="disabled"&&fishSaleMode!=="local-bound")throw new TypeError("Unknown fishing sale mode");this.fishingSaleMode=fishSaleMode;
    const fishBindings=Object.hasOwn(options,"fishingSaleBindings")?options.fishingSaleBindings:
      process.env.BLUSTONE_FISHING_SALE_BINDINGS_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_FISHING_SALE_BINDINGS_JSON);
    if(fishBindings!==undefined)this.fishingBindings=fishingSaleBindings(fishBindings,new Set(this.fishingItems.filter(row=>row.use_type===17).map(row=>row.id)));
    if(fishSaleMode!=="disabled"&&(!this.fishingBindings||!this.fishingCatalogue))throw new TypeError("Local fishing sale requires explicit stack bindings and prices");
    const castMode=options.fishingCastMode??process.env.BLUSTONE_FISHING_CAST_MODE??"disabled";
    if(castMode!=="disabled"&&castMode!=="local-configured")throw new TypeError("Unknown fishing cast mode");
    this.fishingCastMode=castMode;
    const labCastOwner=process.env.BLUSTONE_LAB_FISHING_CAST_PVID;
    if(labCastOwner!==undefined&&(!/^[1-9][0-9]*$/.test(labCastOwner)||
      !Number.isSafeInteger(Number(labCastOwner))||castMode!=="local-configured"))
      throw new TypeError("Lab fishing cast owner requires a valid PVID and enabled cast mode");
    this.labFishingCastOwner=labCastOwner;
    const castPolicy=Object.hasOwn(options,"fishingCastPolicy")?options.fishingCastPolicy:
      process.env.BLUSTONE_FISHING_CAST_POLICY_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_FISHING_CAST_POLICY_JSON);
    if(castMode==="local-configured")this.fishingCastPolicy=configuredFishingCasts(castPolicy,this.fishingItems,this.fishingCatalogue);
    else if(castPolicy!==undefined)throw new TypeError("Fishing cast policy requires local-configured mode");
    if(this.fishingCastPolicy) {
      const baitIds=new Set([...itemReference().item,...(this.baitShopPolicy?baitShopReferences(this.baitShopPolicy).item:[])].map(item=>item.id));
      if(this.fishingCastPolicy.contexts.some(context=>!baitIds.has(context.lure_id)))throw new TypeError("Configured casting bait requires separately published item metadata");
    }
    const tutorialMode=options.fishingTutorialMode??process.env.BLUSTONE_FISHING_TUTORIAL_MODE??"disabled";
    if(tutorialMode!=="disabled"&&tutorialMode!=="local-first-catch")throw new TypeError("Unknown fishing tutorial mode");
    this.fishingTutorialMode=tutorialMode;
    const labFishingOwner=process.env.BLUSTONE_LAB_FISHING_TUTORIAL_PVID;
    if(labFishingOwner!==undefined&&(!/^[1-9][0-9]*$/.test(labFishingOwner)||
      !Number.isSafeInteger(Number(labFishingOwner))||tutorialMode!=="local-first-catch"))
      throw new TypeError("Lab fishing owner requires a valid PVID and enabled tutorial mode");
    this.labFishingTutorialOwner=labFishingOwner;
    const tutorialPolicy=Object.hasOwn(options,"fishingTutorialPolicy")?options.fishingTutorialPolicy:
      process.env.BLUSTONE_FISHING_TUTORIAL_POLICY_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_FISHING_TUTORIAL_POLICY_JSON);
    if(tutorialMode==="local-first-catch") {
      this.fishingTutorialPolicy=configuredFishingTutorial(tutorialPolicy,this.fishingItems,this.fishingCatalogue);
      if(![...itemReference().item,...(this.baitShopPolicy?baitShopReferences(this.baitShopPolicy).item:[])].some(item=>item.id==="LU003"))
        throw new TypeError("Fishing tutorial requires separately published LU003 metadata");
    } else if(tutorialPolicy!==undefined)throw new TypeError("Fishing tutorial policy requires local-first-catch mode");
    const levelPrices = readPrices("equipmentLevelPrices","BLUSTONE_EQUIPMENT_LEVEL_PRICES_JSON");
    const rankPrices = readPrices("equipmentRankPrices","BLUSTONE_EQUIPMENT_RANK_PRICES_JSON");
    this.equipmentLevelPrices = Object.freeze((Array.isArray(levelPrices) && levelPrices.length===0 ? [] :
      parseEquipmentLevelPrices({result_code:1,ret_data:levelPrices},knownItems)).map(row=>Object.freeze(row)));
    this.equipmentRankPrices = Object.freeze((Array.isArray(rankPrices) && rankPrices.length===0 ? [] :
      parseEquipmentRankPrices({result_code:1,ret_data:rankPrices},knownItems)).map(row=>Object.freeze(row)));
    const gemRows=Object.hasOwn(options,"gemReferences")?options.gemReferences:
      process.env.BLUSTONE_GEM_REFERENCE_JSON===undefined?(this.jewelMineEnabled?jewelMineReferences():[]):JSON.parse(process.env.BLUSTONE_GEM_REFERENCE_JSON);
    this.gemReferences=Object.freeze(configuredGemReferences(gemRows).map(row=>Object.freeze(row)));
    const combinations=Object.hasOwn(options,"gemCombinations")?options.gemCombinations:
      process.env.BLUSTONE_GEM_COMBINATIONS_JSON===undefined?(this.jewelMineEnabled && !Object.hasOwn(options,"gemReferences") && process.env.BLUSTONE_GEM_REFERENCE_JSON===undefined ? jewelMineCombinations() : []):JSON.parse(process.env.BLUSTONE_GEM_COMBINATIONS_JSON);
    this.gemCombinations=configuredGemCombinations(combinations);
    const removalPrices=Object.hasOwn(options,"gemDisassemblePrices")?options.gemDisassemblePrices:
      process.env.BLUSTONE_GEM_DISASSEMBLE_PRICES_JSON===undefined?[]:JSON.parse(process.env.BLUSTONE_GEM_DISASSEMBLE_PRICES_JSON);
    this.gemDisassemblePrices=Object.freeze(gemRemovalPrices({result_code:1,ret_data:removalPrices}).map(row=>Object.freeze(row)));
    const sellPrices=Object.hasOwn(options,"gemSellPrices")?options.gemSellPrices:
      process.env.BLUSTONE_GEM_SELL_PRICES_JSON===undefined?(this.jewelMineEnabled?jewelMineSalePrices():[]):JSON.parse(process.env.BLUSTONE_GEM_SELL_PRICES_JSON);
    this.gemSellPrices=Object.freeze(gemSalePrices({result_code:1,ret_data:sellPrices}).map(row=>Object.freeze(row)));
    const gemLevelPrices=Object.hasOwn(options,"gemLevelPrices")?options.gemLevelPrices:
      process.env.BLUSTONE_GEM_LEVEL_PRICES_JSON===undefined?(this.jewelMineEnabled?jewelMineLevelPrices():[]):JSON.parse(process.env.BLUSTONE_GEM_LEVEL_PRICES_JSON);
    this.gemLevelPrices=Object.freeze(parseGemLevelPrices({result_code:1,ret_data:gemLevelPrices}).map(row=>Object.freeze(row)));
    const polishMode=options.gemPolishMode??process.env.BLUSTONE_GEM_POLISH_MODE??"disabled";
    if(polishMode!=="disabled"&&polishMode!=="local-supplied-sequence")throw new TypeError("Unknown Gem polish mode");
    this.gemPolishMode=polishMode;
    const rawPolish=Object.hasOwn(options,"gemPolishPolicy")?options.gemPolishPolicy:process.env.BLUSTONE_GEM_POLISH_POLICY_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_GEM_POLISH_POLICY_JSON);
    if(polishMode!=="disabled")this.gemPolishPolicies=configuredGemPolish(rawPolish,this.gemReferences,this.gemLevelPrices);
    else if(rawPolish!==undefined)throw new TypeError("Gem polish policy requires supplied-sequence mode");
    const guildPrices=Object.hasOwn(options,"guildPrices")?options.guildPrices:
      process.env.BLUSTONE_GUILD_ACTION_PRICES_JSON===undefined?[]:JSON.parse(process.env.BLUSTONE_GUILD_ACTION_PRICES_JSON);
    this.guildPrices=Object.freeze(guildActionPrices({result_code:1,ret_data:guildPrices}).map(row=>Object.freeze(row)));
    const creationMode=Object.hasOwn(options,"guildCreationMode")?options.guildCreationMode:process.env.BLUSTONE_GUILD_CREATION_MODE??"disabled";
    if(creationMode!=="disabled"&&creationMode!=="local-gold") throw new TypeError("Unknown Guild creation mode");
    this.guildCreationMode=creationMode;
    if(creationMode==="local-gold"&&(!["pkgi1","pkgi1-tree"].includes(process.env.BLUSTONE_PACKAGE_MODE??"")||
      !(process.env.BLUSTONE_PACKAGE_NAMES??"").split(",").includes("GUILD.jet")))
      throw new TypeError("Local Guild creation requires selected original Guild resource profile");
    if(creationMode==="local-gold") verifyGuildEmblemSource(readFileSync(repositoryPath(GUILD_EMBLEM_SOURCE.path)));
    const updateMode=Object.hasOwn(options,"guildUpdateMode")?options.guildUpdateMode:process.env.BLUSTONE_GUILD_UPDATE_MODE??"disabled";
    if(updateMode!=="disabled"&&updateMode!=="local-manda-free-first") throw new TypeError("Unknown Guild update mode");
    this.guildUpdateMode=updateMode;
    if(updateMode!=="disabled") {
      if(!["pkgi1","pkgi1-tree"].includes(process.env.BLUSTONE_PACKAGE_MODE??"")||!(process.env.BLUSTONE_PACKAGE_NAMES??"").split(",").includes("GUILD.jet"))
        throw new TypeError("Local Guild update requires selected original Guild resource profile");
      verifyGuildEmblemSource(readFileSync(repositoryPath(GUILD_EMBLEM_SOURCE.path)));
    }
    if(creationMode!=="disabled"||updateMode!=="disabled")
      this.guildBadwordCheck=originalBadwordMatcher(readFileSync(repositoryPath(BADWORD_SOURCE.path)));
    const membershipMode=Object.hasOwn(options,"guildMembershipMode")?options.guildMembershipMode:process.env.BLUSTONE_GUILD_MEMBERSHIP_MODE??"disabled";
    if(membershipMode!=="disabled"&&membershipMode!=="local-public-approval") throw new TypeError("Unknown Guild membership mode");
    this.guildMembershipMode=membershipMode;
    const membershipPolicy=Object.hasOwn(options,"guildMembershipPolicy")?options.guildMembershipPolicy:
      process.env.BLUSTONE_GUILD_MEMBERSHIP_POLICY_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_GUILD_MEMBERSHIP_POLICY_JSON);
    if(membershipPolicy!==undefined||membershipMode!=="disabled") this.guildMembershipPolicy=guildMembershipPolicy(membershipPolicy);
    if(membershipMode!=="disabled") {
      if(!["pkgi1","pkgi1-tree"].includes(process.env.BLUSTONE_PACKAGE_MODE??"")||!(process.env.BLUSTONE_PACKAGE_NAMES??"").split(",").includes("GUILD.jet"))
        throw new TypeError("Local Guild membership requires selected original Guild resource profile");
      verifyGuildEmblemSource(readFileSync(repositoryPath(GUILD_EMBLEM_SOURCE.path)));
    }
    const managementMode=Object.hasOwn(options,"guildManagementMode")?options.guildManagementMode:process.env.BLUSTONE_GUILD_MANAGEMENT_MODE??"disabled";
    if(managementMode!=="disabled"&&managementMode!=="local-management") throw new TypeError("Unknown Guild management mode");
    this.guildManagementMode=managementMode;
    const rolePolicy=Object.hasOwn(options,"guildRolePolicy")?options.guildRolePolicy:
      process.env.BLUSTONE_GUILD_ROLE_POLICY_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_GUILD_ROLE_POLICY_JSON);
    if(rolePolicy!==undefined||managementMode!=="disabled") this.guildRolePolicy=guildRolePolicy(rolePolicy);
    if(managementMode!=="disabled") {
      if(!["pkgi1","pkgi1-tree"].includes(process.env.BLUSTONE_PACKAGE_MODE??"")||!(process.env.BLUSTONE_PACKAGE_NAMES??"").split(",").includes("GUILD.jet"))
        throw new TypeError("Local Guild management requires selected original Guild resource profile");
      verifyGuildEmblemSource(readFileSync(repositoryPath(GUILD_EMBLEM_SOURCE.path)));
    }
    const invitationMode=Object.hasOwn(options,"guildInvitationMode")?options.guildInvitationMode:process.env.BLUSTONE_GUILD_INVITATION_MODE??"disabled";
    if(invitationMode!=="disabled"&&invitationMode!=="local-invitations") throw new TypeError("Unknown Guild invitation mode");
    if(invitationMode!=="disabled"&&membershipMode!=="local-public-approval") throw new TypeError("Local Guild invitations require the complete membership mode/policy");
    this.guildInvitationMode=invitationMode;
    const progression=(key:"guildLevelBenefits"|"guildBenefitStrings"|"guildContributionPoints"|"guildContributionRewards",env:string)=>
      Object.hasOwn(options,key)?options[key]:process.env[env]===undefined?undefined:JSON.parse(process.env[env]!);
    const levels=progression("guildLevelBenefits","BLUSTONE_GUILD_LEVEL_BENEFITS_JSON"),text=progression("guildBenefitStrings","BLUSTONE_GUILD_BENEFIT_STRINGS_JSON"),
      points=progression("guildContributionPoints","BLUSTONE_GUILD_CONTRIBUTION_POINTS_JSON"),rewards=progression("guildContributionRewards","BLUSTONE_GUILD_CONTRIBUTION_REWARDS_JSON");
    if(levels!==undefined) this.guildLevels=Object.freeze(guildLevelBenefits(levels).map(row=>Object.freeze(row)));
    if(text!==undefined) this.guildBenefitText=Object.freeze(guildBenefitStrings(text));
    if(points!==undefined) this.guildPoints=Object.freeze(guildContributionPoints(points));
    if(rewards!==undefined) this.guildRewards=Object.freeze(guildContributionRewards(rewards,knownItems));
    const fuelMode=options.guildFuelMode??process.env.BLUSTONE_GUILD_FUEL_MODE??"disabled";
    if(fuelMode!=="disabled"&&fuelMode!=="local-requests"&&fuelMode!=="local-ap-credit")throw new TypeError("Unknown Guild fuel mode");
    this.guildFuelMode=fuelMode;
    const guildEconomyMode = options.guildEconomyMode ?? process.env.BLUSTONE_GUILD_ECONOMY_MODE ?? "disabled";
    const objectiveMode = options.socialObjectiveMode ?? process.env.BLUSTONE_SOCIAL_OBJECTIVE_MODE ?? "disabled";
    if (!["disabled","local-weekly"].includes(guildEconomyMode) || !["disabled","local-weekly"].includes(objectiveMode))
      throw new TypeError("Unknown Guild economy or social objective mode");
    this.guildEconomyEnabled = guildEconomyMode === "local-weekly";
    this.socialObjectiveEnabled = objectiveMode === "local-weekly";
    if ((this.guildEconomyEnabled || this.socialObjectiveEnabled) && !this.stateFile ||
        this.socialObjectiveEnabled && !this.veteranGiftPolicy)
      throw new TypeError("Guild economy and social objectives require persistent state and enabled Veteran gifts for social rewards");
    const fuelRaw=Object.hasOwn(options,"guildFuelRequestSeconds")?options.guildFuelRequestSeconds:process.env.BLUSTONE_GUILD_FUEL_REQUEST_SECONDS;
    const fuelSeconds=typeof fuelRaw==="string"&&/^[1-9]\d*$/.test(fuelRaw)?Number(fuelRaw):fuelRaw;
    if(fuelSeconds!==undefined&&(typeof fuelSeconds!=="number"||!Number.isInteger(fuelSeconds)||fuelSeconds<1||fuelSeconds>86400))throw new TypeError("Guild fuel request seconds require explicit1..86400");
    this.guildFuelRequestSeconds=fuelSeconds as number|undefined;
    if(fuelMode!=="disabled"&&(!this.stateFile||!this.guildChatEnabled()||fuelSeconds===undefined||!this.guildPoints||this.guildPoints["4"]<0))
      throw new TypeError("Guild fuel records require persistent state, local Guild Chat, explicit request lifetime and nonnegative action4 points");
    const rawOvercome=Object.hasOwn(options,"hunterOvercomePolicy")?options.hunterOvercomePolicy:
      process.env.BLUSTONE_HUNTER_OVERCOME_POLICY_JSON===undefined?undefined:JSON.parse(process.env.BLUSTONE_HUNTER_OVERCOME_POLICY_JSON);
    const useDefaultOvercome = !explicitOvercomeMode && rawOvercome === undefined;
    if(this.hunterOvercomeMode!=="disabled" && !useDefaultOvercome)
      this.configuredOvercomePolicy=configuredHunterOvercome(rawOvercome,this.knownOvercomeItems());
    else if(rawOvercome!==undefined)throw new TypeError("Hunter transcendence policy requires local-configured mode");
    const migrated = stateFile && existsSync(stateFile) ? this.restore(readFileSync(stateFile, "utf8")) : false;
    if (useDefaultOvercome)
      this.configuredOvercomePolicy = this.capturedOvercomePolicy ??
        configuredHunterOvercome(ordinaryTranscendenceCandidate(), this.knownOvercomeItems());
    // Validate every account/session before exposing a migrated save.
    const boundLegacyOvercome = this.validateOvercomeHistory(useDefaultOvercome);
    this.validateMirageRuns();
    if (migrated || boundLegacyOvercome) this.persist();
  }

  private restore(serialized: string) {
    let namespaceMigrated = false;
    const saved: unknown = parseStateWithGemIds(serialized);
    if (!isRecord(saved) || typeof saved.version !== "number" || !Number.isInteger(saved.version) ||
        saved.version < 1 || saved.version > 28 || !Array.isArray(saved.accounts) || !Array.isArray(saved.transportKeys) ||
        (saved.version >= 2 ? !Array.isArray(saved.dispatches) : saved.dispatches !== undefined) ||
        (saved.version >= 3 ? !Array.isArray(saved.quests) : saved.quests !== undefined)) {
      throw new Error("Unsupported or malformed local state; refusing to overwrite it");
    }
    if(saved.mirageRuns!==undefined&&saved.version < 12)throw new TypeError("Mirage run journals require schema12");
    if((saved.version===12||saved.version===13||saved.version===14)&&(!Array.isArray(saved.mirageRuns)||!saved.mirageRuns.length))throw new TypeError("Schema12 requires captured Mirage run journals");
    if(saved.mirageSeries!==undefined&&saved.version < 14)throw new TypeError("Mirage re-entry journals require schema14");
    if(saved.version===14&&(!Array.isArray(saved.mirageSeries)||!saved.mirageSeries.length))throw new TypeError("Schema14 requires captured Mirage re-entry journals");
    if(saved.fishingCasts!==undefined&&saved.version < 15)throw new TypeError("Fishing cast journals require schema15");
    if(saved.version===15&&(!Array.isArray(saved.fishingCasts)||!saved.fishingCasts.length))throw new TypeError("Schema15 requires captured fishing casts");
    if(saved.gemPolishJournals!==undefined&&saved.version < 16)throw new TypeError("Gem polish journals require schema16");
    if(saved.version===16&&(!Array.isArray(saved.gemPolishJournals)||!saved.gemPolishJournals.length))throw new TypeError("Schema16 requires completed supplied Gem polish work");
    if(saved.fishingTutorials!==undefined&&saved.version < 17)throw new TypeError("Fishing tutorial journals require schema17");
    if(saved.version===17&&(!Array.isArray(saved.fishingTutorials)||!saved.fishingTutorials.length))throw new TypeError("Schema17 requires captured fishing tutorial settlement");
    const hasPaidFinish=Array.isArray(saved.dispatches)&&saved.dispatches.some(row=>Array.isArray(row)&&isRecord(row[1])&&isRecord(row[1].active)&&Object.hasOwn(row[1].active,"paid_finish"));
    if(hasPaidFinish&&saved.version < 18)throw new TypeError("Paid dispatch finish requires state schema18");
    if(saved.version===18&&!hasPaidFinish)throw new TypeError("Schema18 requires captured paid dispatch finish");
    const hasRowSkips=Array.isArray(saved.dispatches)&&saved.dispatches.some(row=>Array.isArray(row)&&isRecord(row[1])&&isRecord(row[1].active)&&Object.hasOwn(row[1].active,"row_skips"));
    if(hasRowSkips&&saved.version < 19)throw new TypeError("Dispatch row skips require state schema19");
    if(saved.version===19&&!hasRowSkips)throw new TypeError("Schema19 requires captured dispatch row skips");
    if(saved.guildFuelLedger!==undefined&&saved.version < 20)throw new TypeError("Guild fuel ledger requires state schema20");
    if((saved.version===20||saved.guildFuelLedger!==undefined)&&(!isRecord(saved.guildFuelLedger)||!Array.isArray(saved.guildFuelLedger.requests)||!saved.guildFuelLedger.requests.length))
      throw new TypeError("Schema20 requires a captured Guild fuel request ledger");
    const hasMirageRevive=Array.isArray(saved.mirageRuns)&&saved.mirageRuns.some(row=>Array.isArray(row)&&isRecord(row[1])&&isRecord(row[1].policy)&&row[1].policy.revive_prices!==undefined);
    if(hasMirageRevive&&saved.version < 13)throw new TypeError("Mirage first-aid policies require schema13");
    if(saved.version===13&&!hasMirageRevive)throw new TypeError("Schema13 requires captured Mirage first-aid policy");
    if(saved.hunterOvercomePolicy!==undefined&&saved.version < 11)throw new TypeError("Captured Hunter transcendence policy requires schema11");
    if(saved.version===11&&saved.hunterOvercomePolicy===undefined)throw new TypeError("Schema11 requires a captured Hunter transcendence policy");
    if(saved.hunterOvercomePolicy!==undefined) {
      this.capturedOvercomePolicy=configuredHunterOvercome(saved.hunterOvercomePolicy,this.knownOvercomeItems());
      if(this.configuredOvercomePolicy&&hunterOvercomeFingerprint(this.configuredOvercomePolicy)!==hunterOvercomeFingerprint(this.capturedOvercomePolicy))
        throw new TypeError("Configured transcendence policy differs from captured earned policy; refusing silent stat/cost changes");
    }
    if(saved.version < 10&&Array.isArray(saved.gameStates)&&saved.gameStates.some(row=>Array.isArray(row)&&isRecord(row[1])&&Object.hasOwn(row[1],"dorm_expansion")))
      throw new TypeError("Paid dorm expansion requires state schema10");
    if(saved.version < 9&&Array.isArray(saved.gameStates)&&saved.gameStates.some(row=>Array.isArray(row)&&isRecord(row[1])&&
      [row[1].fuel_shop,row[1].bp_shop].some(shop=>isRecord(shop)&&Object.hasOwn(shop,"coupon"))))
      throw new TypeError("Resource coupon counters require state schema9");
    const ids = new Set<number>();
    for (const raw of saved.accounts) {
      if (!isRecord(raw) || !Number.isSafeInteger(raw.pvid) || Number(raw.pvid) < 1 ||
        !["deviceId", "nickname", "token", "webToken", "snsId", "pushToken"].every((key) => typeof raw[key] === "string") ||
        !raw.token || !Number.isSafeInteger(raw.serverId) || !isRecord(raw.extraData)) {
        throw new Error("Malformed account in local state; refusing to overwrite it");
      }
      if(raw.rupeeShopCounter!==undefined&&saved.version < 8)throw new TypeError("Rupee shop counters require state schema8");
      if(raw.profileSettings!==undefined&&saved.version < 7)throw new TypeError("Profile settings require state schema7 or newer");
      if(raw.baitShopCounter!==undefined&&saved.version < 6)throw new TypeError("Bait purchase counters require state schema6 or newer");
      if(raw.arenaComments!==undefined&&saved.version < 5)throw new TypeError("Arena comments require state schema5 or newer");
      const account = normalizeStoredAccount(raw);
      if (ids.has(account.pvid) || this.accountsByDevice.has(account.deviceId) || this.accountsByPvid.has(account.pvid)) {
        throw new Error("Duplicate account in local state");
      }
      ids.add(account.pvid);
      this.indexAccount(account);
      this.nextPvid = Math.max(this.nextPvid, account.pvid + 1);
    }
    if(saved.version===8&&![...this.accountsByPvid.values()].some(account=>account.rupeeShopCounter!==undefined))
      throw new TypeError("Schema8 requires captured Rupee purchases");
    if(saved.version===7&&![...this.accountsByPvid.values()].some(account=>account.profileSettings!==undefined))
      throw new TypeError("Schema7 requires captured profile edits");
    if(saved.version===6&&![...this.accountsByPvid.values()].some(account=>account.baitShopCounter!==undefined))
      throw new TypeError("Schema6 requires captured bait purchases");
    if(saved.version===5&&![...this.accountsByPvid.values()].some(account=>account.arenaComments!==undefined))
      throw new TypeError("Schema5 requires captured Arena comments");
    if (saved.socialLikes !== undefined)
      this.socialLikes = normalizeSocialLikes(saved.socialLikes, (pvid) => this.socialAccountProfile(pvid));
    if(saved.guilds!==undefined) this.guilds=establishedGuildRecords(saved.guilds,this.accountsByPvid);
    if(saved.guildFuelLedger!==undefined)this.guildFuelLedger=normalizeGuildFuelLedger(saved.guildFuelLedger,this.guilds??[],this.accountsByPvid);
    if(saved.guildPending!==undefined) this.guildPending=guildApplications(saved.guildPending,this.guilds??[],this.accountsByPvid);
    if(saved.guildNotifications!==undefined) this.guildNotifications=guildNotificationState(saved.guildNotifications,this.accountsByPvid,this.guildServerScopes());
    if(saved.guildInvitations!==undefined) this.guildInvitations=guildInvitationState(saved.guildInvitations,this.guilds??[],this.accountsByPvid,this.guildNotifications??[]);
    if(saved.nextGuildNotificationId!==undefined) {
      const maximum=Math.max(0,...(this.guildNotifications??[]).map(row=>row.id));
      if(typeof saved.nextGuildNotificationId!=="number"||!Number.isInteger(saved.nextGuildNotificationId)||saved.nextGuildNotificationId<=maximum||saved.nextGuildNotificationId>0x1_0000_0000)
        throw new TypeError("Malformed/colliding Guild notification allocator");
      this.nextGuildNotificationId=saved.nextGuildNotificationId;
    }
    if(saved.nextGuildId!==undefined) {
      const maximum=Math.max(0,...(this.guilds??[]).map(record=>record.id));
      if(typeof saved.nextGuildId!=="number"||!Number.isInteger(saved.nextGuildId)||saved.nextGuildId<=maximum||saved.nextGuildId>0x1_0000_0000)
        throw new TypeError("Malformed/colliding local Guild allocator; refusing to overwrite state");
      this.nextGuildId=saved.nextGuildId;
    }
    if (saved.socialFriends !== undefined) {
      this.socialFriends = normalizeSocialFriends(saved.socialFriends);
      for (const relation of this.socialFriends.relations) {
        const from = this.accountsByPvid.get(relation.from_pvid), to = this.accountsByPvid.get(relation.to_pvid);
        if (!from || !to || from.serverId !== to.serverId)
          throw new Error("Local friend relationship references unknown or different-server accounts");
      }
    }
    if (Array.isArray(saved.gameStates)) {
      const gamePvids = new Set<number>();
      for (const row of saved.gameStates) {
        if (!Array.isArray(row) || row.length !== 2 || !Number.isSafeInteger(row[0])) throw new Error("Malformed game state in local state");
        if (gamePvids.has(Number(row[0]))) throw new Error("Duplicate game state in local state; refusing to overwrite ownership");
        gamePvids.add(Number(row[0]));
        if (![...this.accountsByToken.values()].some((account) => account.pvid === row[0])) throw new Error("Game state references unknown account");
        if (!this.options.legacyCardIds || (isRecord(row[1]) && row[1].card_instance_namespace === 1))
          validateRawCardInstanceRoster(row[1]);
        const normalized = normalizeLocalGameState(row[1]);
        const game = !this.options.legacyCardIds || normalized.card_instance_namespace === 1
          ? migrateCardInstanceNamespace(normalized) : normalized;
        namespaceMigrated ||= game.card_instance_namespace === 1 && normalized.card_instance_namespace !== 1;
        assertOwnedCardCompatibility(game);
        this.validateOwnedGems(game);
        this.gameByPvid.set(Number(row[0]), game);
        if (!isRecord(row[1]) || !Number.isSafeInteger(row[1].ap_updated_at) || !Number.isSafeInteger(row[1].bp_updated_at) || !Array.isArray(row[1].recruited_cards) || !Array.isArray(row[1].starter_cards) || !Array.isArray(row[1].decks) || !isRecord(row[1].stage_achievements)) {
          this.pendingGameMigrations.add(Number(row[0]));
        }
      }
    }
    if(saved.version===9&&![...this.gameByPvid.values()].some(game=>game.fuel_shop.coupon!==undefined||game.bp_shop.coupon!==undefined))
      throw new TypeError("Schema9 requires captured resource coupon history");
    if(saved.version===10&&![...this.gameByPvid.values()].some(game=>game.dorm_expansion!==undefined))
      throw new TypeError("Schema10 requires captured paid dorm expansion");
    if(saved.dispatches!==undefined) {
      if(!Array.isArray(saved.dispatches))throw new TypeError("Malformed dispatch journal collection");
      for(const row of saved.dispatches) {
        if(!Array.isArray(row)||row.length!==2||!Number.isSafeInteger(row[0])||!this.accountsByPvid.has(row[0])||this.dispatches.has(row[0]))throw new TypeError("Invalid dispatch journal owner");
        const journal=normalizeDispatch(row[1]),game=this.gameByPvid.get(row[0]);
        if(!game||journal.active&&journal.active.deck.some(id=>![...game.starter_cards,...game.recruited_cards].some(card=>card.inst_id===id)))throw new TypeError("Dispatch owned Hunter commitment unavailable");
        if (journal.active?.guided && game.opening_dispatch !== "ready")
          throw new TypeError("Guided Dispatch requires an earned Lapis encounter");
        const scarAward = journal.active?.guided_scar_exp;
        if (scarAward && (scarAward.inst_id !== game.opening_recruit ||
            !game.recruited_cards.some(card => card.inst_id === scarAward.inst_id && card.ref_id === "032")))
          throw new TypeError("Guided Dispatch XP requires the recruited Scar");
        this.dispatches.set(row[0],journal);
      }
    }
    if(saved.quests!==undefined) {
      for(const row of saved.quests as unknown[]) {
        if(!Array.isArray(row)||row.length!==2||!Number.isSafeInteger(row[0])||!this.accountsByPvid.has(row[0])||!this.gameByPvid.has(row[0])||this.quests.has(row[0]))throw new TypeError("Invalid quest journal owner");
        const journal=localQuestJournal(row[1],new Set(starterStages.stage.filter(row=>row.id.startsWith("n_")).map(row=>row.id)));
        if(journal.linear&&saved.version < 4)throw new TypeError("Linear quests require state schema4 or newer");this.quests.set(row[0],journal);
      }
    }
    if(saved.version===4&&![...this.quests.values()].some(row=>row.linear))throw new TypeError("Schema4 requires captured linear sequence");
    if(saved.mirageRuns!==undefined)for(const row of saved.mirageRuns as unknown[]) {
      if(!Array.isArray(row)||row.length!==2||!Number.isSafeInteger(row[0])||!this.accountsByPvid.has(row[0])||!this.gameByPvid.has(row[0])||this.mirageRuns.has(row[0]))throw new TypeError("Invalid Mirage journal owner");
      this.mirageRuns.set(row[0],normalizeMirageRun(row[1]));
    }
    if(saved.mirageSeries!==undefined)for(const row of saved.mirageSeries as unknown[]) {
      if(!Array.isArray(row)||row.length!==2||!Number.isSafeInteger(row[0])||!this.mirageRuns.has(row[0])||this.mirageSeries.has(row[0]))throw new TypeError("Invalid Mirage re-entry journal owner");
      this.mirageSeries.set(row[0],normalizeMirageSeries(row[1],this.mirageRuns.get(row[0])!));
    }
    if(saved.fishingCasts!==undefined)for(const row of saved.fishingCasts as unknown[]) {
      if(!Array.isArray(row)||row.length!==2||!Number.isSafeInteger(row[0])||!this.accountsByPvid.has(row[0])||!this.gameByPvid.has(row[0])||this.fishingCasts.has(row[0]))
        throw new TypeError("Invalid fishing cast journal owner");
      const journal=normalizeFishingCasts(row[1],this.fishingItems,this.fishingCatalogue);
      const activeCastOwner=this.labFishingCastOwner===undefined||String(row[0])===this.labFishingCastOwner;
      if(activeCastOwner&&this.fishingCastPolicy&&JSON.stringify({...journal.policy,on_win:this.fishingCastPolicy.on_win})!==JSON.stringify(this.fishingCastPolicy))
        throw new TypeError("Configured fishing policy differs from captured casts");
      if(activeCastOwner&&this.fishingBindings&&JSON.stringify(this.fishingBindings[String(row[0])]??[])!==JSON.stringify(journal.base_bindings))
        throw new TypeError("Configured fishing ownership bindings differ from captured casts");
      validateFishingCastStock(this.gameByPvid.get(row[0])!,journal,new Set(this.fishingItems.filter(item=>item.use_type===17).map(item=>item.id)));
      this.fishingCasts.set(row[0],journal);
    }
    if(saved.fishingTutorials!==undefined)for(const row of saved.fishingTutorials as unknown[]) {
      if(!Array.isArray(row)||row.length!==2||!Number.isSafeInteger(row[0])||!this.accountsByPvid.has(row[0])||!this.gameByPvid.has(row[0])||this.fishingTutorials.has(row[0]))
        throw new TypeError("Invalid fishing tutorial journal owner");
      const journal=normalizeFishingTutorial(row[1],this.fishingItems,this.fishingCatalogue);
      if(this.fishingTutorialPolicy&&JSON.stringify(journal.policy)!==JSON.stringify(this.fishingTutorialPolicy))throw new TypeError("Configured tutorial differs from captured fishing tutorial");
      validateFishingTutorialStock(this.gameByPvid.get(row[0])!,journal);
      this.fishingTutorials.set(row[0],journal);
    }
    if(saved.gemPolishJournals!==undefined)for(const row of saved.gemPolishJournals as unknown[]) {
      if(!Array.isArray(row)||row.length!==2||!Number.isSafeInteger(row[0])||!this.gameByPvid.has(row[0])||!this.accountsByPvid.has(row[0])||this.gemPolishJournals.has(row[0]))throw new TypeError("Invalid Gem polish journal owner");
      const journal=normalizeGemPolish(row[1],this.gemReferences,this.gemLevelPrices),configured=this.gemPolishPolicies?.get(row[0]);
      if(configured&&!sameGemPolishPolicy(journal,configured))throw new TypeError("Configured Gem polish sequence differs from captured work");
      validateGemPolishHistory(journal,this.gameByPvid.get(row[0])!.owned_gems??[]);
      this.gemPolishJournals.set(row[0],journal);
    }
    for (const row of saved.transportKeys) {
      if (!Array.isArray(row) || row.length !== 2 || typeof row[0] !== "string" || typeof row[1] !== "string") throw new Error("Malformed transport state");
      const key = Buffer.from(row[1], "base64");
      if (key.length !== 48 || this.sharedSecretsByAccessToken.has(row[0])) throw new Error("Invalid transport key in local state");
      this.sharedSecretsByAccessToken.set(row[0], key);
    }
    if (Array.isArray(saved.sessionBindings)) {
      for (const row of saved.sessionBindings) {
        if (!Array.isArray(row) || row.length !== 2 || typeof row[0] !== "string" || !Number.isSafeInteger(row[1]) || Number(row[1]) < 0) {
          throw new Error("Malformed session binding in local state");
        }
        if (!this.sharedSecretsByAccessToken.has(row[0]) || (Number(row[1]) > 0 && !this.accountsByPvid.has(Number(row[1])))) {
          throw new Error("Session binding references unknown state");
        }
        this.sessionPvidByAccessToken.set(row[0], Number(row[1]));
      }
    }
    if (Number.isSafeInteger(saved.selectedServer)) this.selectedServer = Number(saved.selectedServer);
    const hasMarketHistory = [...this.gameByPvid.values()].some(game => game.fight_chip_market_serial !== undefined);
    if (saved.version === 21 && !hasMarketHistory)
      throw new TypeError("Schema21 requires Fight Chip Market purchase history");
    if ((saved.version === 28) !== this.hasBlitzAutoRegistration())
      throw new TypeError("Automatic weekly Blitz registration requires schema28");
    if (saved.version < 28 && (saved.version >= 24) !== [...this.gameByPvid.values()].some(game=>game.blitz_entry !== undefined))
      throw new TypeError("Guild Blitz registration requires schema24");
    if (saved.version < 28 && (saved.version === 27) !== this.hasBlitzResults()) throw new TypeError("Blitz award records require schema27");
    if (saved.version < 27 && (saved.version === 26) !== this.hasBlitzCombat()) throw new TypeError("Blitz combat records require schema26");
    if (saved.version < 27 && (saved.version >= 25) !== (this.hasBlitzField() || this.hasBlitzCombat()))
      throw new TypeError("Blitz defender records require schema25");
    const occupied = new Set<string>();
    for (const [pvid,game] of this.gameByPvid) {
      const entry=game.blitz_entry;
      const parcel=entry && game.special_supply.rows.find(row=>row.stage_id===entry.season);
      if (parcel && (!entry.result || !entry.result.mvp.some(member=>member.pvid===pvid)))
        throw new TypeError("Weekly Blitz award is missing its scoring participant");
      if (!entry?.teams) continue;
      for (const team of entry.teams) {
        const slot=[this.accountsByPvid.get(pvid)!.serverId,entry.season,entry.guild,team.camp,team.order].join("/");
        if (occupied.has(slot)) throw new TypeError("Multiple Blitz defenders occupy one slot");
        occupied.add(slot);
      }
    }
    if (saved.version < 24 && (saved.version === 23) !== this.hasPlayerMail())
      throw new TypeError("Player mail history requires state schema23");
    if (saved.version >= 23) validatePlayerMailOwners(this.gameByPvid);
    if (saved.version < 23 && (saved.version === 22) !== this.requiresCouponMailSchema())
      throw new TypeError("Weekly coupon mailbox history requires state schema22");
    return namespaceMigrated || (hasMarketHistory && saved.version < 21);
  }

  private hasBlitzAutoRegistration() {
    return this.guilds?.some(guild=>guild.members.some(member=>member.blitzAutoAt!==undefined)) ?? false;
  }

  private hasBlitzResults() {
    return [...this.gameByPvid.values()].some(g=>g.blitz_entry?.result || g.special_supply.rows.some(row=>row.blitz));
  }

  private hasBlitzCombat() {
    return [...this.gameByPvid.values()].some(({blitz_entry})=>blitz_entry?.combat || blitz_entry?.teams?.some(t=>t.attempts!==undefined || t.hp!==undefined || t.defenses!==undefined));
  }

  private hasBlitzField() {
    return [...this.gameByPvid.values()].some(({blitz_entry})=>blitz_entry?.reservation || blitz_entry?.teams || blitz_entry?.orders);
  }

  private hasPlayerMail() {
    return [...this.gameByPvid.values()].some(({mail}) => mail.sent !== undefined ||
      mail.sent_deleted !== undefined || mail.received.some(row => row.peer !== undefined));
  }

  private requiresCouponMailSchema() {
    return [...this.gameByPvid.values()].some(({mail}) => mail.received.length > 100 ||
      mail.deleted.length > 100 || mail.received.some(row => row.social_coupon !== undefined));
  }

  private persist() {
    if (!this.stateFile) return;
    mkdirSync(path.dirname(this.stateFile), { recursive: true });
    // Older writers must refuse journals/settings they cannot preserve.
    const dorms=[...this.gameByPvid.values()].some(game=>game.dorm_expansion!==undefined);
    const resourceCoupons=[...this.gameByPvid.values()].some(game=>game.fuel_shop.coupon!==undefined||game.bp_shop.coupon!==undefined);
    const rupees=[...this.accountsByPvid.values()].some(account=>account.rupeeShopCounter!==undefined);
    const profiles=[...this.accountsByPvid.values()].some(account=>account.profileSettings!==undefined);
    const bait=[...this.accountsByPvid.values()].some(account=>account.baitShopCounter!==undefined);
    const comments=[...this.accountsByPvid.values()].some(account=>account.arenaComments!==undefined);
    const paidRows=[...this.dispatches.values()].some(row=>row.active?.row_skips?.length);
    const paidFinish=[...this.dispatches.values()].some(row=>row.active?.paid_finish);
    const fuelLedger=this.guildFuelLedger?reconcileGuildFuelMembership(this.guildFuelLedger,this.guilds??[],this.accountsByPvid):undefined;
    const marketHistory = [...this.gameByPvid.values()].some(game => game.fight_chip_market_serial !== undefined);
    const playerMail = this.hasPlayerMail();
    const blitz = [...this.gameByPvid.values()].some(game=>game.blitz_entry !== undefined);
    const automaticBlitz = this.hasBlitzAutoRegistration();
    const couponMail = automaticBlitz || blitz || playerMail || this.requiresCouponMailSchema();
    const snapshot = { version: automaticBlitz?28:this.hasBlitzResults()?27:this.hasBlitzCombat()?26:this.hasBlitzField()?25:blitz?24:playerMail?23:couponMail?22:marketHistory?21:fuelLedger?20:paidRows?19:paidFinish?18:this.fishingTutorials.size?17:this.gemPolishJournals.size?16:this.fishingCasts.size?15:this.mirageSeries.size?14:[...this.mirageRuns.values()].some(run=>run.policy.revive_prices!==undefined)?13:this.mirageRuns.size?12:this.capturedOvercomePolicy?11:dorms?10:resourceCoupons?9:rupees?8:profiles?7:bait?6:comments?5:[...this.quests.values()].some(row=>row.linear)?4:this.quests.size?3:this.dispatches.size?2:1, selectedServer: this.selectedServer,
      ...(couponMail||marketHistory||fuelLedger||paidRows||paidFinish||this.fishingTutorials.size||this.gemPolishJournals.size||this.fishingCasts.size||this.mirageRuns.size||this.capturedOvercomePolicy||dorms||resourceCoupons||rupees||profiles||bait||comments||this.dispatches.size||this.quests.size?{dispatches:[...this.dispatches]}:{}),
      ...(couponMail||marketHistory||fuelLedger||paidRows||paidFinish||this.fishingTutorials.size||this.gemPolishJournals.size||this.fishingCasts.size||this.mirageRuns.size||this.capturedOvercomePolicy||dorms||resourceCoupons||rupees||profiles||bait||comments||this.quests.size?{quests:[...this.quests]}:{}),
      ...(this.socialFriends === undefined ? {} : { socialFriends: this.socialFriends }),
      ...(this.socialLikes === undefined ? {} : { socialLikes: this.socialLikes }),
      ...(this.guilds === undefined ? {} : { guilds: this.guilds }),
      ...(fuelLedger?{guildFuelLedger:fuelLedger}:{}),
      ...(this.nextGuildId === undefined ? {} : { nextGuildId: this.nextGuildId }),
      ...(this.guildPending === undefined ? {} : { guildPending: this.guildPending }),
      ...(this.guildNotifications===undefined?{}:{guildNotifications:this.guildNotifications}),
      ...(this.guildInvitations===undefined?{}:{guildInvitations:this.guildInvitations}),
      ...(this.nextGuildNotificationId===undefined?{}:{nextGuildNotificationId:this.nextGuildNotificationId}),
      ...(this.capturedOvercomePolicy?{hunterOvercomePolicy:this.capturedOvercomePolicy}:{}),
      ...(this.mirageRuns.size?{mirageRuns:[...this.mirageRuns]}:{}),
      ...(this.mirageSeries.size?{mirageSeries:[...this.mirageSeries]}:{}),
      ...(this.fishingCasts.size?{fishingCasts:[...this.fishingCasts]}:{}),
      ...(this.fishingTutorials.size?{fishingTutorials:[...this.fishingTutorials]}:{}),
      ...(this.gemPolishJournals.size?{gemPolishJournals:[...this.gemPolishJournals]}:{}),
      accounts: [...this.accountsByDevice.values()],
      gameStates: [...this.gameByPvid].map(([pvid, game]) => [pvid, game]),
      transportKeys: [...this.sharedSecretsByAccessToken].map(([token, key]) => [token, key.toString("base64")]),
      sessionBindings: [...this.sessionPvidByAccessToken].map(([token, pvid]) => [token, pvid]),
    };
    // Single-process local store. Contains secrets; never publish or expose it.
    const temporary = `${this.stateFile}.tmp`;
    writeFileSync(temporary, JSON.stringify(snapshot), { mode: 0o600 });
    renameSync(temporary, this.stateFile);
    if(fuelLedger)this.guildFuelLedger=fuelLedger;
  }

  resourceVersion = Number(process.env.BLUSTONE_RESOURCE_VERSION ?? 0);

  envelope<T>(data: T, extra: Record<string, unknown> = {}): Record<string, unknown> {
    return {
      // Native CPVDataMgr::ParseLauncherResp maps JSON result_code=1 to success.
      // Keep transport/protocol fields at zero; they are distinct from the
      // application result code.
      result_code: 1,
      protocol_code: 0,
      code: 0,
      // The recovered account callbacks parse the response payload from
      // `ret_data`; the launcher flow in this build consumes `data`. Emit
      // both names so the replica matches both native response families.
      ret_data: data,
      data,
      ...extra,
    };
  }

  failure(code = 2001, reason = "authentication failed"): Record<string, unknown> {
    const data = {
      pvid: 0,
      vs_token: "",
      nick_name: "",
      otp: "",
      sns_list: {},
      server_url: this.baseUrl,
      error: reason,
    };
    return {
      result_code: code,
      protocol_code: 0,
      code,
      ret_data: data,
      data,
    };
  }

  private indexAccount(account: Account): void {
    this.accountsByDevice.set(account.deviceId, account);
    this.accountsByPvid.set(account.pvid, account);
    if (account.email) this.accountsByEmail.set(account.email, account);
    for (const credential of [account.token, account.vsToken, account.otp]) {
      if (credential) this.accountsByToken.set(credential, account);
    }
  }

  private replaceOtp(account: Account): void {
    for (const [credential, candidate] of this.accountsByToken) {
      if (candidate === account && credential !== account.token && credential !== account.vsToken) {
        this.accountsByToken.delete(credential);
      }
    }
    account.otp = generateOTP();
    this.accountsByToken.set(account.otp, account);
  }

  private createAccount(deviceId: string, payload: Record<string, unknown>, isGuest = true): Account {
    const email = normalizeEmail(String(payload.email ?? payload.email_address ?? ""));
    const vsToken = randomCredential();
    const account: Account = {
      pvid: this.nextPvid++,
      deviceId,
      nickname: String(payload.nickname ?? payload.nick_name ?? (email ? email.split("@")[0] : `Captain${this.nextPvid - 1}`)),
      token: vsToken,
      webToken: `web-${crypto.randomBytes(14).toString("base64url")}`,
      serverId: 1,
      snsId: String(payload.sns_id ?? ""),
      pushToken: "",
      extraData: isRecord(payload.extra_data) ? payload.extra_data : {},
      email,
      isGuest,
      vsToken,
      otp: generateOTP(),
      snsList: email ? { "0": email } : { "0": "" },
      beginUtc: Math.floor(Date.now() / 1000),
      lastLoginAt: 0,
      passwordHash: "",
    };
    this.indexAccount(account);
    this.persist();
    return account;
  }

  private accessTokenFromHeaders(headers: Record<string, string>): string {
    return String(headers["pv-accesstoken"] ?? headers["pv-access-token"] ?? "");
  }

  private bindTransportSession(headers: Record<string, string>, pvid: number): void {
    const accessToken = this.accessTokenFromHeaders(headers);
    if (!accessToken) return;
    if (!this.sharedSecretsByAccessToken.has(accessToken)) throw new NativeAuthError(2001, "unknown transport session");
    const current = this.sessionPvidByAccessToken.get(accessToken) ?? 0;
    if (current !== 0 && current !== pvid) throw new NativeAuthError(2001, "transport session identity mismatch");
    this.sessionPvidByAccessToken.set(accessToken, pvid);
  }

  private sessionPvid(headers: Record<string, string>): number {
    const accessToken = this.accessTokenFromHeaders(headers);
    return accessToken ? this.sessionPvidByAccessToken.get(accessToken) ?? 0 : 0;
  }

  private pvidFromPayload(payload: Record<string, unknown>): number {
    const value = Number(payload.pvid ?? 0);
    return Number.isSafeInteger(value) && value > 0 ? value : 0;
  }

  accountFor(payload: Record<string, unknown>, headers: Record<string, string>, now=Date.now()): Account {
    const account = this.resolveAccount(payload, headers);
    this.bindTransportSession(headers, account.pvid);
    this.settleAutomaticBlitzEntries(account.serverId,now);
    return account;
  }

  private resolveAccount(payload: Record<string, unknown>, headers: Record<string, string>): Account {
    const credential = String(payload.otp ?? payload.token ?? "");
    const vsToken = String(payload.vs_token ?? payload.vsToken ?? "");
    const requestPvid = this.pvidFromPayload(payload);
    const boundPvid = this.sessionPvid(headers);
    let account = this.accountsByToken.get(credential) ?? this.accountsByToken.get(vsToken);

    if (boundPvid > 0) {
      if (account && account.pvid !== boundPvid) throw new NativeAuthError(2001, "request identity does not match transport session");
      account = this.accountsByPvid.get(boundPvid);
      if (!account) throw new NativeAuthError(2001, "account does not exist");
    } else if (account && requestPvid > 0 && account.pvid !== requestPvid) {
      throw new NativeAuthError(2001, "pvid does not match credential");
    }

    if (!account) throw new NativeAuthError(2001, "authenticated account required");
    return account;
  }

  private accountResponse(account: Account): Record<string, unknown> {
    const data = { ...this.accountSnapshot(account), ...this.baseInfo(), tuto: this.tutorialState(this.gameFor(account)) };
    return this.envelope(data, { ...data });
  }

  /**
   * Tutorial completion list sent to the client.
   *
   * On by default because a replica cannot run the tutorial battles, and the
   * client will not leave the title scene or reach stage selection while the
   * tutorial state says otherwise. `BLUSTONE_TUTORIAL_COMPLETE=0` falls back to
   * the single-entry fixture, which is the honest "new player" state and is
   * what the newbiew flow should use once the tutorial battles are implemented.
   */
  private tutorialState(game?: LocalGameState): LocalTutorialState[] {
    const base = process.env.BLUSTONE_TUTORIAL_COMPLETE === "0"
      ? createLocalGameState().tutorial : completeTutorialList();
    return this.accountTutorialRows(base, game);
  }

  private accountTutorialRows(base:LocalTutorialState[], game?:LocalGameState) {
    // The normal Airport still requires earned Red Rock 7 stars. Eligible
    // players enter ordinary Fishing directly when first-catch mode is off.
    const fishing = game && this.fishingCastMode==="local-configured" && this.fishingTutorialMode==="disabled" &&
      dispatchStageCleared(game,"n_03_07") ? [{type:27,step:2,is_cleared:1}] : [];
    // 2/0 selects the map implementation. The ordinary map works from stage 1.
    // 2/1 controls the Area 3 result and Village scout tutorial separately.
    if (!game && openingProgressionEnabled) {
      // The launcher has no account yet. Login supplies the saved formation ACK.
      return mergeTutorialRows(base.map(row => row.type === 2 && row.step === 2 ? {...row,is_cleared:0} : row));
    }
    if (game?.opening_recruit === undefined) return mergeTutorialRows(base, game?.tutorial ?? [], fishing);
    const rows = base.filter(row => !(row.type === 2 && row.step <= 2) && !(row.type === 8 && row.step <= 1));
    // The native Gym door checks Area 7 achievements. Leave these two ACKs
    // pending on account sync until the corresponding lesson is acknowledged.
    const captain = game.starter_cards.find(card => card.ref_id === "009");
    const pastGym = !captain || Number(captain.rank) > 1 || game.cleared_stage_ids.includes("n_01_08");
    // After the victory, Village's NPC factory also consults 2/0 to select
    // the guided Lottery Mouse scene. A reload then restores the earned visit.
    const visit = game.cleared_stage_ids.includes("n_01_03") && game.opening_recruit <= 0;
    return mergeTutorialRows(rows,[{type:2,step:0,is_cleared:visit ? 0 : 1},
      {type:2,step:1,is_cleared:0},
      // The native deck guide focuses the third Hunter while 2/2 is pending.
      // Its preparation callback removes tuto_gacha and posts 2/2 before Start.
      {type:2,step:2,is_cleared:0},{type:8,step:0,is_cleared:pastGym ? 1 : 0},
      {type:8,step:1,is_cleared:pastGym ? 1 : 0}],game.tutorial,fishing);
  }

  /** The persistent local-game model for one account, created on first use.
   * Public because the expedition-map helpers (`areaAchieveTotal`,
   * `isAreaRewardClaimed`) and `tests/chest-reward.ts` need to reason about the
   * same state the handlers mutate. */
  gameFor(account: Account): LocalGameState {
    return this.loadGame(account);
  }

  private loadGame(account: Account, now?: number, { recordSupplyVisit = false, recordDailyParcel = false, refreshCappedAnchors = true } = {}): LocalGameState {
    const existing = this.gameByPvid.get(account.pvid);
    let game = existing;
    if (!game) {
      const fresh = createLocalGameState(snowfieldStarterPartyEnabled);
      if (openingProgressionEnabled) fresh.max_ap = fresh.ap = 60;
      game = this.options.legacyCardIds ? fresh : migrateCardInstanceNamespace(fresh);
    }
    now ??= Date.now();
    const bonus = game.login_bonus;
    const { last_visit_day, eligible, cycle, claimed } = bonus;
    const visited = recordSupplyVisit && observeLoginBonus(bonus, now);
    const { ap, bp, ap_updated_at, bp_updated_at } = game;
    const { special_supply, economy_counters } = game;
    const regenerated = regenerateResources(game, now, refreshCappedAnchors);
    const hasParcel = recordDailyParcel && this.stageDailyParcel(game, now);
    if (!existing) this.gameByPvid.set(account.pvid, game);
    if (!existing || this.pendingGameMigrations.has(account.pvid) || regenerated || visited || hasParcel) {
      try { this.persist(); }
      catch (error) {
        if (!existing) this.gameByPvid.delete(account.pvid);
        else {
          Object.assign(game, { ap, bp, ap_updated_at, bp_updated_at });
          game.special_supply = special_supply;
          if (economy_counters === undefined) delete game.economy_counters;
          else game.economy_counters = economy_counters;
          bonus.last_visit_day = last_visit_day;
          bonus.eligible = eligible;
          bonus.claimed = claimed;
          if (cycle === undefined) delete bonus.cycle;
          else bonus.cycle = cycle;
        }
        throw error;
      }
      this.pendingGameMigrations.delete(account.pvid);
    }
    return game;
  }

  private selectionRoster(account: Account, fixtureRef: "023" | "052"): string[] {
    return recruitableIdsByRank(fixtureRef === "023" ? 3 : 4);
  }

  selectionRosterResponse(payload: Record<string, unknown>, headers: Record<string, string>) {
    return this.envelope(this.selectionRoster(this.accountFor(payload, headers), "023"));
  }

  lobbyEnter(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    this.finalizeBlitzWeek(account,Date.now());
    const game = this.gameFor(account);
    const quest=this.ensureLocalQuests(account.pvid);
    const skipMissionTutorial = process.env.BLUSTONE_SKIP_MISSION_TUTORIAL === "1";
    const skipAllTutorials = process.env.BLUSTONE_SKIP_ALL_TUTORIALS === "1";
    const baseTutorial = skipAllTutorials
      ? completeTutorialList()
      : skipMissionTutorial
      ? [
          ...this.tutorialState(),
          { type: 1, step: 3, is_cleared: 1 },
          // CSRTutorialMStageMap/CSRPopUpVillage consults the native
          // CSRSyncTutorial state for TU_TYPE 3, TU_STEP 0 before presenting
          // the guided Recruit building.  This is a diagnostic-only escape
          // hatch; normal smoke tests keep the fixture tutorial unchanged.
          { type: 3, step: 0, is_cleared: 1 },
        ]
      : this.tutorialState();
    const tutorial = this.accountTutorialRows(baseTutorial, game);
    // Native claim rows and local progress diagnostics are distinct. Historical
    // area-keyed received[] guesses were not read by ParseMissionInfo.
    const areaProgress = this.areaProgressSnapshot(game);
    const areaAchieve = this.areaRewardClaims(game);
    const stageAchieve = stageAchieveList(game);
    if (skipMissionTutorial) {
      for (const tutorialArea of ["tutorial", "TUTORIAL"]) {
        areaProgress[tutorialArea] = { achieve_cnt: FIXTURE_SEED_STAGE_STARS, received: [] };
      }
    }
    return this.envelope({
      // **[RECOVERED]** `CSRSyncGlobal::ParseUserDatailInfo` (0xf6e240) reads
      // `ret_data` and then this exact flat key set off it, including the
      // `inst_id_<n>` / `ref_id_<n>` / `rank_<n>` / `exp_<n>` /
      // `skill_<k>_level_<n>` numbered slots whose suffixes are built by string
      // concatenation, and the `_leader` equivalents
      // (analysis/ghidra-userdetail.txt). `ref_id_*` is passed straight into
      // `CSRCard::SetRefID` at 0xf6e62e (numbered loop) and 0xf6eda2
      // (`_leader`), and `SetRefID` asserts `sRefID.length() > 0` at
      // SRCard.cpp:731 - one assertion per slot.
      //
      // Until 2026-10-02 these keys were only sent on
      // `/relation/GetTargetUserInfo`, and that route provably had no effect on
      // the wire target (analysis/testing/report-009.md: the five empty ref ids
      // were byte-identical with the keys present). `/lobby/Enter` is the global
      // sync payload, so it is the more likely dispatch site for the same
      // `CSRSyncGlobal` parser, and it was measured to be missing every one of
      // them. They are published here at the TOP level of `ret_data`, which is
      // where the parser looks, alongside the existing `user`/`deck` objects.
      //
      // Purely additive: a parser that is not dispatched with this response
      // ignores the keys, and the parser tolerates missing keys (an absent
      // `ref_id_<n>` currently yields an empty string rather than throwing).
      ...ownedPartyProfile(account.pvid, game),
      gacha_specific: this.selectionRoster(account, "023"),
      gacha_specific_only_4: this.selectionRoster(account, "052"),
      nick_name: account.nickname,
      nickname: account.nickname,
      ...(quest?localQuestProgress(quest):{}),
      tuto: tutorial,
      // **[RECOVERED container, [INFERRED] key] `area_achieve` populates
      // `CSRPlayData+0x288` (`std::map<std::string, AREA_ACHIEVE_INFO>`), which
      // `IsReceivedAchieveReward` (0xb6d14c) reads to decide whether a chest is
      // *opened*, *claimable* or *locked*. `stage` is the sibling map at +0x27c,
      // keyed by stage id, that `GetStageAchieveCnt` reads - the sum of which
      // over an area's links IS the expedition-map progress total. Both are
      // published here AND inside `user`, because the dispatch site of the
      // parser that owns them is not proven.
      area_achieve: areaAchieve,
      area_progress: areaProgress,
      stage: stageAchieve,
      user: {
        ap: game.ap, bp: game.bp, gdp: 0, max_ap: game.max_ap, max_bp: game.max_bp, max_gdp: 100,
        gold: game.gold, honor: game.honor, group_exp: game.exp, vip_exp: game.vip_exp, card_inven_max: hunterCapacity(game),
        ap_charge_time: resourceChargeTime(game, "ap"), bp_charge_time: resourceChargeTime(game, "bp"), leader_inst_id: game.leader_inst_id,
        is_newbiew: 0, is_dailyquest_newbie: 0, is_shared: 0, pm_key: "", tuto: tutorial,
        area_achieve: areaAchieve,
        area_progress: areaProgress,
        stage: stageAchieve,
      },
      battle: {
        league_level: game.arena.league_level, rating_point: game.arena.rating_point, rank: 1,
        league_win: game.arena.league_win, win: game.arena.win, lose: game.arena.lose,
        maintenance: 0, battle_server_maintenance: 0, server_maintenance: 0,
        state: 1,
      },
      // Authoritative persisted formation, including allfive lobby fields.
      deck: partyDeck(game),
      iap_bonus: [], iap_achieve_reward: [], special: specialSupplyList(game.special_supply), nickname_list: [],
    });
  }

  /** Native lobby uses rows {area_id,achieve_cnt}, one per CLAIMED chest.
   * Parsed into an internal map; the map's shape is not the wire shape.
   * Multiple claims repeat area_id. received[] is not read by the client.
   * Evidence: analysis/research/area-reward-flags.md. */
  private areaRewardClaims(game: LocalGameState) {
    // ParseMissionInfo consumes row VALUES with area_id and claimed threshold.
    // Multiple claimed chests need multiple rows; object keys/received ignored.
    return game.claimed_area_rewards.map((claim) => ({ ...claim }));
  }

  private areaProgressSnapshot(game: LocalGameState): Record<string, { achieve_cnt: number; received: number[] }> {
    const published: Record<string, { achieve_cnt: number; received: number[] }> = {};
    for (const area of starterAreas.area) {
      const rewards = areaAchieveRewardList(area.id);
      published[area.id] = {
        achieve_cnt: areaAchieveTotal(game, area.id),
        received: rewards.map((reward) => (isAreaRewardClaimed(game, area.id, reward.achieve_cnt) ? 1 : 0)),
      };
    }
    return published;
  }

  /**
   * `POST /mission/ReqAchieveReward` - the expedition-map chest claim.
   *
   * **[RECOVERED] request.** URL-encoded form, **exactly 7 keys**:
   * `app_code, app_ver, market, pvid, otp, area_id, target_achieve_cnt`
   * (`CSRSyncMStage::RequestReward`, 0xb3bf4c; `unordered_map(local_118,
   * local_d0, 7)` at `ghidra-chest-01-reward-route.txt:168`, and
   * `CPVHTTPMapToEncodedURLFormTransformer`). `target_achieve_cnt` is **not** an
   * index - it is `to_string(GetRewards()[index].achieve_cnt)` (`:158-160`).
   *
   * **[RECOVERED] response.** `ret_data` must be a JSON **object** (`ReqRewardCB`
   * dispatches on `*rd`: `== 1` object, `== 2` array, anything else is an error
   * path at `:586-612`), and `ret_data.achieve_cnt` must equal one of the
   * published `achieve_reward[].achieve_cnt` values. That match is the ONLY
   * thing that runs `SetAchieveRewardReceived` (`:570`), and it is also what
   * makes `found` true, so `cb(found ? i : -1, ...)` (`:1256-1263`) hands
   * `AchieveRewardCB` an index instead of `-1`. With `-1` the callback does
   * nothing but `Toast()` and return (`ghidra-chest-01-reward-route.txt:1776-1783`),
   * and **the chest never reaches the `opened` sprite state** - which is the
   * reported "cannot receive".
   *
   * **[RECOVERED] `result_code` is 1 on every path, including the refusals.**
   * `ReqRewardCB` bails to `cb(-1, 0)` on any non-1 code (`:463-473`), and
   * `CPVHTTPManager::Enqueue` retries a request whose response was not
   * `result_code == 1` - the same 8x silent retry `/mission/Complete` measured
   * (analysis/testing/report-017.md §1). A refusal is therefore expressed by
   * the PAYLOAD: an `achieve_cnt` that matches nothing, which makes the client's
   * own `found` false and raises the same toast, without ever leaving a
   * non-1 code on the wire.
   *
   * **[RECOVERED] `achievement` is OMITTED**, never `[]`. `ReqRewardCB :517-520`
   * guards it with `if (rd["achievement"] != null)`, an IS-NULL test on
   * nlohmann's `value_t`, and the branch calls
   * `CSRAchieve::ParseAchievementsElement` (0x8481c4), an achievement
   * collection parser. It is not the separate RequestDailyQuest builder.
   * `free_iap` and `iap` are omitted for the same reason: they are gated on
   * `CPVDataMgr+0x58/0x5c`, which the replica cannot know, and omitting them
   * skips the branch entirely.
   */
  requireAchieveReward(payload: Record<string, unknown>, headers: Record<string, string>) {
    const areaId = String(payload.area_id ?? "");
    // Form values arrive as strings. An unparseable target is refused, never
    // coerced to 0 - and `0` is not a legal `achieve_cnt` for any published area.
    const rawTarget = String(payload.target_achieve_cnt ?? "");
    const target = Number(rawTarget.trim());
    const targetIsInteger = rawTarget.trim() !== "" && Number.isSafeInteger(target);

    // A claim must never answer with a non-1 code, and an unauthenticated
    // request cannot be answered with a failure envelope either - so the
    // credential is resolved defensively. `accountFor` throws NativeAuthError,
    // which `stateCall` in server.ts would turn into `result_code: 2001`.
    let game: LocalGameState | null = null;
    let authenticated = true;
    try {
      const account = this.accountFor(payload, headers);
      // Chest receipts do not synchronize AP/BP. Leave regeneration to its normal callers.
      game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    } catch {
      authenticated = false;
    }

    const entry = targetIsInteger ? areaAchieveRewardEntry(areaId, target) : undefined;
    // The one invariant that must hold: no entry is ever awarded twice, and no
    // award happens for a value that is not a published reward.
    if (!game || !entry) {
      return this.envelope({
        // Zero cannot match a published reward in the native callback.
        achieve_cnt: 0,
        // **[RECOVERED]** {prev,cur}: applied only when `prev != 0`
        // (`ghidra-chest-01-reward-route.txt:629-717`). Equal here - nothing paid.
        gold: { prev: game?.gold ?? 0, cur: game?.gold ?? 0 },
        // **[RECOVERED]** ARRAY of {ref_id, inst_id, qty}; both loops in
        // `ReqRewardCB` (`:880-1020`, `:1085-1235`) iterate it, so it is
        // present and empty rather than absent.
        item: [],
        // ---- inert local diagnostics; `ReqRewardCB` reads none of these ----
        area_id: areaId,
        requested_target_achieve_cnt: rawTarget,
        claimed: false,
        authenticated,
        error_code: !targetIsInteger ? "MALFORMED_TARGET_ACHIEVE_CNT"
          : areaRecord(areaId) ? "UNKNOWN_ACHIEVE_CNT" : "UNKNOWN_AREA",
        reward: null,
      });
    }

    const alreadyClaimed = isAreaRewardClaimed(game, areaId, entry.achieve_cnt);
    // **[DEFECT D1 FIX, report-018 §5]** The payout is gated on the area actually
    // having reached the threshold this chest is drawn at.
    //
    // report-018 measured 3/3 across n_01, n_02 and n_05: the response carried
    // "area_achieve_cnt":0, "required_achieve_cnt":10, "claimed":true and PAID
    // 300 gold + a 4-star ticket anyway - +600 gold and 3 items for ZERO stages
    // cleared. The whole chest economy rested on one client-side inequality, and
    // the device run showed that inequality is not doing the gating.
    //
    // **[RECOVERED]** the threshold is the reward's own `achieve_cnt`
    // (`achieve_reward[].achieve_cnt`, the same value echoed back as
    // `target_achieve_cnt`), and the progress total is
    // `sum GetStageAchieveCnt(link)` over the area's links - the same two
    // quantities `chest-rewards.md` §Q2 reconstructs as `N` and `S*(i+1)`.
    //
    // A claim below the threshold is refused through the PAYLOAD, never through
    // `result_code`: `ReqRewardCB` bails to `cb(-1,0)` on any non-1 code and the
    // transport retries 8x silently.
    const areaTotal = areaAchieveTotal(game, areaId);
    const thresholdMet = areaTotal >= entry.achieve_cnt;
    const goldBefore = game.gold;
    const freeBefore = game.gacha_free_qty;
    const itemList: Array<{ inst_id: number; ref_id: string; qty: number }> = [];
    if (!alreadyClaimed && thresholdMet) {
      const refuseClaim = (error_code: string) => this.envelope({
        achieve_cnt: 0, gold: { prev: goldBefore, cur: goldBefore }, item: [],
        area_id: areaId, authenticated: true, claimed: false,
        area_achieve_cnt: areaTotal, required_achieve_cnt: entry.achieve_cnt,
        error_code, reward: null, gold_balance: goldBefore,
      });
      const goldAfter = goldBefore + entry.gold;
      if (!Number.isInteger(freeBefore) || freeBefore < 0 || freeBefore + entry.free_iap > 0xffffffff)
        return refuseClaim("CHEST_MANDA_CAPACITY_EXCEEDED");
      if (!Number.isSafeInteger(goldBefore) || goldBefore < 0 ||
          !Number.isSafeInteger(goldAfter) || goldAfter < 0 || goldAfter > 0xffff_ffff)
        return refuseClaim("CHEST_GOLD_CAPACITY_EXCEEDED");
      const firstId = game.next_item_inst_id;
      const inventoryRewards = entry.item_list.filter(item=>item.id!=="RP1" && item.id!=="FMD1");
      const nextId = firstId + inventoryRewards.length;
      if (inventoryRewards.length > 0 && (!Number.isSafeInteger(firstId) || firstId < 1 ||
          !Number.isSafeInteger(nextId) || game.items.some((row) => {
            const id = Number(row.inst_id);
            return id >= firstId && id < nextId;
          }))) {
        return refuseClaim("INVENTORY_CAPACITY_EXCEEDED");
      }
      const claimCount = game.claimed_area_rewards.length;
      const itemCount = game.items.length;
      const nextItemId = game.next_item_inst_id;
      game.claimed_area_rewards.push({ area_id: areaId, achieve_cnt: entry.achieve_cnt });
      game.gold = goldAfter;
      game.gacha_free_qty += entry.free_iap;
      for (const item of inventoryRewards) {
        const instId = game.next_item_inst_id;
        game.next_item_inst_id += 1;
        game.items.push({ inst_id: instId, ref_id: item.id, qty: item.qty, lock: 0 });
        itemList.push({ inst_id: instId, ref_id: item.id, qty: item.qty });
      }
      try { this.persist(); }
      catch {
        game.claimed_area_rewards.length = claimCount;
        game.items.length = itemCount;
        game.next_item_inst_id = nextItemId;
        game.gold = goldBefore;
        game.gacha_free_qty = freeBefore;
        return refuseClaim("CHEST_REWARD_SAVE_FAILED");
      }
    }
    return this.envelope({
      // **[RECOVERED]** THE field. It equals `GetRewards()[i].achieve_cnt`
      // because the request's `target_achieve_cnt` is that value, so echoing is
      // what makes `SetAchieveRewardReceived` run and flips the chest to
      // `opened` - the only state in which the "open and closed at once"
      // double sprite stops drawing.
      achieve_cnt: alreadyClaimed || thresholdMet ? entry.achieve_cnt : 0,
      // **[RECOVERED]** {prev,cur} integer pair. `prev != 0` is what arms the
      // credit in `ReqRewardCB`'s `switch(*prev)`; the replica's gold balance
      // starts at 10000, so this is satisfied in practice.
      gold: { prev: goldBefore, cur: game.gold },
      free_iap: {prev:freeBefore,cur:game.gacha_free_qty},
      // **[RECOVERED]** ARRAY of {inst_id, ref_id, qty} (three adjacent literal
      // slots at 0xb3d0a4/0xa8/0xac resolve to 0x01d6edf2 / 0x01d6eec9 /
      // 0x01d6edf9, `ghidra-chest-01-reward-route.txt:1081-1149`).
      item: itemList,
      // `card`, `free_iap`, `iap`, `supply` and `achievement` are all OMITTED -
      // see the header. `achievement` is the load-bearing one: `[]` is not a
      // safe substitute for absent.
      //
      // ---- inert local diagnostics ----
      area_id: areaId,
      // **[D1]** `claimed` is true only when the claim was actually HONOURED -
      // not merely when the client asked. report-018 saw `claimed:true` beside a
      // payout for a chest whose threshold had not been reached.
      claimed: !alreadyClaimed && thresholdMet,
      authenticated: true,
      // **[RECOVERED]** the client's own progress total for this area, as the
      // replica understands it. Not read by `ReqRewardCB`.
      area_achieve_cnt: areaTotal,
      required_achieve_cnt: entry.achieve_cnt,
      error_code: alreadyClaimed ? "ALREADY_CLAIMED" : thresholdMet ? undefined : "THRESHOLD_NOT_MET",
      reward: { gold: !alreadyClaimed && thresholdMet ? entry.gold : 0, items: itemList },
      gold_balance: game.gold,
    });
  }

  itemInventory(payload: Record<string, unknown>, headers: Record<string, string>) {
    // ParseUserItemInven consumes envelope.ret_data.item and .global_item.
    // Ordinary item rows remain unchanged; purchase counts are separate
    // scalar rows, not prev/cur receipts or a bare inventory array.
    const account=this.accountFor(payload,headers),game=this.gameFor(account);
    const counters=[{...game.fuel_shop},{...game.bp_shop}];
    const apChanged = settleFuelShop(game.fuel_shop, Date.now()), bpChanged = settleFuelShop(game.bp_shop, Date.now());
    if (apChanged || bpChanged) {
      try{this.persist();}catch(error){Object.assign(game.fuel_shop,counters[0]);Object.assign(game.bp_shop,counters[1]);throw error;}
    }
    return this.envelope({ item: game.items.map(wireItemInstance), global_item: [...fuelPurchaseInventory(game.fuel_shop), ...fuelPurchaseInventory(game.bp_shop, BP_SHOP_ID),
      ...(this.baitShopPolicy?baitPurchaseInventory(account.baitShopCounter,Date.now()):[]),
      ...(this.rupeeShopPolicy?rupeePurchaseInventory(account.rupeeShopCounter,Date.now()):[]),
      ...(this.dormExpansionPolicy||game.dorm_expansion?dormPurchaseInventory(game.dorm_expansion):[])] });
  }

  buyFuel(payload: Record<string, unknown>, headers: Record<string, string>) {
    if(payload.target_ref_id===DORM_SHOP_ID)return this.expandDorm(payload,headers);
    if(payload.target_ref_id===RUPEE_SHOP_ID)return this.buyRupees(payload,headers);
    if(payload.target_ref_id==="LU003")return this.buyBait(payload,headers);
    const account=this.accountFor(payload,headers),loaded=this.gameByPvid.get(account.pvid);
    if(!loaded)return this.failure(2001,"Resource shop requires a loaded game");
    // Existing lazy regeneration remains its own boundary, before purchasing.
    const game=this.gameFor(account);let plan;
    try{plan=planResourcePurchase(payload,game,this.resourceShopPolicy,Date.now());}
    catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid resource purchase");}
    const counter=game[plan.shopKey],before={gold:game.gold,gacha_free_qty:game.gacha_free_qty,gacha_iap_qty:game.gacha_iap_qty},resourceBefore=game[plan.resource];
    const coupon=plan.coupon===undefined?undefined:game.items[plan.coupon.index],quantity=coupon?.qty;
    Object.assign(game,{gold:plan.gold,gacha_free_qty:plan.gacha_free_qty,gacha_iap_qty:plan.gacha_iap_qty});
    game[plan.resource]=plan.amount;game[plan.shopKey]=plan.counter;if(coupon)coupon.qty=plan.coupon!.remaining;
    try{this.persist();}catch(error){
      Object.assign(game,before);game[plan.resource]=resourceBefore;game[plan.shopKey]=counter;if(coupon)coupon.qty=quantity!;throw error;
    }
    return this.envelope(plan.receipt);
  }

  private expandDorm(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid);
    if(!this.dormExpansionPolicy||!game)return this.failure(2001,"Local dorm expansion is unavailable");
    let plan;try{plan=planDormExpansion(payload,game,this.dormExpansionPolicy);}
    catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid dorm purchase");}
    const before={gold:game.gold,gacha_free_qty:game.gacha_free_qty,gacha_iap_qty:game.gacha_iap_qty},counter=game.dorm_expansion;
    Object.assign(game,{gold:plan.gold,gacha_free_qty:plan.gacha_free_qty,gacha_iap_qty:plan.gacha_iap_qty,dorm_expansion:plan.counter});
    try{this.persist();}catch(error){Object.assign(game,before);if(counter===undefined)delete game.dorm_expansion;else game.dorm_expansion=counter;throw error;}
    return this.envelope(plan.receipt);
  }

  private buyRupees(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid);
    if(!this.rupeeShopPolicy||!game)return this.failure(2001,"Local Rupee shop is unavailable");
    let plan;
    try{plan=planRupeePurchase(payload,game,account.rupeeShopCounter,this.rupeeShopPolicy,Date.now());}
    catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid Rupee purchase");}
    const counter=account.rupeeShopCounter,before={gold:game.gold,gacha_free_qty:game.gacha_free_qty,gacha_iap_qty:game.gacha_iap_qty};
    const coupon=plan.coupon===undefined?undefined:game.items[plan.coupon.index],quantity=coupon?.qty;
    Object.assign(game,{gold:plan.gold,gacha_free_qty:plan.gacha_free_qty,gacha_iap_qty:plan.gacha_iap_qty});
    if(coupon)coupon.qty=plan.coupon!.remaining;account.rupeeShopCounter=plan.counter;
    try{this.persist();}catch(error){
      Object.assign(game,before);if(coupon)coupon.qty=quantity!;
      if(counter===undefined)delete account.rupeeShopCounter;else account.rupeeShopCounter=counter;throw error;
    }
    return this.envelope(plan.receipt);
  }

  private buyBait(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid);
    if(!this.baitShopPolicy||!game)return this.failure(2001,"Historical bait shop is unavailable");
    let plan;
    try{plan=planBaitPurchase(payload,game,account.baitShopCounter,this.baitShopPolicy,Date.now());}
    catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid bait purchase");}
    const counter=account.baitShopCounter,before={items:game.items,next_item_inst_id:game.next_item_inst_id,
      gacha_free_qty:game.gacha_free_qty,gacha_iap_qty:game.gacha_iap_qty};
    Object.assign(game,{items:plan.items,next_item_inst_id:plan.next_item_inst_id,
      gacha_free_qty:plan.gacha_free_qty,gacha_iap_qty:plan.gacha_iap_qty});account.baitShopCounter=plan.counter;
    try{this.persist();}catch(error){
      Object.assign(game,before);if(counter===undefined)delete account.baitShopCounter;else account.baitShopCounter=counter;
      throw error;
    }
    return this.envelope(plan.receipt);
  }

  /** Bootstrap instances plus persistently awarded cards, in native array shape. */
  cardBook(payload: Record<string, unknown>, headers: Record<string, string>) {
    const game = this.gameFor(this.accountFor(payload, headers));
    const book = mergeCardBook(game.card_book, game.starter_cards, game.recruited_cards);
    if (JSON.stringify(book) !== JSON.stringify(game.card_book)) { game.card_book = book; this.persist(); }
    return this.envelope(book);
  }

  private claimSocialCoupon(account: Account, rawId: unknown) {
    const game = this.gameByPvid.get(account.pvid);
    const row = game && ownedSocialCoupon(game.mail,rawId);
    if (!game || !row) return this.failure(2001,"Owned coupon message not found");
    if (row.social_coupon === "pending") {
      const planned = structuredClone(game);
      const message = ownedSocialCoupon(planned.mail,row.id)!;
      try { addEconomyItem(planned,SOCIAL_COUPON,1); }
      catch (error) { return this.failure(2001,error instanceof Error ? error.message : "Ticket inventory unavailable"); }
      message.social_coupon = "claimed";
      message.is_read = 1;
      this.commitCampaignMutation(account,game,planned);
    }
    return this.envelope({message_id:row.id,unread_count:unread(game.mail),content_result:{}});
  }

  claimWebMail(rawToken: unknown, rawId: unknown) {
    return this.claimSocialCoupon(this.webProfileAccount(rawToken),rawId);
  }

  mailAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    if (route === "/message/Send") {
      const receiverId = payload.receiver_pvid;
      if ((typeof receiverId !== "number" && !(typeof receiverId === "string" && /^\d+$/.test(receiverId))) ||
          !Number.isSafeInteger(Number(receiverId)) || String(payload.sender_pvid) !== String(account.pvid) ||
          (payload.pvid !== undefined && String(payload.pvid) !== String(account.pvid)) ||
          Object.keys(payload).some(key => !["app_code","app_ver","market","otp","pvid","receiver_pvid","sender_pvid","content"].includes(key)))
        return this.failure(2001,"Invalid player mail request");
      const peer = this.accountsByPvid.get(Number(receiverId));
      const sender = this.gameByPvid.get(account.pvid), recipient = peer && this.gameByPvid.get(peer.pvid);
      if (!sender || !peer || !recipient || !this.localSocialProfile(account.pvid,peer.pvid))
        return this.failure(2001,"Mail recipient unavailable");
      let delivery;
      try {
        delivery = deliverPlayerMail({pvid:account.pvid,nickname:account.nickname},{pvid:peer.pvid,nickname:peer.nickname},
          sender.mail,recipient.mail,payload.content,Date.now());
      } catch (error) { return this.failure(2001,error instanceof Error ? error.message : "Invalid player mail"); }
      this.commitOwnedGames(new Map([[account.pvid,{...sender,mail:delivery.outbox}],[peer.pvid,{...recipient,mail:delivery.inbox}]]));
      return this.envelope({id:delivery.id},{content_result:null});
    }
    if (route === "/message/TakeAttachment") {
      if (Object.keys(payload).some(key => !["app_code","app_ver","market","pvid","otp","message_id"].includes(key)) ||
          (payload.pvid !== undefined && String(account.pvid) !== String(payload.pvid)))
        return this.failure(2001,"Invalid attachment request");
      return this.claimSocialCoupon(account,payload.message_id);
    }
    const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    const result = mailboxRequest(route, payload, game.mail, account.pvid, account.nickname, () => this.persist());
    return "error" in result ? this.failure(2001, result.error) : this.envelope(result.data);
  }

  skinAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers), game = this.gameByPvid.get(account.pvid);
    let owned, planned, changed;
    try {
      owned = boutiqueInstances(game);
      if (route === "/reference/GetSkinRef") return this.envelope(boutiqueReference());
      if (route === "/lobby/GetSkinInst") return this.envelope({skin:owned});
      if (!game || (route !== "/skin/PutOn" && route !== "/skin/Seen"))
        return this.failure(2001, "Boutique purchases and draws are available in My Info");
      if (game.active_battle?.state === "active" || game.arena.active || game.search.active ||
          this.dispatches.get(account.pvid)?.active)
        return this.failure(2001, "Finish the current activity before changing costumes");
      planned = structuredClone(game);
      changed = route === "/skin/PutOn" ? equipCostume(planned,payload.target_card_ref,payload.inst_id)
        : markCostumeSeen(planned,payload.inst_id);
      owned = boutiqueInstances(planned);
    } catch(error) {
      return this.failure(2001,error instanceof Error ? error.message : "Invalid Boutique request");
    }
    if (changed) this.commitCampaignMutation(account,game,planned);
    return this.envelope({skin:owned});
  }

  private blitzRegistration(game:LocalGameState,guildId:number,member:GuildRecord["members"][number],registered:number) {
    const cards=blitzParty(game,this.gemReferences,this.gemCombinations,this.configuredOvercomePolicy);
    return validateBlitzEntry({matchVersion:2,season:blitzCalendar(registered*1000).id,guild:guildId,registered,
      role:member.role,contribution:member.contribution,cards,cp:cards.reduce((sum,card)=>sum+card.cp,0)});
  }

  /** Realize the registration deadline before a request can change a party or its Guild membership. */
  private settleAutomaticBlitzEntries(serverId:number,now:number) {
    const seconds=Math.floor(now/1000);
    if (!this.guilds?.length || seconds<(this.nextBlitzAutoCheck.get(serverId) ?? 0)) return;
    let next=Infinity;
    const due=new Set<number>();
    for (const guild of this.guilds) {
      if (this.accountsByPvid.get(guild.members[0].pvid)?.serverId!==serverId) continue;
      for (const member of guild.members) {
        if (member.blitzAutoAt===undefined) continue;
        if (member.blitzAutoAt<=seconds) due.add(member.pvid);
        else next=Math.min(next,member.blitzAutoAt);
      }
    }
    if (due.size) {
      const week=7*86400;
      const thisClose=blitzCalendar(now).matching_begin_dtm+1;
      const close=seconds>=thisClose ? thisClose : thisClose-week;
      const registered=close-1; // Last second of the native registration phase.
      const opening=blitzCalendar(registered*1000).register_begin_dtm+1;
      const previousSeasons=new Set<string>();
      for (const pvid of due) {
        const entry=this.gameByPvid.get(pvid)?.blitz_entry;
        if (entry && !entry.result && entry.registered<opening && !previousSeasons.has(entry.season)) {
          this.finalizeBlitzWeek(this.accountsByPvid.get(pvid)!,now);
          previousSeasons.add(entry.season);
        }
      }
      const drafts=new Map<number,LocalGameState>();
      const prior=this.guilds;
      this.guilds=prior.map(guild=>{
        if (!guild.members.some(m=>due.has(m.pvid))) return guild;
        return {...guild,members:guild.members.map(member=>{
          if (!due.has(member.pvid)) return member;
          const game=this.gameByPvid.get(member.pvid);
          if (game && (!game.blitz_entry || game.blitz_entry.registered<opening)) {
            try {
              const entry=this.blitzRegistration(game,guild.id,member,registered);
              drafts.set(member.pvid,{...game,blitz_entry:entry});
            } catch (error) {
              // An unsupported roster misses this draw, just as a manual confirmation would.
              if (!(error instanceof TypeError || error instanceof RangeError)) throw error;
            }
          }
          return {...member,blitzAutoAt:close+week};
        })};
      });
      try {this.commitOwnedGames(drafts);} catch(error){this.guilds=prior;throw error;}
      next=Math.min(next,close+week);
    }
    this.nextBlitzAutoCheck.set(serverId,next);
  }

  /** Freeze every pair together before a new registration can change the closed bracket. */
  private finalizeBlitzWeek(account:Account,now:number) {
    const actor=this.gameByPvid.get(account.pvid)?.blitz_entry;
    if (!actor || actor.result) return;
    const week=blitzCalendar(actor.registered*1000);
    if (Math.floor(now/1000)<=week.result_begin_dtm) return;
    const drafts=new Map<number,LocalGameState>(),winners=new Set<number>(),infiniteWinners=new Set<number>();
    const contributions=new Map<number,{guild:number;points:number}>(),guildTotals=new Map<number,number>();
    const sides=new Map<number,BlitzParticipant[]>();
    for (const [pvid,game] of this.gameByPvid) {
      const entry=game.blitz_entry,identity=this.accountsByPvid.get(pvid);
      if (entry?.season!==week.id || entry.result || identity?.serverId!==account.serverId) continue;
      const side=sides.get(entry.guild) ?? [];
      side.push({pvid,nickname:identity.nickname,entry});
      sides.set(entry.guild,side);
    }
    const opponents=blitzOpponents([...sides.values()].flat());
    for (const [guild,{enemy,infinite}] of opponents) {
      const allies=sides.get(guild)!;
      const enemies=sides.get(enemy)!;
      const result=blitzSideResult(allies,enemies);
      const totalCP=allies.reduce((n,m)=>n+m.entry.cp,0);
      if (result.point>result.oppositePoint) (infinite ? infiniteWinners : winners).add(guild);
      for (const {pvid,entry} of allies) {
        const game=this.gameByPvid.get(pvid)!;
        const draft={...this.guildEconomyDraft(game),blitz_entry:{...entry,result}};
        const award=blitzAward(result,pvid,totalCP,infinite);
        if (award) {
          const record=this.guilds?.find(g=>g.id===guild);
          const member=record?.members.find(m=>m.pvid===pvid);
          const personal=blitzDefensePoints(entry)+(entry.combat?.offense ?? 0);
          const points=Math.floor(personal*award.contributionPercent/100);
          const running=guildTotals.get(guild) ?? 0;
          if (record && member && member.contribution+points<=0x7fffffff && record.contribution+running+points<=0x7fffffff) {
            draft.blitz_entry.result={...result,contributionPercent:award.contributionPercent};
            contributions.set(pvid,{guild,points});
            guildTotals.set(guild,running+points);
          }
          const id=blitzSupplyId(week.id);
          if (game.special_supply.rows.some(r=>r.id===id)) throw new Error("Duplicate weekly Blitz award");
          const row={id,stage_id:week.id,gold:award.gold,claimed:false,
            blitz:{available:week.finish_dtm+1,fragments:award.fragments}};
          draft.special_supply={...game.special_supply,rows:[...game.special_supply.rows,row]};
        }
        drafts.set(pvid,draft);
      }
    }
    if (!drafts.size) return;
    const prior=this.guilds;
    if (prior) {
      const updated=prior.map(g=>{
        if (!winners.has(g.id) && !infiniteWinners.has(g.id) && !guildTotals.has(g.id)) return g;
        return {...g,gvg_win_cnt:Math.min(0x7fffffff,g.gvg_win_cnt+Number(winners.has(g.id))),
          gvg_inf_win_cnt:Math.min(0x7fffffff,g.gvg_inf_win_cnt+Number(infiniteWinners.has(g.id))),
          contribution:g.contribution+(guildTotals.get(g.id) ?? 0),
          members:g.members.map(m=>{
            const credit=contributions.get(m.pvid);
            return credit?.guild===g.id?{...m,contribution:m.contribution+credit.points}:m;
          })};
      });
      if (this.guildEconomyEnabled) for (const [pvid,credit] of contributions)
        this.stageGuildContribution(drafts,updated,credit.guild,pvid,credit.points,(week.result_begin_dtm+1)*1000);
      this.guilds=updated;
    }
    try {this.commitOwnedGames(drafts);} catch(error){this.guilds=prior;throw error;}
  }

  /** Both result delivery and delayed Special Supply consume the same saved row. */
  private collectBlitzParcel(account:Account,game:LocalGameState,rows:SpecialSupplyRow[]) {
    const fresh=rows.filter(r=>!r.claimed);
    const prev=game.gold,cur=prev+fresh.reduce((n,r)=>n+r.gold,0);
    if (!Number.isSafeInteger(cur) || cur<0 || cur>0xffffffff) throw new RangeError("Rupee capacity exceeded");
    const qty=fresh.reduce((n,r)=>n+(r.blitz?.fragments ?? 0),0);
    const draft={...game,gold:cur,items:game.items.map(item=>({...item})),special_supply:{...game.special_supply,
      rows:game.special_supply.rows.map(r=>fresh.includes(r)?{...r,claimed:true}:r)}};
    const item=qty?[addEconomyItem(draft,METRON_FRAGMENT,qty)]:[];
    if (fresh.length) this.commitOwnedGames(new Map([[account.pvid,draft]]));
    return {prev,cur,item};
  }

  private blitzAction(route:string, account:Account, payload:Record<string,unknown>,now:number) {
    const seconds=Math.floor(now/1000);
    const season=blitzCalendar(now);
    const guild=this.guilds?.find(row=>row.members.some(m=>m.pvid===account.pvid));
    const game=this.gameByPvid.get(account.pvid);
    const entry=game?.blitz_entry;
    const member=guild?.members.find(m=>m.pvid===account.pvid);
    const current=entry?.season===season.id && entry.guild===guild?.id ? entry : undefined;
    const auth=["app_code","app_ver","market","otp","pvid"];
    const fields:Record<string,string[]>={
      "/gvg/GetResult":[], "/gvg/GetStrategy":[], "/gvg/UpdateStrategy":["type","msg"],
      "/gvg/GetSummaryInfo":[], "/gvg/GetDefenderList":["camp_id","is_myguild"],
      "/gvg/GetCampClearPointLog":["camp_id","is_myteam"], "/gvg/GetCampDetail":["camp_id"], "/gvg/OccupyDefender":["camp_id","order"],
      "/gvg/DeployDefender":["camp_id","order","card_list"],
      "/gvg/CombatReady":["camp_id","order"],"/gvg/CombatBegin":["card_list"],"/gvg/CombatCancel":[],"/gvg/CombatEnd":["my","enemy"],
    };
    const fieldRoute=Object.hasOwn(fields,route);
    const required=fieldRoute ? fields[route] :
      route==="/gvg/GetRef" || route==="/gvg/GetInst" || route==="/gvg/ToggleAutoRegister" ? [] : ["guild_id"];
    if (required.some(key=>!Object.hasOwn(payload,key)) || Object.keys(payload).some(key=>!auth.includes(key) && !required.includes(key)) ||
        (payload.pvid!==undefined && String(payload.pvid)!==String(account.pvid)))
      return this.failure(2001,"Invalid Guild Blitz request");
    if (route==="/gvg/GetRef") return this.envelope(blitzReference(now));
    const phase=gvgPhaseAt(season,seconds);
    if (route==="/gvg/ToggleAutoRegister") {
      if (!member || !game) return this.failure(2001,"Automatic participation requires Guild membership");
      const prior=member.blitzAutoAt;
      if (prior===undefined) {
        const close=season.matching_begin_dtm+1;
        member.blitzAutoAt=seconds<close ? close : close+7*86400;
      } else delete member.blitzAutoAt;
      try {this.persist();} catch(error){
        if (prior===undefined) delete member.blitzAutoAt; else member.blitzAutoAt=prior;
        throw error;
      }
      this.nextBlitzAutoCheck.delete(account.serverId);
      return this.envelope({});
    }
    if (route==="/gvg/GetResult") {
      if (!game || !entry || entry.season!==season.id || phase<7) return this.failure(2001,"No announced Blitz result");
      this.finalizeBlitzWeek(account,now);
      const result=game.blitz_entry!.result;
      if (!result) return this.failure(2001,"No matched Blitz result");
      const parcel=game.special_supply.rows.find(r=>r.stage_id===season.id);
      const view=blitzResultView(result,parcel);
      if (phase!==7 || !parcel || parcel.claimed) return this.envelope(view);
      let payment;
      try {payment=this.collectBlitzParcel(account,game,[parcel]);}
      catch(error){if(error instanceof RangeError)return this.failure(2001,error.message);throw error;}
      const member=this.guilds?.find(g=>g.id===entry.guild)?.members.find(m=>m.pvid===account.pvid);
      return this.envelope({...view,reward:{update:{rupee:payment.cur,...(member && result.contributionPercent && {contribution:member.contribution})},
        add:{item:payment.item.map(({inst_id,ref_id,added})=>({inst_id,ref_id,qty:added}))}}});
    }
    const entries=()=>{
      const roster=[];
      for(const [pvid,state] of this.gameByPvid) if(state.blitz_entry?.season===season.id &&
          this.accountsByPvid.get(pvid)?.serverId===account.serverId) roster.push({pvid,entry:state.blitz_entry,nickname:this.accountsByPvid.get(pvid)!.nickname,profileUrl:this.baseUrl+LOCAL_MAIL_PORTRAIT_PATH});
      return roster;
    };
    const instance=()=>blitzInstance(current,current && phase>=3 ? blitzMatch(entries(),current.guild) : undefined,member?.blitzAutoAt!==undefined);
    if (route==="/gvg/GetInst") return this.envelope(instance());
    if (fieldRoute) {
      if (!guild || !game || !current || phase<3) return this.failure(2001,"Blitz field requires matched participation");
      const members=entries();
      const match=blitzMatch(members,guild.id);
      const opponent=this.guilds?.find(row=>row.id===match.enemy);
      if (!opponent) return this.failure(2001,"No matched opposing Guild");
      const allies=members.filter(member=>member.entry.guild===guild.id);
      const enemies=members.filter(member=>member.entry.guild===opponent.id);
      const capacity=blitzCampCapacity(allies,enemies);
      if (route.startsWith("/gvg/Combat")) {
        let plan;
        try {
          plan=planBlitzCombat(route,payload,{pvid:account.pvid,nickname:account.nickname,entry:current},allies,enemies,capacity,seconds,phase===5 && !current.result);
        } catch(error) {if(error instanceof TypeError) return this.failure(2001,error.message);throw error;}
        const drafts=new Map<number,LocalGameState>();
        if (plan.actor) drafts.set(account.pvid,{...game,blitz_entry:plan.actor});
        if (plan.defender) drafts.set(plan.defender.pvid,{...this.gameByPvid.get(plan.defender.pvid)!,blitz_entry:plan.defender.entry});
        if (drafts.size) this.commitOwnedGames(drafts);
        return this.envelope(plan.data);
      }
      const commander=allies.find(member=>member.pvid===match.commander)?.entry;
      if (route==="/gvg/GetStrategy") return this.envelope({message:blitzOrders(commander)});
      if (route==="/gvg/UpdateStrategy") {
        if (current.result || match.commander!==account.pvid || (phase!==4 && phase!==5))
          return this.failure(2001,"Only the Blitz commander can issue orders during deployment or combat");
        let updated;
        try {updated=updateBlitzOrder(current,payload.type,payload.msg);}
        catch(error) {if (error instanceof TypeError) return this.failure(2001,error.message);throw error;}
        if (updated!==current) this.commitCampaignMutation(account,game,{...game,blitz_entry:updated});
        return this.envelope({message:[{type:payload.type,msg:payload.msg}]});
      }
      if (route==="/gvg/GetSummaryInfo") return this.envelope({max_deck_cnt:capacity,
        my:{...blitzGuildSummary(guild,allies,enemies),message:blitzOrderRows(commander)},enemy:blitzGuildSummary(opponent,enemies,allies)});
      let next;
      try {
        const camp=blitzCampId(payload.camp_id);
        const readTime=phase===4 || phase===5 ? seconds : Infinity;
        if (route==="/gvg/GetCampClearPointLog") {
          if (payload.is_myteam!=="1" && payload.is_myteam!=="0") throw new TypeError("Unknown camp side");
          const ours=payload.is_myteam==="1";
          return this.envelope({camp_id:camp,point_list:blitzCampLog(ours?allies:enemies,ours?enemies:allies,camp)});
        }
        if (route==="/gvg/GetCampDetail") return this.envelope(blitzCampList(enemies,camp,capacity,readTime,{detail:true,opponents:allies,deploying:phase===4}));
        if (route==="/gvg/GetDefenderList") {
          if (payload.is_myguild!=="1" && payload.is_myguild!=="0") throw new TypeError("Unknown camp side");
          return this.envelope(blitzCampList(payload.is_myguild==="1" ? allies : enemies,camp,capacity,readTime,{opponents:payload.is_myguild==="1" ? enemies : allies,deploying:phase===4}));
        }
        const slot=blitzSlot(camp,payload.order,capacity);
        const owner=blitzSlotOwner(allies,slot,seconds);
        if (route==="/gvg/OccupyDefender") {
          if (current.result || phase!==4) throw new TypeError("Blitz deployment is closed");
          if (owner && owner.pvid!==account.pvid) return this.envelope(blitzCampList(allies,camp,capacity,seconds),{code:10304,result_code:10304});
          next=reserveBlitzSlot(current,slot,seconds);
        } else {
          if (owner?.pvid!==account.pvid) throw new TypeError("Blitz slot belongs to another player or is unreserved");
          next=deployBlitzTeam(current,slot,payload.card_list,seconds);
          if (next!==current && (current.result || phase!==4)) throw new TypeError("Blitz deployment is closed");
        }
      } catch(error) {
        if (error instanceof TypeError) return this.failure(2001,error.message);
        throw error;
      }
      if (next!==current) this.commitCampaignMutation(account,game,{...game,blitz_entry:next});
      return this.envelope({});
    }
    if (!guild || !game || String(payload.guild_id)!==String(guild.id))
      return this.failure(2001,"Blitz participation requires your current Guild");
    if (route==="/gvg/GetRegisteredMemberList") {
      const list=entries().filter(row=>row.entry.guild===guild.id).sort((a,b)=>a.entry.registered-b.entry.registered || a.pvid-b.pvid)
        .map(({pvid,entry})=>({pvid,nickname:this.accountsByPvid.get(pvid)!.nickname,total_cp:entry.cp,
          offense_point:entry.combat?.offense ?? 0,defense_point:blitzDefensePoints(entry),reg_dtm:entry.registered}));
      return this.envelope({list});
    }
    if (current) {
      if (route==="/gvg/RegisterPending")
        return this.envelope({user:{total_cp:current.cp},card_list:structuredClone(current.cards)});
      return this.envelope(instance());
    }
    if ((entry && (entry.season===season.id || entry.registered>seconds)) || phase!==2)
      return this.failure(2001,"Blitz registration is unavailable for this Guild or phase");
    if (entries().some(member=>member.entry.result)) return this.failure(2001,"Blitz results are already final");
    let planned;
    try {
      planned=this.blitzRegistration(game,guild.id,member!,seconds);
    } catch (error) { return this.failure(2001,error instanceof Error ? error.message : "Blitz roster unavailable"); }
    if (route==="/gvg/RegisterPending") return this.envelope({user:{total_cp:planned.cp},card_list:planned.cards});
    this.finalizeBlitzWeek(account,now);
    this.commitCampaignMutation(account,game,{...game,blitz_entry:planned});
    return this.envelope(blitzInstance(planned,undefined,member?.blitzAutoAt!==undefined));
  }

  guildAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const now=Date.now();
    const account = this.accountFor(payload, headers,now);
    if (["/gvg/GetResult","/gvg/GetRef","/gvg/GetInst","/gvg/ToggleAutoRegister","/gvg/GetRegisteredMemberList","/gvg/RegisterPending","/gvg/RegisterConfirm",
        "/gvg/GetStrategy","/gvg/UpdateStrategy","/gvg/GetSummaryInfo","/gvg/GetDefenderList","/gvg/GetCampDetail","/gvg/GetCampClearPointLog","/gvg/OccupyDefender","/gvg/DeployDefender",
        "/gvg/CombatReady","/gvg/CombatBegin","/gvg/CombatCancel","/gvg/CombatEnd"].includes(route))
      return this.blitzAction(route,account,payload,now);
    if(route==="/guild/Found") return this.foundLocalGuild(account,payload);
    if(route==="/guild/Update") return this.updateLocalGuild(account,payload);
    if(route==="/guild/Donate") return this.donateLocalGuild(account,payload);
    if(route==="/guild/Appoint"||route==="/guild/Banish") return this.localGuildManagement(account,route,payload);
    if(route==="/guild/Invite"||route==="/guild/ConfirmInvitation") return this.localGuildInvitation(account,route,payload);
    if(route==="/guild/ReadNotifications"||route==="/guild/DeleteNotifications") return this.changeGuildNotifications(account,route,payload);
    if(["/guild/Apply","/guild/CancelApplication","/guild/Leave","/guild/ConfirmApplication"].includes(route))
      return this.localGuildMembership(account,route,payload);
    if(route==="/reference/GetGuildPrices") return this.envelope(this.guildPrices.map(row=>({...row})));
    const progression:Record<string,unknown>={"/reference/GetGuildLevelBenefits":this.guildLevels,
      "/reference/GetGuildLevelBenefitsStr":this.guildBenefitText,"/reference/GetGuildContributionPoints":this.guildPoints,
      "/reference/GetGuildContributionReward":this.guildRewards};
    if(Object.hasOwn(progression,route)) {
      if(progression[route]!==undefined) return this.envelope(structuredClone(progression[route]));
      // Preserve the unaffiliated bootstrap's successful empty reference shape.
      // Affiliated/pending IDs must not clear a native table whose empty lookup
      // can dereference its sentinel or divide by a zero mileage maximum.
      if(this.guildPersonal(account.pvid).my_guild.guild_id!==0)
        return this.failure(2001,"Original Guild progression reference unavailable; explicit configured table required for affiliation");
      return this.envelope(route==="/reference/GetGuildLevelBenefitsStr"||route==="/reference/GetGuildContributionPoints"?{}:[]);
    }
    // Imported joined records are explicit local state, never inferred from
    // requests. my_guild is flat PLAY_DATA, distinct from full Guild INFO.
    if (route === "/lobby/GetGuildInfo") {
      const personal=this.guildPersonal(account.pvid),id=personal.my_guild.guild_id;
      const game = this.gameByPvid.get(account.pvid);
      const syncWallet = game && (this.guildFuelMode === "local-ap-credit" || this.guildEconomyEnabled);
      let user;
      if (syncWallet) {
        const before = this.guildEconomyWallet(game);
        const draft = this.guildEconomyDraft(game);
        if (this.guildEconomyEnabled && settleGuildMilestone(draft))
          this.commitOwnedGames(new Map([[account.pvid,draft]]));
        user = { ...guildWalletReceipt(before,this.guildEconomyWallet(game)),
          ...(this.guildFuelMode === "local-ap-credit" ? { ap: { prev:game.ap,cur:game.ap,
            ap_charge_time:resourceChargeTime(game,"ap") } } : {}) };
      }
      return this.envelope({...personal,...(id===0?{}:{guilds:guildDetailRows([String(id)],this.guilds??[],account.serverId,this.accountsByPvid)}),
        ...(user ? {user} : {})});
    }
    if(route==="/guild/GetApplicants") {
      const own=this.guilds?.find(record=>record.members.some(member=>member.pvid===account.pvid));
      if(!own||![1,2].includes(own.members.find(member=>member.pvid===account.pvid)!.role))
        return this.failure(2001,"Guild applicants require existing management role1or2");
      return this.envelope({applicants:guildApplicantRows(own.id,this.guildPending??[])});
    }
    if(route==="/guild/GetDetailInfo") {
      let ids:string[];
      try{ids=parseGuildInfoQuery(payload);}catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid Guild query");}
      return this.envelope({guilds:guildDetailRows(ids,this.guilds??[],account.serverId,this.accountsByPvid)});
    }
    if(route==="/guild/GetUserGuilds") {
      let target:string;
      try{target=parseGuildUserQuery(payload);}catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid Guild association query");}
      return this.envelope({user_guilds:guildUserRows(target,this.guilds??[],account.serverId,this.accountsByPvid)});
    }
    if(route==="/guild/Search"||route==="/guild/GetRecommendations") {
      let query:{keyword:string|null};
      try{query=parseGuildDiscoveryRequest(route,payload);}catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid Guild discovery query");}
      return this.envelope({guilds:guildDiscoveryRows(query,this.guilds??[],account.serverId,this.accountsByPvid)});
    }
    if(route==="/guild/GetRanking") {
      try{return this.envelope(guildRankingRows(payload,this.guilds??[],account.serverId,this.accountsByPvid));}
      catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid Guild ranking query");}
    }
    // RequestMsgList's exact callback selects this child before ParseNoties;
    // a bare empty array skips the cache replacement rather than clearing it.
    if (route === "/guild/GetNotifications") return this.envelope({guild_notifications:this.guildVisibleNotifications(account.pvid)});
    // RequestFuelList Ga7bcdc/innerGa90d90 selects this named row array,
    // upserts each entry and returns its cached map. Empty is NOT a cache clear.
    // The request row carries ownership/counts; recipient AP is synced separately.
    if(route==="/guild/GetFuelRequests") return this.envelope({fuel_requests:this.guildPersonal(account.pvid).my_guild.status===3?
      guildFuelRows(this.guildFuelLedger,this.guilds??[],this.accountsByPvid,{pvid:account.pvid,serverId:account.serverId}):[]});
    if(route==="/guild/SupportFuel")return this.supportGuildFuel(account,payload);
    // Explicit ephemeral Chat mode has no persisted archive. ParseChatLog takes
    // ret_data directly and clears only its archive, not the live socket log.
    if(route==="/guild/GetChattingLog"&&this.guildChatEnabled()) return this.envelope([]);
    return this.failure(2001, "Guild establishment, fees, references and participation are not reconstructed");
  }

  private supportGuildFuel(account:Account,payload:Record<string,unknown>) {
    if(this.guildFuelMode==="disabled"||!this.guildFuelLedger||this.guildPersonal(account.pvid).my_guild.status!==3)
      return this.failure(2001,"Local Guild fuel request/support records are unavailable");
    if(!Object.hasOwn(payload,"request_id")||Reflect.ownKeys(payload).some(key=>typeof key!=="string"||
      !["app_code","app_ver","market","pvid","otp","request_id"].includes(key)||!Object.hasOwn(Object.getOwnPropertyDescriptor(payload,key)!,"value")))
      return this.failure(2001,"Guild fuel support requires native request_id only");
    const now = Date.now(), points = this.guildPoints!["4"];
    const plannedGames = new Map<number,LocalGameState>();
    let plan: ReturnType<typeof planGuildFuelSupport>;
    try {
      plan = planGuildFuelSupport(this.guildFuelLedger,this.guilds??[],this.accountsByPvid,
        {pvid:account.pvid,serverId:account.serverId},payload.request_id,Math.floor(now/1000),points);
      const request = plan.ledger.requests.find(row=>row.id===plan.requestId)!;
      if (this.guildFuelMode === "local-ap-credit") {
        const owner = this.gameByPvid.get(request.owner_pvid);
        if (!owner) return this.failure(2001,"Guild Fuel recipient gameplay is unavailable");
        const draft = this.guildEconomyDraft(owner);
        grantGuildFuel(draft,now);
        plannedGames.set(request.owner_pvid,draft);
      }
      if (this.socialObjectiveEnabled) this.stageSocialPeer(plannedGames,account.pvid,request.owner_pvid,now);
      if (this.guildEconomyEnabled) {
        const donor = this.gameByPvid.get(account.pvid);
        if (donor) {
          const draft = plannedGames.get(account.pvid) ?? this.guildEconomyDraft(donor);
          recordGuildSupportMedals(draft,request.guild_id,request.owner_pvid,now);
          plannedGames.set(account.pvid,draft);
        }
        this.stageGuildContribution(plannedGames,plan.guilds,request.guild_id,account.pvid,points,now);
      }
    } catch(error) {
      if(error instanceof TypeError||error instanceof RangeError)return this.failure(2001,error.message);
      throw error;
    }
    const before=this.guildFuelLedger,beforeGuilds=this.guilds;
    this.guildFuelLedger=plan.ledger;this.guilds=plan.guilds;
    try{this.commitOwnedGames(plannedGames);}catch(error){this.guildFuelLedger=before;this.guilds=beforeGuilds;throw error;}
    const row=guildFuelRows(this.guildFuelLedger,this.guilds??[],this.accountsByPvid,{pvid:account.pvid,serverId:account.serverId}).find(row=>row.id===plan.requestId)!;
    const personal=this.guildPersonal(account.pvid);
    return this.envelope({...personal,guilds:guildDetailRows([String(personal.my_guild.guild_id)],this.guilds??[],account.serverId,this.accountsByPvid),fuel_requests:[row]});
  }

  /** Chat creates or relays records. Only the accepted HTTP support settles Fuel. */
  guildFuelChat(headers:Record<string,string>,type:number,message:unknown):GuildFuelEvent {
    const actor=this.chatGuildFor(headers);
    if(this.guildFuelMode==="disabled")throw new TypeError("Local Guild fuel request/support records are disabled");
    const now=Math.floor(Date.now()/1000);
    let plan;
    if(type===11010)plan=planGuildFuelCreate(this.guildFuelLedger,this.guilds??[],this.accountsByPvid,actor,message,now,
      this.guildFuelRequestSeconds!,this.guildFuelMode==="local-ap-credit");
    else if(type===11011&&this.guildFuelLedger)plan=planGuildFuelRelay(this.guildFuelLedger,this.guilds??[],this.accountsByPvid,actor,message,now);
    else throw new TypeError("Guild fuel Chat action is unavailable");
    const before=this.guildFuelLedger;this.guildFuelLedger=plan.ledger;
    try{this.persist();}catch(error){this.guildFuelLedger=before;throw error;}
    return plan.event;
  }

  guildFuelPayloadFor(event:GuildFuelEvent,recipientPvid:number) {
    if(!this.guildFuelLedger)throw new TypeError("Guild fuel event is unavailable");
    const sender=this.accountsByPvid.get(event.senderPvid),recipient=this.accountsByPvid.get(recipientPvid);
    if(!sender||!recipient||this.guildPersonal(sender.pvid).my_guild.status!==3||this.guildPersonal(recipient.pvid).my_guild.status!==3)
      throw new TypeError("Guild fuel event requires current joined participants");
    for(const actor of [sender,recipient])if(!guildFuelRows(this.guildFuelLedger,this.guilds??[],this.accountsByPvid,
      {pvid:actor.pvid,serverId:actor.serverId}).some(row=>row.id===event.requestId))throw new TypeError("Guild fuel event is outside current room scope");
    return {who:String(sender.pvid),nickname:sender.nickname,type:event.type,
      message:guildFuelWireMessage(this.guildFuelLedger,event,{pvid:recipient.pvid,serverId:recipient.serverId})};
  }

  private guildPersonal(pvid:number) {
    return guildPendingLobby(pvid,this.guildPending??[])??guildLobby(pvid,this.guilds??[],
      new Set(this.accountsByPvid.keys()),new Set<string>(GUILD_SPRITE_EMBLEMS));
  }
  private guildServerScopes(records:readonly GuildRecord[]=this.guilds??[]) {
    return new Map(records.map(record=>[record.id,{serverId:this.accountsByPvid.get(record.members[0].pvid)!.serverId}]));
  }
  private guildVisibleNotifications(pvid:number) {
    return guildNotificationRows(pvid,this.guildNotifications??[]).filter(row=>!!this.localSocialProfile(pvid,row.sender));
  }
  private changeGuildNotifications(account:Account,route:string,payload:Record<string,unknown>) {
    let plan;
    try{plan=planGuildNotificationChange(route,account.pvid,payload,this.guildNotifications??[]);}
    catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid Guild notification request");}
    if(plan.changed) {
      const before=this.guildNotifications;this.guildNotifications=plan.next;
      try{this.persist();}catch(error){this.guildNotifications=before;throw error;}
    }
    return this.envelope({guild_notifications:this.guildVisibleNotifications(account.pvid)});
  }
  private localGuildInvitation(account:Account,route:string,payload:Record<string,unknown>) {
    if(this.guildInvitationMode!=="local-invitations") return this.failure(2001,"Local Guild invitation mode is disabled");
    const game=this.gameByPvid.get(account.pvid);
    if(!game||game.active_battle?.state==="active"||game.arena.active||game.search.active) return this.failure(2001,"Guild invitations require established idle actor gameplay");
    let plan;
    try {
      if(route==="/guild/Invite"&&!this.localSocialProfile(account.pvid,Number(payload.target_pvid))) throw new TypeError("Invitation recipient profile is unavailable or blocked");
      if(route==="/guild/ConfirmInvitation"&&["1",1].includes(payload.agreed as string|number)) {
        const invitation=[...(this.guildInvitations??[])].reverse().find(row=>row.pvid===account.pvid&&String(row.guild_id)===payload.guild_id);
        if(invitation&&!this.localSocialProfile(account.pvid,invitation.sender)) throw new TypeError("Invitation sender profile is unavailable or blocked");
      }
      const games=new Map([...this.gameByPvid].map(([pvid,game])=>[pvid,{fc_point:game.arena.rating_point,active:game.active_battle?.state==="active"||!!game.arena.active||!!game.search.active}]));
      plan=planLocalGuildInvitation(route,payload,this.guilds??[],this.guildPending??[],this.guildInvitations??[],this.guildNotifications??[],
        account,this.accountsByPvid,games,this.guildMembershipPolicy!,this.nextGuildNotificationId??Math.max(0,...(this.guildNotifications??[]).map(row=>row.id))+1,Math.floor(Date.now()/1000));
      plan.guilds=establishedGuildRecords(plan.guilds,this.accountsByPvid);
      plan.notifications=guildNotificationState(plan.notifications,this.accountsByPvid,this.guildServerScopes(plan.guilds));
      plan.invitations=guildInvitationState(plan.invitations,plan.guilds,this.accountsByPvid,plan.notifications);
    } catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid local Guild invitation");}
    if(plan.changed) {
      const before={guilds:this.guilds,invites:this.guildInvitations,messages:this.guildNotifications,nextId:this.nextGuildNotificationId};
      this.guilds=plan.guilds;this.guildInvitations=plan.invitations;this.guildNotifications=plan.notifications;this.nextGuildNotificationId=plan.nextId;
      try{this.persist();}catch(error){this.guilds=before.guilds;this.guildInvitations=before.invites;this.guildNotifications=before.messages;this.nextGuildNotificationId=before.nextId;throw error;}
    }
    return this.envelope({...this.guildPersonal(account.pvid),user:null,
      guilds:guildDetailRows([String(plan.affectedId)],this.guilds??[],account.serverId,this.accountsByPvid)});
  }

  private localGuildManagement(account:Account,route:string,payload:Record<string,unknown>) {
    if(this.guildManagementMode!=="local-management") return this.failure(2001,"Local Guild management mode is disabled");
    const game=this.gameByPvid.get(account.pvid);
    if(!game||game.active_battle?.state==="active"||game.arena.active||game.search.active)
      return this.failure(2001,"Guild management requires established idle actor gameplay");
    let plan;
    try {
      const games=new Map([...this.gameByPvid].map(([pvid,game])=>[pvid,{active:game.active_battle?.state==="active"||!!game.arena.active||!!game.search.active}]));
      plan=route==="/guild/Appoint"?planLocalGuildAppoint(payload,this.guilds??[],account,this.accountsByPvid,games,this.guildRolePolicy!):
        planLocalGuildBanish(payload,this.guilds??[],account,this.accountsByPvid,games);
      plan.guilds=establishedGuildRecords(plan.guilds,this.accountsByPvid);
      guildApplications(this.guildPending??[],plan.guilds,this.accountsByPvid);
    } catch(error) {return this.failure(2001,error instanceof Error?error.message:"Invalid local Guild management");}
    if(plan.changed) {
      const before=this.guilds;this.guilds=plan.guilds;
      try{this.persist();}catch(error){this.guilds=before;throw error;}
    }
    return this.envelope({...this.guildPersonal(account.pvid),user:null,
      guilds:guildDetailRows([String(plan.id)],this.guilds??[],account.serverId,this.accountsByPvid)});
  }

  private localGuildMembership(account:Account,route:string,payload:Record<string,unknown>) {
    if(this.guildMembershipMode!=="local-public-approval") return this.failure(2001,"Local Guild membership mode is disabled");
    const game=this.gameByPvid.get(account.pvid);
    if(!game||game.active_battle?.state==="active"||game.arena.active||game.search.active)
      return this.failure(2001,"Guild membership requires established idle actor gameplay");
    let plan,nextInvitations:GuildInvitation[]|undefined;
    try {
      const games=new Map([...this.gameByPvid].map(([pvid,game])=>[pvid,{fc_point:game.arena.rating_point,
        active:game.active_battle?.state==="active"||!!game.arena.active||!!game.search.active}]));
      plan=planLocalGuildMembership(route,payload,this.guilds??[],this.guildPending??[],this.accountsByPvid,account,games,
        this.guildMembershipPolicy!,Math.floor(Date.now()/1000));
      const reconciled=reconcileGuildInvitationJoins(plan.guilds,this.guildInvitations??[]);
      const next=establishedGuildRecords(reconciled.guilds,this.accountsByPvid);
      plan.guilds=next;
      nextInvitations=guildInvitationState(reconciled.invitations,next,this.accountsByPvid,this.guildNotifications??[]);
    } catch(error) {return this.failure(2001,error instanceof Error?error.message:"Invalid local Guild membership");}
    if(plan.changed) {
      const beforeGuilds=this.guilds,beforePending=this.guildPending,beforeInvites=this.guildInvitations;
      this.guilds=plan.guilds;this.guildPending=plan.applications;
      if(this.guildInvitations!==undefined) this.guildInvitations=nextInvitations;
      try{this.persist();}catch(error){this.guilds=beforeGuilds;this.guildPending=beforePending;this.guildInvitations=beforeInvites;throw error;}
    }
    // These native callbacks clear personal state themselves; publishing a
    // fabricated Guild object cannot replace a persisted ownership transition.
    if(route==="/guild/CancelApplication"||route==="/guild/Leave") return this.envelope({user:null});
    return this.envelope({...this.guildPersonal(account.pvid),user:null,
      guilds:plan.affectedId?guildDetailRows([String(plan.affectedId)],this.guilds??[],account.serverId,this.accountsByPvid):[],
      ...(route==="/guild/ConfirmApplication"?{applicants:guildApplicantRows(plan.affectedId!,this.guildPending??[])}:{})});
  }

  private guildEconomyWallet(game:LocalGameState) {
    return {gold:game.gold,iap_qty:game.gacha_iap_qty,free_iap_qty:game.gacha_free_qty};
  }

  private guildEconomyDraft(game:LocalGameState):LocalGameState {
    return {...game,...(game.economy_counters ? {economy_counters:{...game.economy_counters}} : {})};
  }

  private stageSocialPeer(drafts:Map<number,LocalGameState>, actor:number, peer:number, now:number) {
    const live = this.gameByPvid.get(actor);
    if (!live) return;
    const draft = drafts.get(actor) ?? this.guildEconomyDraft(live);
    recordSocialPeer(draft,peer,now);
    drafts.set(actor,draft);
  }

  private stageGuildContribution(drafts:Map<number,LocalGameState>, guilds:readonly GuildRecord[],
      guildId:number, actor:number, points:number, now:number) {
    const live = this.gameByPvid.get(actor);
    const guild = guilds.find(row=>row.id===guildId);
    if (!live || !guild || !points) return;
    const week = guildEconomyWeek(now);
    const draft = drafts.get(actor) ?? this.guildEconomyDraft(live);
    recordGuildContribution(draft,guildId,points,week);
    drafts.set(actor,draft);
    const contributors = guild.members.flatMap(({pvid})=>{
      const current = this.gameByPvid.get(pvid);
      const candidate = drafts.get(pvid) ?? current;
      const contribution = candidate ? guildContributorPoints(candidate,guildId,week) : 0;
      return current && contribution > 0 ? [{pvid,current,contribution}] : [];
    });
    if (contributors.reduce((total,row)=>total+row.contribution,0) < GUILD_WEEKLY_CONTRIBUTION) return;
    for (const {pvid,current} of contributors) {
      const candidate = drafts.get(pvid) ?? this.guildEconomyDraft(current);
      markGuildMilestone(candidate,week);
      drafts.set(pvid,candidate);
    }
  }

  /** Persist all affected owners together before publishing changes to their live objects. */
  private commitOwnedGames(drafts:ReadonlyMap<number,LocalGameState>) {
    const prior = [...drafts.keys()].map(pvid=>[pvid,this.gameByPvid.get(pvid)!] as const);
    for (const [pvid,draft] of drafts) this.gameByPvid.set(pvid,draft);
    try { this.persist(); }
    finally { for (const [pvid,game] of prior) this.gameByPvid.set(pvid,game); }
    for (const [pvid,game] of prior) Object.assign(game,drafts.get(pvid)!);
  }

  private donateLocalGuild(account:Account,payload:Record<string,unknown>) {
    if(this.guildDonationMode!=="local-gold")return this.failure(2001,"Local Guild donation mode is disabled");
    const game=this.gameByPvid.get(account.pvid);
    if(!game||game.active_battle?.state==="active"||game.arena.active||game.search.active)
      return this.failure(2001,"Guild donation requires established idle actor gameplay");
    const draft = this.guildEconomyDraft(game), plannedGames = new Map([[account.pvid,draft]]);
    let plan,user,personal,details;
    try {
      plan=planLocalGuildDonate(payload,this.guilds??[],this.accountsByPvid,account,game.gold);
      plan.guilds=establishedGuildRecords(plan.guilds,this.accountsByPvid);
      draft.gold = plan.gold;
      if (this.guildEconomyEnabled) {
        const now = Date.now();
        recordGuildDonation(draft,game.gold-plan.gold,now);
        this.stageGuildContribution(plannedGames,plan.guilds,plan.id,account.pvid,plan.points,now);
      }
      user=guildWalletReceipt(this.guildEconomyWallet(game),this.guildEconomyWallet(draft));
      personal=guildLobby(account.pvid,plan.guilds,new Set(this.accountsByPvid.keys()),new Set<string>(GUILD_SPRITE_EMBLEMS));
      details=guildDetailRows([String(plan.id)],plan.guilds,account.serverId,this.accountsByPvid);
    }catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid local donation");}
    const beforeGuilds=this.guilds;
    this.guilds=plan.guilds;
    try{this.commitOwnedGames(plannedGames);}catch(error){this.guilds=beforeGuilds;throw error;}
    return this.envelope({...personal,guilds:details,user});
  }

  private foundLocalGuild(account:Account,payload:Record<string,unknown>) {
    if(this.guildCreationMode!=="local-gold") return this.failure(2001,"Local Guild creation mode is disabled");
    const game=this.gameByPvid.get(account.pvid);
    if(!game) return this.failure(2001,"Founder has no established game state");
    if(this.guildPending?.some(row=>row.pvid===account.pvid)) return this.failure(2001,"Founder must cancel its pending Guild application first");
    if(game.active_battle?.state==="active"||game.arena.active||game.search.active)
      return this.failure(2001,"Local Guild creation refuses active combat commitments");
    const id=this.nextGuildId??(Math.max(0,...(this.guilds??[]).map(record=>record.id))+1);
    const plan=planLocalGuildFound(payload,this.guilds??[],this.accountsByPvid,account,game.gold,game.arena.rating_point,id,this.guildPrices);
    if("error" in plan) return this.failure(2001,plan.error!);
    if(this.guildBadwordCheck?.(plan.created!.name)||this.guildBadwordCheck?.(plan.created!.desc))
      return this.failure(2001,"Guild text rejected by original stock word filter");
    let user;
    try{user=guildWalletReceipt({gold:game.gold,iap_qty:game.gacha_iap_qty,free_iap_qty:game.gacha_free_qty},
      {gold:plan.gold!,iap_qty:game.gacha_iap_qty,free_iap_qty:game.gacha_free_qty});}
    catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid Guild wallet snapshot");}
    const next=establishedGuildRecords([...(this.guilds??[]),plan.created!],this.accountsByPvid);
    const beforeGuilds=this.guilds,beforeId=this.nextGuildId,beforeGold=game.gold;
    this.guilds=next;this.nextGuildId=plan.nextId!;game.gold=plan.gold!;
    try{this.persist();}catch(error){this.guilds=beforeGuilds;this.nextGuildId=beforeId;game.gold=beforeGold;throw error;}
    const created=this.guilds.find(record=>record.id===id)!;
    return this.envelope({...guildLobby(account.pvid,this.guilds,new Set(this.accountsByPvid.keys()),new Set<string>(GUILD_SPRITE_EMBLEMS)),
      guilds:guildDetailRows([String(created.id)],this.guilds,account.serverId,this.accountsByPvid),
      user});
  }

  private updateLocalGuild(account:Account,payload:Record<string,unknown>) {
    if(this.guildUpdateMode!=="local-manda-free-first") return this.failure(2001,"Local Guild update mode is disabled");
    const game=this.gameByPvid.get(account.pvid);
    if(!game) return this.failure(2001,"Guild manager has no established game state");
    if(game.active_battle?.state==="active"||game.arena.active||game.search.active) return this.failure(2001,"Local Guild update refuses active combat commitments");
    const plan=planLocalGuildUpdate(payload,this.guilds??[],this.accountsByPvid,account,game.gacha_iap_qty,game.gacha_free_qty,this.guildPrices);
    if("error" in plan) return this.failure(2001,plan.error!);
    const oldGuild=this.guilds!.find(record=>record.id===plan.id)!,newGuild=plan.next!.find(record=>record.id===plan.id)!;
    if((oldGuild.name!==newGuild.name&&this.guildBadwordCheck?.(newGuild.name))||
      (oldGuild.desc!==newGuild.desc&&this.guildBadwordCheck?.(newGuild.desc)))
      return this.failure(2001,"Changed Guild text rejected by original stock word filter");
    const beforeWallet={gold:game.gold,iap_qty:game.gacha_iap_qty,free_iap_qty:game.gacha_free_qty};
    let user;
    try{user=guildWalletReceipt(beforeWallet,{gold:game.gold,iap_qty:plan.paid!,free_iap_qty:plan.free!});}
    catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid Guild wallet snapshot");}
    const next=establishedGuildRecords(plan.next,this.accountsByPvid),beforeGuilds=this.guilds;
    if(plan.changed) {
      this.guilds=next;game.gacha_iap_qty=plan.paid!;game.gacha_free_qty=plan.free!;
      try{this.persist();}catch(error){this.guilds=beforeGuilds;game.gacha_iap_qty=beforeWallet.iap_qty;game.gacha_free_qty=beforeWallet.free_iap_qty;throw error;}
    }
    return this.envelope({...guildLobby(account.pvid,this.guilds??[],new Set(this.accountsByPvid.keys()),new Set<string>(GUILD_SPRITE_EMBLEMS)),
      guilds:guildDetailRows([String(plan.id!)],this.guilds??[],account.serverId,this.accountsByPvid),user});
  }

  questAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const account=this.accountFor(payload, headers),journal=this.ensureLocalQuests(account.pvid);
    // CSRAchieve consumes ret_data itself, not generic mock metadata or a
    // list child. No original production quest IDs/conditions are imported.
    if (route === "/dailyquest/GetRefList")return this.envelope(journal?journal.references.map(localQuestReferenceWire):[]);
    if (route === "/dailyquest/GetInstList")return this.envelope(journal?structuredClone(journal.instances):[]);
    if((route==="/dailyquest/RequestReward"||route==="/linearquest/Reward")&&journal&&this.questMode==="local-fixed") {
      const game=this.gameByPvid.get(account.pvid);
      if(!game||(game.stage_achievements[journal.minimum_stage]?.length??game.stage_stars[journal.minimum_stage]??0)===0)return this.failure(2001,"Local quest minimum stage is not cleared");
      let plan;try{plan=route==="/linearquest/Reward"?planLocalLinearClaim(journal,game.gold,payload.id,payload.serial,payload.target_val):
        planLocalQuestClaim(journal,game.gold,payload.daily_quest_id,payload.target_val);}catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
      if(!plan.replay) {
        const before=game.gold;game.gold=plan.gold;this.quests.set(account.pvid,plan.journal);
        try{this.persist();}catch(error){game.gold=before;this.quests.set(account.pvid,journal);throw error;}
      }
      return this.envelope(plan.receipt);
    }
    return this.failure(2001, "Production quest conditions and reward references are not reconstructed");
  }

  private ensureLocalQuests(pvid:number):LocalQuestJournal|undefined {
    const prior=this.quests.get(pvid);if(prior)return prior;
    const next=this.planInitialLocalQuests(pvid);if(!next)return undefined;
    this.quests.set(pvid,next);try{this.persist();}catch(error){this.quests.delete(pvid);throw error;}return next;
  }

  private planInitialLocalQuests(pvid: number): LocalQuestJournal | undefined {
    if (this.questMode !== "local-fixed" || !this.questPolicy || !this.gameByPvid.has(pvid)) return undefined;
    return beginLocalQuests(this.questPolicy, pvid);
  }

  fishingAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const account=this.accountFor(payload, headers);
    if(route==="/fishing/EndWithSell"&&(payload.log_id===-1||payload.log_id==="-1")) {
      if(this.labFishingTutorialOwner!==undefined&&String(account.pvid)!==this.labFishingTutorialOwner)
        return this.failure(2001,"Configured fishing tutorial is unavailable");
      const game=this.gameByPvid.get(account.pvid),ordinary=this.fishingCasts.get(account.pvid);
      // The native callback removes CURRENT consume markers even for old results.
      if(ordinary?.casts.at(-1)?.state==="pending")return this.failure(2001,"An ordinary fishing cast is pending");
      if(this.fishingTutorialMode!=="local-first-catch"||!this.fishingTutorialPolicy||!this.fishingCatalogue||!game)
        return this.failure(2001,"Configured fishing tutorial is unavailable");
      try{validateFishingTutorialEnd(payload);}catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
      // Success carries additive item deltas. Never replay that receipt.
      if(this.fishingTutorials.has(account.pvid))return this.failure(10203,"Local fishing tutorial already settled; cold reload repairs missed cached records");
      if(game.tutorial.some(row=>row.type===27&&row.step>=2&&row.is_cleared===1)||fishingCastRecordRows(ordinary).length||
        (game.owned_fish??[]).some(row=>row.b_cnt>0||row.s_cnt>0||row.g_cnt>0))return this.failure(2001,"Fishing first-catch eligibility has ended");
      let plan;
      try{plan=planFishingTutorial(game,account.pvid,this.fishingTutorialPolicy,
        fishingTutorialReferenceHash(this.fishingTutorialPolicy,this.fishingItems,this.fishingCatalogue),this.fishingCatalogue,payload,Math.floor(Date.now()/1000));}
      catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
      const before={items:game.items,owned_fish:game.owned_fish,gold:game.gold,next_item_inst_id:game.next_item_inst_id};
      Object.assign(game,{items:plan.items,owned_fish:plan.owned_fish,gold:plan.gold,next_item_inst_id:plan.next_item_inst_id});
      this.fishingTutorials.set(account.pvid,plan.journal);
      try{this.persist();}catch(error){Object.assign(game,before);if(before.owned_fish===undefined)delete game.owned_fish;this.fishingTutorials.delete(account.pvid);throw error;}
      // Only the client's subsequent /tuto/Clear may advance 27/2.
      return this.envelope({...plan.receipt,achievement:null});
    }
    if(route==="/fishing/Begin"||route==="/fishing/EndWithSell") {
      if(this.labFishingCastOwner!==undefined&&String(account.pvid)!==this.labFishingCastOwner)
        return this.failure(2001,"Configured fishing catches are unavailable");
      const game=this.gameByPvid.get(account.pvid),prior=this.fishingCasts.get(account.pvid);
      if(this.fishingCastMode!=="local-configured"||!this.fishingCastPolicy||!this.fishingCatalogue||!game)
        return this.failure(2001,"Configured fishing catches are unavailable");
      const fishIds=new Set(this.fishingItems.filter(item=>item.use_type===17).map(item=>item.id));
      if(route==="/fishing/Begin") {
        let plan;
        try{plan=planFishingBegin(game,account.pvid,this.fishingCastPolicy,
          fishingReferenceHash(this.fishingCastPolicy,this.fishingItems,this.fishingCatalogue),this.fishingBindings,prior,payload,fishIds);}
        catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
        if(plan.changed) {
          this.fishingCasts.set(account.pvid,plan.journal);
          try{this.persist();}catch(error){if(prior)this.fishingCasts.set(account.pvid,prior);else this.fishingCasts.delete(account.pvid);throw error;}
        }
        return this.envelope({...plan.receipt,achievement:null});
      }
      let result;
      try{result=parseFishingEnd(payload);}catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid cast result");}
      const cast=prior?.casts.find(c=>c.log_id===result.log_id);
      // LOCAL terminal mapping to native consume cleanup. Replaying additive
      // success would duplicate cached items/counts. Absolute cache repair after
      // a lost reply is not proved by insert-only GetInven/GetRecord.
      if(cast&&cast.state!=="pending") {
        if(prior!.casts.at(-1)?.state==="pending")return this.failure(2001,"A later fishing cast is pending; stale result must not clear its consume marker");
        return this.failure(10203,"Local cast already settled; cold reload required to repair any missed cached counts or records");
      }
      if(!prior||!cast)return this.failure(2001,"No matching owned pending fishing log");
      let plan;
      try{plan=planFishingEnd(game,account.pvid,prior,this.fishingCatalogue,fishIds,result,"");}
      catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
      const before={items:game.items,owned_fish:game.owned_fish,gold:game.gold,next_item_inst_id:game.next_item_inst_id};
      Object.assign(game,{items:plan.items,owned_fish:plan.owned_fish,gold:plan.gold,next_item_inst_id:plan.next_item_inst_id});
      if(plan.owned_fish===undefined)delete game.owned_fish;
      this.fishingCasts.set(account.pvid,plan.journal);
      try{this.persist();}catch(error){Object.assign(game,before);if(before.owned_fish===undefined)delete game.owned_fish;this.fishingCasts.set(account.pvid,prior);throw error;}
      return this.envelope({...plan.receipt,achievement:null});
    }
    if(route==="/fishing/SellFish") {
      if(this.labFishingCastOwner!==undefined&&String(account.pvid)!==this.labFishingCastOwner)
        return this.failure(2001,"Bound fishing sale is unavailable");
      const game=this.gameByPvid.get(account.pvid);
      if(this.fishingSaleMode!=="local-bound"||!this.fishingBindings||!this.fishingCatalogue||!game)return this.failure(2001,"Bound fishing sale is unavailable");
      let plan;try{plan=planFishingSale(game,account.pvid,this.fishingCasts.has(account.pvid)?{[String(account.pvid)]:fishingCastBindings(this.fishingCasts.get(account.pvid)!)}:this.fishingBindings,this.fishingCatalogue,
        new Set(this.fishingItems.filter(row=>row.use_type===17).map(row=>row.id)),payload);}
      catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
      const before={items:game.items,owned_fish:game.owned_fish,gold:game.gold};
      Object.assign(game,{items:plan.items,owned_fish:plan.owned_fish,gold:plan.gold});
      try{this.persist();}catch(error){Object.assign(game,before);if(before.owned_fish===undefined)delete game.owned_fish;throw error;}
      return this.envelope(plan.receipt);
    }
    if(route==="/fishing/GetFishingPool"||route==="/fishing/GetPriceRef") {
      if(!this.fishingCatalogue) return this.failure(2001,"Fishing catalogue unavailable; explicit fish item definitions and catalogue required");
      try {
        return this.envelope(route==="/fishing/GetFishingPool"?fishingPoolRows(this.fishingCatalogue):
          fishingPriceRows(this.fishingCatalogue,payload.fish_id));
      } catch(error) {return this.failure(2001,error instanceof Error?error.message:"Invalid fishing reference request");}
    }
    // CSRMFishing ParseInven/ParseRecod index ret_data numerically. Inventory
    // reads publish only explicit stored ownership; catalogue rows never grant
    // counts. Configured casts maintain their own captured personal record history.
    if(route==="/fishing/GetInven") {
      try {return this.envelope(ownedFishingInventory(this.gameByPvid.get(account.pvid)?.owned_fish??[],new Set(this.fishingItems.map(row=>row.id))));}
      catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid owned fishing inventory");}
    }
    if(route==="/fishing/GetRecord") {
      const first=this.fishingTutorials.get(account.pvid)?.policy.outcome;
      const records=new Map(first?[[first.fish_id,{...first}]]:[]);
      for(const row of fishingCastRecordRows(this.fishingCasts.get(account.pvid))) {
        const prior=records.get(row.fish_id);if(!prior||row.length>prior.length)records.set(row.fish_id,row);
      }
      return this.envelope([...records.values()]);
    }
    return this.failure(2001, "Fishing catches, pools, prices and settlement are not reconstructed");
  }

  itemReferenceDisplayRows() {
    const reference = this.itemReferenceRows();
    reference.trace.push(...marketTraceSources());
    if ((this.freeMandaDisplay || snowfieldStarterPartyEnabled) && !reference.item.some(row => row.id === FREE_MANDA_DISPLAY_REFERENCE.id)) {
      reference.item.push({
        ...FREE_MANDA_DISPLAY_REFERENCE,
        thumbnail_id: (this.arenaWeeklyPreview || snowfieldStarterPartyEnabled) ? "IT_FMD" : FREE_MANDA_DISPLAY_REFERENCE.thumbnail_id,
      });
    }
    const episodeDisplayRows = [
      ...(this.episodeShopCurrencyDisplay ? EPISODE_SHOP_CURRENCY_DISPLAY_REFERENCES : []),
      ...(this.episodeCouponDisplay ? EPISODE_COUPON_DISPLAY_REFERENCES : []),
    ];
    for (const row of episodeDisplayRows) {
      if (!reference.item.some((item) => item.id === row.id)) reference.item.push({ ...row });
    }
    if (process.env.BLUSTONE_LAB_SYLVESTER_TRACE_DISPLAY === "1" &&
        process.env.BLUSTONE_PACKAGE_NAMES?.split(",").includes("UI_ITEM_CHA.jet")) {
      const index = reference.item.findIndex(row => row.id === "local_sylvester_trace" && row.thumbnail_id === "");
      if (index >= 0) reference.item[index] = { ...reference.item[index], thumbnail_id: "IT_CHA_006" };
    }
    if (this.chestTicketDisplay && !reference.item.some(row => row.id === "914")) {
      reference.item.push({
        id: "914", name: "★4 Transcendence Ticket", desc: "", thumbnail_id: "C914_THN",
        rank: 4, use_type: 0, effect: "", sell_price: 0, collect_qty: 0,
      });
    }
    return reference;
  }

  itemReferenceRows() {
    const source=itemReference(),base={...source,global_item:source.global_item.map(row=>({...row,
      price_list:row.price_list.map(price=>({...price,price:Number(price.price)}))}))};
    if(this.resourceShopPolicy) {
      const replacement=resourceShopReferences(this.resourceShopPolicy);
      base.item=base.item.map(row=>replacement.item.find(item=>item.id===row.id)??row);
      base.item.push(...replacement.item.filter(row=>!base.item.some(item=>item.id===row.id)));
      base.global_item=base.global_item.map(row=>replacement.global_item.find(item=>item.item_id===row.item_id)??row);
    }
    const bait=this.baitShopPolicy?baitShopReferences(this.baitShopPolicy):{item:[],global_item:[]};
    const rupee=this.rupeeShopPolicy?rupeeShopReferences(this.rupeeShopPolicy):{item:[],global_item:[]};
    const dorm=this.dormExpansionPolicy?dormExpansionReferences(this.dormExpansionPolicy):{item:[],global_item:[]};
    const retainedTickets=[...this.gameByPvid.values()].some(game=>game.items.some(row=>row.ref_id==="SU1"||row.ref_id==="SU2"));
    const quick=this.quickAdvancement!=="disabled"||retainedTickets?quickAdvancementReferences():{item:[]};
    const overcome=this.configuredOvercomePolicy??this.capturedOvercomePolicy;
    if(overcome?.items.some(row=>this.fishingItems.some(fish=>fish.id===row.id)))throw new TypeError("Transcendence item reference collides with imported fishing data");
    const existing = [...base.item,...bait.item,...rupee.item,...dorm.item,...quick.item,...(overcome?hunterOvercomeItems(overcome):[]),...(this.veteranGiftPolicy?[veteranGiftItem(this.veteranGiftPolicy)]:[]),...this.fishingItems.map(row=>({...row}))];
    const items = new Map(existing.map(row=>[row.id,row]));
    if (!items.has(RUPEE_COUPON_ID)) items.set(RUPEE_COUPON_ID, {...RUPEE_COUPON_REFERENCE});
    const boutiqueTicket = boutiqueItemReference();
    if (!items.has(boutiqueTicket.id)) items.set(boutiqueTicket.id,boutiqueTicket);
    for (const row of [eventItem,...EPISODE_COUPON_DISPLAY_REFERENCES,...EPISODE_SHOP_CURRENCY_DISPLAY_REFERENCES,...targetedSearchTraceReferences(),...marketItemReferences()]) {
      const current = items.get(row.id);
      if (!current) items.set(row.id,{...row});
      else if (row.thumbnail_id) items.set(row.id,{...current,thumbnail_id:row.thumbnail_id,
        ...(row.collect_qty && row.use_type===3 ? {collect_qty:row.collect_qty,effect:row.effect,use_type:row.use_type,desc:row.desc} : {})});
    }
    for (const [id, {rank, art}] of Object.entries(transcendenceTickets)) {
      if (!items.has(id)) items.set(id, {id, name:`★${rank} Transcendence Ticket`,
        desc:"Redeem as a Transcendence partner from My Info.", thumbnail_id:`${art}_THN`,
        rank, use_type:0, effect:"", sell_price:0, collect_qty:0});
    }
    for (const chapter of episodeChapters.values()) for (const {ref_id:id} of chapter.reward?.item??[]) {
      if (!items.has(id)) items.set(id,{id,name:id,desc:exchangeChoices(id).length ? "Redeem from My Info." : "",
        rank:1,use_type:0,effect:"",sell_price:0,collect_qty:0,
        thumbnail_id:artwork.items[id]?.sprite[0] ?? artwork.localPresentation.neutralEpisodeRewardTile.sprite[0]});
    }
    return {...base,item:[...items.values()],
      global_item:[...base.global_item,...bait.global_item,...rupee.global_item,...dorm.global_item]};
  }

  mirageResourcesRequired() {return this.mirageMode==="local-configured"||this.mirageRuns.size>0;}

  private validateMiragePolicies(game:LocalGameState,run:MirageRun,policies:readonly MiragePolicy[]) {
    const context=mirageRuntimeContext(game,run.cache,run.cache.inst_base.begin_ltime);
    for(const policy of policies) {
      if(policy.stairs.some(stair=>stair.enemies.some(enemy=>!context.enemySupported(enemy))))throw new TypeError("Unsupported captured Mirage enemy policy");
      const reference=parseMirageCache({...run.cache,entry:[],inst_base:{...run.cache.inst_base,floor:policy.floor,stair:1,bg_res:policy.bg_res,dlg_begin:policy.dlg_begin,dlg_end:policy.dlg_end,deck:[]},
        inst_enemy:policy.stairs[0].enemies,ref_stair:{res_prefix:policy.res_prefix,res_postfix_list:policy.res_postfix_list,list:policy.stairs.map(({grade,balance})=>({grade,balance}))},ref_hero:policy.hero});
      requireMirageReferenceCache(reference,context);
    }
  }

  private validateMirageRuns() {
    for(const [pvid,run] of this.mirageRuns) {
      const game=this.gameByPvid.get(pvid);if(!game)throw new TypeError("Missing Mirage owner game");
      const captured=this.mirageSeries.get(pvid);
      let series=captured;
      const initial=captured?.policy.floors.find(policy=>policy.floor===captured.policy.initial_floor)??run.policy;
      if(series) {
        normalizeMirageSeries(series,run);
        if(!this.preserveCapturedMiragePolicy&&this.mirageReentryPolicy&&JSON.stringify(series.policy)!==JSON.stringify(this.mirageReentryPolicy))throw new TypeError("Configured Mirage re-entry policy differs from captured series");
      }else if(this.mirageReentryPolicy) {
        series=this.terminalMirageSeries(game,run);
        if(!series&&!this.preserveCapturedMiragePolicy)throw new TypeError("Existing Mirage attempt has no captured re-entry policy");
      }
      if(!this.preserveCapturedMiragePolicy&&this.miragePolicy&&JSON.stringify(initial)!==JSON.stringify(this.miragePolicy))throw new TypeError("Configured Mirage policy differs from captured run");
      this.validateMiragePolicies(game,run,series?.policy.floors??[run.policy]);
    }
  }

  /** Explicit operator opt-in for released, terminal single-attempt records.
   * This provisional value is never stored by validation or ordinary reads. */
  private terminalMirageSeries(game:LocalGameState,run:MirageRun):MirageSeries|undefined {
    if(this.mirageReentryAdoption!=="terminal-local"||!this.mirageReentryPolicy)return undefined;
    let policy = this.mirageReentryPolicy;
    if (this.preserveCapturedMiragePolicy) {
      if (run.cache.inst_base.state!==0 || run.policy.floor!==policy.initial_floor ||
          Math.floor(Date.now()/1000)<run.cache.inst_base.begin_ltime) return undefined;
      policy = configuredMirageReentry({
        payment: policy.payment, daily_attempts: policy.daily_attempts, day_offset_minutes: policy.day_offset_minutes,
        on_unavailable: policy.on_unavailable, floors: policy.floors.filter(floor=>floor.floor!==policy.initial_floor),
        transitions: policy.transitions,
      }, run.policy);
    }
    if([...game.starter_cards,...game.recruited_cards].some(card=>card.mirage_remain_hp!==1000))
      throw new TypeError("Terminal Mirage adoption requires every owned Hunter to be released at HP1000");
    return adoptTerminalMirageSeries(policy,run,Math.floor(Date.now()/1000));
  }

  private enrollMirage(game:LocalGameState,policy:MiragePolicy,now:number):MirageRun {
    assertOwnedCardCompatibility(game);
    const cards=[...game.starter_cards,...game.recruited_cards],chosen=new Map<string,typeof cards[number]>();
    for(const card of [...cards].sort((a,b)=>Number(b.rank)-Number(a.rank)||Number(b.exp)-Number(a.exp)||a.inst_id-b.inst_id)) {
      const ref=starterReference.find(row=>row.base.id===card.ref_id);
      if(!ref||ref.base.is_source!==0||card.awk_step!==0||!ref.stat.some(row=>row.rank===card.rank&&row.awk_step===0)||!ref.base.char_id)continue;
      if(!chosen.has(ref.base.char_id))chosen.set(ref.base.char_id,card);
    }
    if(!chosen.size||chosen.size>100)throw new TypeError("Supported owned Mirage enrollment unavailable");
    const ids=new Set([...chosen.values()].map(card=>card.inst_id));
    for(const card of cards)card.mirage_remain_hp=ids.has(card.inst_id)?10000:-1;
    const entries=[...chosen.values()].map(card=>({id:card.inst_id,mirage_remain_hp:10000}));
    const run=createMirageRun(policy,entries,[],now);
    const context=mirageRuntimeContext(game,run.cache,run.cache.inst_base.begin_ltime);
    planMirageRegisterDeck(run.cache,JSON.stringify([entries[0].id]),context);
    return run;
  }

  private commitMirage(pvid:number,game:LocalGameState,next:LocalGameState,run:MirageRun,series?:MirageSeries,grantItems=false) {
    const old=this.mirageRuns.get(pvid),oldSeries=this.mirageSeries.get(pvid),before={gold:game.gold,gacha_free_qty:game.gacha_free_qty,gacha_iap_qty:game.gacha_iap_qty,starter_cards:game.starter_cards,recruited_cards:game.recruited_cards,items:game.items,next_item_inst_id:game.next_item_inst_id,economy_counters:game.economy_counters};
    const updatedSeries=series??(oldSeries?{...structuredClone(oldSeries),highest:Math.max(oldSeries.highest,run.cache.inst_base.highest)}:undefined);
    if(updatedSeries)this.mirageSeries.set(pvid,normalizeMirageSeries(updatedSeries,run));
    Object.assign(game,{gold:next.gold,gacha_free_qty:next.gacha_free_qty,gacha_iap_qty:next.gacha_iap_qty,starter_cards:next.starter_cards,recruited_cards:next.recruited_cards});
    if(grantItems)Object.assign(game,{items:next.items,next_item_inst_id:next.next_item_inst_id,economy_counters:next.economy_counters});
    this.mirageRuns.set(pvid,run);
    try{this.persist();}catch(error){Object.assign(game,before);if(before.economy_counters===undefined)delete game.economy_counters;if(old)this.mirageRuns.set(pvid,old);else this.mirageRuns.delete(pvid);if(oldSeries)this.mirageSeries.set(pvid,oldSeries);else this.mirageSeries.delete(pvid);throw error;}
  }

  private mirageWire(run:MirageRun,series?:MirageSeries) {
    const wire=mirageCacheWire(run.cache);if(series){wire.inst_base.highest=Math.max(series.highest,wire.inst_base.highest);wire.inst_base.begin_ltime=mirageReentryBeginTime(series,run,Math.floor(Date.now()/1000));}else if(run.cache.inst_base.state!==0)wire.inst_base.begin_ltime=Math.max(0,run.cache.inst_base.begin_ltime-86401);return wire;
  }

  private localMirageAction(pvid:number,route:string,payload:Record<string,unknown>):Record<string,unknown>|undefined {
    if(route==="/mirage/GetFriendInfo")return undefined;
    const existing=this.mirageRuns.get(pvid),game=this.gameByPvid.get(pvid),now=Math.floor(Date.now()/1000);
    if(!existing&&this.mirageMode==="disabled")return undefined;
    const refuse=(message:string)=>route==="/mirage/End"?mirageEndRefusal(2001,message):this.failure(2001,message);
    if(!game)return refuse("Mirage owner game unavailable");
    let next=structuredClone(game),run=existing?normalizeMirageRun(existing):undefined;
    let series=run&&this.mirageSeries.has(pvid)?normalizeMirageSeries(this.mirageSeries.get(pvid),run):undefined;
    try {
      if(!series&&run)series=this.terminalMirageSeries(game,run);
      if(route==="/mirage/GetInfo") {
        if(![undefined,"0","1",0,1,false,true].includes(payload.reset as never))return refuse("Invalid Mirage reset flag");
        for(const key of ["stay","entry","inst_base","inst_enemy","ref_stair_list","ref_hero"])if(payload[key]!==undefined&&!["0","1",0,1,false,true].includes(payload[key] as never))return refuse("Invalid Mirage section flag");
        if(["1",1,true].includes(payload.reset as never)) {
          if(!run||this.mirageMode!=="local-configured")return refuse("Mirage reset/enrollment is unavailable");
          if(game.active_battle?.state==="active"||game.arena.active||game.search.active||this.dispatches.get(pvid)?.active)return refuse("Finish other combat/dispatch before Mirage reset");
          if(series) {
            if(payload.stay===undefined)return refuse("Mirage re-entry requires an explicit stay choice");
            const sections=["entry","inst_base","inst_enemy","ref_stair_list","ref_hero"];
            if(sections.some(key=>Object.hasOwn(payload,key))&&sections.some(key=>!["1",1,true].includes(payload[key] as never)))return refuse("Mirage re-entry requires full cache hydration");
            const consumed=consumeMirageReentry(series,run,["1",1,true].includes(payload.stay as never),now);
            if(consumed.replay)return this.envelope(this.mirageWire(run,series));
            series=consumed.series;
            if(consumed.action==="reenter") {
              mirageRuntimeContext(next,run.cache,run.cache.inst_base.begin_ltime);
              run=this.enrollMirage(next,consumed.newPolicy,now);
              this.validateMiragePolicies(next,run,series.policy.floors);
            }else if(consumed.action==="abandon") {
              run=abandonMirageRun(run);for(const card of [...next.starter_cards,...next.recruited_cards])card.mirage_remain_hp=1000;
            }
            this.commitMirage(pvid,game,consumed.action==="inspect"?game:next,run,series);
          }else if(run.cache.inst_base.state!==0) {
            run=abandonMirageRun(run);
            for(const card of [...next.starter_cards,...next.recruited_cards])card.mirage_remain_hp=1000;
            this.commitMirage(pvid,game,next,run);
          }
        }
        const sections = [["entry","entry"],["inst_base","inst_base"],["inst_enemy","inst_enemy"],["ref_stair_list","ref_stair"],["ref_hero","ref_hero"]];
        const hasSectionFlags = sections.some(([key]) => Object.hasOwn(payload, key));
        const selected = sections.filter(([key]) => ["1",1,true].includes(payload[key] as never));
        if (!run && hasSectionFlags) {
          if (!selected.length) return this.envelope({});
          // Village checks the floor on login, before the player opens Mirage.
          if (selected.length === 1 && selected[0][0] === "inst_base")
            return this.envelope({inst_base: mirageLobby().inst_base});
        }
        if(!run) {
          if(!this.miragePolicy||this.mirageMode!=="local-configured")return refuse("Mirage policy unavailable");
          if(game.active_battle?.state==="active"||game.arena.active||game.search.active||this.dispatches.get(pvid)?.active)return refuse("Finish active combat/dispatch before Mirage enrollment");
          const cards=[...next.starter_cards,...next.recruited_cards];
          if(cards.some(card=>card.mirage_remain_hp!==undefined&&card.mirage_remain_hp!==1000))return refuse("Unrepresented historical Mirage carry cannot be replaced");
          run=this.enrollMirage(next,this.miragePolicy,now);
          series=this.mirageReentryPolicy?createMirageSeries(this.mirageReentryPolicy,run,now):undefined;
          this.validateMiragePolicies(next,run,series?.policy.floors??[run.policy]);
          this.commitMirage(pvid,game,next,run,series);
        }
        const wire=this.mirageWire(run,series) as Record<string,unknown>;
        if (hasSectionFlags) return this.envelope(Object.fromEntries(selected.map(([,key]) => [key,wire[key]])));
        return this.envelope(wire);
      }
      if(!run||this.mirageMode!=="local-configured")return refuse("Mirage mutations are disabled");
      if(game.active_battle?.state==="active"||game.arena.active||game.search.active||this.dispatches.get(pvid)?.active)return refuse("Another combat/dispatch owns these Hunters");
      if(route==="/mirage/GetNextFloor") {
        if(!series)return this.envelope({next_floor:run.cache.inst_base.floor});
        const proposed=proposeMirageReentry(series,run,now);
        if(!proposed.replay||!this.mirageSeries.has(pvid))this.commitMirage(pvid,game,game,run,proposed.series);
        return this.envelope({next_floor:proposed.next_floor});
      }
      if(route==="/mirage/RegisterDeck") {
        const context=mirageRuntimeContext(next,run.cache,run.cache.inst_base.begin_ltime);
        const planned=planMirageRegisterDeck(run.cache,payload.inst_list,context);run.cache=planned.cache;delete run.lastEnd;
        this.commitMirage(pvid,game,next,run);return this.envelope(mirageRegisterDeckWire(planned.deck));
      }
      if(route==="/mirage/End") {
        const report=parseMirageEnd(payload),selected=run.cache.inst_base.deck.filter(id=>id!=="0"),byId=new Map(report.deck.map(row=>[row.id,row.hp]));
        const fingerprint=JSON.stringify({...report,deck:selected.map(id=>({id,hp:byId.get(id)}))});
        if(report.deck.length===selected.length&&selected.every(id=>byId.has(id))&&run.lastEnd?.fingerprint===fingerprint)return this.envelope(structuredClone(run.lastEnd.receipt));
        const planned=planMirageEnd(run.cache,payload,mirageRuntimeContext(next,run.cache,run.cache.inst_base.begin_ltime));
        run.cache=planned.cache;run.lastEnd={fingerprint:planned.fingerprint,receipt:planned.receipt};
        const hp=new Map(run.cache.entry.map(row=>[row.id,row.mirage_remain_hp]));
        for(const card of [...next.starter_cards,...next.recruited_cards])if(hp.has(card.inst_id))card.mirage_remain_hp=hp.get(card.inst_id)!;
        this.commitMirage(pvid,game,next,run);return this.envelope(planned.receipt);
      }
      if(route==="/mirage/Revive") {
        const planned=planMirageRevive(run,payload,next);
        if(planned.replay)return this.envelope(planned.receipt);
        run=planned.run;Object.assign(next,{gacha_free_qty:planned.gacha_free_qty,gacha_iap_qty:planned.gacha_iap_qty,starter_cards:planned.starter_cards,recruited_cards:planned.recruited_cards});
        this.commitMirage(pvid,game,next,run);return this.envelope(planned.receipt);
      }
      if(route==="/mirage/Reward") {
        const replay=typeof payload.stair==="string"&&/^[1-9]\d*$/.test(payload.stair)?Number(payload.stair):typeof payload.stair==="number"?payload.stair:NaN;
        if(String(payload.floor)===String(run.cache.inst_base.floor)&&run.claimed.includes(replay))return this.envelope({cur_stair:run.cache.inst_base.stair,state:run.cache.inst_base.state,inst_enemy:structuredClone(run.cache.inst_enemy),user:{gold:{prev:game.gold,cur:game.gold}}});
        if(String(payload.floor)!==String(run.cache.inst_base.floor)||String(payload.stair)!==String(run.cache.inst_base.stair))return refuse("Stale Mirage claim");
        const advanced=advanceMirageReward(run),previous=next.gold;
        if(!Number.isSafeInteger(previous)||previous<0||previous+advanced.gold>0xffffffff)return refuse("Mirage gold overflow");
        next.gold+=advanced.gold;run=advanced.run;
        let fragments;
        if(run.cache.inst_base.state===0) {
          for(const card of [...next.starter_cards,...next.recruited_cards])card.mirage_remain_hp=1000;
          const daily = dailyMirageFragments(next.economy_counters,run.cache.inst_base.floor,now,
            Number(process.env.BLUSTONE_MIRAGE_FLOOR_FRAGMENTS ?? 0));
          if (daily) {
            next.economy_counters = daily.counters;
            fragments = addEconomyItem(next, daily.item.ref_id, daily.item.qty);
          }
        }
        this.commitMirage(pvid,game,next,run,undefined,fragments!==undefined);
        return this.envelope({...advanced.receipt,...(fragments ? { item: [fragments] } : {}),
          user:{gold:{prev:previous,cur:next.gold}}});
      }
      return refuse("Mirage reset/revive/floor assignment remains unreconstructed");
    }catch(error){return refuse(error instanceof Error?error.message:"Mirage operation failed");}
  }

  mirageAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    if(route==="/mirage/End") {
      try{this.accountFor(payload,headers);}catch(error){if(error instanceof NativeAuthError)return mirageEndRefusal(error.code,error.message);throw error;}
      const account=this.accountFor(payload,headers);
      return this.localMirageAction(account.pvid,route,payload)??mirageEndRefusal();
    }
    const account=this.accountFor(payload, headers);
    const local=this.localMirageAction(account.pvid,route,payload);if(local)return local;
    // Original callback replaces its complete friend-floor cache with this
    // bare array. Only actual captured records qualify;
    // Arena fixture rivals never substitute for genuine friend data.
    if (route === "/mirage/GetFriendInfo") {
      const peers=(this.socialFriends?.relations??[]).filter(row=>row.state==="accepted"&&(row.from_pvid===account.pvid||row.to_pvid===account.pvid)).map(row=>row.from_pvid===account.pvid?row.to_pvid:row.from_pvid);
      return this.envelope(mirageFriendFloors(peers.flatMap(pvid=>{const peer=this.accountsByPvid.get(pvid),run=this.mirageRuns.get(pvid);
        return peer&&run&&peer.serverId===account.serverId&&!Object.hasOwn(account.socialBlocks??{},String(pvid))&&!Object.hasOwn(peer.socialBlocks??{},String(account.pvid))?[{nickname:peer.nickname,highestFloor:Math.max(run.cache.inst_base.highest,this.mirageSeries.get(pvid)?.highest??0)}]:[];})));
    }
    if (route === "/mirage/GetInfo") {
      // Native renew: a refused GetNextFloor delegates zero, which can match
      // Floor0 and request GetInfo(reset:"1", stay:"1"). Gbfdeec/Gbfd250.
      // Do not acknowledge a run reset by returning the read-only empty lobby.
      if (["t", "true", "1", true, 1].includes(payload.reset as string | boolean | number))
        return this.failure(2001, "Mirage run reset is not reconstructed");
      // Parse_Entry G933aec resets ALL native owned HP to -1 before rows;
      // entry[] would erase carried evidence while the server kept it. Do not
      // invent entry/deck membership from HP1000 or ordinary account parties.
      const game=this.gameByPvid.get(account.pvid);
      if(game && [...game.starter_cards,...game.recruited_cards].some(card=>
        card.mirage_remain_hp!==undefined && Number(card.mirage_remain_hp)!==1000))
        return this.failure(2001,"Mirage lobby would clear unrepresented carried Hunter commitments");
      return this.envelope(mirageLobby());
    }
    return this.failure(2001, "Mirage runs, weekly hunters, stairs and settlement are not reconstructed");
  }

  socialBlockAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    const before = account.socialBlocks;
    if (route === "/relation/BlockList") return this.envelope(socialBlockRows(before ?? {}));
    if (route !== "/relation/Block" && route !== "/relation/Unblock")
      return this.failure(2001, "Social action is not reconstructed");
    let next: SocialBlocks;
    try {
      next = changeSocialBlocks(before ?? {}, account.pvid, payload.target_list,
        route === "/relation/Block" ? "block" : "unblock",
        (pvid) => this.accountsByPvid.get(pvid)?.nickname);
    } catch (error) {
      return this.failure(2001, error instanceof Error ? error.message : "Invalid social block batch");
    }
    account.socialBlocks = next;
    try { this.persist(); }
    catch (error) {
      if (before === undefined) delete account.socialBlocks;
      else account.socialBlocks = before;
      throw error;
    }
    return this.envelope(route === "/relation/Block" ? socialBlockRows(next) : []);
  }

  episodeAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>): Record<string, unknown> {
    const neutral = { dailyquest_min_stage: "", daily_quest: [], linear_quest: [] };
    const refuse = (reason: string) => ({ ...this.failure(2001, reason), ret_data: { ...neutral, error: reason }, data: { ...neutral, error: reason } });
    let account: Account;
    try { account = this.accountFor(payload, headers); }
    catch (error) {
      if (route !== "/episode/GetLog" && error instanceof NativeAuthError)
        return refuse(error.message);
      throw error;
    }
    const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    if (route === "/episode/GetLog") return this.envelope(episodeLog(game.episode_progress));
    if (route === "/episode/Reward") {
      const chapter = typeof payload.id === "string" ? episodeChapters.get(payload.id) : undefined;
      if (!chapter || !chapter.reward) return refuse("Unknown Episode reward");
      const rewards = chapter.reward.item ?? [];
      // Original display IDs/quantities: E18 RP1x100000, E02 FMD1x30.
      // Replica policy credits the known wallet through SyncUser pairs rather
      // than inert item stacks. Original Episode server settlement is unknown.
      const currencyReward = rewards.length === 1 && !chapter.reward.free_iap && !chapter.reward.iap
        ? chapter.id === "E18" && rewards[0].ref_id === "RP1" && rewards[0].qty === 100000
          ? { wallet: "gold" as const, receipt: "gold" }
          : chapter.id === "E02" && rewards[0].ref_id === "FMD1" && rewards[0].qty === 30
            ? { wallet: "gacha_free_qty" as const, receipt: "free_iap" } : null
        : null;
      if (currencyReward) {
        const required = episodeStoryIds(chapter);
        if (!required.length || required.some((id) => !game.episode_progress.cleared_ids.includes(id)))
          return refuse("Episode stories are not all cleared");
        if (game.episode_progress.reward_ids.includes(chapter.id)) return this.envelope({ ...neutral, item: [], user: null });
        const previous = game[currencyReward.wallet];
        const current = previous + rewards[0].qty;
        if (!Number.isSafeInteger(previous) || previous < 0 || !Number.isSafeInteger(current) || current > 0xffffffff)
          return refuse("Episode currency capacity exceeded");
        const freeQty=currencyReward.wallet==="gacha_free_qty"?current:game.gacha_free_qty;
        if(![game.gacha_iap_qty,freeQty].every(value=>Number.isInteger(value)&&value>=0&&value<=0xffff_ffff))
          return refuse("Episode native Manda wallet capacity exceeded");
        const user={ [currencyReward.receipt]:{prev:previous,cur:current},iap_qty:game.gacha_iap_qty,free_iap_qty:freeQty };
        game[currencyReward.wallet] = current;
        game.episode_progress.reward_ids.push(chapter.id);
        try { this.persist(); }
        catch {
          game[currencyReward.wallet] = previous;
          game.episode_progress.reward_ids.pop();
          return refuse("Episode reward could not be saved");
        }
        return this.envelope({ ...neutral, item: [], user });
      }
      if (!rewards.length || chapter.reward.free_iap || chapter.reward.iap) return refuse("Invalid Episode reward");
      const required = episodeStoryIds(chapter);
      if (!required.length || required.some(id => !game.episode_progress.cleared_ids.includes(id)))
        return refuse("Episode stories are not all cleared");
      if (game.episode_progress.reward_ids.includes(chapter.id)) return this.envelope({...neutral,item:[],user:null});
      const planned = structuredClone(game);
      let identities;
      try { identities = planned.items.map(row => exactItemIdentity(row.inst_id)); }
      catch { return refuse("Episode inventory identity is invalid"); }
      if (new Set(identities).size !== identities.length) return refuse("Episode inventory identity is duplicated");
      const needsNewStack = rewards.some(reward => !planned.items.some(row => row.ref_id === reward.ref_id && row.lock === 0));
      if (needsNewStack && identities.some(id => Number.isSafeInteger(Number(id)) && Number(id) >= planned.next_item_inst_id))
        return refuse("Episode inventory capacity exceeded");
      let item;
      try {
        item = rewards.map(row => addEconomyItem(planned,row.ref_id,row.qty));
      } catch { return refuse("Episode inventory capacity exceeded"); }
      planned.episode_progress.reward_ids.push(chapter.id);
      try { this.commitCampaignMutation(account,game,planned); }
      catch { return refuse("Episode reward could not be saved"); }
      return this.envelope({...neutral,item,user:null});
    }
    if (route !== "/episode/Read") return refuse("Episode reward settlement is not reconstructed");
    // Native client reports reading/clearing, including deferred offline retries.
    // This acknowledgment does not prove a story battle was played or won.
    const changed = recordEpisodeProgress(game.episode_progress, payload.id);
    if (changed === null) return refuse("Unknown recovered Episode ID");
    if (changed) {
      try { this.persist(); }
      catch {
        const ids = String(payload.id).startsWith("r_") ? game.episode_progress.read_ids : game.episode_progress.cleared_ids;
        ids.pop();
        return refuse("Episode progress could not be saved");
      }
    }
    return this.envelope(neutral);
  }

  claimSpecialSupply(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    const ids = specialSupplyIds(payload.id_list);
    if (!ids) return this.failure(2001, "Special Supply requires a JSON array of numeric IDs");
    if (ids.some(id=>id>0xffffffff)) this.finalizeBlitzWeek(account,Date.now());
    const rows = ids.map((id) => game.special_supply.rows.find((row) => row.id === id));
    if (rows.some((row) => !row)) return this.failure(2001, "Owned Special Supply not found");
    if (rows.some(r=>r?.blitz)) {
      if (rows.some(r=>r?.blitz && Math.floor(Date.now()/1000)<r.blitz.available))
        return this.failure(2001,"Blitz parcel is still in its result window");
      let paid;
      try {paid=this.collectBlitzParcel(account,game,rows as SpecialSupplyRow[]);}
      catch(error){if(error instanceof RangeError)return this.failure(2001,error.message);throw error;}
      return this.envelope({target_inst_id:ids,...(paid.cur!==paid.prev && {user:{gold:{prev:paid.prev,cur:paid.cur}}}),
        ...(paid.item.length && {item:paid.item})});
    }
    const fresh = rows.filter((row) => row && !row.claimed);
    const amount = fresh.reduce((sum, row) => sum + row!.gold, 0);
    if (!Number.isSafeInteger(game.gold) || game.gold < 0 || !Number.isSafeInteger(game.gold + amount) || game.gold + amount > 0xffffffff)
      return this.failure(2001, "Special Supply gold capacity exceeded");
    const prev = game.gold;
    if (fresh.length) {
      game.gold += amount;
      fresh.forEach((row) => { row!.claimed = true; });
      try { this.persist(); }
      catch (error) {
        game.gold = prev;
        fresh.forEach((row) => { row!.claimed = false; });
        throw error;
      }
    }
    // Absolute native balances; repeats settle IDs without another award.
    return this.envelope({ target_inst_id: ids, ...(amount ? { user: { gold: { prev, cur: game.gold } } } : {}) });
  }

  private stageDailyParcel(game:LocalGameState,now:number) {
    const day=fuelCycle(now).day;
    if(day<=(game.economy_counters?.parcelDay??-1))return false;
    const rows=game.special_supply.rows.filter(row=>!row.stage_id.startsWith("daily_"));
    const id=game.special_supply.next_id;
    if(rows.filter(r=>!r.blitz).length>=100 || id>=0xffffffff)return false;
    rows.push({id,stage_id:"daily_"+day,gold:500,claimed:false});
    game.special_supply={next_id:id+1,rows};
    game.economy_counters={...game.economy_counters,parcelDay:day};
    return true;
  }

  specialSupplyInventory(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    this.finalizeBlitzWeek(account,Date.now());
    const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    const next={...game};
    if (this.stageDailyParcel(next,Date.now())) this.commitCampaignMutation(account,game,next);
    return this.envelope({ special: specialSupplyList(game.special_supply), gacha_specific: this.selectionRoster(account, "023") });
  }

  supplyInventory(payload: Record<string, unknown>, headers: Record<string, string>, refresh = false) {
    const account = this.accountFor(payload, headers);
    this.finalizeBlitzWeek(account,Date.now());
    const now = Date.now();
    try { fuelCycle(now); }
    catch { return this.failure(2001, "Invalid Supply clock"); }
    const game = this.loadGame(account, now, { recordSupplyVisit: !refresh, recordDailyParcel: true });
    const data = refresh ? supplyActivities(game.supply_fuel_claim_day, now,game.economy_counters)
      : supplyInstances(game.supply_fuel_claim_day, now, game.login_bonus,game.economy_counters);
    return this.envelope({ ...data, special: specialSupplyList(game.special_supply) });
  }

  claimLoginBonus(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    const count = typeof payload.target_cnt === "number" ? payload.target_cnt :
      typeof payload.target_cnt === "string" && /^\d+$/.test(payload.target_cnt) ? Number(payload.target_cnt) : NaN;
    if (!Number.isSafeInteger(count) || count < 1 || count !== game.login_bonus.eligible)
      return this.failure(2001, "Login bonus day is not currently offered");
    if (game.login_bonus.claimed.includes(count)) return this.failure(2001, "Login bonus already received");
    const award = loginBonusAward(count);
    const nextGold = game.gold + award.gold;
    if (!Number.isSafeInteger(game.gold) || game.gold < 0 || nextGold > 0xffffffff)
      return this.failure(2001, "Invalid gold balance");
    if (!Number.isSafeInteger(game.vip_exp) || game.vip_exp < 0 || game.vip_exp + award.veteranExp > 0xffffffff)
      return this.failure(2001, "Veteran EXP capacity exceeded");
    const nextFree = game.gacha_free_qty + award.freeManda;
    if (![game.gacha_free_qty, game.gacha_iap_qty].every(qty => Number.isSafeInteger(qty) && qty >= 0 && qty <= 0xffffffff) ||
        nextFree > 0xffffffff)
      return this.failure(2001, "Manda capacity exceeded");

    const before = {
      gold: game.gold, vip_exp: game.vip_exp, gacha_free_qty: game.gacha_free_qty,
      items: game.items, next_item_inst_id: game.next_item_inst_id,
    };
    const planned = award.coupon ? { ...game, items: game.items.map(item => ({ ...item })) } : undefined;
    let coupon;
    try { if (planned && award.coupon) coupon = addEconomyItem(planned, award.coupon, 1); }
    catch { return this.failure(2001, "Login coupon could not be added"); }

    game.gold = nextGold;
    game.vip_exp += award.veteranExp;
    game.gacha_free_qty = nextFree;
    if (planned) {
      game.items = planned.items;
      game.next_item_inst_id = planned.next_item_inst_id;
    }
    game.login_bonus.claimed.push(count);
    try { this.persist(); }
    catch (error) {
      Object.assign(game, before);
      game.login_bonus.claimed.pop();
      throw error;
    }

    return this.envelope({
      reward: {
        ...(coupon ? { item: [coupon] } : {}),
        user: {
          gold: { cur: game.gold }, vip_exp: { prev: before.vip_exp, cur: game.vip_exp },
          iap: {
            paid: { prev: game.gacha_iap_qty, cur: game.gacha_iap_qty },
            free: { prev: before.gacha_free_qty, cur: game.gacha_free_qty },
          },
        },
      },
      inst: loginBonusInstance(game.login_bonus), dailyquest_min_stage: "", daily_quest: [], linear_quest: [],
    });
  }

  /** Native reward CB indexes target_inst.id/status and user.ap.cur/charge time.
   * Claim marker and AP persist together before success. Duplicate requests
   * refuse without a second reward, including after a restart. */
  claimActivitySupply(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    const now = Date.now();

    let cycle;
    try { cycle = fuelCycle(now); }
    catch { return this.failure(2001, "Invalid Supply clock"); }
    const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    if (!supplyActivities(game.supply_fuel_claim_day,now,game.economy_counters).activity.some(row=>row.id===payload.id && row.status===1)) return this.failure(2001, "Supply already received");
    // Plan regeneration without gameFor's intermediate write. The reward and
    // AP/BP anchors must commit together, or retain the exact previous state.
    const planned = { ...game };
    if (![planned.ap, planned.bp].every(value => Number.isInteger(value) && value >= 0 && value <= 0xffffffff))
      return this.failure(2001, "Invalid Supply resource balance");
    regenerateResources(planned, now);
    const ap = planned.ap + FIXTURE_FUEL_AP;
    if (!Number.isInteger(ap) || ap < 0 || ap > 0xffffffff)
      return this.failure(2001, "Supply AP capacity exceeded");
    planned.ap = ap; // Earned overflow above max_ap is preserved.
    const charge = resourceChargeTime(planned, "ap");
    if (!Number.isInteger(charge) || charge < 0 || charge > 0xffffffff)
      return this.failure(2001, "Supply charge time exceeds native capacity");
    const previous = { ap: game.ap, bp: game.bp, ap_updated_at: game.ap_updated_at,
      bp_updated_at: game.bp_updated_at, supply_fuel_claim_day: game.supply_fuel_claim_day };
    const counters = game.economy_counters;
    game.economy_counters = {...counters,activityTimestamp:now,...(payload.id===FIXTURE_FUEL_ID?{}:{secondActivityDay:cycle.day})};
    Object.assign(game, { ap, bp: planned.bp, ap_updated_at: planned.ap_updated_at,
      bp_updated_at: planned.bp_updated_at, supply_fuel_claim_day: cycle.day });
    try { this.persist(); }
    catch (error) { Object.assign(game,previous); if(counters===undefined)delete game.economy_counters; else game.economy_counters=counters; throw error; }
    return this.envelope({ target_inst: { id: payload.id, status: 2 },
      user: { ap: { cur: game.ap, ap_charge_time: charge } } });
  }

  refreshInventory(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers);
    const cards=payload.card_inst_list!==undefined,items=payload.item_ref_list!==undefined;
    if(!cards&&!items)return this.failure(2001,"Inventory sync requires a card or item selector");
    const game=this.gameByPvid.get(account.pvid);
    if(!game)return this.failure(2001,"Owned inventory snapshot is unavailable");
    try {
      const item=items?syncOwnedItems(payload.item_ref_list,game.items,new Set(this.itemReferenceRows().item.map(row=>row.id))):undefined;
      if(cards)assertOwnedCardCompatibility(game);
      const card=cards?syncOwnedCards(payload.card_inst_list,[...game.starter_cards,...game.recruited_cards]):undefined;
      return this.envelope({...item,...card});
    }catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid inventory sync");}
  }

  unavailableWorldAction(route:string,payload:Record<string,unknown>,headers:Record<string,string>) {
    this.accountFor(payload,headers);
    return this.failure(2001,route==="/world/UseItem"?"Item effects and consumption settlement are not reconstructed":
      "Friendly battle opponent projection and battle flow are not reconstructed");
  }

  private redeemSelectionFixture(account: Account, game: LocalGameState, payload: Record<string, unknown>) {
    const target = payload.target_ref_id;
    if (typeof target !== "string" || ![3,4].some(rank => recruitableIdsByRank(rank).includes(target)) ||
        Object.hasOwn(payload, "target_id") || Object.hasOwn(payload, "qty"))
      return this.failure(2001, "Invalid selection target");
    const ref = recruitableIdsByRank(3).includes(target) ? "GC9" : "GC12";
    const rawId = payload.inst_id;
    const id = typeof rawId === "string" || (typeof rawId === "number" && Number.isSafeInteger(rawId))
      ? String(rawId) : "";
    if (!/^[1-9][0-9]{0,19}$/.test(id) || BigInt(id) > 0xffff_ffff_ffff_ffffn)
      return this.failure(2001, "Invalid selection coupon ID");
    const items = game.items.filter(row => String(row.inst_id) === id);
    const item = items[0];
    if (items.length !== 1 || item.ref_id !== ref || item.lock !== 0 ||
        !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 0xffffffff)
      return this.failure(2001, "Invalid owned selection coupon");
    if (game.active_battle?.state === "active" || game.arena.active || game.search.active)
      return this.failure(2001, "Finish active combat before selection recruitment");
    assertOwnedCardCompatibility(game);
    const roster = [...game.starter_cards, ...game.recruited_cards];
    const nextId = Math.max(game.next_card_inst_id, ...roster.map(card => card.inst_id + 1));
    if (!Number.isSafeInteger(nextId) || nextId < 1 || nextId >= CARD_INSTANCE_LIMIT ||
        roster.length >= hunterCapacity(game))
      return this.failure(2001, "Selection recruitment capacity reached");
    const instance = {
      ...cardInstance(nextId, target, ref === "GC9" ? 3 : 4),
      regdate: hunterRegistrationTime(Date.now()),
    };
    const consumed = { inst_id: wireItemInstance(item).inst_id, qty: 1 };
    const before = { book: game.card_book, nextId: game.next_card_inst_id, qty: item.qty };
    const book = mergeCardBook(game.card_book, [instance]);
    item.qty--;
    game.recruited_cards.push(instance);
    game.card_book = book;
    game.next_card_inst_id = nextId + 1;
    try {
      this.persist();
    } catch (error) {
      item.qty = before.qty;
      game.recruited_cards.pop();
      game.card_book = before.book;
      game.next_card_inst_id = before.nextId;
      throw error;
    }
    return this.envelope({ gacha: { card: [instance] }, consumed_item_list: [consumed] });
  }

  useAdvancementTicket(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid);
    if (game && Object.hasOwn(payload, "target_ref_id"))
      return this.redeemSelectionFixture(account, game, payload);
    if(this.quickAdvancement==="disabled"||!game)return this.failure(2001,"Item effects and consumption settlement are not reconstructed");
    if(game.active_battle?.state==="active"||game.arena.active||game.search.active)return this.failure(2001,"Finish active combat before quick advancement");
    let plan;try{assertOwnedCardCompatibility(game);plan=planQuickAdvancement(payload,game,starterReference,starterLevels.card);
      if(this.dispatches.get(account.pvid)?.active?.deck.includes(plan.target.inst_id))return this.failure(2001,"Target is committed to dispatch");
    }catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid advancement ticket");}
    const item=game.items[plan.index],quantity=item.qty,before={rank:plan.target.rank,rank_up_cnt:plan.target.rank_up_cnt,exp:plan.target.exp},book=game.card_book;
    item.qty=plan.remaining;Object.assign(plan.target,plan.next);game.card_book=plan.book;
    try{this.persist();}catch(error){item.qty=quantity;Object.assign(plan.target,before);game.card_book=book;throw error;}
    return this.envelope(plan.receipt);
  }

  private knownOvercomeItems() {
    return new Set([...itemReference().item, ...marketItemReferences()].map(row=>row.id));
  }

  hunterAwakeningReference() {
    return awakeningReference(starterReference);
  }

  awakenHunter(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers), game = this.gameByPvid.get(account.pvid);
    if (!game || game.active_battle?.state === "active" || game.arena.active || game.search.active)
      return this.failure(2001, "Awakening requires an idle owned Hunter");
    const committed = new Set(this.dispatches.get(account.pvid)?.active?.deck ?? []);
    const maxExp = starterLevels.card.find(row => row.rank === 5 && row.level === 30)!.min_exp;
    let plan;
    try {
      assertOwnedCardCompatibility(game);
      plan = planAwakening(payload, game, this.hunterAwakeningReference(), committed, maxExp);
    } catch (error) {
      return this.failure(2001, error instanceof Error ? error.message : "Invalid Awakening request");
    }
    const next = structuredClone(game);
    next.items = plan.items;
    next.gold = plan.gold;
    const target = [...next.starter_cards, ...next.recruited_cards].find(card => card.inst_id === plan.id)!;
    target.awk_step = plan.step;
    this.commitCampaignMutation(account, game, next);
    return this.envelope(plan.receipt);
  }

  transcendAwakenedHunter(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers), game = this.gameByPvid.get(account.pvid);
    const refuse = (error: string) => this.envelope(null, {result_code: 2001, code: 2001, error});
    if (!game || game.active_battle?.state === "active" || game.arena.active || game.search.active)
      return refuse("Finish active combat before Awakened Transcendence");
    let plan;
    try {
      assertOwnedCardCompatibility(game);
      const dispatched = new Set(this.dispatches.get(account.pvid)?.active?.deck ?? []);
      const protectedSources = new Set([game.leader_inst_id, ...this.gemProtectedCardIds(game),
        ...dispatched, ...game.decks.flatMap(deck => deck.list)]);
      plan = planAwakenedTranscendence(payload, game, this.hunterAwakeningReference(), starterReference,
        protectedSources, dispatched);
    } catch (error) {
      return refuse(error instanceof Error ? error.message : "Invalid Awakened Transcendence request");
    }
    const before = {gold: game.gold, items: game.items, starter_cards: game.starter_cards, recruited_cards: game.recruited_cards};
    const previousCount = plan.target.awk_overcome;
    game.starter_cards = game.starter_cards.filter(card => !plan.partners.has(card.inst_id));
    game.recruited_cards = game.recruited_cards.filter(card => !plan.partners.has(card.inst_id));
    plan.target.awk_overcome = plan.count;
    game.items = plan.items;
    game.gold = plan.gold;
    try { this.persist(); } catch (error) {
      Object.assign(game, before);
      plan.target.awk_overcome = previousCount;
      throw error;
    }
    return this.envelope({user: {gold: {prev: before.gold, cur: game.gold}, deck: partyDeck(game)},
      achievement: [], dailyquest_min_stage: "", daily_quest: [], linear_quest: [], removed_item: plan.removed_item});
  }

  hunterOvercomeReference() {
    const policy=this.configuredOvercomePolicy??this.capturedOvercomePolicy;
    return policy?hunterOvercomeWire(policy):undefined;
  }

  private validateOvercomeHistory(adoptUnbound = false): boolean {
    const policy = this.configuredOvercomePolicy ?? this.capturedOvercomePolicy;
    if (!policy) return false;
    if (policy.items.some(row => this.fishingItems.some(fish => fish.id === row.id)))
      throw new TypeError("Transcendence item reference collides with imported fishing data");
    const counts = [...this.gameByPvid.values()]
      .flatMap(game => [...game.starter_cards, ...game.recruited_cards]).map(card => card.overcome_cnt ?? 0);
    if (counts.some(value => typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 3))
      throw new TypeError("Unsupported captured ordinary transcendence count");
    if (this.capturedOvercomePolicy || !counts.some(value => typeof value === "number" && value > 0)) return false;
    if (!adoptUnbound)
      throw new TypeError("Existing transcendence history has no bound effect policy; refusing silent retuning");
    // Older saves retain the count without its original stat effects. Bind the
    // bundled revival policy once, without changing any Hunter or settling a bill.
    this.capturedOvercomePolicy = policy;
    return true;
  }

  overcomeHunter(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid),policy=this.configuredOvercomePolicy;
    if(this.hunterOvercomeMode==="disabled"||!policy||!game)return this.failure(2001,"Ordinary Hunter transcendence requires an explicit local policy");
    if(game.active_battle?.state==="active"||game.arena.active||game.search.active)return this.failure(2001,"Finish active combat before transcendence");
    let plan;
    try {
      this.validateOvercomeHistory();assertOwnedCardCompatibility(game);
      const committed=this.dispatches.get(account.pvid)?.active?.deck??[];
      const protectedIds=new Set([game.leader_inst_id,...this.gemProtectedCardIds(game),...committed,...game.decks.flatMap(deck=>deck.list)]);
      plan=planHunterOvercome(payload,game,policy,starterReference,protectedIds);
      if(committed.includes(plan.targetId))return this.failure(2001,"Target is committed to dispatch");
    }catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid Hunter transcendence");}
    const before={gold:game.gold,items:game.items,starter_cards:game.starter_cards,recruited_cards:game.recruited_cards,decks:game.decks},captured=this.capturedOvercomePolicy;
    Object.assign(game,{gold:plan.gold,items:plan.items,starter_cards:plan.starter_cards,recruited_cards:plan.recruited_cards,decks:plan.decks});this.capturedOvercomePolicy=policy;
    try{this.persist();}catch(error){Object.assign(game,before);this.capturedOvercomePolicy=captured;throw error;}
    return this.envelope({...plan.receipt,user:{...plan.receipt.user,deck:partyDeck(game)}});
  }

  friendlyBattlePreparation(payload:Record<string,unknown>,headers:Record<string,string>) {
    const actor=this.accountFor(payload,headers);
    if(this.friendlyBattleMode==="disabled")return this.failure(2001,"Friendly battle opponent projection and battle flow are not reconstructed");
    try {
      if(["deck_type","deck","rival","fee","bp","gold","honor","rank"].some(key=>Object.hasOwn(payload,key)))throw new TypeError("Unsupported friendly battle selectors");
      const target=friendlyTargetPvid(payload.target_pvid),peer=this.accountsByPvid.get(target);
      if(!peer||peer.pvid===actor.pvid||peer.serverId!==actor.serverId)throw new TypeError("Unknown same-server friendly opponent");
      const accepted=this.socialFriends?.relations.some(row=>row.state==="accepted"&&
        (row.from_pvid===actor.pvid&&row.to_pvid===target||row.to_pvid===actor.pvid&&row.from_pvid===target));
      if(!accepted||Object.hasOwn(actor.socialBlocks??{},String(target))||Object.hasOwn(peer.socialBlocks??{},String(actor.pvid)))
        return this.failure(10177,"Friendly battles require an accepted unblocked friend");
      const ownGame=this.gameByPvid.get(actor.pvid),peerGame=this.gameByPvid.get(target);
      if(!ownGame||!peerGame)throw new TypeError("Owned friendly formations are unavailable");
      if(ownGame.active_battle?.state==="active"||ownGame.arena.active||ownGame.search.active)throw new TypeError("Finish active combat before a friendly battle");
      assertOwnedCardCompatibility(ownGame);assertOwnedCardCompatibility(peerGame);
      this.validateOwnedGems(ownGame);this.validateOwnedGems(peerGame);
      const refs=new Set(starterReference.map(row=>row.base.id));
      friendlyBattleAttackReady(ownGame,refs,this.gemReferences);
      const occupied=new Set<number|string>([...ownGame.starter_cards,...ownGame.recruited_cards,...peerGame.starter_cards,...peerGame.recruited_cards].map(row=>row.inst_id));
      for(const game of [ownGame,peerGame])for(const gem of game.owned_gems??[])occupied.add(String(gem.inst_id));
      const rival=friendlyBattleRival({pvid:target,nickname:peer.nickname,profile_status:this.profileStatus(target),arenaComments:peer.arenaComments},peerGame,refs,occupied,this.gemReferences);
      return this.envelope({rival});
    }catch(error){return this.failure(2001,error instanceof Error?error.message:"Friendly opponent preparation failed");}
  }

  cardInventory(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload,headers);
    const game = this.gameFor(account);
    assertOwnedCardCompatibility(game);
    // Older opening saves may have acknowledged Westfield before the gift existed.
    const captain = openingGymCaptain(game);
    if (captain && !game.cleared_stage_ids.includes("n_01_08") &&
        game.tutorial.some(row => row.type === 8 && row.step === 0 && row.is_cleared)) {
      const capped = Number(captain.exp) >= trainingCurve(captain)!.maxExp;
      // Rank-one MAX enters the native advancement guide even when the Raise
      // receipt was lost before the client could acknowledge tutorial 8/1.
      const needsPartner = capped ? game.gym_advancement_partner_id === undefined : game.gym_training_partner_id === undefined;
      if (needsPartner) {
        const next = structuredClone(game);
        // A full dorm can still be read. Issue the partner once a slot is freed.
        if (next.starter_cards.length + next.recruited_cards.length < hunterCapacity(next)) {
          openingGymPartner(next,capped ? "advance" : "train");
          this.commitCampaignMutation(account,game,next);
        }
      }
    }
    return this.envelope([...game.starter_cards, ...game.recruited_cards]);
  }

  /** ReqClearCB requires numeric type/step; the guided37/1 recruitment consumes
   * earned traces and supplies its native optional card/result-marker branch. */
  clearTutorial(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    const parseKey = (value: unknown) => typeof value === "number" ? value
      : typeof value === "string" && /^\d+$/.test(value.trim()) ? Number(value) : NaN;
    const type = parseKey(payload.type);
    const step = parseKey(payload.step);
    if (payload.type === undefined || payload.step === undefined ||
        !Number.isSafeInteger(type) || !Number.isSafeInteger(step) ||
        type < 0 || step < 0 || type > 0xffff_ffff || step > 0xffff_ffff) {
      return this.failure(2001, "invalid tutorial type/step");
    }
    const previous = game.tutorial.find((row) => row.type === type && row.step === step);
    if (type === 2 && step <= 2 && game.opening_recruit !== undefined) {
      if (!previous?.is_cleared && (!game.cleared_stage_ids.includes("n_01_03") ||
          (step >= 1 && game.opening_recruit <= 0) ||
          (step === 2 && !game.tutorial.some(row => row.type === 2 && row.step === 1 && row.is_cleared))))
        return this.failure(2001,"Complete the Area 3 recruit steps in order");
      if (!previous?.is_cleared) {
        const next = structuredClone(game);
        if (step === 0 && next.opening_recruit === -1) {
          if (next.gacha_free_qty > 0xffffffff - 30) return this.failure(2001,"Recruit gift exceeds the wallet");
          next.gacha_free_qty += 30;
          next.opening_recruit = 0;
        }
        next.tutorial = mergeTutorialRows(next.tutorial,[{type,step,is_cleared:1}]);
        this.commitCampaignMutation(account,game,next);
      }
      return this.envelope({type,step});
    }
    if (type === 8 && step <= 1 && game.opening_recruit !== undefined &&
        !game.cleared_stage_ids.includes("n_01_08")) {
      if (!game.cleared_stage_ids.includes("n_01_07")) return this.failure(2001,"Clear Snowfields Area 7 before entering the Gym");
      const captain = openingGymCaptain(game);
      if (captain) {
        const capped = Number(captain.exp) >= trainingCurve(captain)!.maxExp;
        if (step === 1 && (!capped || !game.tutorial.some(row => row.type === 8 && row.step === 0 && row.is_cleared)))
          return this.failure(2001,"Finish the Captain's training before advancement");
        const lesson = step === 1 || (capped && !game.gym_training_partner_id) ? "advance" : "train";
        const next = structuredClone(game);
        let partner;
        try { partner = openingGymPartner(next,lesson); }
        catch (error) { return this.failure(2001,error instanceof Error ? error.message : "Opening Trainer unavailable"); }
        if (!previous?.is_cleared || next.next_card_inst_id !== game.next_card_inst_id) {
          next.tutorial = mergeTutorialRows(next.tutorial,[{type,step,is_cleared:1}]);
          this.commitCampaignMutation(account,game,next);
        }
        return this.envelope({type,step,...(partner ? {card:[partner]} : {})});
      }
    }
    if (type === 37 && step === 1 && !previous?.is_cleared) {
      const target = hunterSearchReference().ref[0];
      const trace = HUNTER_TRACE_ITEMS.find((row) => row.cardId === target.target_card_id);
      const ownedTrace = game.items.find((row) => row.ref_id === trace?.id && row.lock === 0);
      const completed = game.search.last;
      if (!game.tutorial.some((row) => row.type === 37 && row.step === 0 && row.is_cleared === 1) ||
          !completed || completed.attempt.ref_id !== target.id ||
          completed.receipt.wave.cleared_wave !== completed.attempt.wave_count || !ownedTrace)
        return this.failure(2001, "Complete Search and collect the required traces before guided recruitment");
      assertOwnedCardCompatibility(game);
      // One persist includes ownership, trace debit and the tutorial ACK.
      // No direct live grant or automatic flag clear; actual native UI requests it.
      const previousTutorial = game.tutorial;
      let exchanged: ReturnType<typeof exchangeHunterTraces>;
      try {
        exchanged = exchangeHunterTraces({ item_inst_id: ownedTrace.inst_id, cnt: 1 }, game, () => {
          game.tutorial = mergeTutorialRows(previousTutorial, [{ type, step, is_cleared: 1 }]);
          this.persist();
        }, true);
      } catch (error) {
        // The shared handler restores its debit, cards, allocator and book;
        // this caller owns the additional tutorial replacement in that write.
        game.tutorial = previousTutorial;
        throw error;
      }
      if ("error" in exchanged) return this.failure(exchanged.code ?? 2001, exchanged.error);
      return this.envelope({ type, step, card: exchanged.data.card,
        consume_result: { item: exchanged.data.consumed_inst_list } });
    }
    if (!previous?.is_cleared) {
      game.tutorial = mergeTutorialRows(game.tutorial, [{ type, step, is_cleared: 1 }]);
      this.persist();
    }
    return this.envelope({ type, step });
  }

  /** ReqSkillUpCB reads target_inst directly, with one selected prev/cur field.
   * Increment1 and gold-only prices are local policies; no native retry nonce
   * was recovered, so separate accepted requests are separate upgrades. */
  trainSkill(payload: Record<string, unknown>, headers: Record<string, string>) {
    const game = this.gameByPvid.get(this.accountFor(payload, headers).pvid);
    if (!game) return this.failure(2001, "Owned skill training snapshot is unavailable");
    assertOwnedCardCompatibility(game);
    const parseKey = (value: unknown) => typeof value === "number" ? value
      : typeof value === "string" && /^[1-9]\d*$/.test(value) ? Number(value) : NaN;
    const targetId = parseKey(payload.target_inst_id);
    const index = parseKey(payload.skill_idx);
    if (!Number.isSafeInteger(targetId) || targetId < 1 || !Number.isSafeInteger(index) || index < 1 || index > 5) {
      return this.failure(2001, "invalid skill training target/type");
    }
    const target = [...game.starter_cards, ...game.recruited_cards].find((card) => card.inst_id === targetId);
    if (!target) return this.failure(2001, "skill target is not owned");
    const reference = starterReference.find((card) => card.base.id === target.ref_id);
    const skill = reference?.skill.find((row) => row.type === index);
    const rank = Number(target.rank);
    const field = `skill_${index}_level`;
    const previousLevel = Number(target[field] ?? 0);
    if (!reference || !skill || !Number.isSafeInteger(rank) || rank < skill.target_rank ||
        !Number.isSafeInteger(previousLevel) || previousLevel < 0) {
      return this.failure(2001, "skill is locked or its progression is invalid");
    }
    const role = Number(reference.base.role);
    if (previousLevel >= skillLevelLimit(role, rank)) return this.failure(2001, "skill level cap reached");
    const price = skillUpPrice(role, previousLevel + 1);
    if (!price || !Number.isSafeInteger(price.gold) || price.gold < 0 || !Number.isInteger(game.gold) ||
        game.gold < price.gold || game.gold > 0xffff_ffff) {
      return this.failure(2001, "skill training price unavailable or insufficient gold");
    }
    let materials;try{materials=planSkillMaterials(game.items,[price],this.skillMaterialIds);}catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
    const previousGold = game.gold;
    const previousItems=game.items;
    const previousSkillValue=target[field],previousSkillPresent=Object.hasOwn(target,field);
    target[field] = previousLevel + 1;
    game.gold -= price.gold;
    game.items=materials.items;
    try{this.persist();}catch(error){if(previousSkillPresent)target[field]=previousSkillValue;else delete target[field];game.gold=previousGold;game.items=previousItems;throw error;}
    return this.envelope({
      skill_idx: index,
      target_inst: { inst_id: targetId, [field]: { prev: previousLevel, cur: previousLevel + 1 } },
      user: { gold: { prev: previousGold, cur: game.gold } },
      consumed_inst_list: materials.single,
    });
  }

  /** Native typo and five-count order are intentional. Validate the whole
   * batch, including every intermediate local price, before any mutation. */
  trainSkills(payload: Record<string, unknown>, headers: Record<string, string>) {
    const game = this.gameByPvid.get(this.accountFor(payload, headers).pvid);
    if (!game) return this.failure(2001, "Owned skill training snapshot is unavailable");
    assertOwnedCardCompatibility(game);
    const rawId = payload.target_inst_id;
    const targetId = typeof rawId === "number" ? rawId
      : typeof rawId === "string" && /^[1-9]\d*$/.test(rawId) ? Number(rawId) : NaN;
    let counts: unknown = payload.mulit_skill_up_count;
    if (typeof counts === "string") {
      try { counts = JSON.parse(counts); } catch { return this.failure(2001, "invalid batch skill counts"); }
    }
    if (!Number.isSafeInteger(targetId) || targetId < 1 || !Array.isArray(counts) || counts.length !== 5 ||
        !Array.from(counts).every((count) => typeof count === "number" && Number.isSafeInteger(count) && count >= 0) ||
        !counts.some((count) => count > 0)) return this.failure(2001, "invalid batch skill target/counts");
    const target = [...game.starter_cards, ...game.recruited_cards].find((card) => card.inst_id === targetId);
    if (!target) return this.failure(2001, "skill target is not owned");
    const reference = starterReference.find((card) => card.base.id === target.ref_id);
    const rank = Number(target.rank);
    if (!reference || !Number.isSafeInteger(rank) || rank < 1) return this.failure(2001, "skill progression is invalid");
    const role = Number(reference.base.role);
    const cap = skillLevelLimit(role, rank);
    const changes: Array<{ field: string; current: number }> = [];
    const materialPrices:typeof skillLevelRows=[];
    let total = 0;
    for (let slot = 0; slot < 5; slot++) {
      const count = counts[slot] as number;
      if (count === 0) continue;
      const type = slot + 1;
      const skill = reference.skill.find((row) => row.type === type);
      const field = `skill_${type}_level`;
      const previous = Number(target[field] ?? 0);
      if (!skill || rank < skill.target_rank || !Number.isSafeInteger(previous) || previous < 0 || count > cap - previous) {
        return this.failure(2001, "batch skill slot is locked or exceeds cap");
      }
      for (let level = previous + 1; level <= previous + count; level++) {
        const price = skillUpPrice(role, level);
        if (!price || !Number.isSafeInteger(price.gold) || price.gold < 0) return this.failure(2001, "skill price unavailable");
        total += price.gold;
        materialPrices.push(price);
      }
      changes.push({ field, current: previous + count });
    }
    if (!Number.isSafeInteger(total) || !Number.isInteger(game.gold) || game.gold < total || game.gold > 0xffff_ffff)
      return this.failure(2001, "insufficient or invalid gold for batch skill training");
    let materials;try{materials=planSkillMaterials(game.items,materialPrices,this.skillMaterialIds);}catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
    const previousGold = game.gold;
    const previousItems=game.items;
    const previousSkills=changes.map(change=>({field:change.field,value:target[change.field],present:Object.hasOwn(target,change.field)}));
    for (const change of changes) target[change.field] = change.current;
    game.gold -= total;
    game.items=materials.items;
    try{this.persist();}catch(error){
      for(const previous of previousSkills){if(previous.present)target[previous.field]=previous.value;else delete target[previous.field];}
      game.gold=previousGold;game.items=previousItems;throw error;
    }
    return this.envelope({
      target_inst: { inst_id: targetId, ...Object.fromEntries(changes.map((change) => [change.field, { cur: change.current }])) },
      user: { gold: { prev: previousGold, cur: game.gold } }, consumed_inst_list: materials.multi,
    });
  }

  partyProfileSnapshot(pvid: number) {
    const account = this.accountsByPvid.get(pvid);
    return account ? ownedPartyProfile(pvid, this.gameFor(account)) : partyProfile(pvid);
  }

  userDetails(payload:Record<string,unknown>,headers:Record<string,string>) {
    const actor=this.accountFor(payload,headers);
    try {
      const targets=parseUserDetailTargets(payload.list),published=new Set(starterStages.stage.map(row=>row.id));
      if(!targets.length)throw new TypeError("Detailed profiles require at least one target");
      const order=[...new Set(starterAreas.area.flatMap(area=>area.stage.map(link=>link.stage_id)))]
        .filter(id=>id.startsWith("n_")&&published.has(id));
      const refs=new Set(starterReference.map(row=>row.base.id));
      const rows=targets.map(id=>{
        if(this.accountsByPvid.has(id)) {
          if(id!==actor.pvid&&!this.localSocialProfile(actor.pvid,id))throw new TypeError("Detailed profile target is not visible on this server");
          const game=this.gameByPvid.get(id);if(!game)throw new TypeError("Detailed profile owned snapshot is unavailable");
          assertOwnedCardCompatibility(game);
          const detail=ownedUserDetail(id,game,order,refs),comments=this.accountsByPvid.get(id)!.arenaComments;
          return comments?{...detail,win_message:comments.win_message,lose_message:comments.lose_message}:detail;
        }
        if(id===LOCAL_MAIL_SENDER.pvid)return partyProfile(id);
        if(id===ARENA_RIVAL_PVID)return partyProfile(id,arenaRival().thumbnail);
        throw new TypeError("Unknown detailed profile target");
      });
      return this.envelope(rows);
    }catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid detailed profile request");}
  }

  /** Native RegisterDeck posts deck_info=[{type,list:[five ordered IDs]}].
   * ReqDeckCB checks only result_code. See mission-deck-contract.md. */
  setDeck(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid);
    if(!game)return this.failure(2001,"Owned formation snapshot is unavailable");
    let value: unknown = payload.deck_info;
    if (typeof value === "string") {
      try { value = JSON.parse(value); } catch { return this.failure(2001, "invalid deck_info"); }
    }
    if (!Array.isArray(value) || !value.length) return this.failure(2001, "missing deck_info");
    const ownedCards = [...game.starter_cards, ...game.recruited_cards];
    const ownedRefs = new Map<number, string>();
    const ambiguous = new Set<number>();
    for (const card of ownedCards) {
      if (ownedRefs.has(card.inst_id)) ambiguous.add(card.inst_id);
      ownedRefs.set(card.inst_id, card.ref_id);
    }
    const updates: LocalGameState["decks"] = [];
    for (const row of value) {
      if (!isRecord(row) || !Number.isSafeInteger(row.type) || Number(row.type) < 1 ||
          !Array.isArray(row.list) || row.list.length < 1 || row.list.length > 5 ||
          !Array.from(row.list).every((id) => Number.isSafeInteger(id) && Number(id) >= 0 && (id === 0 || (ownedRefs.has(Number(id)) && !ambiguous.has(Number(id)))))) {
        return this.failure(2001, "deck contains invalid, unowned or ambiguous slots");
      }
      const members = row.list.filter((id) => id !== 0);
      if (members.some(id => starterReference.find(ref => ref.id === ownedRefs.get(Number(id)))?.base.is_source === 1))
        return this.failure(2001, "Training partners cannot join a formation");
      // Native ordinary crew selection rejects a second instance of the same
      // Hunter reference. Distinct instance IDs do not bypass that type1 rule.
      // Other deck types retain their independently established admission.
      if (row.type === 1 && new Set(members.map((id) => ownedRefs.get(Number(id)))).size !== members.length)
        return this.failure(2001, "The same Hunter reference cannot be in an ordinary team twice");
      const incomingList = row.list;
      if (row.type === 1 && game.search.active) {
        const attempt = game.search.active;
        const current = game.decks.find(deck => deck.type === 1)?.list;
        const incoming = Array.from({ length: 5 }, (_, index) => Number(incomingList[index] ?? 0));
        const allowed = matchesSearchParty(attempt, current)
          ? current?.length === incoming.length && current.every((id, index) => id === incoming[index])
          : matchesSearchParty(attempt, incoming);
        if (!allowed) return this.failure(2001, "Search party cannot change during an active attempt");
      }
      if (row.type === 4 && game.arena.active) {
        const attempt = game.arena.active;
        const current = game.decks.find(deck => deck.type === 4)?.list;
        const incoming = Array.from({ length: 5 }, (_, index) => Number(incomingList[index] ?? 0));
        const allowed = matchesArenaAttempt(attempt, current)
          ? current?.length === incoming.length && current.every((id, index) => id === incoming[index])
          : matchesArenaAttempt(attempt, incoming);
        if (!allowed) return this.failure(2001, "Fight Club deck cannot change during an active attempt");
      }
      if (!members.length || new Set(members).size !== members.length || updates.some((deck) => deck.type === row.type)) {
        return this.failure(2001, "duplicate deck type or instance");
      }
      updates.push({ type: Number(row.type), list: Array.from({ length: 5 }, (_, index) => Number(incomingList[index] ?? 0)) });
    }
    if(updates.every(update=>game.decks.some(deck=>deck.type===update.type&&deck.list.length===update.list.length&&
      deck.list.every((id,index)=>id===update.list[index]))))return this.envelope({deck:partyDeck(game)});
    const updatedTypes = new Set(updates.map((deck) => deck.type));
    const before=game.decks;
    game.decks = [...game.decks.filter((deck) => !updatedTypes.has(deck.type)), ...updates];
    try{this.persist();}catch(error){game.decks=before;throw error;}
    return this.envelope({ deck: partyDeck(game) });
  }

  setLeader(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid);
    if(!game)return this.failure(2001,"Owned leader snapshot is unavailable");
    let plan;
    try{plan=planLeaderSelection(payload.target_inst_id,game,new Set(starterReference.filter(row=>row.base.is_source===0).map(row=>row.base.id)));}
    catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid leader selection");}
    if(!plan.changed)return this.envelope(plan.leader_inst_id);
    const before=game.leader_inst_id;game.leader_inst_id=plan.leader_inst_id;
    try{this.persist();}catch(error){game.leader_inst_id=before;throw error;}
    return this.envelope(plan.leader_inst_id);
  }

  /** Recovered ReqCardLockCB (0xf65c8c): flat numeric inst_id/lock fields.
   * The request only names target_inst_id; native sends no desired state. */
  toggleCardLock(payload: Record<string, unknown>, headers: Record<string, string>) {
    const game = this.gameByPvid.get(this.accountFor(payload, headers).pvid);
    if (!game) return this.failure(2001, "Owned card snapshot is unavailable");
    const rawId = payload.target_inst_id;
    const id = typeof rawId === "string" ? Number(rawId) : rawId;
    if (typeof id !== "number" || !Number.isSafeInteger(id) || id < 1 ||
        (typeof rawId === "string" && rawId !== String(id)))
      return this.failure(2001, "Invalid owned card identity");
    const matches = [...game.starter_cards, ...game.recruited_cards].filter((entry) => entry.inst_id === id);
    if (matches.length !== 1) return this.failure(2001, "card is not uniquely owned");
    const [card] = matches;
    const before = card.lock;
    card.lock = Number(before) === 0 ? 1 : 0;
    try { this.persist(); } catch (error) { card.lock = before; throw error; }
    return this.envelope({ inst_id: id, lock: card.lock });
  }

  /** Shared source-backed TYPE3 per-source fee; numeric quotes/benefits are
   * independently supplied fixtures. Missing affiliated references refuse. */
  private hunterTrainingGold(account:Account,prices:readonly number[]):number {
    const id=this.guildPersonal(account.pvid).my_guild.guild_id;
    let selected:null|{mode:number;value:number}=null;
    if(id!==0) {
      const guild=this.guilds?.find(record=>record.id===id);
      if(!guild||!this.guildLevels)throw new TypeError("Guild Hunter training requires complete configured level references and current INFO");
      selected=selectedGuildBenefit(this.guildLevels,guild.contribution,"traning");
    }
    // Both native Hunter popups transform EACH source price before addition.
    // Applying the multiplier to an aggregate would change truncation results.
    const cost=prices.reduce((sum,price)=>sum+nativeGuildSaleValue(price,selected),0);
    if(!Number.isInteger(cost)||cost<0||cost>0xffff_ffff)throw new TypeError("Hunter training total exceeds wallet range");
    return cost;
  }

  /** Training Raise consumes sources for target EXP and gold atomically.
   * ReqLevelUpCB nesting/object removals are recovered; prices/curves remain
   * fixtures. Non-success callbacks skip mutation parsing; 2001 is local. */
  trainCard(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account=this.accountFor(payload,headers);
    const game=this.gameByPvid.get(account.pvid)??this.gameFor(account);
    assertOwnedCardCompatibility(game);
    const inventory = [...game.starter_cards, ...game.recruited_cards];
    const targetId = Number(payload.target_inst_id);
    const target = inventory.find((card) => card.inst_id === targetId);
    const refuse = (reason: string) => this.failure(2001, reason);
    if (!Number.isSafeInteger(targetId) || !target ||
        starterReference.find(row => row.id === target.ref_id)?.base.is_source !== 0)
      return refuse("training target is not an owned playable Hunter");
    if ((game.active_battle?.state === "active" && game.active_battle.deck_inst_ids.includes(targetId)) ||
        game.search.active?.deck_inst_ids.includes(targetId) || game.arena.active?.deck_inst_ids.includes(targetId))
      return refuse("training target is in an active battle");
    let sources: unknown = payload.source_inst_list;
    if (typeof sources === "string") {
      try { sources = JSON.parse(sources); } catch { return refuse("invalid training sources"); }
    }
    // Native TableLevelUp permits five selected partners (G101de2e..3c).
    if (!Array.isArray(sources) || sources.length === 0 || sources.length > 5 ||
        !sources.every((id) => Number.isSafeInteger(id) && id > 0) ||
        new Set(sources).size !== sources.length || sources.includes(targetId)) {
      return refuse("invalid training sources");
    }
    const protectedIds = new Set([game.leader_inst_id, ...this.gemProtectedCardIds(game), ...(this.dispatches.get(account.pvid)?.active?.deck??[]),
      ...game.decks.filter((deck) => [1, 2, 4, 5].includes(deck.type)).flatMap((deck) => deck.list),
      ...(game.active_battle?.state === "active" ? game.active_battle.deck_inst_ids : []),
      ...(game.arena.active?.deck_inst_ids ?? []), ...(game.search.active?.deck_inst_ids ?? [])]);
    const sourceCards = sources.map((id) => inventory.find((card) => card.inst_id === id));
    if (sourceCards.some((card) => !card || Object.hasOwn(transcendenceTickets, card.ref_id) ||
        Number(card.lock) !== 0 || protectedIds.has(card.inst_id))) {
      return refuse("training source is missing, locked or in use");
    }
    const targetCurve = trainingCurve(target);
    const sourceCurves = sourceCards.map((card) => trainingCurve(card!));
    if (!targetCurve || sourceCurves.some((curve) => !curve)) return refuse("training curve is not reconstructed for this rank/awakening");
    if (Number(target.exp) >= targetCurve.maxExp) return refuse("training target is at its published level cap");
    // Native UpdateTraningInfo charges GetCardRaisePrice(SOURCE.rank) per card;
    // the one-row price fixture covers every supported positive rank.
    let cost:number;
    const guided = payload.is_tuto === 1 || payload.is_tuto === "1";
    const pair = guided && isOpeningGymPair(game,"train",targetId,sources);
    if (guided && game.opening_recruit !== undefined && !pair) return refuse("Select the Captain and the issued Gym partner");
    try{cost=pair ? 0 : this.hunterTrainingGold(account,sourceCards.map(card=>raisePrice(Number(card!.rank))));}
    catch(error){return refuse(error instanceof Error?error.message:"Guild training fee unavailable");}
    if (!Number.isInteger(game.gold)||game.gold<cost||game.gold>0xffff_ffff) return refuse("not enough or invalid training gold");
    const prevGold = game.gold;
    const prevExp = Number(target.exp);
    const gained = sourceCurves.reduce((sum, curve) => sum + curve!.sourceExp, 0);
    const curExp = Math.min(targetCurve.maxExp, prevExp + gained);
    const removed = new Set(sources);
    const before={exp:target.exp,starters:game.starter_cards,recruits:game.recruited_cards,decks:game.decks};
    target.exp = curExp;
    game.gold -= cost;
    game.starter_cards = game.starter_cards.filter((card) => !removed.has(card.inst_id));
    game.recruited_cards = game.recruited_cards.filter((card) => !removed.has(card.inst_id));
    // Case3 is not in native source protection. Remove any consumed source
    // from that unprotected preset rather than leaving dangling saved IDs.
    game.decks = game.decks.map((deck) => ({ ...deck, list: deck.list.map((id) => removed.has(id) ? 0 : id) }));
    try{this.persist();}catch(error){target.exp=before.exp;game.gold=prevGold;game.starter_cards=before.starters;
      game.recruited_cards=before.recruits;game.decks=before.decks;throw error;}
    return this.envelope({
      user: { gold: { prev: prevGold, cur: game.gold }, deck: partyDeck(game) },
      card: { target_inst: { inst_id: targetId, exp: { prev: prevExp, cur: curExp } },
        removed_inst_list: sources.map((inst_id) => ({ inst_id })) },
    });
  }

  /** Recovered ReqRankUpCB uses rank/counter/EXP pairs and bare removed IDs.
   * Partial arithmetic, prices/bonus and EXP reset are documented local policy.
   * Preserve owned skills: callback does not parse new skill-level fields. */
  rankUpCard(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account=this.accountFor(payload,headers);
    const game=this.gameByPvid.get(account.pvid)??this.gameFor(account);
    assertOwnedCardCompatibility(game);
    const inventory = [...game.starter_cards, ...game.recruited_cards];
    const targetId = Number(payload.target_inst_id);
    const target = inventory.find((card) => card.inst_id === targetId);
    const refuse = (reason: string) => this.failure(2001, reason);
    if (!Number.isSafeInteger(targetId) || !target) return refuse("advancement target is not owned");
    if ((game.active_battle?.state === "active" && game.active_battle.deck_inst_ids.includes(targetId)) ||
        game.search.active?.deck_inst_ids.includes(targetId) || game.arena.active?.deck_inst_ids.includes(targetId))
      return refuse("advancement target is in an active battle");
    if (payload.is_tuto !== undefined && ![0, 1, "0", "1"].includes(payload.is_tuto as number | string))
      return refuse("invalid advancement tutorial flag");
    let sources: unknown = payload.source_inst_list;
    if (typeof sources === "string") {
      try { sources = JSON.parse(sources); } catch { return refuse("invalid advancement sources"); }
    }
    if (!Array.isArray(sources) || sources.length < 1 ||
        !sources.every((id) => Number.isSafeInteger(id) && id > 0) ||
        new Set(sources).size !== sources.length || sources.includes(targetId)) return refuse("invalid advancement sources");
    const transition = rankUpTransition(target, sources.length);
    if (!transition) return refuse("target needs max level, supported rank and bounded credited materials");
    const capacity = rankUpRows.find((row) => row.rank === Number(target.rank))!.src_cnt;
    // Native synthetic credited entries have IDs below capacity and skip price.
    // Do not renumber legacy cards or accept a price-disagreeing real material.
    if (sources.some((id) => id < capacity)) return refuse("legacy source ID collides with native credited-material placeholders");
    const protectedIds = new Set([game.leader_inst_id, ...this.gemProtectedCardIds(game), ...(this.dispatches.get(account.pvid)?.active?.deck??[]),
      ...game.decks.filter((deck) => [1, 2, 4, 5].includes(deck.type)).flatMap((deck) => deck.list),
      ...(game.active_battle?.state === "active" ? game.active_battle.deck_inst_ids : []),
      ...(game.arena.active?.deck_inst_ids ?? []), ...(game.search.active?.deck_inst_ids ?? [])]);
    const materials = sources.map((id) => inventory.find((card) => card.inst_id === id));
    if (materials.some((card) => !card || Object.hasOwn(transcendenceTickets, card.ref_id) ||
        Number(card.lock) !== 0 || protectedIds.has(card.inst_id) ||
        Number(card.awk_step) !== 0 || Number(card.rank) !== Number(target.rank)))
      return refuse("advancement source is missing, locked, in use, awake or wrong grade");
    const reference = starterReference.find((row) => row.base.id === target.ref_id);
    if (!reference?.stat.some((row) => row.rank === transition.rank && row.awk_step === 0) ||
        !starterLevels.card.some((row) => row.rank === transition.rank && row.level === 1))
      return refuse("next-rank reference is not reconstructed");
    let cost:number;
    const guided = payload.is_tuto === 1 || payload.is_tuto === "1";
    const pair = guided && isOpeningGymPair(game,"advance",targetId,sources);
    if (guided && game.opening_recruit !== undefined && !pair) return refuse("Select the Captain and the issued Gym partner");
    try{cost=pair ? 0 : this.hunterTrainingGold(account,materials.map(card=>rankUpPrice(Number(card!.rank))));}
    catch(error){return refuse(error instanceof Error?error.message:"Guild advancement fee unavailable");}
    if (!Number.isInteger(game.gold)||game.gold<cost||game.gold>0xffff_ffff) return refuse("not enough or invalid advancement gold");
    let nextBook:LocalGameState["card_book"];
    try{nextBook=mergeCardBook(game.card_book,[{...target,...transition}]);}
    catch(error){return refuse(error instanceof Error?error.message:"Invalid Hunter book history");}
    const previous = { rank: Number(target.rank), rank_up_cnt: Number(target.rank_up_cnt), exp: Number(target.exp) };
    const previousGold = game.gold;
    const before={target:{rank:target.rank,rank_up_cnt:target.rank_up_cnt,exp:target.exp},
      starters:game.starter_cards,recruits:game.recruited_cards,decks:game.decks,book:game.card_book};
    Object.assign(target, transition);
    game.gold -= cost;
    const removed = new Set(sources);
    game.starter_cards = game.starter_cards.filter((card) => !removed.has(card.inst_id));
    game.recruited_cards = game.recruited_cards.filter((card) => !removed.has(card.inst_id));
    game.decks = game.decks.map((deck) => ({ ...deck, list: deck.list.map((id) => removed.has(id) ? 0 : id) }));
    game.card_book = nextBook;
    try{this.persist();}catch(error){Object.assign(target,before.target);game.gold=previousGold;game.starter_cards=before.starters;
      game.recruited_cards=before.recruits;game.decks=before.decks;game.card_book=before.book;throw error;}
    return this.envelope({ user: { gold: { prev: previousGold, cur: game.gold }, deck: partyDeck(game) },
      card: { target_inst: { inst_id: targetId,
        rank: { prev: previous.rank, cur: transition.rank },
        rank_up_cnt: { prev: previous.rank_up_cnt, cur: transition.rank_up_cnt },
        exp: { prev: previous.exp, cur: transition.exp } }, removed_inst_list: sources } });
  }

  socialFriendAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    const before = this.socialFriends;
    const current = before ?? emptySocialFriends();
    const profile = (pvid: number) => this.socialAccountProfile(pvid, account.pvid);
    try {
      if (route === "/relation/GetList") return this.envelope(socialFriendList(current, account.pvid, payload.type, profile));
      if (route === "/relation/GetFriendReceivedCount") return this.envelope(receivedSocialFriendCount(current, account.pvid));
      if (!["/relation/FriendRequest", "/relation/FriendReqAccept", "/relation/FriendReqCancel", "/relation/FriendReqReject", "/relation/Unfriend"].includes(route))
        return this.failure(2001, "This friend lifecycle receiver is not reconstructed");
      const isRemoval = ["/relation/FriendReqCancel", "/relation/FriendReqReject", "/relation/Unfriend"].includes(route);
      if (!isRemoval && payload.target_friend_id_list !== undefined)
        return this.failure(2001, "Friend request/accept uses a scalar identity, not a removal list");
      const blocked = (a: number, b: number) => Object.hasOwn(this.accountsByPvid.get(a)?.socialBlocks ?? {}, String(b));
      const plan = isRemoval ? planSocialFriendRemoval(current, account.pvid,
        route === "/relation/FriendReqCancel" ? "cancel" : route === "/relation/FriendReqReject" ? "reject" : "unfriend",
        payload.target_friend_id_list, profile) : planSocialFriend(current, account.pvid,
        route === "/relation/FriendRequest" ? "request" : "accept",
        route === "/relation/FriendRequest" ? payload.target_pvid : payload.target_friend_id,
        profile, blocked, Date.now());
      if (JSON.stringify(plan.next) !== JSON.stringify(current)) {
        const drafts = new Map<number,LocalGameState>();
        if (this.socialObjectiveEnabled && route === "/relation/FriendReqAccept") {
          const accepted = plan.next.relations.find(row=>row.friend_id===Number(payload.target_friend_id) && row.state==="accepted")!;
          const now = Date.now();
          this.stageSocialPeer(drafts,accepted.to_pvid,accepted.from_pvid,now);
          this.stageSocialPeer(drafts,accepted.from_pvid,accepted.to_pvid,now);
        }
        this.socialFriends = plan.next;
        try { this.commitOwnedGames(drafts); }
        catch { this.socialFriends = before; return this.failure(2001, "Unable to persist local friend operation"); }
      }
      return this.envelope(plan.receipt);
    } catch (error) {
      // Validation refuses without mutation; persistence failures already
      // restored the complete graph covering both relationship participants.
      return this.failure(2001, error instanceof Error ? error.message : "Invalid local friend operation");
    }
  }

  friendMissionRecords(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers);
    const peers=(this.socialFriends?.relations??[]).flatMap(relation=>{
      if(relation.state!=="accepted")return [];
      const peerId=relation.from_pvid===account.pvid?relation.to_pvid:relation.to_pvid===account.pvid?relation.from_pvid:undefined;
      if(peerId===undefined)return [];
      const profile=this.localSocialProfile(account.pvid,peerId);
      return profile?[{pvid:peerId,profile_url:profile.profile_url,game:this.gameByPvid.get(peerId)}]:[];
    });
    const published=new Set(starterStages.stage.map(stage=>stage.id));
    const order=[...new Set(starterAreas.area.flatMap(area=>area.stage.map(link=>link.stage_id)))]
      .filter(id=>id.startsWith("n_")&&published.has(id));
    return this.envelope(friendMissionRecords(peers,order));
  }

  socialDiscoveryAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    if (!["/relation/GetSuggestedFriendList", "/relation/FriendSearch"].includes(route))
      return this.failure(2001, "Unknown social discovery operation");
    try {
      const profiles = [...this.accountsByPvid.keys()].map((pvid) => this.socialAccountProfile(pvid, account.pvid)!);
      const blocked = (a: number, b: number) => Object.hasOwn(this.accountsByPvid.get(a)?.socialBlocks ?? {}, String(b));
      return this.envelope(socialDiscovery(this.socialFriends ?? emptySocialFriends(), account.pvid,
        route === "/relation/FriendSearch" ? "search" : "suggested", payload, profiles, blocked));
    } catch (error) {
      return this.failure(2001, error instanceof Error ? error.message : "Invalid local discovery request");
    }
  }

  private socialAccountProfile(pvid: number, viewerPvid?: number) {
    const peer = this.accountsByPvid.get(pvid);
    return peer ? { pvid: peer.pvid, nickname: peer.nickname, serverId: peer.serverId,
      beginUtc: peer.beginUtc, lastLoginAt: peer.lastLoginAt,
      profile_url: this.baseUrl + LOCAL_MAIL_PORTRAIT_PATH,profile_status:this.profileStatus(pvid),
      ...(viewerPvid === undefined ? {} : this.socialLikeMetadata(viewerPvid, pvid)) } : undefined;
  }

  /** Shared public projection; presentation-only IDs never acquire real edges. */
  socialLikeMetadata(viewerPvid: number, targetPvid: number) {
    const viewer = this.accountsByPvid.get(viewerPvid), peer = this.accountsByPvid.get(targetPvid);
    if (!viewer || !peer || viewer.serverId !== peer.serverId) return { like_cnt: 0, is_like: 0 };
    return socialLikeProjection(this.socialLikes ?? emptySocialLikes(), viewerPvid, targetPvid);
  }

  socialLikeAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    const before = this.socialLikes;
    const current = before ?? emptySocialLikes();
    const context = { profile: (pvid: number) => this.socialAccountProfile(pvid),
      blocked: (a: number, b: number) => Object.hasOwn(this.accountsByPvid.get(a)?.socialBlocks ?? {}, String(b)) };
    try {
      if (route === "/relation/GetLikeCnt")
        return this.envelope(readSocialLikeCount(current, account.pvid, payload.target_pvid, context));
      if (route !== "/relation/ToggleLike") return this.failure(2001, "Unknown like operation");
      const plan = planSocialLikeToggle(current, account.pvid, payload.target_pvid, context);
      const drafts = new Map<number,LocalGameState>();
      if (this.socialObjectiveEnabled && plan.receipt.is_like === 1)
        this.stageSocialPeer(drafts,account.pvid,plan.receipt.target_pvid,Date.now());
      this.socialLikes = plan.next;
      try { this.commitOwnedGames(drafts); }
      catch { this.socialLikes = before; return this.failure(2001, "Unable to persist local like operation"); }
      return this.envelope(plan.receipt);
    } catch (error) {
      return this.failure(2001, error instanceof Error ? error.message : "Invalid local like operation");
    }
  }

  /** Public brief profiles for actual same-server, mutually nonblocked accounts.
   * This includes discovery candidates before a friendship is established.
   * Reuse the existing original100x100 system icon as LOCAL fallback avatar.
   * No opponent fixture, account secrets or synthetic party/card is returned.
   */
  localSocialProfile(viewerPvid: number, targetPvid: number) {
    const viewer = this.accountsByPvid.get(viewerPvid), peer = this.accountsByPvid.get(targetPvid);
    if (!viewer || !peer || viewerPvid === targetPvid || viewer.serverId !== peer.serverId ||
      Object.hasOwn(viewer.socialBlocks ?? {}, String(targetPvid)) ||
      Object.hasOwn(peer.socialBlocks ?? {}, String(viewerPvid))) return undefined;
    return { pvid: peer.pvid, reg_utc: peer.beginUtc, utc: Math.floor(Date.now() / 1000),
      nick_name: peer.nickname, country_code: "", profile_status: this.profileStatus(targetPvid), ...this.socialLikeMetadata(viewerPvid, targetPvid),
      profile_url: this.baseUrl + LOCAL_MAIL_PORTRAIT_PATH };
  }

  cardSaleProfitReference(): CardSellProfit[] {
    return this.hunterSaleProfits.map((row) => ({ ...row }));
  }

  equipmentReferenceAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const account=this.accountFor(payload,headers);
    if(route==="/reference/GetCardEquipmentLevelUpPrice")
      return this.envelope(this.equipmentLevelPrices.map(row=>({...row})));
    if(route==="/reference/GetCardEquipmentRankUpPrice")
      return this.envelope(this.equipmentRankPrices.map(row=>({...row})));
    const action=route==="/card_handler/LevelUpEquipment"?"level":route==="/card_handler/RankUpEquipment"?"rank":undefined;
    if(!action) return this.failure(2001,"Unknown equipment operation");
    const game=this.gameByPvid.get(account.pvid)??this.gameFor(account);
    assertOwnedCardCompatibility(game);
    const cards=[...game.starter_cards,...game.recruited_cards];
    if(!this.options.legacyCardIds && (game.card_instance_namespace!==1 || cards.some(card=>
      !Number.isSafeInteger(card.inst_id)||card.inst_id<=CARD_INSTANCE_BASE||card.inst_id>=CARD_INSTANCE_LIMIT)))
      return this.failure(2001,"Equipment upgrades require production owned identities");
    const busyIds=new Set([...(game.active_battle?.state==="active"?game.active_battle.deck_inst_ids:[]),
      ...(game.arena.active?.deck_inst_ids??[]),...(game.search.active?.deck_inst_ids??[])]);
    const guild=(this.guildAction("/lobby/GetGuildInfo",payload,headers).ret_data as {my_guild:{guild_id:number}}).my_guild.guild_id;
    const guildRecord=this.guilds?.find(record=>record.id===guild);
    const guildLevelBenefit=action==="level"&&guild&&guildRecord&&this.guildLevels?selectedGuildBenefit(this.guildLevels,guildRecord.contribution,"equipment_level_up"):undefined;
    const plan=planEquipmentUpgrade(action,payload,{cards,items:game.items,gold:game.gold,
      guildId:guild,guildLevelBenefit,busyIds,levelPrices:this.equipmentLevelPrices,rankPrices:this.equipmentRankPrices,
      reference:id=>{const row=starterReference.find(row=>row.base.id===id&&row.base.is_source===0);
        return row?{attr:row.base.attr,equipment:row.equipment}:undefined;}});
    if("error" in plan) return this.failure(2001,plan.error!);
    const before={gold:game.gold,items:game.items,starters:game.starter_cards,recruits:game.recruited_cards};
    game.gold=plan.gold!;game.items=plan.items!;
    game.starter_cards=game.starter_cards.map(card=>card.inst_id===plan.id?plan.card!:card);
    game.recruited_cards=game.recruited_cards.map(card=>card.inst_id===plan.id?plan.card!:card);
    try {this.persist();}
    catch(error){game.gold=before.gold;game.items=before.items;game.starter_cards=before.starters;game.recruited_cards=before.recruits;throw error;}
    return this.envelope(plan.data);
  }

  sellCards(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    if (this.hunterSaleProfits.length === 0) return this.failure(2001, "Hunter sale profit references are not reconstructed or explicitly configured");
    assertOwnedCardCompatibility(game);
    const inventory = [...game.starter_cards, ...game.recruited_cards];
    if (!this.options.legacyCardIds && (game.card_instance_namespace !== 1 || inventory.some((card) =>
      !Number.isSafeInteger(card.inst_id) || card.inst_id <= CARD_INSTANCE_BASE || card.inst_id >= CARD_INSTANCE_LIMIT)))
      return this.failure(2001, "Hunter sale requires production owned instance identities");
    // Unrepresented historical Mirage commitments must not become disposable.
    if (inventory.some((card) => card.mirage_remain_hp !== undefined && Number(card.mirage_remain_hp) !== 1000))
      return this.failure(2001, "Carried Mirage hunter commitments are not reconstructed");
    const protectedIds = new Set([game.leader_inst_id, ...this.gemProtectedCardIds(game), ...(this.dispatches.get(account.pvid)?.active?.deck??[]), ...game.decks.flatMap((deck) => deck.list),
      ...(game.active_battle?.state === "active" ? game.active_battle.deck_inst_ids : []),
      ...(game.arena.active?.deck_inst_ids ?? []), ...(game.search.active?.deck_inst_ids ?? [])]);
    const plan = planHunterSale(inventory, payload, { gold: game.gold, items: game.items,
      nextItemId: game.next_item_inst_id, protectedIds, profits: this.hunterSaleProfits,
      referenceMinRank: (refId) => {
        const ref = starterReference.find((entry) => entry.base.id === refId && entry.base.is_source === 0);
        return ref && ref.stat.length ? Math.min(...ref.stat.map((row) => row.rank)) : undefined;
      },
      knownItemIds: new Set(this.itemReferenceRows().item.map((item) => item.id)),
    });
    if ("error" in plan) return this.failure(2001, plan.error!);
    const before = { gold: game.gold, items: game.items, nextItemId: game.next_item_inst_id,
      starters: game.starter_cards, recruits: game.recruited_cards };
    const removed = new Set(plan.removedIds);
    game.gold = plan.gold!; game.items = plan.items!; game.next_item_inst_id = plan.nextItemId!;
    game.starter_cards = game.starter_cards.filter((card) => !removed.has(card.inst_id));
    game.recruited_cards = game.recruited_cards.filter((card) => !removed.has(card.inst_id));
    // Preserve earned book history and monotone hunter allocator. All decks
    // were protected, so no formation repair or replacement grant is needed.
    try { this.persist(); }
    catch (error) {
      game.gold = before.gold; game.items = before.items; game.next_item_inst_id = before.nextItemId;
      game.starter_cards = before.starters; game.recruited_cards = before.recruits;
      throw error;
    }
    return this.envelope(plan.data);
  }

  groupRankUpCards(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    assertOwnedCardCompatibility(game);
    const inventory = [...game.starter_cards, ...game.recruited_cards];
    // Mirage runs/entry are currently refused. Preserve any carried HP from
    // older evidence rather than treat an unrepresented sortie as disposable.
    if (inventory.some((card) => card.mirage_remain_hp !== undefined && Number(card.mirage_remain_hp) !== 1000))
      return this.failure(2001, "Carried Mirage hunter commitments are not reconstructed");
    const protectedIds = new Set([game.leader_inst_id, ...this.gemProtectedCardIds(game), ...(this.dispatches.get(account.pvid)?.active?.deck??[]), ...game.decks.flatMap((deck) => deck.list),
      ...(game.active_battle?.state === "active" ? game.active_battle.deck_inst_ids : []),
      ...(game.arena.active?.deck_inst_ids ?? []), ...(game.search.active?.deck_inst_ids ?? [])]);
    const plan = planGroupRankUp(inventory, payload, { gold: game.gold, protectedIds,
      ordinaryReference: (refId) => starterReference.some((ref) => ref.base.id === refId && ref.base.is_source === 0),
      destinationSupported: (refId, rank) => starterReference.some((ref) => ref.base.id === refId &&
        ref.stat.some((row) => row.rank === rank && row.awk_step === 0)) &&
        starterLevels.card.some((row) => row.rank === rank && row.level === 1 && row.min_exp === 0),
    });
    if ("error" in plan) return this.failure(2001, plan.error!);
    const targets = plan.updates.map((update) => inventory.find((card) => card.inst_id === update.inst_id)!);
    // Validate potentially malformed historical book data before touching any
    // hunter or wallet. A thrown projection must not leave destructive edits.
    const nextBook = mergeCardBook(game.card_book, targets.map((card, index) => ({ ...card, ...plan.updates[index] })));
    const targetBefore = targets.map((card) => ({ card, rank: card.rank, rank_up_cnt: card.rank_up_cnt, exp: card.exp }));
    const before = { gold: game.gold, starters: game.starter_cards, recruits: game.recruited_cards, book: game.card_book };
    const removed = new Set(plan.removedIds);
    for (let i = 0; i < targets.length; i++) Object.assign(targets[i], plan.updates[i]);
    game.gold = plan.gold!;
    game.starter_cards = game.starter_cards.filter((card) => !removed.has(card.inst_id));
    game.recruited_cards = game.recruited_cards.filter((card) => !removed.has(card.inst_id));
    game.card_book = nextBook;
    try { this.persist(); }
    catch (error) {
      for (const { card, rank, rank_up_cnt, exp } of targetBefore) Object.assign(card, { rank, rank_up_cnt, exp });
      game.gold = before.gold;
      game.starter_cards = before.starters;
      game.recruited_cards = before.recruits;
      game.card_book = before.book;
      throw error;
    }
    return this.envelope(plan.data);
  }

  missionInventory(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    const game = this.gameFor(account);
    const dispatch=this.dispatches.get(account.pvid)?.active;
    if(dispatch)return this.envelope({area_achieve:this.areaRewardClaims(game),area_progress:this.areaProgressSnapshot(game),stage:stageAchieveList(game),
      mission:game.missions,missions:game.missions,entrust:{...dispatchStartWire(this.dispatchProjection(dispatch,Math.floor(Date.now()/1000))),pass:{...dispatch.pass}}});
    const ownerPass=this.dispatchInstantMode==="local-entitled"?this.dispatchPolicy?.passes[String(account.pvid)]:undefined;
    const campaignTimed=this.dispatchMode==="campaign-timed"&&dispatchStageCleared(game,"n_01_05");
    const pass=ownerPass??(campaignTimed?NO_DISPATCH_PASS:undefined);
    if(pass)return this.envelope({area_achieve:this.areaRewardClaims(game),area_progress:this.areaProgressSnapshot(game),stage:stageAchieveList(game),
      mission:game.missions,missions:game.missions,entrust:{...dispatchStartWire({entrust_id:"0",stage_id:"",cnt:0,complete_second:0,
        skip_price:this.dispatchPolicy?.skip_price??0,entrust_second_per_cost:this.dispatchPolicy?.entrust_second_per_cost??150,list:[]}),pass:{...pass}}});
    if (process.env.BLUSTONE_SKIP_MISSION_TUTORIAL === "1") {
      // The stage map's markers and the progress counter are driven from here.
      // An experiment that published these catalogs as JSON objects (on the
      // theory that CSRPlayData's maps are std::map) changed nothing in the
      // 0/0 counter and removed the map's chapter shield marker, so the array
      // form is kept until a parser actually proves otherwise.
      //
      // 2026-10-03: `area_achieve` IS now the object form, because its one
      // recovered reader (`IsReceivedAchieveReward`, 0xb6d14c) indexes a
      // `std::map<std::string, AREA_ACHIEVE_INFO>` and an array cannot produce
      // a key for it - see `areaAchieveMap`. `stage[]` stays an array of
      // records but its `achieve` values are now REAL progression instead of the
      // constant 3 they used to carry.
      return this.envelope({
        area_achieve: this.areaRewardClaims(game),
        area_progress: this.areaProgressSnapshot(game),
        stage: stageAchieveList(game),
        mission: game.missions,
        missions: game.missions,
      });
    }
    return this.envelope(game.missions);
  }

  mirageBlocks(route:string,payload:Record<string,unknown>,headers:Record<string,string>):boolean {
    if(!this.mirageRuns.size||!(/^\/(gym|card_handler|gem)\//.test(route)||["/world/UseItem","/world/SetDeck","/world/SetLeader","/shop/SellCard","/mission/Start","/mission/Entrust","/mission/EntrustByIAP","/arena/BattleStart","/explore/Begin","/explore/Entrust","/world/GetFriendlyBattleInfo"].includes(route)))return false;
    return (this.mirageRuns.get(this.accountFor(payload,headers).pvid)?.cache.inst_base.state??0)!==0;
  }

  dispatchBlocks(route:string,payload:Record<string,unknown>,headers:Record<string,string>):boolean {
    if(!this.dispatches.size)return false;
    if(!(/^\/(gym|card_handler|gem)\//.test(route)||["/world/SetDeck","/shop/SellCard","/mission/Start","/arena/BattleStart","/explore/Begin","/explore/Entrust","/world/GetFriendlyBattleInfo"].includes(route)))return false;
    const actor=this.accountFor(payload,headers);
    return !!this.dispatches.get(actor.pvid)?.active;
  }

  dispatchAction(route:string,payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid);
    const refuse=(message:string)=>route==="/mission/SkipEntrust"?this.envelope(null,{result_code:2001,code:2001,error:message}):this.failure(2001,message);
    if(!game)return refuse("Local dispatch requires an established game");
    const prior=this.dispatches.get(account.pvid),journal=prior??{active:null,last_id:"0",last_deck:[]},now=Math.floor(Date.now()/1000);
    const tutorialStart = route === "/mission/Entrust" && (payload.is_tuto === 1 || payload.is_tuto === "1");
    if (tutorialStart) {
      // The client starts the training scene after the first Lapis encounter
      // even if the newly recruited Scar wins. Preserve that legitimate clear.
      const trainedRouteWin = Number(game.opening_recruit) > 0 &&
        ["01","02","03","04","05"].every(n => game.cleared_stage_ids.includes("n_01_" + n)) &&
        !game.cleared_stage_ids.includes("n_01_06");
      if (!(game.opening_dispatch === "ready" || (game.opening_dispatch === undefined && trainedRouteWin)) ||
          game.active_battle || game.search.active || game.arena.active || journal.active && !journal.active.guided)
        return refuse("Guided Dispatch requires the opening Lapis encounter and an idle party");
      try {
        const req = parseExpeditionEntrustRequest(payload);
        if (req.stage_id !== "n_01_04" || req.cnt !== 20 || ![1,2].includes(req.deck_type))
          return refuse("Guided Dispatch trains twenty runs on Snowfields Area 4");
        const next = structuredClone(game);
        const recovered = regenerateResources(next);
        let job = journal.active;
        if (!job) {
          let id: string;
          do { id = String(crypto.randomInt(1, 2 ** 47)); } while (id === journal.last_id);
          job = openingDispatchJob(next, req.deck_type, id, now);
          next.opening_dispatch = "ready";
        }
        const data = {...dispatchStartWire(this.dispatchProjection(job, now)),user:{ap:next.ap,ap_charge_time:resourceChargeTime(next,"ap")}};
        if (!journal.active || recovered)
          this.commitDispatch(account.pvid,game,next,{...journal,active:job},prior);
        return this.envelope(data);
      } catch (error) { if (error instanceof TypeError) return refuse(error.message); throw error; }
    }
    const guided = journal.active?.guided === true;
    const guidedEndReplay = route === "/mission/EndEntrust" && !journal.active && game.opening_dispatch === journal.last_id;
    if (this.dispatchMode === "disabled" && !guided && !guidedEndReplay && !journal.active && journal.last_id === "0")
      return refuse("Local timed dispatch is unavailable");
    if (guided && route === "/mission/SkipEntrust") {
      const job = journal.active!;
      // Android displays zero but submits the ordinary time-based estimate even
      // during the free tutorial. A cached estimate can outlive a timer tick.
      const quote = payload.use_iap_qty;
      const nativeEstimate = typeof quote === "number" ? quote :
        typeof quote === "string" && /^(0|[1-9][0-9]*)$/.test(quote) ? Number(quote) : NaN;
      if (String(payload.entrust_id) !== job.snapshot.entrust_id || String(payload.serial) !== "-1" ||
          String(payload.is_tuto) !== "1" || String(payload.is_iap_pass) !== "0" ||
          !Number.isInteger(nativeEstimate) || nativeEstimate < 0 || nativeEstimate > job.snapshot.cnt + 1)
        return refuse("Guided Skip All requires the owned tutorial job and its native estimate");
      if (now < Number(job.snapshot.list[0].begin_utc)) return refuse("Dispatch clock precedes the job");
      const finished = {...job,guided_finished_at:job.guided_finished_at ?? now};
      const data = dispatchStartWire(this.dispatchProjection(finished, now));
      if (job.guided_finished_at === undefined) this.commitDispatch(account.pvid,game,structuredClone(game),{...journal,active:finished},prior);
      return this.envelope({skip_price:0,list:data.list,user:{iap_qty:game.gacha_iap_qty,free_iap_qty:game.gacha_free_qty}});
    }
    if (guided && !["/mission/RefreshEntrust","/mission/EndEntrust"].includes(route)) return refuse("Collect the guided Dispatch first");
    if(route==="/mission/SkipEntrust") {
      if(this.dispatchSkipMode==="disabled"||!journal.active)return refuse("Paid dispatch acceleration is unavailable");
      if(this.dispatchSkipMode==="local-manda-all"&&payload.serial!==-1&&payload.serial!=="-1")return refuse("Only whole-job dispatch finish is enabled");
      let plan;
      try{const wallet={free_iap_qty:game.gacha_free_qty,iap_qty:game.gacha_iap_qty};
        plan=this.dispatchSkipMode==="local-manda-sequential"||journal.active.row_skips?
          planSequentialDispatchSkip(journal.active.snapshot,journal.active.pass.end_datetime_utc,journal.active.row_skips,journal.active.paid_finish,payload,now,wallet):
          planPaidDispatchFinish(journal.active.snapshot,journal.active.pass.end_datetime_utc,journal.active.paid_finish,payload,now,wallet);}
      catch(error){if(error instanceof TypeError)return refuse(error.message);throw error;}
      const next=structuredClone(game);next.gacha_free_qty=plan.wallet.free_iap_qty;next.gacha_iap_qty=plan.wallet.iap_qty;
      const nextJournal={...journal,active:{...journal.active,...(plan.finish?{paid_finish:plan.finish}:{}),...("rows" in plan&&plan.rows?{row_skips:plan.rows}:{})}};
      const response=this.envelope(plan.receipt);
      this.commitDispatch(account.pvid,game,next,nextJournal,prior);return response;
    }
    const instant=route==="/mission/EntrustByIAP";
    if(instant&&(this.dispatchInstantMode!=="local-entitled"||!this.dispatchPolicy?.passes[String(account.pvid)]||
      this.dispatchPolicy.passes[String(account.pvid)].end_datetime_utc<=now))return this.failure(2001,"Existing unexpired Auto Pass and explicit instant mode required");
    if(instant&&(!["deck_type","stage_id","cnt"].every(key=>Object.hasOwn(payload,key))||Reflect.ownKeys(payload).some(key=>
      typeof key!=="string"||!["app_code","app_ver","market","pvid","otp","deck_type","stage_id","cnt"].includes(key)||
      !Object.hasOwn(Object.getOwnPropertyDescriptor(payload,key)!,"value"))))return this.failure(2001,"Instant dispatch requires native context fields only");
    if(route==="/mission/Entrust"||instant) {
      if(journal.active) {
        if(instant)return this.failure(2001,"Collect the existing dispatch before instant dispatch");
        const job=journal.active.snapshot;
        let request;try{request=parseExpeditionEntrustRequest(payload);}catch{return this.failure(2001,"Invalid duplicate dispatch request");}
        if(request.stage_id!==job.stage_id||request.deck_type!==2||request.cnt!==job.cnt||request.is_tuto!==0)return this.failure(2001,"Another dispatch is pending");
        const next=structuredClone(game),recovered=regenerateResources(next);
        const data={...dispatchStartWire(this.dispatchProjection(journal.active,now)),user:{ap:next.ap,ap_charge_time:resourceChargeTime(next,"ap")}};
        if(recovered)this.commitDispatch(account.pvid,game,next,journal,prior);
        return this.envelope(data);
      }
      if(this.dispatchMode==="disabled")return refuse("Local timed dispatch is unavailable");
      const stage=starterStages.stage.find(row=>row.id===payload.stage_id&&/^n_/.test(row.id));
      if(!stage)return this.failure(2001,"Dispatch stage is not published ordinary content");
      const next=structuredClone(game);regenerateResources(next);
      let job;
      try {
        const guildId=this.guildPersonal(account.pvid).my_guild.guild_id;
        const guild=this.guilds?.find(row=>row.id===guildId);
        if(guildId&&(!guild||!this.guildLevels))throw new TypeError("Dispatch Guild duration requires complete supplied benefits");
        const benefit=guildId?selectedGuildBenefit(this.guildLevels!,guild!.contribution,"intrust"):null;
        let id:string;do{id=crypto.randomBytes(8).readBigUInt64LE().toString();}while(id==="0"||id===journal.last_id);
        // Native instant builder omits is_tuto; it is the normal deck2 path.
        const campaignTimed=this.dispatchMode==="campaign-timed"&&!instant;
        const terms=campaignTimed?campaignDispatchTerms(stage.id):this.dispatchPolicy;
        if(!terms)return refuse("Dispatch stage has no repeat reward terms");
        job=planDispatchStart(next,account.pvid,terms,instant?{...payload,is_tuto:0}:payload,id,now,stage,benefit,campaignTimed);
        if(next.ap>=next.max_ap)next.ap_updated_at=Date.now();next.ap-=job.snapshot.cnt*stage.ap_cost;
        const data={...dispatchStartWire(instant?job.snapshot:this.dispatchProjection(job,now)),user:{ap:next.ap,ap_charge_time:resourceChargeTime(next,"ap")}};
        if(instant) {
          if(![next.gacha_iap_qty,next.gacha_free_qty].every(value=>Number.isInteger(value)&&value>=0&&value<=0xffff_ffff))
            throw new TypeError("Instant dispatch wallet cannot be represented by native receipt");
          // Pass authorization is supplied, never acquired here. Zero additional
          // Manda is LOCAL policy; ongoing paid Skip has a different producer.
          const result=this.collectDispatch(next,job);
          const compound={entrust:{data},skip:{data:{skip_price:job.snapshot.skip_price,list:data.list,
            user:{iap_qty:next.gacha_iap_qty,free_iap_qty:next.gacha_free_qty}}},end:{data:{user:null,result}}};
          this.commitDispatch(account.pvid,game,next,{active:null,last_id:id,last_deck:[...job.deck]},prior);
          return this.envelope(compound);
        }
        this.commitDispatch(account.pvid,game,next,{active:job,last_id:journal.last_id,last_deck:journal.last_deck},prior);return this.envelope(data);
      }catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
    }
    let id:string;try{id=dispatchId(payload.entrust_id);}catch(error){return this.failure(2001,"Invalid dispatch identity");}
    if(route==="/mission/RefreshEntrust") {
      if(!journal.active||journal.active.snapshot.entrust_id!==id)return this.failure(2001,"Dispatch identity is not owned");
      const wire=dispatchStartWire(this.dispatchProjection(journal.active,now));
      return this.envelope({skip_price:wire.skip_price,entrust_second_per_cost:wire.entrust_second_per_cost,list:wire.list});
    }
    if(route!=="/mission/EndEntrust")return this.failure(2001,"Paid dispatch operation is not reconstructed");
    if(!journal.active) {
      if(journal.last_id!==id||id==="0")return this.failure(2001,"Dispatch identity is not collectable");
      const next=structuredClone(game),recovered=regenerateResources(next),owned=[...next.starter_cards,...next.recruited_cards];
      const rows=journal.last_deck.flatMap(id=>{const card=owned.find(row=>row.inst_id===id);return card?[{inst_id:String(id),prev:Number(card.exp),cur:Number(card.exp)}]:[];});
      if(rows.some(row=>row.cur>0x7fff_ffff))return this.failure(2001,"Dispatch replay Hunter EXP exceeds safe setter range");
      const data={user:null,result:dispatchEndWire(dispatchEndResult(next,rows))};
      if(recovered)this.commitDispatch(account.pvid,game,next,journal,prior);
      return this.envelope(data);
    }
    const job=journal.active;
    if(job.snapshot.entrust_id!==id||BigInt(job.guided_finished_at??job.paid_finish?.completed_at??this.dispatchEffectiveSnapshot(job).list.at(-1)!.end_utc)>BigInt(now))return this.failure(2001,"Dispatch is not complete or not owned");
    const next=structuredClone(game);regenerateResources(next);
    try {
      const result=this.collectDispatch(next,job);
      if (job.guided) next.opening_dispatch = id;
      const data={user:null,result};
      this.commitDispatch(account.pvid,game,next,{active:null,last_id:id,last_deck:[...job.deck]},prior);return this.envelope(data);
    }catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
  }

  private dispatchEffectiveSnapshot(job:DispatchJob) {
    return job.row_skips?replayDispatchRowSkips(job.snapshot,job.pass.end_datetime_utc,job.row_skips).effective:job.snapshot;
  }

  private dispatchProjection(job:DispatchJob,now:number) {
    if (job.guided_finished_at !== undefined) {
      const stamp = String(job.guided_finished_at);
      return {...job.snapshot,list:job.snapshot.list.map(row=>({...row,end_utc:stamp}))};
    }
    const effective=this.dispatchEffectiveSnapshot(job);
    return job.paid_finish?(job.row_skips?projectSequentialFinish(effective,job.paid_finish,job.pass.end_datetime_utc):
      projectPaidDispatchFinish(effective,job.paid_finish)):dispatchFutureProjection(effective,now);
  }

  /** Plan all ordinary or pass-instant awards on the detached transaction clone. */
  private collectDispatch(next:LocalGameState,job:DispatchJob) {
      const rows=job.deck.map(id=>{
        const card=[...next.starter_cards,...next.recruited_cards].find(row=>row.inst_id===id);if(!card)throw new TypeError("Dispatch Hunter ownership changed");
        const curve=trainingCurve(card);if(!curve)throw new TypeError("Dispatch Hunter curve unavailable");
        const award = job.guided_scar_exp?.inst_id === id ? job.guided_scar_exp.total : job.card_exp * job.snapshot.cnt;
        const prev=Number(card.exp),cur=Math.max(prev,Math.min(curve.maxExp,prev+award));if(cur>0x7fff_ffff)throw new TypeError("Dispatch Hunter EXP exceeds safe setter range");
        card.exp=cur;return {inst_id:String(id),prev,cur};
      });
      const items=applyDispatchItems(next,job);
      const result=dispatchEndResult(next,rows,next.gold+job.snapshot.list.reduce((sum,row)=>sum+row.gold,0),next.exp+job.user_exp*job.snapshot.cnt,items);
      next.gold=result.gold.cur;next.exp=result.user_exp.cur;
      return dispatchEndWire(result);
  }

  private commitDispatch(pvid:number,game:LocalGameState,next:LocalGameState,journal:DispatchJournal,prior:DispatchJournal|undefined) {
    const before={...game};Object.assign(game,next);this.dispatches.set(pvid,journal);
    try{this.persist();}catch(error){
      for(const key of Object.keys(next))if(!Object.hasOwn(before,key))delete (game as unknown as Record<string,unknown>)[key];
      Object.assign(game,before);if(prior)this.dispatches.set(pvid,prior);else this.dispatches.delete(pvid);throw error;
    }
  }

  jewelMineAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    if (route.startsWith("/reference/")) return this.envelope(this.jewelMineEnabled ? jewelMineReference(route) : []);
    const game = this.gameByPvid.get(account.pvid);
    if (route === "/lobby/GetGemGachaInfo")
      return this.envelope(this.jewelMineEnabled ? jewelMineInstance(game?.economy_counters, Date.now()) : {});
    if (!this.jewelMineEnabled || !game || (route !== "/gem/DailyFreeGacha" && route !== "/gem/PaidGacha"))
      return this.failure(2001, "Jewel Mine draw is unavailable");
    this.validateOwnedGems(game);
    const now = Date.now();
    let draw, material;
    const next = { ...game, items: game.items.map(item => ({ ...item })) };
    try {
      draw = planJewelMine(game, this.gemReferences, route, payload, now);
      if (draw.materials) material = addEconomyItem(next, JEWEL_POLISH_MATERIAL_ID, draw.materials);
    } catch (error) {
      return this.failure(2001, error instanceof Error ? error.message : "Jewel Mine draw failed");
    }
    const before = {
      owned_gems: game.owned_gems, economy_counters: game.economy_counters, items: game.items,
      next_item_inst_id: game.next_item_inst_id, gacha_free_qty: game.gacha_free_qty, gacha_iap_qty: game.gacha_iap_qty,
    };
    game.owned_gems = [...(before.owned_gems ?? []), ...draw.gems];
    game.economy_counters = draw.counters;
    game.gacha_free_qty = draw.gacha_free_qty;
    game.gacha_iap_qty = draw.gacha_iap_qty;
    if (material) { game.items = next.items; game.next_item_inst_id = next.next_item_inst_id; }
    try { this.persist(); }
    catch (error) {
      Object.assign(game, before);
      if (before.owned_gems === undefined) delete game.owned_gems;
      if (before.economy_counters === undefined) delete game.economy_counters;
      throw error;
    }
    return this.envelope({
      ...jewelMineInstance(draw.counters, now),
      user: { iap_qty: game.gacha_iap_qty, free_iap_qty: game.gacha_free_qty },
      gem: gemWireRows(draw.gems),
      ...(material ? { item: [material] } : {}),
    });
  }

  gemInventory(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account=this.accountFor(payload, headers);
    // CSRGem::ParseGemInsts consumes ret_data directly as owned instance rows.
    // The legacy scalar game.gem is not an owned jewel and must not masquerade
    // as one. Only explicitly stored, validated wire rows are exposed.
    const game=this.gameByPvid.get(account.pvid)??this.gameFor(account);
    this.validateOwnedGems(game);
    return this.envelope(gemWireRows(game.owned_gems??[]));
  }

  gemReferenceInventory(payload:Record<string,unknown>,headers:Record<string,string>) {
    this.accountFor(payload,headers);
    return this.envelope(this.gemReferences.map(row=>({...row})));
  }

  gemCombinationReference(payload:Record<string,unknown>,headers:Record<string,string>) {
    this.accountFor(payload,headers);
    return this.envelope(this.gemCombinations.map(row=>({...row})));
  }

  gemDisassembleReference(payload:Record<string,unknown>,headers:Record<string,string>) {
    this.accountFor(payload,headers);
    return this.envelope(this.gemDisassemblePrices.map(row=>({...row})));
  }

  gemSellReference(payload:Record<string,unknown>,headers:Record<string,string>) {
    this.accountFor(payload,headers);
    return this.envelope(this.gemSellPrices.map(row=>({...row})));
  }

  gemLevelReference(payload:Record<string,unknown>,headers:Record<string,string>) {
    this.accountFor(payload,headers);
    return this.envelope(this.gemLevelPrices.map(row=>({...row})));
  }

  polishGem(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid),policy=this.gemPolishPolicies?.get(account.pvid);
    if(!game||(!this.jewelMineEnabled&&(this.gemPolishMode!=="local-supplied-sequence"||!policy)))
      return this.failure(2001,"Gem polishing is unavailable");
    const prior=this.gemPolishJournals.get(account.pvid);let plan;
    try {
      assertOwnedCardCompatibility(game);this.validateOwnedGems(game);
      const id=polishIdentity(payload.inst_id),gem=game.owned_gems?.find(g=>String(g.inst_id)===id);
      if(!gem)throw new TypeError("Gem polish target is not owned");
      const busy=new Set([...(game.active_battle?.state==="active"?game.active_battle.deck_inst_ids:[]),...(game.search.active?.deck_inst_ids??[]),...(game.arena.active?.deck_inst_ids??[])]);
      if(busy.has(Number(gem.target_inst_id)))throw new TypeError("Mounted Gem owner is committed to active combat");
      const quote=gemLevelPriceAt(this.gemLevelPrices,Number(gem.level)+1);
      if(!quote||quote.price_type!==2)throw new TypeError("Gem polishing next-level gold quote is unavailable");
      const guildId=this.guildPersonal(account.pvid).my_guild.guild_id;
      let benefit:null|{mode:number;value:number}=null;
      if(guildId) {
        const guild=this.guilds?.find(record=>record.id===guildId);
        if(!guild||!this.guildLevels)throw new TypeError("Gem polishing requires current Guild INFO and benefit references");
        benefit=selectedGuildBenefit(this.guildLevels,guild.contribution,"gem_level_up");
      }
      const fee = nativeGuildSaleValue(quote.price,benefit), supplied = prior ?? policy;
      const reference = this.gemReferences.find(row => row.id === gem.ref_id);
      if (this.jewelMineEnabled && reference?.id.startsWith("local_jewel_") &&
          !supplied?.plans.some(entry => entry.inst_id === id)) {
        const local = planJewelPolish(game, reference, payload, fee);
        const before = { gold: game.gold, items: game.items, owned_gems: game.owned_gems };
        Object.assign(game, { gold: local.gold, items: local.items, owned_gems: local.gems });
        try { this.persist(); }
        catch (error) { Object.assign(game, before); throw error; }
        return this.envelope(local.receipt);
      }
      if (!supplied) return this.failure(2001,"Supplied Gem polishing is unavailable");
      plan=planGemPolish(supplied,game.owned_gems??[],game.gold,payload,fee);
    }catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
    const before={gold:game.gold,gems:game.owned_gems};
    game.gold=plan.gold;game.owned_gems=plan.gems;this.gemPolishJournals.set(account.pvid,plan.journal);
    try{this.persist();}catch(error){game.gold=before.gold;game.owned_gems=before.gems;if(before.gems===undefined)delete game.owned_gems;if(prior)this.gemPolishJournals.set(account.pvid,prior);else this.gemPolishJournals.delete(account.pvid);throw error;}
    return this.envelope({achievement:null,user:{gold:{cur:plan.gold},item:[]},tries:plan.tries,gem:gemWireRows([plan.gem])[0]});
  }

  sellGems(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid)??this.gameFor(account);
    assertOwnedCardCompatibility(game);
    this.validateOwnedGems(game);
    // Single/batch sale UI copies raw quotes; Guild polish benefits do not
    // modify proceeds or establish a separate affiliation restriction.
    const hunters=new Set([...game.starter_cards,...game.recruited_cards].map(card=>String(card.inst_id)));
    const plan=planGemSale(payload,game.owned_gems??[],this.gemReferences,hunters,this.gemSellPrices,game.gold);
    if("error" in plan) return this.failure(2001,plan.error!);
    const before=game.owned_gems,beforeGold=game.gold;
    game.owned_gems=plan.next!;game.gold=plan.gold!;
    try{this.persist();}catch(error){game.owned_gems=before;game.gold=beforeGold;throw error;}
    // Native callback deletes its captured original request IDs. It consumes
    // absolute gold/item quantities, not a guessed returned Gem deletion list.
    return this.envelope({user:{gold:{cur:game.gold},item:[]}});
  }

  equipGems(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid)??this.gameFor(account);
    assertOwnedCardCompatibility(game);
    this.validateOwnedGems(game);
    const cards=[...game.starter_cards,...game.recruited_cards];
    if(!this.options.legacyCardIds&&(game.card_instance_namespace!==1||cards.some(card=>
      !Number.isSafeInteger(card.inst_id)||card.inst_id<=CARD_INSTANCE_BASE||card.inst_id>=CARD_INSTANCE_LIMIT)))
      return this.failure(2001,"Gem mounting requires production owned Hunter identities");
    const target=cards.find(card=>String(card.inst_id)===String(payload.target_inst_id));
    if(!target||!starterReference.some(ref=>ref.base.id===target.ref_id&&ref.base.is_source===0))
      return this.failure(2001,"Gem target ordinary reference is missing");
    const busy=new Set([...(game.active_battle?.state==="active"?game.active_battle.deck_inst_ids:[]),
      ...(game.arena.active?.deck_inst_ids??[]),...(game.search.active?.deck_inst_ids??[])]);
    // Confirmation accumulates raw OLD-level removal quotes, including swaps.
    // Guild TYPE2 belongs to polishing, not this cached disassembly total.
    const plan=planPaidGemMount(payload,cards,game.owned_gems??[],this.gemReferences,busy,this.gemDisassemblePrices,game.gold,
      {free_iap_qty:game.gacha_free_qty,iap_qty:game.gacha_iap_qty});
    if("error" in plan) return this.failure(2001,plan.error!);
    const before=game.owned_gems,beforeGold=game.gold,beforeFree=game.gacha_free_qty,beforePaid=game.gacha_iap_qty;
    if(plan.changed) {
      game.owned_gems=plan.next!;
      game.gold=plan.gold!;
      if(plan.manda){game.gacha_free_qty=plan.manda.free_iap_qty;game.gacha_iap_qty=plan.manda.iap_qty;}
      try{this.persist();}catch(error){game.owned_gems=before;game.gold=beforeGold;game.gacha_free_qty=beforeFree;game.gacha_iap_qty=beforePaid;throw error;}
    }
    // GDP remains the same explicit0 policy used by lobby; legacy game.gem is
    // not silently reinterpreted as a wallet or owned jewel count.
    return this.envelope({user:{gold:{cur:game.gold},gdp:{cur:0},iap_qty:game.gacha_iap_qty,
      free_iap_qty:game.gacha_free_qty,item:[]},gems:gemWireRows(plan.receipt!)});
  }

  private validateOwnedGems(game:LocalGameState) {
    if(game.owned_gems===undefined) return;
    parseGemInstances({result_code:1,ret_data:game.owned_gems},this.gemReferences,
      new Set([...game.starter_cards,...game.recruited_cards].map(card=>String(card.inst_id))),
      (id,slot)=>{const card=[...game.starter_cards,...game.recruited_cards].find(card=>String(card.inst_id)===id);
        return card?Number(card[`${["weapon","armor","accessory"][slot]}_rank`]):undefined;});
  }

  private gemProtectedCardIds(game:LocalGameState):number[] {
    this.validateOwnedGems(game);
    return (game.owned_gems??[]).map(row=>Number(row.target_inst_id)).filter(id=>id>0);
  }

  unavailableGemAction(payload: Record<string, unknown>, headers: Record<string, string>) {
    this.accountFor(payload, headers);
    return this.failure(2001, "Gem ownership/mutation is not reconstructed");
  }

  /**
   * `POST /shop/GachaPremium` - the recruitment pull.
   *
   * Before this handler the route fell through to the generic mock, whose
   * `ret_data` has no `card` key at all. `CSRSyncLottery::ReqGachaPremiumCB`
   * (Ghidra `0xf74fb0`) reads `ret_data["card"]`, finds `null`, and jumps to
   * `0xf654e0` **before** it ever builds the `vector<basic_json>` it hands to
   * `CSRPopUpGachaX10Result::ReqGachaPremiumCB` (`0xcd7518`) - so the popup
   * opened with nothing in it. That is exactly the measured symptom
   * (`analysis/research/in-game-stats.md` §5.3: 398 B response, gems unchanged,
   * no card).
   *
   * ## The contract, and where each key comes from
   *
   * Full derivation, with the disassembly, in
   * `analysis/research/gacha-premium-contract.md`.
   *
   * - `ret_data.cnt` - **[RECOVERED]** `ldr 0xf751dc`. Type-checked before use
   *   (`ldrb; subs #3; cmp #4; bhi 0xf653d8` then `strtod`), so it **must** be a
   *   JSON number. An object, an array or a null sends the callback down the
   *   reject branch.
   * - `ret_data.card` - **[RECOVERED]** `ldr 0xf75204`, used twice: iterated at
   *   0xf75290 into `CSRPlayData::ParseCardInst` + `CSRInventory::AddCard`, then
   *   handed to the app callback as `vector<basic_json>`.
   * - `ret_data.user.{iap_qty, free_iap_qty, gold.cur}` - **[RECOVERED]**
   *   `ldr 0xf750c6` / `0xf75112` / `0xf7515e`+`0xf75176`. All three are behind
   *   an explicit null test on `ret_data.user` (`cmp r0,#0; beq 0xf651dc`), and
   *   each read is individually type-guarded, so this minimal object is safe.
   * - `achievement`, `consumed_inst_list`, `point`, `mileage_action`,
   *   `before_point`, `after_point` - **deliberately omitted.** Every one is
   *   reached only after a null test, so an absent key is the safe form; and
   *   `achievement` additionally violates the standing `/mission/Complete`
   *   invariant (a present-but-empty `achievement` is worse than none).
   *
   * Each `card[]` element carries **[RECOVERED]** the `CSRCard::parse` instance
   * columns (`inst_id` `0x8680be`, `ref_id` `0x86810c`, `lock`, the gear/skin/skill
   * columns) **plus** the six keys `CSRPopUpGachaX10Result::RESULT::parse`
   * (`0xcd36a8`) reads and does NOT null-guard: `index_id`, `is_duplicate`,
   * `inst_id`, `reward.ref_id` (string), `reward.qty` (number). All six must be
   * present or `from_json` walks a `null` and throws `type_error.305`.
   *
   * `result_code` is **1 on every path**, including "not enough currency": a
   * non-1 code puts `CPVHTTPManager::Enqueue` into the 8x silent retry that
   * AGENTS.md §16.5 measured, so a refusal has to be expressed inside
   * `ret_data` instead.
   */
  gachaPremium(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    // Coupon LotteryShot uses this same route with an owned item instance.
    // Its reference/pool/debit contract is not yet reconstructed: never turn
    // that request into a paid Manda draw by silently ignoring item_inst_id.
    const couponInstance = payload.item_inst_id;
    const couponOnlyType = [3, "3", 4, "4", 7, "7", 8, "8"].some((type) => type === payload.gacha_type);
    if (couponOnlyType || (couponInstance !== undefined && couponInstance !== 0 && couponInstance !== "0")) {
      const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
      const planned = structuredClone(game);
      const matches = planned.items.filter(row=>String(row.inst_id)===String(couponInstance));
      const item = matches[0];
      const ticket:Record<string,{type:string;count:number;rank?:number}> = {
        GC2:{type:"1",count:1},GC8:{type:"4",count:1,rank:3},GC10:{type:"2",count:11},GC11:{type:"8",count:1,rank:4},
      };
      const quote = item && Object.hasOwn(ticket,item.ref_id) ? ticket[item.ref_id] : undefined;
      if (matches.length===1 && quote && String(payload.cnt)===String(quote.count) && String(payload.gacha_type)===quote.type &&
          !item.lock && Number.isInteger(item.qty) && item.qty>0 && item.qty<=0xffffffff) {
        let cards;
        try { cards=grantCouponHunters(planned,quote.count,quote.rank); }
        catch { return this.failure(2001,"Recruitment capacity reached"); }
        item.qty--;
        this.commitCampaignMutation(account,game,planned);
        return this.envelope({cnt:cards.length,card:cards.length===1?cards[0]:cards,
          consumed_inst_list:[{inst_id:wireItemInstance(item).inst_id,qty:1}],
          user:{iap_qty:game.gacha_iap_qty,free_iap_qty:game.gacha_free_qty,gold:{cur:game.gold}}});
      }
      return this.envelope({
        cnt: 0, card: null,
        user: { iap_qty: game.gacha_iap_qty, free_iap_qty: game.gacha_free_qty, gold: { cur: game.gold } },
        error_code: "GACHA_COUPON_UNRECONSTRUCTED", cost: 0, granted: 0,
      });
    }
    const game = this.gameFor(account);
    assertOwnedCardCompatibility(game);
    // Select a published recruit without replacing the old002 reference or
    // starter snapshot. The pool/prices remain deterministic local fixtures.
    const guided = game.opening_recruit !== undefined &&
      game.cleared_stage_ids.includes("n_01_03") &&
      !game.tutorial.some(row => row.type === 2 && row.step === 1 && row.is_cleared) &&
      String(payload.cnt) === "1" && String(payload.gacha_type) === "1" && String(payload.bonus_level) === "2";
    const recruitId = "032";
    if (guided && Number(game.opening_recruit) > 0) {
      const owned = game.recruited_cards.find(card => card.inst_id === game.opening_recruit && card.ref_id === "032");
      return this.envelope({cnt:owned ? 1 : 0,
        card:owned ? {...owned,index_id:0,is_duplicate:0,reward:{ref_id:"032",qty:1}} : null,
        user:{iap_qty:game.gacha_iap_qty, free_iap_qty:game.gacha_free_qty,gold:{cur:game.gold}},cost:0,granted:0});
    }
    const recruitReference = starterReference.find((card) => card.base.id === recruitId && card.base.is_main === 0);
    // Only standard native single1/bundle11 counts/prices are reconstructed.
    const requested = Number(payload.cnt ?? DEFAULT_GACHA_DRAWS);
    const price = guided ? 30 : gachaCost(requested);
    // A client already on the ordinary map can omit the 2/0 request. In that
    // flow settle the displayed first-visit gift and its fee in one write.
    const guideGift = guided && game.opening_recruit === -1 ? 30 : 0;
    const cost = price ?? 0;
    const draws = price !== null && (!guided || recruitReference) ? requested : 0;
    const affordable = draws > 0 && cost <= game.gacha_iap_qty + game.gacha_free_qty + guideGift;
    const granted = affordable ? draws : 0;
    const nextCardId = Math.max(game.next_card_inst_id,
      ...[...game.starter_cards, ...game.recruited_cards].map((entry) => entry.inst_id + 1));
    const endCardId = nextCardId + granted;
    if (granted > 0 && (!Number.isSafeInteger(nextCardId) || nextCardId < 1 ||
      !Number.isSafeInteger(endCardId) || endCardId > CARD_INSTANCE_LIMIT)) return this.envelope({
        cnt: 0, card: null,
        user: { iap_qty: game.gacha_iap_qty, free_iap_qty: game.gacha_free_qty, gold: { cur: game.gold } },
        error_code: "GACHA_INSTANCE_CAPACITY", cost: 0, granted: 0,
      });
    if(granted>0&&game.starter_cards.length+game.recruited_cards.length+granted>hunterCapacity(game))return this.envelope({
      cnt:0,card:null,user:{iap_qty:game.gacha_iap_qty,free_iap_qty:game.gacha_free_qty,gold:{cur:game.gold}},error_code:"GACHA_DORM_FULL",cost:0,granted:0});
    let regdate=0;
    if(granted>0)try{regdate=hunterRegistrationTime(Date.now());}catch{return this.failure(2001,"Hunter registration clock unavailable");}
    const before={gacha_free_qty:game.gacha_free_qty,gacha_iap_qty:game.gacha_iap_qty,next_card_inst_id:game.next_card_inst_id,
      book:game.card_book,count:game.recruited_cards.length,openingRecruit:game.opening_recruit};
    const rolls = granted && !guided ? rollPaidRecruitment(granted, game.economy_counters?.pity ?? 0,
      () => crypto.randomInt(0x100000000) / 0x100000000) : undefined;
    const instances = Array.from({length:granted}, (_,index) => {
      const id = rolls?.draws[index].refId ?? recruitId;
      return {...cardInstance(nextCardId + index,id,referenceRecruitRank(id)),regdate};
    });
    const previousCounters = game.economy_counters;
    if (granted) {
      if (rolls) game.economy_counters = {...previousCounters,pity:rolls.pity};
      const freeSpent = Math.min(cost,game.gacha_free_qty + guideGift);
      game.gacha_free_qty += guideGift - freeSpent;
      game.gacha_iap_qty -= cost - freeSpent;
      game.next_card_inst_id = nextCardId;
    }
    const previousRefs = new Set(game.card_book.map((card) => card.ref_id));
    const card = instances.map((instance, index) => {
      const instId = instance.inst_id;
      const duplicate = previousRefs.has(instance.ref_id);
      previousRefs.add(instance.ref_id);
      return {
        ...instance,
        // [RECOVERED] RESULT::parse (0xcd36a8): index_id / is_duplicate /
        // inst_id are read with strtod (numbers), reward.ref_id with
        // from_json<std::string>, reward.qty with strtod.
        index_id: index,
        // Local owned-reference projection, including earlier draws this call.
        is_duplicate: duplicate ? 1 : 0,
        inst_id: instId,
        reward: { ref_id: instance.ref_id, qty: 1 },
      };
    });
    if (granted > 0) {
      if (guided) game.opening_recruit = instances[0].inst_id;
      game.recruited_cards.push(...instances);
      game.card_book = mergeCardBook(game.card_book, instances);
      game.next_card_inst_id += granted;
      try{this.persist();}catch(error){
        game.gacha_free_qty=before.gacha_free_qty;game.gacha_iap_qty=before.gacha_iap_qty;game.next_card_inst_id=before.next_card_inst_id;
        if (guided) game.opening_recruit = before.openingRecruit;
        if (previousCounters === undefined) delete game.economy_counters; else game.economy_counters = previousCounters;
        game.recruited_cards.splice(before.count);game.card_book=before.book;throw error;
      }
    }

    return this.envelope({
      cnt: card.length,
      // ReqGachaPremiumCB branches on cnt: single parses WHOLE card JSON;
      // multi iterates an array; zero must be null to skip the single parser.
      card: card.length === 0 ? null : card.length === 1 ? card[0] : card,
      user: {
        iap_qty: game.gacha_iap_qty,
        free_iap_qty: game.gacha_free_qty,
        gold: { cur: game.gold },
      },
      // Not read by the client: a purely local breadcrumb so a tester reading
      // the wire can tell a refusal from a success without counting the array.
      ...(affordable ? {} : { error_code: price === null ? "GACHA_COUNT_UNRECONSTRUCTED"
        : !recruitReference ? "GACHA_REFERENCE_UNKNOWN" : "GACHA_FUND_SHORT", cost, granted: 0 }),
    });
  }

  marketAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    if (route === "/reference/GetShop") return this.envelope(marketReference());
    const account = this.accountFor(payload, headers);
    const game = this.gameFor(account);
    const now = Date.now();
    const stock = marketStock(game, now).list;
    if (route === "/lobby/GetShopInst") return this.envelope({list:stock});
    if (route === "/shop/Refresh") {
      const shop = stock.find(row => row.shop_id === payload.shop_id);
      return shop ? this.envelope(shop) : undefined;
    }
    const planned = structuredClone(game);
    let receipt;
    try { receipt = transactMarket(route,payload,planned,now); }
    catch { return this.failure(2001,"Market transaction unavailable"); }
    if (!receipt) return undefined;
    this.commitCampaignMutation(account,game,planned);
    return this.envelope(receipt);
  }

  pieceExchange(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    assertOwnedCardCompatibility(game);
    const result = exchangeHunterTraces(payload, game, () => this.persist());
    return "error" in result ? this.failure(result.code ?? 2001, result.error) : this.envelope(result.data);
  }

  weeklyArenaRewards(payload:Record<string,unknown>={},headers:Record<string,string>={}) {
    let serverId=this.selectedServer;
    // GetBattle is a public reference and may arrive before account binding.
    try { serverId=this.resolveAccount(payload,headers).serverId; } catch {}
    return arenaWeeklyPreview([...this.gameByPvid].filter(([id])=>this.accountsByPvid.get(id)?.serverId===serverId)
      .map(([,game])=>game),Date.now());
  }

  arenaAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    if(route==="/arena/GetMyRank")return this.arenaRankingAction(route,payload,headers);
    if (route === "/arena/RefreshRival") {
      this.resolveAccount(payload, headers);
      return this.failure(2001, "No Fight Club rival refresh is available");
    }
    const account = this.accountFor(payload, headers);
    let rank=1;
    if(route==="/arena/Enter")try{rank=this.localArenaRank(account);}catch(error){return this.failure(2001,error instanceof Error?error.message:"Local Arena rank is unavailable");}
    // BattleStart stages resource recovery itself. The other Arena replies
    // do not synchronize AP or BP.
    const game = this.gameByPvid.get(account.pvid);
    if (!game) return this.failure(2001, "Fight Club requires a saved game");
    const now=Date.now(),season=this.arenaSeasonNo(account);
    const peers=[...this.gameByPvid].filter(([id])=>this.accountsByPvid.get(id)?.serverId===account.serverId)
      .map(([pvid,game])=>({pvid,game}));
    const quote = route==="/arena/Enter" || route==="/arena/WeeklyReward" ? weeklyArenaQuote(account.pvid,peers,now,season) : undefined;
    if (route==="/arena/WeeklyReward") {
      if(!quote)return this.failure(2001,"No unclaimed weekly result");
      const planned=structuredClone(game);
      planned.honor+=quote.honor;planned.gacha_free_qty+=quote.freeManda;
      if(Math.max(planned.honor,planned.gacha_free_qty)>0xffffffff)return this.failure(2001,"Weekly reward exceeds wallet capacity");
      (planned.economy_counters??={})[quote.claimKey]=1;
      this.commitCampaignMutation(account,game,planned);
      return this.envelope({user:{reward:{...quote.metadata,exp:{prev:0,cur:0},gold:{prev:0,cur:0},
        honor:{prev:planned.honor-quote.honor,cur:planned.honor},free_iap:{prev:planned.gacha_free_qty-quote.freeManda,cur:planned.gacha_free_qty}}}});
    }
    let rivals: ArenaOpponent[]=[];
    const activeOpponent=game.arena.active?.opponent;
    if(route==="/arena/FindRival" && activeOpponent) rivals=[activeOpponent];
    else if((route==="/arena/BattleStart" && !activeOpponent) ||
        (route==="/arena/FindRival" && game.arena.active?.target_pvid!==ARENA_RIVAL_PVID)) {
      const refs=new Set(starterReference.map(row=>row.base.id));
      for(const peer of peers) {
        if(peer.pvid===account.pvid || peer.pvid===ARENA_RIVAL_PVID ||
            (game.arena.active && peer.pvid!==game.arena.active.target_pvid) ||
            (route==="/arena/BattleStart" && peer.pvid!==Number(payload.target_pvid)))continue;
        const details=this.accountsByPvid.get(peer.pvid)!;
        if(Object.hasOwn(account.socialBlocks??{},String(peer.pvid)) || Object.hasOwn(details.socialBlocks??{},String(account.pvid)))continue;
        const mirrorBase=arenaPeerMirrorBase(peer.pvid);
        if(mirrorBase===undefined)continue;
        try {
          const ids=new Set<number|string>([...game.starter_cards,...game.recruited_cards,
            ...peer.game.starter_cards,...peer.game.recruited_cards].map(card=>card.inst_id));
          for(const owner of [game,peer.game])for(const gem of owner.owned_gems??[])ids.add(String(gem.inst_id));
          const rival=ownedDefenseRival({pvid:peer.pvid,nickname:details.nickname,profile_status:this.profileStatus(peer.pvid),arenaComments:details.arenaComments},
            peer.game,refs,ids,this.gemReferences,mirrorBase);
          rival.battle.season_no=season;
          rivals.push(rival);
        } catch { continue; }
      }
    }
    if(route==="/arena/FindRival" && rivals.length>1) {
      // ParseFindRival overwrites one target as it traverses the array.
      rivals.sort((a,b)=>a.battle.pvid-b.battle.pvid);
      rivals=[rivals[(game.arena.win+game.arena.lose)%rivals.length]];
    }
    if(!rivals.length)rivals.push(arenaRival(season));
    const planned=structuredClone(game);
    let changed=false;
    const result=arenaRequest(route,payload,account.pvid,planned,()=>{changed=true;},account.arenaComments,rank,season,rivals,now);
    if("error" in result)return this.failure(2001,result.error);
    const reply=result.data as any;
    if(route==="/arena/Enter")reply.user.is_weekly_reward=Number(Boolean(quote));
    if(route==="/arena/BattleComplete" && game.arena.active && !planned.arena.active && game.arena.active.target_pvid!==ARENA_RIVAL_PVID) {
      recordRankedMatch(planned,game.arena.active.target_pvid,now,season);
    }
    if(changed)this.commitCampaignMutation(account,game,planned);
    return this.envelope(reply);
  }

  private arenaSeasonNo(actor: Account): number {
    const previous = this.previousArenaStandings;
    return previous?.serverId === actor.serverId ? previous.seasonNo + 1 : 1;
  }

  private localArenaStandingRows(actor:Account) {
    if(!this.gameByPvid.has(actor.pvid))throw new TypeError("Local Arena owned snapshot is unavailable");
    const rows=[...this.accountsByPvid.values()].flatMap(peer=>{
      if(peer.serverId!==actor.serverId)return [];
      const game=this.gameByPvid.get(peer.pvid);if(!game)return [];
      // Existing Fight Club configuration/results are LOCAL participation
      // evidence; the requester is always included. No new enrolment is stored.
      if(peer.pvid!==actor.pvid&&!game.arena.win&&!game.arena.lose&&!game.arena.active&&
        !game.decks.some(deck=>deck.type===4||deck.type===5))return [];
      return [{pvid:peer.pvid,rating_point:game.arena.rating_point,win:game.arena.win,lose:game.arena.lose}];
    });
    return localArenaStandings(rows);
  }

  private localArenaRank(actor:Account) {
    const rank=this.localArenaStandingRows(actor).find(row=>row.pvid===actor.pvid)?.rank;
    if(rank===undefined)throw new TypeError("Local Arena requester has no standing");return rank;
  }

  private localArenaGlobalRows(actor:Account,payload:Record<string,unknown>) {
    const standings=this.localArenaStandingRows(actor),visible=new Set(standings.flatMap(row=>{
      const peer=this.accountsByPvid.get(row.pvid);
      return peer&&(row.pvid===actor.pvid||!Object.hasOwn(actor.socialBlocks??{},String(row.pvid))&&
        !Object.hasOwn(peer.socialBlocks??{},String(actor.pvid)))?[row.pvid]:[];
    }));
    const selected=globalArenaPage(standings,visible,payload),own=this.gameByPvid.get(actor.pvid)!;
    const refs=new Set(starterReference.map(row=>row.base.id));
    return selected.map(row=>{
      const peer=this.accountsByPvid.get(row.pvid),game=this.gameByPvid.get(row.pvid);
      if(!peer||!game||peer.serverId!==actor.serverId)throw new TypeError("Global ranking owned profile is unavailable");
      // Reuse the complete native Defender projection, without initializing a
      // defense deck, entering Arena, regenerating energy or admitting combat.
      assertOwnedCardCompatibility(own);assertOwnedCardCompatibility(game);
      this.validateOwnedGems(own);this.validateOwnedGems(game);
      const occupied=new Set<number|string>([...own.starter_cards,...own.recruited_cards,...game.starter_cards,...game.recruited_cards].map(card=>card.inst_id));
      for(const owner of [own,game])for(const gem of owner.owned_gems??[])occupied.add(String(gem.inst_id));
      const rival=ownedDefenseRival({pvid:peer.pvid,nickname:peer.nickname,profile_status:this.profileStatus(peer.pvid),arenaComments:peer.arenaComments},game,refs,occupied,this.gemReferences);
      rival.battle.rank=row.rank;
      rival.battle.season_no=this.arenaSeasonNo(actor);
      return rival;
    });
  }

  arenaRankingAction(route:string,payload:Record<string,unknown>,headers:Record<string,string>) {
    if (route === "/arena/PrevSeasonRanking") {
      const actor = this.resolveAccount(payload, headers);
      const snapshot = this.previousArenaStandings;
      if (snapshot?.serverId !== actor.serverId) return this.envelope([]);
      // The client derives rank from array position, so preserve the entire
      // supplied ordering or withhold it if any row is outside visibility.
      const visible = snapshot.rows.every(({ pvid }) => {
        const peer = this.accountsByPvid.get(pvid);
        return peer?.serverId === actor.serverId &&
          !Object.hasOwn(actor.socialBlocks ?? {}, String(pvid)) &&
          !Object.hasOwn(peer.socialBlocks ?? {}, String(actor.pvid));
      });
      return this.envelope(visible ? snapshot.rows.map(row => ({ ...row })) : []);
    }
    const actor=this.accountFor(payload,headers);
    try {
      if(route==="/arena/GetGlobalRankList")return this.envelope({season_no:this.arenaSeasonNo(actor),list:this.localArenaGlobalRows(actor,payload)});
      const rows=this.localArenaStandingRows(actor);
      if(route==="/arena/GetMyRank")return this.envelope({rank:rows.find(row=>row.pvid===actor.pvid)!.rank});
      if(route!=="/arena/GetFriendRankList")return this.failure(2001,"Unknown Arena ranking operation");
      const friends=new Set((this.socialFriends?.relations??[]).flatMap(relation=>{
        if(relation.state!=="accepted")return [];
        const peer=relation.from_pvid===actor.pvid?relation.to_pvid:relation.to_pvid===actor.pvid?relation.from_pvid:undefined;
        return peer!==undefined&&this.localSocialProfile(actor.pvid,peer)?[peer]:[];
      }));
      return this.envelope(friendArenaRanking(rows,actor.pvid,friends));
    }catch(error){return this.failure(2001,error instanceof Error?error.message:"Local Arena standings are unavailable");}
  }

  arenaCommentAction(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers),game=this.gameByPvid.get(account.pvid);
    if(!game)return this.failure(2001,"Arena profile snapshot is unavailable");
    let plan,battle;
    try {
      plan=planArenaComments(account.arenaComments,payload.comment_info);
      battle=arenaProfile(account.pvid,game.arena,plan.next,this.localArenaRank(account),this.arenaSeasonNo(account));
      for(const key of ["rank","season_no","weekly_no","league_level","rating_point","league_win","win","lose"] as const)
        if(!Number.isInteger(battle[key])||battle[key]<0||battle[key]>0xffff_ffff)throw new TypeError("Arena profile counter exceeds native uint32");
    }catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid Arena comment");}
    if(plan.changed) {
      const before=account.arenaComments;account.arenaComments=plan.next;
      try{this.persist();}catch(error){if(before===undefined)delete account.arenaComments;else account.arenaComments=before;throw error;}
    }
    return this.envelope({user:{battle}});
  }

  searchReference(payload: Record<string, unknown>, headers: Record<string, string>) {
    // Keep anonymous catalogue reads side-effect free. A returning guest that
    // already paid for a Search needs its original stage until that attempt ends.
    const authenticated = payload.otp || payload.token || payload.vs_token || payload.vsToken || this.sessionPvid(headers);
    const active = authenticated ? this.gameByPvid.get(this.resolveAccount(payload, headers).pvid)?.search.active : null;
    return this.envelope(hunterSearchReference(active));
  }

  searchAction(route: string, payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    // Search consumes its own capsule currency. Its idle reads and receipts
    // do not refresh AP/BP clocks or emit energy updates.
    const game = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    if (route === "/abyss/GetHelperList") return this.envelope(usedSearchHelpers(game));
    // Plan against detached state: validation and save errors must not consume
    // capsules/helpers, spend Manda, advance logs or publish an earned reward.
    const planned = structuredClone(game);
    let changed = false;
    const markChanged = () => { changed = true; };
    const result = route === "/explore/Entrust"
      ? planSearchDispatch(payload, planned, () => expeditionPartyStrength(planned, this.gemReferences,
          this.gemCombinations, this.configuredOvercomePolicy), markChanged)
      : searchBattleRequest(route, payload, planned, markChanged);
    if ("error" in result) return this.failure(2001, result.error);
    if (changed) {
      // The synchronous writer sees the complete planned transaction, while
      // every live object stays untouched until durable replacement succeeds.
      this.gameByPvid.set(account.pvid, planned);
      try { this.persist(); } finally { this.gameByPvid.set(account.pvid, game); }
      // Preserve existing item/array identities on successful publication too:
      // callers may retain a capsule row while the Search action debits it.
      const publish = (before: any, after: any): any => {
        if (Array.isArray(before) && Array.isArray(after)) {
          for (let index = 0; index < after.length; index++) before[index] = publish(before[index], after[index]);
          before.length = after.length;
          return before;
        }
        if (before && after && typeof before === "object" && typeof after === "object" &&
            !Array.isArray(before) && !Array.isArray(after)) {
          for (const key of Object.keys(before)) if (!Object.hasOwn(after, key)) delete before[key];
          for (const [key, value] of Object.entries(after)) before[key] = publish(before[key], value);
          return before;
        }
        return after;
      };
      publish(game.search, planned.search);
      publish(game.items, planned.items);
      game.next_item_inst_id = planned.next_item_inst_id;
      game.gacha_free_qty = planned.gacha_free_qty;
      game.gacha_iap_qty = planned.gacha_iap_qty;
    }
    return this.envelope(result.data);
  }

  /** Commit the complete campaign candidate once; failed writes leave the
   * original game/quest object graph untouched. Lazy gameFor/quest admission
   * remains the existing preceding boundary, not a new campaign reward. */
  private commitCampaignMutation(account: Account, liveGame: LocalGameState,
      planned: LocalGameState, nextQuest?: LocalQuestJournal) {
    const priorQuest = this.quests.get(account.pvid);
    this.gameByPvid.set(account.pvid, planned);
    if (nextQuest !== undefined) this.quests.set(account.pvid, nextQuest);
    try { this.persist(); }
    finally {
      this.gameByPvid.set(account.pvid, liveGame);
      if (priorQuest === undefined) this.quests.delete(account.pvid);
      else this.quests.set(account.pvid, priorQuest);
    }
    // Preserve retained successful capsule/card/mission/array identities too.
    const publish = (before: any, after: any): any => {
      if (Array.isArray(before) && Array.isArray(after)) {
        for (let index = 0; index < after.length; index++) before[index] = publish(before[index], after[index]);
        before.length = after.length;
        return before;
      }
      if (before && after && typeof before === "object" && typeof after === "object" &&
          !Array.isArray(before) && !Array.isArray(after)) {
        for (const key of Object.keys(before)) if (!Object.hasOwn(after, key)) delete before[key];
        for (const [key, value] of Object.entries(after)) before[key] = publish(before[key], value);
        return before;
      }
      return after;
    };
    publish(liveGame, planned);
    if (nextQuest !== undefined) this.quests.set(account.pvid, nextQuest);
  }

  startMission(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers), liveGame = this.gameFor(account);
    const planned = structuredClone(liveGame);
    let changed = false;
    const response = this.startMissionWithGame(payload, account, planned, () => { changed = true; });
    if (changed) this.commitCampaignMutation(account, liveGame, planned);
    return response;
  }

  private startMissionWithGame(payload: Record<string, unknown>, account: Account,
      game: LocalGameState, persist: () => void) {
    const requestedStageId = String(payload.stage_id ?? payload.stage ?? payload.id ?? "");
    if (game.arena.active) return this.failure(2001, "a Fight Club battle is active");
    if (game.search.active) return this.failure(2001, "a Search battle is active");
    // The instrumented client currently sends an empty stage_id after the
    // reconstructed stage-map tap. Keep the local lifecycle deterministic
    // while the native request seam is still being repaired.
    const stageId = requestedStageId || "n_01_01";
    const stage = starterStages.stage.find(row => row.id === stageId);
    if (!stage && !(this.options.legacyCardIds && LEGACY_PAD_NODE_IDS.includes(stageId)))
      return this.envelope({ accepted: false, stage_id: stageId, error_code: "UNKNOWN_STAGE" }, { result_code: 2001, code: 2001 });
    const campaignIndex = campaignStageIds.indexOf(stageId);
    if (campaignIndex >= RECOVERED_CAMPAIGN_STAGE_IDS.length && !earnedStageOrders(game, stageId).length) {
      const previous = campaignStageIds[campaignIndex - 1];
      if (!previous || !earnedStageOrders(game, previous).length) return this.failure(2001, "Clear the preceding Expedition first");
    }
    if (game.card_instance_namespace === 1) {
      const playable = new Set(starterReference.filter(row => row.base.is_source === 0).map(row => row.id));
      const ownedIds = new Set([...game.starter_cards, ...game.recruited_cards]
        .filter(card => playable.has(card.ref_id)).map(card => card.inst_id));
      const provided = [1, 2, 3, 4].map((slot) => Number(payload[`deck_inst_id_${slot}`] ?? 0));
      if (provided.some((id) => !Number.isSafeInteger(id) || id < 0 || (id !== 0 && !ownedIds.has(id))))
        return this.envelope({ accepted: false, stage_id: stageId, error_code: "DECK_NOT_OWNED" }, { result_code: 2001, code: 2001 });
    }
    const existingBattle = game.active_battle;
    const now = Date.now();
    const windowMs = missionStartIdempotencyMs();
    // Replay the existing battle only if it is BOTH for THIS stage AND recent
    // enough to plausibly be the same attempt.
    //
    // History, both stages of the bug this replaced:
    //  1. The original guard had no age test at all. Because `/mission/Complete`
    //     is never reached in a device run (the client dies in the battle
    //     scene first), an `active_battle` persisted by one early run stayed
    //     `active` forever, and every later start of the same stage replayed
    //     it. `/mission/Start` therefore answered `idempotent: true` with one
    //     battle_id for six consecutive device reports (report-010 through
    //     report-015), so every comparison in that stretch was measured
    //     against a stale, replayed response rather than a fresh one.
    //  2. An earlier revision rejected instead of replaying any active battle
    //     for a DIFFERENT stage. A stored battle with an empty stage_id - a
    //     leftover from runs where the client could not resolve a node and
    //     sent `stage_id: ""` - took that branch on every later request, so
    //     the battle could never start at all.
    //
    // So: a fresh attempt minutes later is a new battle (new battle_id, one
    // AP charged, the stale battle discarded - abandoned attempts are not
    // refunded without a matching loss completion), while a
    // duplicate tap or a transport retry within the window replays the same
    // battle and does not charge AP twice.
    if (existingBattle?.state === "active" && existingBattle.stage_id === stageId &&
        battleIsWithinWindow(existingBattle, windowMs, now)) {
      return this.envelope({
        accepted: true,
        idempotent: true,
        stage_id: stageId,
        battle_id: existingBattle.battle_id,
        ap: game.ap,
        battle: existingBattle,
      });
    }
    // Native StageConfirm callback e8e670 gates admission ONLY on result_code.
    // accepted:false with code1 still writes MissionAutoPlayResult and enters scene4.
    // Failure2001 is local policy; Complete retains its distinct success-code refusals.
    const terms = snowfieldBattleTerms(stageId);
    const fuel = stage?.ap_cost ?? 1;
    if (game.ap < fuel) return this.envelope({ accepted: false, stage_id: stageId, error_code: "AP_EMPTY" }, { result_code: 2001, code: 2001 });
    const apRefundCap = Math.max(game.max_ap, game.ap);
    if (game.ap >= game.max_ap) game.ap_updated_at = now;
    game.ap -= fuel;
    game.active_stage_id = stageId;
    // Random suffix as well as the timestamp: two fresh starts for one account
    // can land in the same millisecond (a fast test, or a client that retries
    // after the window has already elapsed), and the timestamp alone would
    // then hand out a duplicate battle_id.
    const battleId = `local-${account.pvid}-${now}-${crypto.randomBytes(4).toString("hex")}`;
    const deckInstIds = [1, 2, 3, 4]
      .map((slot) => Number(payload[`deck_inst_id_${slot}`] ?? 0))
      .filter((id) => Number.isSafeInteger(id) && id > 0);
    game.active_battle = {
      battle_id: battleId,
      stage_id: stageId,
      state: "active",
      started_at: now,
      completed_at: 0,
      deck_inst_ids: deckInstIds.length > 0 ? deckInstIds :
        (game.decks.find((deck) => deck.type === 1)?.list.slice(0, 4).filter((id) => id > 0) ?? [game.leader_inst_id]),
      enemy_count: starterStageMonstersByStageId[stageId]?.wave_list.reduce((sum, wave) => sum + wave.length, 0) ?? 1,
      result: 0,
      stars: 0,
      ap_spent: fuel,
      ...(terms ? {win_rewards: {card_exp: terms.cardExp, replay_gold: terms.replayGold, team_exp: terms.teamExp,
        ...(openingProgressionEnabled ? {level_terms:expeditionLevelTerms()} : {}),
        ...(stageId === "n_01_05" && starterStageMonstersByStageId[stageId]?.show_thumbnail.includes("017") ? {lapis:true as const} : {})}} : {}),
      ap_refund_cap: apRefundCap,
    };
    const missionId = `local-${stageId}`;
    const mission = game.missions.find((item) => item.id === missionId);
    if (mission) {
      mission.state = 1;
      mission.reward_gold = campaignFirstClearGold(stageId);
      mission.progress = Math.min(mission.progress, mission.target);
    } else {
      game.missions.push({ id: missionId, stage_id: stageId, state: 1, progress: 0, target: 1, reward_gold: campaignFirstClearGold(stageId) });
    }
    persist();
    return this.envelope({
      accepted: true,
      stage_id: stageId,
      battle_id: battleId,
      ap: game.ap,
      battle: game.active_battle,
      mission_id: missionId,
    });
  }

  /** Diagnostic-only immutable projection; no gameFor/refresh/lazy creation. */
  campaignTraceContext(payload: Record<string, unknown>, headers: Record<string, string>): CampaignTraceContext {
    const account = this.resolveAccount(payload, headers);
    const game = this.gameByPvid.get(account.pvid);
    const battle = game?.active_battle;
    return { pvid: account.pvid, areaClaimCount: game?.claimed_area_rewards.length ?? 0,
      reservation: battle ? { battle_id: battle.battle_id, stage_id: battle.stage_id, state: battle.state,
        deck_inst_ids: [...battle.deck_inst_ids] } : undefined };
  }

  /**
   * `/mission/Complete` - shaped from `CSRSyncMStage::ReqCompleteCB` (0xb426ac).
   *
   * **[RECOVERED]** envelope: `result_code` MUST be 1 for every outcome, including
   * a defeat. `native-mission-complete.txt:1133-1151` is
   *
   *   if (CPVHTTPResponse::GetResultCode() != 1) {
   *       if (CSRSceneMgr::VertifyResultCode(code) != 0) goto fail;
   *       if (CPVHTTPRequest::GetRetryCnt() > 8) { invoke cb(code); return; }
   *       re-issue the request; return;
   *   }
   *
   * so any other code makes the client retry SILENTLY eight times and then invoke
   * the completion callback with a failure, parsing nothing. `CSRMStage::OnFinish`
   * (0xb35ce4) has a dedicated LOSE branch (lambda `$_5`, `local_34 = '\0'`) that
   * calls the same `RequestComplete`, so a loss arrives here too
   * (analysis/research/battle-completion.md §3.4, §5.2). `envelope()` is therefore
   * used unconditionally here and never `failure()`; a loss is expressed by the
   * payload (`achieve: []`, `user.gold.prev == user.gold.cur`), never by the code.
   *
   * **[RECOVERED]** `stage_id` is converted with an UNGUARDED `from_json<string_t>`
   * (L1332-1338), so it must be present as a string. It is the key every
   * progression write is made against: `GetStageAchieveCnt`, `SetStageAchieve`,
   * `IsMainStreamPopup` and the `star_action` marker.
   *
   * **[RECOVERED]** `achieve` is an ARRAY of `{order:int}` (L1808-1897); each entry
   * becomes `SetStageAchieve(stage_id, order)` plus a local `bool[order] = 1`
   * (L1873). It is the ONLY progression write in the callback - no `SetStageID`
   * exists here, the current-stage pointer comes from `/lobby/GetMissionInst`.
   *
   * **[RECOVERED]** `card` is an OBJECT keyed by `to_string(<uint64 card serial>)`
   * (L1909/L1921) with `{prev,cur}` values feeding `CSRInventory::SetCardExp`;
   * `item` is an ARRAY of `{inst_id, added, ref_id}` feeding
   * `CSRInventory::AddItem` (L2249-2415).
   *
   * `detect` and `achievement` are OMITTED, and that omission is load-bearing:
   * every optional-key guard in this callback is an IS-NULL test, not an
   * emptiness test (see the `isNullish` note in `tests/mission-complete.ts`).
   *   - a present `detect` (`{}` included) skips the `user.ap`/`user.bp` resync
   *     entirely (L2603-2817), so the AP spent at `/mission/Start` would never
   *     come back;
   *   - a present `achievement` (`[]` included) calls
   *     `CSRAchieve::ParseAchievementsElement` (0x8481c4), an independent
   *     achievement parser, not a daily-quest refresh request builder.
   *
   * **[FIXTURE]** economy: 10 gold and 30 exp for a first clear, and a 3-star
   * clear (safe indices0..2). None of these numbers is recovered; the star *mechanism*
   * is recovered, the star *count* is a guess. `order` is deliberately clamped to
   * the recovered0..2 flag range because the client writes `bool[order] = 1` on its own
   * stack, so a large value would be an out-of-bounds write rather than just wrong
   * data. user.exp.level follows the native getter's threshold count; the
   * result level-up flag can now reflect an actual published threshold crossing.
   */
  completeMission(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers), liveGame = this.gameByPvid.get(account.pvid) ?? this.gameFor(account);
    const priorQuest = this.quests.get(account.pvid), planned = structuredClone(liveGame);
    let changed = false, nextQuest = priorQuest;
    const response = this.completeMissionWithGame(payload, planned, account.pvid, priorQuest,
      () => { changed = true; }, journal => { nextQuest = journal; });
    if (changed) this.commitCampaignMutation(account, liveGame, planned, nextQuest);
    return response;
  }

  private completeMissionWithGame(payload: Record<string, unknown>, game: LocalGameState, pvid: number,
      priorQuest: LocalQuestJournal | undefined, persist: () => void,
      captureQuest: (journal: LocalQuestJournal) => void) {
    const requestedStageId = String(payload.stage_id ?? payload.stage ?? game.active_stage_id ?? "");
    const stageId = requestedStageId.length > 1 ? requestedStageId : (game.active_stage_id || "n_01_01");
    const battleId = String(payload.battle_id ?? game.active_battle?.battle_id ?? "");
    // A rejected completion is still answered 1 - see the envelope note above.
    // Native requests have no battle_id; their identity falls back to the
    // server snapshot. Still reject a late completion for another stage.
    const active = game.active_battle?.state === "active" ? game.active_battle : null;
    const wrongStage = active && active.stage_id !== stageId;
    if (!active || wrongStage || (battleId && battleId !== active.battle_id)) {
      return this.envelope({
        ...(priorQuest?localQuestProgress(priorQuest):{dailyquest_min_stage:"",daily_quest:[],linear_quest:[]}),
        clear: playInfoClearFlag(payload.play_info),
        accepted: false, stage_id: stageId, battle_id: battleId,
        error_code: wrongStage ? "ACTIVE_STAGE_MISMATCH" : "BATTLE_NOT_FOUND",
        achieve: [], item: [], card: {}, consumed_inst_list: [],
        user: { gold: { prev: game.gold, cur: game.gold }, exp: { prev: game.exp, cur: game.exp,
          level: { prev: teamLevel(game.exp), cur: teamLevel(game.exp) }, max_ap: { prev: game.max_ap, cur: game.max_ap } },
          max_ap: { prev: game.max_ap, cur: game.max_ap }, ap: { prev: game.ap, cur: game.ap },
          ap_charge_time: resourceChargeTime(game, "ap"), bp: { prev: game.bp, cur: game.bp },
          bp_charge_time: resourceChargeTime(game, "bp") },
        max_ap: { prev: game.max_ap, cur: game.max_ap }, level: { prev: teamLevel(game.exp), cur: teamLevel(game.exp) },
        reward: { gold: 0, items: [] }, gold: game.gold, ap: game.ap, exp: game.exp,
        stars: 0, win: 0, result: 0, mission: null,
      });
    }
    // **[RECOVERED]** `play_info` is one of the 8 form fields of `RequestComplete`
    // (0xb3aba8) and carries a JSON STRING of `CSRGameBase::MISSIONPLAY_INFO`.
    // `clear` (struct +0x28) is the client's own win byte: `CSRMStage::OnFinish`
    // stores `param_1` into it, and `param_1` is `left.remain != 0`
    // (battle-completion.md §3.3). It is the first real combat telemetry the
    // replica receives.
    const now = Date.now();
    regenerateResources(game, now);
    const cleared = playInfoClearFlag(payload.play_info) === 1;
    // Original final HELP_DATA CONTENTS2_3: defeat/forfeit consumes no fuel.
    // Refund only the charge recorded by this matching active attempt. Removing
    // active_battle below makes repeated Complete incapable of refunding twice.
    // Legacy saves without a known charge receive no inferred credit.
    const apBeforeCompletion = game.ap;
    if (!cleared && active && (active.ap_spent ?? 0) > 0) {
      game.ap = Math.min(Math.max(game.max_ap, game.ap, active.ap_refund_cap ?? 0), game.ap + active.ap_spent!);
      if (game.ap >= game.max_ap) game.ap_updated_at = now;
    }
    // Recovered map of absolute EXP pairs, not nested card records. Local
    // policy grants advertised character_exp on each new matching battle win.
    // Bind to snapshotted participants, never an edited lobby formation.
    const cardExp: Record<string, { prev: number; cur: number }> = {};
    // Older attempts started with the previous fixture quote of 10 XP for known stages.
    const hunterReward = active.win_rewards?.card_exp ?? (starterStages.stage.some(stage => stage.id === stageId) ? 10 : 0);
    if (cleared && active && Number.isSafeInteger(hunterReward) && hunterReward > 0) {
      const owned = [...game.starter_cards, ...game.recruited_cards];
      for (const id of [...new Set(active.deck_inst_ids.filter((id) => id > 0))].slice(0, 4)) {
        const card = owned.find((entry) => entry.inst_id === id);
        if (!card || Number(card.awk_step) !== 0) continue;
        const curve = trainingCurve(card);
        if (!curve) continue; // unknown curves stay untouched
        const previous = Number(card.exp);
        const current = Math.max(previous, Math.min(curve.maxExp, previous + hunterReward));
        card.exp = current;
        cardExp[String(id)] = { prev: previous, cur: current };
      }
    }
    const alreadyCleared = game.cleared_stage_ids.includes(stageId);
    // **[POLICY DECISION]** Exactly once per stage clear, as documented on the
    // route. The previous expression (`alreadyCleared && !game.active_battle`)
    // also paid out whenever an active battle existed for ANY stage, so
    // clearing N002 and then posting a completion for N002 while N003 was
    // active paid the 10 gold a second time. `alreadyCleared` alone is the
    // invariant; the presence of a battle must not re-open it.
    //
    // Extended 2026-10-03 with `cleared`: a defeat pays nothing and does NOT
    // consume the stage's first clear, so losing and then winning the same stage
    // still pays the first-clear bonus exactly once. Before this, a defeat was indistinguishable from a
    // win and paid out.
    const firstClear = cleared && !alreadyCleared;
    if (!cleared && active.win_rewards?.lapis && stageId === "n_01_05" && !alreadyCleared &&
        !game.opening_dispatch && ["01","02","03","04"].every(n => game.cleared_stage_ids.includes("n_01_" + n)))
      game.opening_dispatch = "ready";
    // Native guide confirms capsules come from general stages. Amount/rate is
    // local policy; require a real matching attempt, never a bootstrap or
    // standalone/repeated Complete. Search does not award campaign drops.
    const acceptedNormalVictory = explicitSearchCapsuleVictory(payload.play_info) && !!active && /^n_\d+_\d+$/.test(stageId) &&
      starterStages.stage.some((row) => row.id === stageId);
    const quest = priorQuest ?? this.planInitialLocalQuests(pvid);
    const nextQuest = quest && this.questMode === "local-fixed" && acceptedNormalVictory
      ? recordLocalQuestWin(quest, active.battle_id, stageId) : quest;
    let bounty;
    try { bounty = acceptedNormalVictory ? expeditionIncome(game, stageId, now) : {gold:0, freeManda:0, postCampaignBounty:false, item:[]}; }
    catch (error) {
      if (error instanceof RangeError) return this.failure(2001, "Expedition inventory capacity exceeded");
      throw error;
    }
    const itemDrops = bounty.item;
    // The victory panel has four item slots. Keep an earned Search capsule usable
    // immediately. Inventory sync includes every other earned stack.
    const resultItems = itemDrops.slice(0, 4);
    const extraCapsule = itemDrops.slice(4).find(row => row.ref_id === SEARCH_CAPSULE_ID);
    if (extraCapsule) resultItems[3] = extraCapsule;
    const mission = game.missions.find((item) => item.stage_id === stageId);
    // Settle the server's offer at Start even if the operator switches profiles
    // during a pending battle. Older reservations used the 10-Rupee fixture.
    const balanceQuote = campaignFirstClearGold(stageId, true);
    const acceptedQuote = mission?.reward_gold === balanceQuote ? balanceQuote : 10;
    const rewardGold = (firstClear ? acceptedQuote : cleared ? active.win_rewards?.replay_gold ?? 0 : 0) + bounty.gold;
    const rewardExp = (firstClear ? active.win_rewards?.team_exp ?? FIXTURE_STAGE_CLEAR_EXP : 0) +
      (bounty.postCampaignBounty ? active.win_rewards?.level_terms?.dailyTeamExp ?? 0 : 0);
    if (game.exp + rewardExp > 0xffffffff) return this.failure(2001,"Expedition team EXP exceeds native capacity");
    const previousOrders = earnedStageOrders(game, stageId);
    if (firstClear && itemDrops.length) recordVictoryNotice(game.mail, stageId, now);

    if (firstClear) game.cleared_stage_ids.push(stageId);
    // **[RECOVERED]** `achieve[].order` is written through
    // `CSRPlayData::SetStageAchieve(stage_id, order)` (L1808-1897) into the
    // `std::map<std::string, STAGE_INFO>` at `CSRPlayData+0x27c`, which
    // `GetStageAchieveCnt(stage_id)` reads - and the SUM of that over an area's
    // stage links is the expedition-map progress total the chest thresholds are
    // compared against (`CSRSceneMStageMap::OnInit` 0xe912ac `:328-337`,
    // `ShowReward` `:3218`). So the server has to keep the same count the
    // client keeps, or the chests can never move: that is the difference between
    // `N` reaching `2S` and `3S` and being frozen forever.
    const achievedOrders = cleared ? completionOrders(payload.play_info) : [];
    const newOrders = achievedOrders.filter((order) => !previousOrders.includes(order));
    if (cleared) {
      game.stage_achievements[stageId] = [...new Set([...previousOrders, ...achievedOrders])].sort();
      game.stage_stars[stageId] = game.stage_achievements[stageId].length;
    }
    game.active_stage_id = "";
    const goldBefore = game.gold;
    const expBefore = game.exp;
    const previousFreeManda = game.gacha_free_qty;
    if (game.gold + rewardGold > 0xffffffff || game.gacha_free_qty + bounty.freeManda > 0xffffffff)
      return this.failure(2001,"Expedition wallet capacity exceeded");
    game.gacha_free_qty += bounty.freeManda;
    game.gold += rewardGold;
    game.exp += rewardExp;
    const priorMaxAp = game.max_ap;
    const previousLevel = teamLevel(expBefore), currentLevel = teamLevel(game.exp);
    if (currentLevel > previousLevel && active.win_rewards) {
      const {level_terms,level_up_fuel} = active.win_rewards;
      const gained = currentLevel - previousLevel;
      const award = level_terms ? expeditionLevelAward(level_terms,previousLevel,currentLevel)
        : {fuel:gained*(level_up_fuel ?? 0),capacity:level_up_fuel ? gained : 0};
      if (game.ap + award.fuel > 0xffffffff || game.max_ap + award.capacity > 0xffffffff)
        return this.failure(2001, "Level-up Fuel exceeds native capacity");
      game.max_ap += award.capacity;
      game.ap += award.fuel;
      if (award.fuel && game.ap >= game.max_ap) game.ap_updated_at = now;
    }
    if (mission && cleared) {
      mission.state = 2;
      mission.progress = mission.target;
    }
    if (game.active_battle && game.active_battle.stage_id === stageId) {
      game.active_battle.state = "completed";
      game.active_battle.completed_at = now;
      game.active_battle.result = cleared ? 1 : 0;
      game.active_battle.stars = newOrders.length;
    }
    const completedBattle = game.active_battle?.stage_id === stageId ? game.active_battle : null;
    game.active_battle = null;
    if (nextQuest) captureQuest(nextQuest);
    persist();
    // `achieve` carries the stars this completion granted: a first clear grants
    // indices0..2; replays may earn previously missing flags (battle-lifecycle.md
    // §5.4: answer 1 and report `prev == cur` so the second run's map state is
    // identical to the first).
    const achieve = newOrders.map((order) => ({ order }));
    return this.envelope({
      ...(nextQuest?localQuestProgress(nextQuest):{dailyquest_min_stage:"",daily_quest:[],linear_quest:[]}),
      // [RECOVERED] string, unguarded `from_json<string_t>` (L1332-1338).
      stage_id: stageId,
      // [RECOVERED] ARRAY of {order} -> CSRPlayData::SetStageAchieve (L1808-1897).
      achieve,
      // [RECOVERED] object of {prev,cur} pairs (L1351-1796 and again L2606-2767).
      // `prev` is the pre-clear snapshot and `cur` the post-clear value; the
      // client only ever stores `cur`, so prev == cur - delta is exact.
      user: {
        gold: { prev: goldBefore, cur: game.gold },
        free_iap: {prev:previousFreeManda,cur:game.gacha_free_qty},
        iap_qty:game.gacha_iap_qty, free_iap_qty:game.gacha_free_qty,
        exp: { prev: expBefore, cur: game.exp, level: { prev: teamLevel(expBefore), cur: teamLevel(game.exp) },
          max_ap: { prev: priorMaxAp, cur: game.max_ap } },
        max_ap: { prev: priorMaxAp, cur: game.max_ap },
        ap: { prev: apBeforeCompletion, cur: game.ap },
        ap_charge_time: resourceChargeTime(game, "ap"),
        bp: { prev: game.bp, cur: game.bp },
        bp_charge_time: resourceChargeTime(game, "bp"),
      },
      // Legacy root aliases retained, using actual derived values. Correct
      // native parents are user.exp.level and user.exp.max_ap (r5 retains the
      // EXP JSON at b429c0, reused at b42aae/b42bfe).
      max_ap: { prev: priorMaxAp, cur: game.max_ap },
      level: { prev: teamLevel(expBefore), cur: teamLevel(game.exp) },
      // [RECOVERED] ARRAY of {inst_id, added, ref_id} -> CSRInventory::AddItem.
      // AddItem(inst_id, ref_id, added) increments the native quantity. Its
      // original ELF signature and helper confirm the additive final argument.
      item: resultItems,
      // [RECOVERED] OBJECT keyed by the decimal card serial -> SetCardExp.
      // Each value is DIRECT {prev,cur}; SetCardExp recalculates native level.
      card: cardExp,
      // [RECOVERED key, shape UNKNOWN] Read unconditionally by
      // `CSRInventory::UseItem` (L1313-1316); `[]` is the no-op that cannot crash.
      consumed_inst_list: [],
      // `detect`, `achievement` and `scenario` are OMITTED on purpose - see the
      // method note. `scenario` in particular: a present (even empty) string
      // takes the `AddScenario` branch and sets result flag bit 1 (L2450-2472),
      // which is the bit the result screen reads as "show a cutscene/level-up".
      //
      // The block below is INERT LOCAL DIAGNOSTIC DATA. `ReqCompleteCB` never
      // reads `result`, `win`, `stars`, `reward`, `mission`, `gold` or `ap`; the
      // client derives the star rating from `achieve[].order` and reads the
      // counters from `user.*`. They are kept because the local model, the
      // OpenAPI contract and the tests speak them - do not read them as the
      // native contract.
      accepted: true,
      clear: cleared ? 1 : 0,
      battle_id: completedBattle?.battle_id ?? battleId,
      result: cleared ? 1 : 0,
      win: cleared ? 1 : 0,
      stars: completedBattle?.stars ?? newOrders.length,
      reward: { gold: rewardGold, items: itemDrops },
      mission: mission ?? null,
      gold: game.gold,
      ap: game.ap,
      exp: game.exp,
    });
  }

  accountSnapshot(account: Account): Record<string, unknown> {
    const game = this.gameFor(account);
    return {
      pvid: account.pvid,
      nickname: account.nickname,
      nick_name: account.nickname,
      // ParseLoginResult returns immediately on an empty OTP, before it
      // assigns server_url to the host used for all game/reference requests.
      otp: account.otp,
      nickname_confirm: 1,
      profile_status: this.profileStatus(account.pvid),
      login_day_count: 0,
      level: 30,
      iap_quantity: game.gacha_iap_qty,
      action_benefit_quantity: game.gacha_free_qty,
      iap_buy_cnt: 0,
      iap_code: "",
      begin_utc: account.beginUtc,
      server_id: account.serverId,
      srv_id: account.serverId,
      server_url: this.baseUrl,
      vs_token: account.vsToken,
      sns_list: account.snsList,
      url_list: [
        { url_key: "Main", address: this.baseUrl, param_format: "" },
        { url_key: "auth", address: this.baseUrl, param_format: "" },
        { url_key: "sns_list", address: this.baseUrl, param_format: "" },
        { url_key: "cdn", address: this.baseUrl, param_format: "" },
        { url_key: "resource", address: this.baseUrl, param_format: "" },
        ...this.profileUrls(),
        ...this.chatUrls(),
      ],
      // Compatibility aliases retained for the launcher/account wrappers.
      token: account.vsToken,
      web_token: account.webToken,
      sns_id: account.snsId,
      extra_data: account.extraData,
      email: account.email,
    };
  }

  baseInfo(): BaseInfo {
    // The native launcher maps the server state into PV_LAUNCHER_RESULT;
    // state=1 selects its maintenance-WebView branch, while state=2 is the
    // normal online server path. Keep this configurable for reproduction.
    const launcherState = Number(process.env.BLUSTONE_LAUNCHER_STATE ?? 2);
    const server = {
      // Native CPVDataMgr::ParseAppServerList reads srv_id/state.
      srv_id: 1,
      server_id: 1,
      id: 1,
      name: "Blustone Replica",
      server_name: "Blustone Replica",
      desc: "Blustone Replica",
      address: this.baseUrl,
      server_url: this.baseUrl,
      state: launcherState,
      population: 0,
    };
    return {
      pv_url: process.env.BLUSTONE_PV_URL ?? this.baseUrl,
      country_code: "US",
      url_list: [
        // The native launcher passes app_code="_SR" to GetBaseInfo and
        // ReqLaunchResCB rejects the response if this reference is absent.
        { url_key: "_SR", address: this.baseUrl, param_format: "" },
        // ReqLaunchResCB also resolves these built-in launcher destinations;
        // omitting them makes the client fall back to the retired production
        // maintenance page after lobby bootstrap.
        //
        // The ad keys must point at a BODYLESS endpoint, not at the HTML
        // handoff page. The launcher hands `ad_unit_id_1` to the Google Ads SDK
        // as the ad unit; pointing it at an HTML document makes the SDK fail
        // ("Error building request URL") and leaves the launch sequence waiting
        // on an ad result that never arrives, so the client stalls on the title
        // screen before it ever issues /v2/account/RegisterGuest. A 204 lets the
        // SDK fail fast and the launcher continue. The human-readable handoff
        // page stays reachable under its own `maintenance` key.
        { url_key: "ad_unit_id_1", address: this.baseUrl + "/ad_unit_id_1", param_format: "" },
        { url_key: "d_unit_id_1", address: this.baseUrl + "/d_unit_id_1", param_format: "" },
        { url_key: "maintenance", address: this.baseUrl + "/maintenance-replica-online", param_format: "" },
        { url_key: "api", address: this.baseUrl, param_format: "" },
        { url_key: "cdn", address: this.baseUrl, param_format: "" },
        // The working community private server (see
        // recovered-assets/community-notes-2026-09-30) advertises exactly these
        // five keys in both the launcher and the login response. CPVDataMgr
        // resolves a URL by url_key, and the binary carries the failure string
        // "cannot find cdn url" - so a key the client looks up but we do not
        // advertise leaves it with no address and no request.
        //
        // We were advertising only `api` and `cdn`, so `Main`, `auth`,
        // `sns_list` and especially `resource` were all missing. `resource` is
        // the CDN base used to build /<name>_<stamp>.pkg URLs. Add all five;
        // the original keys stay so nothing already working regresses.
        { url_key: "Main", address: this.baseUrl, param_format: "" },
        { url_key: "auth", address: this.baseUrl, param_format: "" },
        { url_key: "sns_list", address: this.baseUrl, param_format: "" },
        { url_key: "resource", address: this.baseUrl, param_format: "" },
        ...this.profileUrls(),
        ...this.chatUrls(),
      ],
      // The native client persists pvid, sns_list and vs_token in cloud/v2pv.acct
      // and calls /v2/account/Login on relaunch. The local server now supports
      // that path; set BLUSTONE_AUTO_LOGIN=0 only when explicitly testing the
      // manual title/login UI.
      auto_login: process.env.BLUSTONE_AUTO_LOGIN === "0" ? 0 : 1,
      client_option: {},
      hash_tag: {},
      app_srv_list: [server],
      app_srv_name_list: [
        { srv_id: 1, lang: "en", name: "Blustone Replica", desc: "Blustone Replica" },
      ],
      state: launcherState,
      recommend_server: 1,
      server_url: this.baseUrl,
      res_ver: this.resourceVersion,
      new_res_ver: this.resourceVersion,
      // Tutorial completion is advertised here, before the client has an
      // account, because the title scene and the area-selection scene are both
      // gated on it: CSRPopUpTitle::ProcessTutorial reads GetState(0,5) and
      // CSRSceneAreaSel::OnReset reads GetState(1,3), and a replica that does
      // not implement the tutorial battles can never make the client clear them
      // itself. Without this the client parks on the title scene (blue sky,
      // white clouds, TITLE_ANI.mp4) and never reaches stage selection.
      // Set BLUSTONE_TUTORIAL_COMPLETE=0 to send the raw fixture instead.
      tuto: this.tutorialState(),
    };
  }

  registerGuest(payload: Record<string, unknown>, headers: Record<string, string>) {
    const boundPvid = this.sessionPvid(headers);
    let account = boundPvid > 0 ? this.accountsByPvid.get(boundPvid) : undefined;
    if (account && !account.isGuest) return this.failure(2001, "transport session already belongs to a registered account");

    const requestedDeviceId = String(
      payload.device_id ?? payload.deviceId ?? headers["x-device-id"] ?? (isRecord(payload.extra_data) ? payload.extra_data.device_id : "") ?? "",
    ).trim();
    const deviceId = requestedDeviceId || `guest-${crypto.randomBytes(10).toString("hex")}`;
    if (!account) account = this.accountsByDevice.get(deviceId);
    if (!account) account = this.createAccount(deviceId, payload, true);
    if (!account.isGuest) return this.failure(2001, "device is already linked to a registered account");

    this.replaceOtp(account);
    account.lastLoginAt = Math.floor(Date.now() / 1000);
    this.bindTransportSession(headers, account.pvid);
    this.persist();
    return this.accountResponse(account);
  }

  login(payload: Record<string, unknown>, headers: Record<string, string>) {
    const requestedEmail = normalizeEmail(String(payload.email ?? payload.email_address ?? ""));
    const requestedPvid = this.pvidFromPayload(payload);
    const requestedOtp = String(payload.otp ?? "");
    const emailAccount = requestedEmail ? this.accountsByEmail.get(requestedEmail) : undefined;
    const pvidAccount = requestedPvid ? this.accountsByPvid.get(requestedPvid) : undefined;
    const otpAccount = requestedOtp ? this.accountsByToken.get(requestedOtp) : undefined;

    if (requestedEmail && requestedPvid && (!emailAccount || !pvidAccount || emailAccount.pvid !== pvidAccount.pvid)) {
      return this.failure(2001, "pvid and email do not identify the same account");
    }
    const account = emailAccount ?? pvidAccount ?? otpAccount;
    if (!account) return this.failure(2001, "account does not exist");
    if (otpAccount && otpAccount.pvid !== account.pvid) return this.failure(2001, "otp does not match account");

    const boundPvid = this.sessionPvid(headers);
    if (boundPvid > 0 && boundPvid !== account.pvid) return this.failure(2001, "transport session identity mismatch");

    const requestedVSToken = String(payload.vs_token ?? payload.vsToken ?? "");
    // Guests have no recoverable identity credential in the official client;
    // pvid-only guest resume is valid. Registered accounts always require the
    // exact persistent token returned by the WebView/SNS login.
    if (!account.isGuest && (!requestedVSToken || !constantTimeEqual(account.vsToken, requestedVSToken))) {
      return this.failure(2001, requestedVSToken ? "vs_token mismatch" : "missing vs_token");
    }

    this.replaceOtp(account);
    account.lastLoginAt = Math.floor(Date.now() / 1000);
    if (payload.sns_id) account.snsId = String(payload.sns_id);
    if (requestedEmail && !account.email) {
      account.email = requestedEmail;
      account.isGuest = false;
      account.snsList = { "0": requestedEmail };
      this.accountsByEmail.set(requestedEmail, account);
    }
    this.bindTransportSession(headers, account.pvid);
    this.persist();
    return this.accountResponse(account);
  }

  webLogin(payload: Record<string, unknown>, headers: Record<string, string>) {
    const email = normalizeEmail(String(payload.email ?? payload.email_address ?? ""));
    const password = String(payload.password ?? payload.passwd ?? payload.pw ?? "");
    if (!email || !password) return this.failure(2001, "email and password are required");

    let account = this.accountsByEmail.get(email);
    if (!account) {
      account = this.createAccount(`email:${email}`, { ...payload, email }, false);
      account.passwordHash = hashPassword(password);
      account.email = email;
      account.isGuest = false;
      account.snsList = { "0": email };
      this.accountsByEmail.set(email, account);
    } else if (account.passwordHash && !verifyPassword(password, account.passwordHash)) {
      return this.failure(2001, "invalid email or password");
    } else if (!account.passwordHash) {
      account.passwordHash = hashPassword(password);
    }

    this.replaceOtp(account);
    account.lastLoginAt = Math.floor(Date.now() / 1000);
    this.bindTransportSession(headers, account.pvid);
    this.persist();
    return this.accountResponse(account);
  }

  confirmNickname(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    let nickname;
    try{nickname=validateProfileNickname(payload.nick_name??payload.nickname);}
    catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid nickname");}
    if(nickname!==account.nickname){
      if(account.profileSettings!==undefined)return this.failure(2001,"Nickname edits require the profile editor");
      const before=account.nickname;account.nickname=nickname;
      try{this.persist();}catch(error){account.nickname=before;throw error;}
    }
    return this.envelope({nick_name:account.nickname},{nickname:account.nickname});
  }

  giftVeteranTicket(payload:Record<string,unknown>,headers:Record<string,string>) {
    const actor=this.accountFor(payload,headers);
    if(!this.veteranGiftPolicy)return this.failure(2001,"Local Veteran gifts are disabled; original recipient benefits are unrecovered");
    try{
      const raw=payload.target_pvid,targetId=typeof raw==="number"?raw:
        typeof raw==="string"&&/^[1-9]\d*$/.test(raw)?Number(raw):NaN;
      if(!Number.isSafeInteger(targetId)||targetId<=0||String(targetId)!==String(raw)||targetId===actor.pvid||!this.localSocialProfile(actor.pvid,targetId))
        return this.failure(2001,"Veteran gift requires another visible same-server account");
      const sender=this.gameByPvid.get(actor.pvid),recipient=this.gameByPvid.get(targetId);
      if(!sender||!recipient)return this.failure(2001,"Veteran gift ownership snapshot is unavailable");
      const plan=planVeteranGift(payload,sender.items,recipient.vip_exp,this.veteranGiftPolicy);
      const item=sender.items[plan.index],quantity=item.qty,vip=recipient.vip_exp;
      item.qty=plan.remaining;recipient.vip_exp=plan.vip_exp;
      try{this.persist();}catch(error){item.qty=quantity;recipient.vip_exp=vip;throw error;}
      return this.envelope(plan.receipt);
    }catch(error){if(error instanceof TypeError)return this.failure(2001,error.message);throw error;}
  }

  profileStatus(pvid:number):string {return this.accountsByPvid.get(pvid)?.profileSettings?.info_message??"";}

  webLoginToken(payload:Record<string,unknown>,headers:Record<string,string>) {
    const account=this.accountFor(payload,headers);
    return this.envelope({token:account.webToken},{token:account.vsToken,vs_token:account.vsToken,pvid:account.pvid});
  }

  private profileUrls() {
    return this.profileMode==="disabled"?[]:[{url_key:"my_info",address:this.baseUrl+"/webview/my-info",
      param_format:"?web_token=%s&sns=%s&lang=%s"}];
  }

  private webProfileAccount(raw:unknown) {
    if(this.profileMode==="disabled")throw new NativeAuthError(2001,"Local profile editor is disabled");
    if(typeof raw!=="string"||!raw||raw.length>256)throw new NativeAuthError(2001,"A valid web token is required");
    const matches=[...this.accountsByPvid.values()].filter(account=>account.webToken===raw);
    if(matches.length!==1)throw new NativeAuthError(2001,"Web profile session is unavailable");return matches[0];
  }

  webProfile(raw:unknown) {
    const account=this.webProfileAccount(raw),game=this.gameByPvid.get(account.pvid);
    if(!game)throw new NativeAuthError(2001,"Profile owned snapshot is unavailable");
    return profileEditView(account.nickname,account.profileSettings,game.gacha_free_qty,game.gacha_iap_qty);
  }

  webExchanges(raw:unknown) {
    const account = this.webProfileAccount(raw), game = this.gameByPvid.get(account.pvid);
    if (!game) throw new Error("Inventory unavailable");
    const itemRows = game.items.filter(item=>item.qty>0 && !item.lock)
      .map(item=>({id:String(item.inst_id),name:item.ref_id,qty:item.qty,choices:exchangeChoices(item.ref_id)}))
      .filter(item=>item.choices.length);
    return {pendingCoupons:game.mail.received.filter(row=>row.social_coupon === "pending").map(row=>row.id),
      sequence:game.economy_counters?.exchange ?? 0,rows:[...itemRows,...boutiqueExchangeRows(game)]};
  }

  redeemWebExchange(raw:unknown,payload:Record<string,unknown>) {
    const account = this.webProfileAccount(raw), game = this.gameByPvid.get(account.pvid);
    if (!game || typeof payload.id!=="string" || typeof payload.choice!=="string" || typeof payload.sequence!=="number")
      return this.failure(2001,"Invalid exchange");
    const planned = structuredClone(game);
    let reward;
    try {
      if (payload.id === "boutique-ticket" || payload.id === "boutique-manda") {
        boutiqueInstances(game);
        const sequence = payload.sequence;
        if (sequence !== (game.economy_counters?.exchange ?? 0) || !Number.isSafeInteger(sequence+1))
          throw new Error("Exchange has changed. Reopen the page.");
        if (payload.id === "boutique-manda" && !["boutique-single","boutique-bundle"].includes(payload.choice))
          throw new Error("Invalid Boutique draw");
        reward = payload.id === "boutique-ticket" ? buyCostumeWithTickets(planned,payload.choice)
          : drawCostumes(planned,payload.choice === "boutique-bundle");
        planned.economy_counters = {...planned.economy_counters,exchange:sequence+1};
      } else reward = exchangeChapterItem(planned,payload.id,payload.choice,payload.sequence);
    } catch (error) { return this.failure(2001,error instanceof Error ? error.message : "Exchange unavailable"); }
    this.commitCampaignMutation(account,game,planned);
    return this.envelope({reward});
  }

  updateWebProfile(raw:unknown,patch:unknown) {
    const account=this.webProfileAccount(raw),game=this.gameByPvid.get(account.pvid);
    if(!game)return this.failure(2001,"Profile owned snapshot is unavailable");
    let plan;
    try{plan=planProfileSettings(account.nickname,account.profileSettings,game.gacha_free_qty,game.gacha_iap_qty,patch);}
    catch(error){return this.failure(2001,error instanceof Error?error.message:"Invalid profile edit");}
    if(plan.changed){
      const nickname=account.nickname,settings=account.profileSettings,free=game.gacha_free_qty,paid=game.gacha_iap_qty;
      account.nickname=plan.nickname;account.profileSettings=plan.settings;
      game.gacha_free_qty=plan.gacha_free_qty;game.gacha_iap_qty=plan.gacha_iap_qty;
      try{this.persist();}catch(error){
        account.nickname=nickname;if(settings===undefined)delete account.profileSettings;else account.profileSettings=settings;
        game.gacha_free_qty=free;game.gacha_iap_qty=paid;throw error;
      }
    }
    return this.envelope(profileEditView(account.nickname,account.profileSettings,game.gacha_free_qty,game.gacha_iap_qty));
  }

  registerPushToken(payload: Record<string, unknown>, headers: Record<string, string>) {
    const account = this.accountFor(payload, headers);
    account.pushToken = String(payload.push_token ?? payload.token ?? "");
    this.persist();
    return this.envelope({ registered: true, pvid: account.pvid });
  }

  exchangeSecret(payload: Record<string, unknown>) {
    const encodedClientKey = String(payload.publicKey ?? payload.public_key ?? "");
    if (!encodedClientKey) throw new Error("shared-secret exchange requires publicKey");

    const clientPublicKey = crypto.createPublicKey({
      key: Buffer.from(encodedClientKey, "base64url"),
      format: "der",
      type: "spki",
    });
    const { privateKey, publicKey } = crypto.generateKeyPairSync("ec", { namedCurve: "secp384r1" });
    const sharedSecret = crypto.diffieHellman({ privateKey, publicKey: clientPublicKey });
    const derivedKey = crypto.createHash("sha384").update(sharedSecret).digest();
    const responseBody = Buffer.from(publicKey.export({ format: "der", type: "spki" }));
    const accessToken = `local-${crypto.randomBytes(24).toString("base64url")}`;
    const signature = crypto.createHmac("sha384", derivedKey).update(responseBody).digest("base64");
    this.sharedSecretsByAccessToken.set(accessToken, derivedKey);
    this.sessionPvidByAccessToken.set(accessToken, 0);
    this.persist();
    return { body: responseBody, accessToken, signature };
  }

  decryptSecureBody(accessToken: string, body: Buffer): Buffer {
    const derivedKey = this.sharedSecretsByAccessToken.get(accessToken);
    if (!derivedKey) throw new Error("unknown shared-secret access token");
    const decipher = crypto.createDecipheriv("aes-256-cbc", derivedKey.subarray(0, 32), derivedKey.subarray(32, 48));
    return Buffer.concat([decipher.update(body), decipher.final()]);
  }

  /** Native Chat upgrades use X-PV-AccessToken from the HTTP exchange. Only an
   * already authenticated/bound account may obtain its crypto context. This is
   * read-only local admission; it creates no key, account, room or Guild claim.
   * The caller must perform room/membership authorization separately. */
  chatCryptoFor(headers:Record<string,string>) {
    const accessToken=headers["x-pv-accesstoken"];
    const pvid=accessToken?this.sessionPvidByAccessToken.get(accessToken):undefined;
    const account=pvid?this.accountsByPvid.get(pvid):undefined;
    if(!accessToken || !this.sharedSecretsByAccessToken.has(accessToken) || !account)
      throw new NativeAuthError(2001,"Chat requires an existing bound transport account");
    const owner=account.pvid,serverId=account.serverId;
    const verify=()=>{
      if(!this.sharedSecretsByAccessToken.has(accessToken) || this.sessionPvidByAccessToken.get(accessToken)!==owner ||
        this.accountsByPvid.get(owner)?.serverId!==serverId)
        throw new NativeAuthError(2001,"Chat transport account is no longer established");
    };
    return Object.freeze({pvid:owner,serverId,
      encrypt:(body:Buffer)=>{verify();return this.encryptSecureBody(accessToken,body).body;},
      decrypt:(body:Buffer)=>{verify();return this.decryptSecureBody(accessToken,body);}});
  }

  guildChatEnabled() {return this.guildChatMode==="local-memory";}
  publicChatEnabled() {return this.publicChatMode==="local-memory";}

  chatPublicFor(headers:Record<string,string>) {
    if(!this.publicChatEnabled()) throw new NativeAuthError(2001,"Local public Chat is disabled");
    const crypto=this.chatCryptoFor(headers),account=this.accountsByPvid.get(crypto.pvid)!;
    if(typeof account.nickname!=="string" || Buffer.from(account.nickname,"utf8").toString("utf8")!==account.nickname)
      throw new NativeAuthError(2001,"Public Chat nickname is not valid UTF8");
    return Object.freeze({...crypto,nickname:account.nickname});
  }

  /** Read current joined membership at upgrade AND delivery time. Pending
   * applications/invitations and old socket subscriptions grant no Guild room. */
  chatGuildFor(headers:Record<string,string>) {
    if(!this.guildChatEnabled()) throw new NativeAuthError(2001,"Local Guild Chat is disabled");
    const crypto=this.chatCryptoFor(headers),account=this.accountsByPvid.get(crypto.pvid)!;
    const personal=this.guildPersonal(crypto.pvid).my_guild;
    if(personal.status!==3||personal.guild_id===0)
      throw new NativeAuthError(2001,"Guild Chat requires current joined membership");
    if(typeof account.nickname!=="string" || Buffer.from(account.nickname,"utf8").toString("utf8")!==account.nickname)
      throw new NativeAuthError(2001,"Guild Chat nickname is not valid UTF8");
    return Object.freeze({...crypto,guildId:personal.guild_id,nickname:account.nickname});
  }

  private chatUrls() {
    const endpoints=[...(this.guildChatEnabled()?[["guild_chat","/chat/guild"]]:[]),
      ...(this.publicChatEnabled()?[["new_chat","/chat/public"]]:[])];
    return endpoints.map(([url_key,pathname])=>{
      const address=new URL(pathname,this.baseUrl);
      if(address.protocol==="http:") address.protocol="ws:";
      else if(address.protocol==="https:") address.protocol="wss:";
      else throw new TypeError("Chat requires an HTTP(S) replica base URL");
      return {url_key,address:address.toString(),param_format:""};
    });
  }

  encryptSecureBody(accessToken: string, body: Buffer): { body: Buffer; signature: string } {
    const derivedKey = this.sharedSecretsByAccessToken.get(accessToken);
    if (!derivedKey) throw new Error("unknown shared-secret access token");
    const cipher = crypto.createCipheriv("aes-256-cbc", derivedKey.subarray(0, 32), derivedKey.subarray(32, 48));
    const encrypted = Buffer.concat([cipher.update(body), cipher.final()]);
    const signature = crypto.createHmac("sha384", derivedKey).update(body).digest("base64");
    return { body: encrypted, signature };
  }

  selectServer(payload: Record<string, unknown>) {
    if (payload.server_id !== undefined) this.selectedServer = Number(payload.server_id);
    this.persist();
    return this.envelope({}, { server_id: this.selectedServer });
  }

  summary() {
    return {
      accounts: this.accountsByDevice.size,
      game_states: this.gameByPvid.size,
      selected_server: this.selectedServer,
      resource_version: this.resourceVersion,
      crypto_mode: "p384-sha384-hmac",
      persistence: this.stateFile ? "local-file" : "memory",
    };
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function randomCredential(): string {
  return `vs-${crypto.randomBytes(32).toString("base64")}`;
}

function generateOTP(): string {
  return `otp-${crypto.randomBytes(24).toString("base64url")}`;
}

function constantTimeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left, "utf8");
  const b = Buffer.from(right, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function stringRecord(value: unknown): Record<string, string> {
  if (!isRecord(value)) return {};
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, String(item ?? "")]));
}

function normalizeStoredAccount(raw: Record<string, unknown>): Account {
  if (raw.socialBlocks !== undefined) {
    if (!isRecord(raw.socialBlocks)) throw new Error("Malformed social blocks; refusing to overwrite local state");
    socialBlockRows(raw.socialBlocks as SocialBlocks);
    if (Object.hasOwn(raw.socialBlocks, String(raw.pvid)))
      throw new Error("Persisted self block; refusing to overwrite local state");
  }
  const token = String(raw.token ?? "");
  const email = normalizeEmail(String(raw.email ?? ""));
  const vsToken = String(raw.vsToken ?? raw.vs_token ?? token);
  const otp = String(raw.otp ?? token);
  const rawSnsList = raw.snsList ?? raw.sns_list;
  const snsList = Object.keys(stringRecord(rawSnsList)).length > 0
    ? stringRecord(rawSnsList)
    : email ? { "0": email } : { "0": "" };
  return {
    pvid: Number(raw.pvid),
    deviceId: String(raw.deviceId),
    nickname: String(raw.nickname),
    token,
    webToken: String(raw.webToken),
    serverId: Number(raw.serverId),
    snsId: String(raw.snsId ?? ""),
    pushToken: String(raw.pushToken ?? ""),
    extraData: raw.extraData as Record<string, unknown>,
    email,
    isGuest: typeof raw.isGuest === "boolean" ? raw.isGuest : !email,
    vsToken,
    otp,
    snsList,
    beginUtc: Number.isSafeInteger(raw.beginUtc) ? Number(raw.beginUtc) : 0,
    lastLoginAt: Number.isSafeInteger(raw.lastLoginAt) ? Number(raw.lastLoginAt) : 0,
    passwordHash: String(raw.passwordHash ?? ""),
    ...(raw.socialBlocks === undefined ? {} : { socialBlocks: { ...raw.socialBlocks as SocialBlocks } }),
    ...(raw.arenaComments===undefined?{}:{arenaComments:normalizeArenaComments(raw.arenaComments)}),
    ...(raw.baitShopCounter===undefined?{}:{baitShopCounter:normalizeBaitShopCounter(raw.baitShopCounter)}),
    ...(raw.profileSettings===undefined?{}:{profileSettings:normalizeProfileSettings(raw.profileSettings)}),
    ...(raw.rupeeShopCounter===undefined?{}:{rupeeShopCounter:normalizeRupeeShopCounter(raw.rupeeShopCounter)}),
  };
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const digest = crypto.scryptSync(password, salt, 32).toString("hex");
  return `scrypt$${salt}$${digest}`;
}

function verifyPassword(password: string, encoded: string): boolean {
  const [, salt, expected] = encoded.split("$");
  if (!salt || !expected) return false;
  const actual = crypto.scryptSync(password, salt, 32).toString("hex");
  return constantTimeEqual(actual, expected);
}
