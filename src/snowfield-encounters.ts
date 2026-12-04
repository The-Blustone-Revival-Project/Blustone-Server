import { readBalanceTable } from "./economy-data.js";

/** September 2019 preparation and battle observations, with local encounter
 * pacing. See docs/gameplay-coverage.md and the DataDump campaign atlas. */
type Encounter = { preview: string[]; sequence: string[]; power: number; hpPercent: number };
type Wildlife = {attr: number; level: number; hp_page: string; hp: string; atk: string};

export interface MonsterSkill {
  type: number; name: string; desc: string; cool_time: number; crt_chance: number; is_active: number; cut_in_id: string;
  effect: {
    effect_type: number; target_type: number; target_stat: number; refer_target_type: number; refer_target_stat: number;
    base_number: string; up_number: string; duration: string; duration_up: string; interval: string;
  }[];
}

const {snowfields} = readBalanceTable<{snowfields: {
  stages: Record<string, Encounter | undefined>;
  wildlife: Record<string, Wildlife>;
  variants: Record<string, {art: string; level: number}>;
  lapis: {stats: {hp: string; hp_page: string; atk: string; def: string}; skill: Omit<MonsterSkill, "name">};
}}>("expedition-encounters");
export const snowfieldEncounters = snowfields.stages;
export const snowfieldBoss = snowfields.lapis;

// Monster references are cached by ID. Two levels of the same creature share
// the art and combat coefficients while keeping independent cache entries.
export const snowfieldOpponents: Record<string, Wildlife & {res_prefix: string}> = {};
for (const [art, stats] of Object.entries(snowfields.wildlife)) {
  snowfieldOpponents[art] = {...stats, res_prefix: art};
}
for (const [id, {art, level}] of Object.entries(snowfields.variants)) {
  if (!snowfields.wildlife[art] || id in snowfieldOpponents) throw new Error("Invalid Snowfields opponent variant " + id);
  snowfieldOpponents[id] = {...snowfields.wildlife[art], res_prefix: art, level};
}
