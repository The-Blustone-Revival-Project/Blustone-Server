import { defaultStageScenery, starterStages, starterStageMonstersByStageId, type StageMonsterRecord } from "./bootstrap.js";
import { isTargetedStage, targetedStageAnchor, TARGETED_SEARCH_WAVES } from "./targeted-search.js";

const fourWaveLab = process.env.BLUSTONE_LAB_SEARCH_FOUR_WAVES === "1";
export const SEARCH_BOX_REWARD_PREVIEW = fourWaveLab && process.env.BLUSTONE_LAB_SEARCH_BOX_REWARDS === "1";
export const FOUR_WAVE_SEARCH_STAGE_ID = "local_search_017_four_waves";
export const SEARCH_DEFEAT_STAGE_ID = "local_search_017_defeat_preview";
export const SEARCH_ZERO_WAVE_DEFEAT_STAGE_ID = "local_search_017_zero_wave_defeat_preview";
export const SEARCH_TWO_WAVE_DEFEAT_STAGE_ID = "local_search_017_two_wave_defeat_preview";
const defeatFixture = SEARCH_BOX_REWARD_PREVIEW ? process.env.BLUSTONE_LAB_SEARCH_DEFEAT : undefined;
export const SEARCH_STAGE_ID = defeatFixture === "zero-wave" ? SEARCH_ZERO_WAVE_DEFEAT_STAGE_ID
  : defeatFixture === "two-waves" ? SEARCH_TWO_WAVE_DEFEAT_STAGE_ID
  : defeatFixture === "1" ? SEARCH_DEFEAT_STAGE_ID
  : fourWaveLab ? FOUR_WAVE_SEARCH_STAGE_ID : "local_search_017";
export const SEARCH_WAVE_COUNT = fourWaveLab ? 4 : 2;
/** Search auto-shows IG_WAVE1_N; native InitEffect only registers N=2,3,4.
 * Use a distinct unlinked reference so ordinary campaign waves remain intact. */
export function searchStageReference(stageId: string = SEARCH_STAGE_ID) {
  const base = starterStages.stage.find((row) => row.id === "n_01_07") ?? starterStages.stage[0];
  if (!base) throw new Error("Search stage requires a published base reference");
  const anchorId = targetedStageAnchor(stageId);
  const anchor = anchorId && starterStages.stage.find(stage => stage.id === anchorId);
  const scenery = anchor ? {res_prefix: anchor.res_prefix, thumb: anchor.thumb} : defaultStageScenery;
  return { ...base, ...scenery, item: [], ap_cost: anchor ? 0 : base.ap_cost, power: anchor ? anchor.power : 1, enemy_hp_per: 100, id: stageId, title: "Hunter Search", gold: 0, character_exp: 0, group_exp: 0 };
}
export function searchStageMonsters(stageId: string = SEARCH_STAGE_ID): StageMonsterRecord {
  const base = starterStageMonstersByStageId.n_01_01;
  const waves = Array.from({ length: isTargetedStage(stageId) ? TARGETED_SEARCH_WAVES : SEARCH_WAVE_COUNT }, (_, index) => base.wave_list[0].map((monster) => ({
    ...monster, _id: `${stageId}_${index}_${monster.ref_id}`,
  })));
  return { ...base, _id: waves, wave_list: waves };
}
