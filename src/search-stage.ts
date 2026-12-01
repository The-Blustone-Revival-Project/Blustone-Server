import { defaultStageScenery, starterStages, starterStageMonstersByStageId, type StageMonsterRecord } from "./bootstrap.js";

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
export function searchStageReference() {
  const base = starterStages.stage.find((row) => row.id === "n_01_07") ?? starterStages.stage[0];
  if (!base) throw new Error("Search stage requires a published base reference");
  return { ...base, ...defaultStageScenery, power: 1, enemy_hp_per: 100, id: SEARCH_STAGE_ID, title: "Hunter Search", gold: 0, character_exp: 0, group_exp: 0 };
}
export function searchStageMonsters(): StageMonsterRecord {
  const base = starterStageMonstersByStageId.n_01_01;
  const waves = Array.from({ length: SEARCH_WAVE_COUNT }, (_, index) => base.wave_list[0].map((monster) => ({
    ...monster, _id: `${SEARCH_STAGE_ID}_${index}_${monster.ref_id}`,
  })));
  return { ...base, _id: waves, wave_list: waves };
}
