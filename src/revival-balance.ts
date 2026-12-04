/** Revival balance rules. Observations and modeling choices are documented in
 * docs/revival-balance-2026-12-01.md. Only ordinary Hunter reference rows use
 * these stats. The native base term includes one growth increment at level 1. */
import { balanceArchiveObservations } from "./material-stat-projection.js";

type Core = readonly [number, number, number];
type StatRow = { rank: number; awk_step: number };
type Hunter = { base: { id: string; role: number; res_prefix: string; is_main: number }; stat: StatRow[] };
const fields = ["hp", "atk", "def"] as const;
// A Japanese recording published December 12, 2018 shows this owned Lv1
// three-star Akasha. Its build number and gear are unknown. The same Hunter's
// 2019 Japanese archive entry supplies a denominator for relative shapes.
const akashaPanel: Core = [543, 362, 372];
// Rank-one HP is calibrated from a 2019 fresh party. 182 times Tyltyl's
// archive HP ratio rounds to the observed 156. Rank two interpolates HP.
// Preserve Akasha's measured ATK:HP and DEF:HP proportions below three stars.
const scaledAkasha = (hp: number): Core =>
  [hp, Math.round(hp * akashaPanel[1] / akashaPanel[0]), Math.round(hp * akashaPanel[2] / akashaPanel[0])];
const hermesPanel: Core = [637, 507, 358];
const rankTargets: readonly Core[] = [
  scaledAkasha(182), scaledAkasha(314), akashaPanel, [869, 579, 595], [1412, 941, 967],
];
// Local shapes used when a Hunter has no admitted archive observation.
const roleShape: Record<number, Core> = {
  1: [1.04, 1.20, 0.95], 2: [1.08, 0.94, 1.15],
  3: [0.98, 1.27, 0.90], 4: [1, 1, 1],
};
const roleDonor = ["", "002", "003", "001", "004"] as const;

export function balanceOrdinaryHunters<T extends Hunter>(hunters: T[]): T[] {
  const archive = balanceArchiveObservations();
  const akashaArchive = archive["008"].values;
  return hunters.map(hunter => {
    const {id, role, res_prefix, is_main} = hunter.base;
    // A custom ID can reuse starter art. Art alone cannot identify the Hunter.
    if (res_prefix !== "C" + id || !(role in roleShape)) return hunter;
    const akasha = id === "008" && !is_main;
    const hermes = id === "023" && !is_main;
    const roleStats = archive[roleDonor[role]].values;
    const observed = is_main ? undefined : archive[id]?.values;
    const openingActor = process.env.BLUSTONE_SNOWFIELD_STARTERS === "1";
    const captain = is_main || (openingActor && id === "009");
    const scar = openingActor && id === "032";
    const shape = fields.map((field, i) => {
      if (akasha) return 1;
      if (hermes) return hermesPanel[i] / akashaPanel[i];
      if (scar && field === "hp") return 298 / rankTargets[1][0];
      if (captain && field === "hp") return 173 / rankTargets[0][0];
      // Historical display ratios supply limited Hunter-specific variation.
      // Do not assign the catalogue Lantern observation to the main avatar.
      if (observed) return Math.min(1.35, Math.max(0.80, Number(observed[field]) / Number(akashaArchive[field])));
      return roleShape[role][i];
    });
    const secondary = observed ?? roleStats;
    const atRank = (rank: number, i: number) => Math.round(rankTargets[rank - 1][i] * shape[i]);
    const stat = hunter.stat.map(row => {
      if (row.awk_step !== 0 || row.rank < 1 || row.rank > rankTargets.length) return row;
      const lvlOne = fields.map((_, i) => atRank(row.rank, i));
      const core: Record<string,string> = {};
      for (const [i, field] of fields.entries()) {
        // Promotion resets EXP. A capped Lv30 Hunter should gain, or keep,
        // each core stat when promoted to the next rank at Lv1.
        const maxGrowth = row.rank < rankTargets.length ? Math.floor((atRank(row.rank + 1, i) - lvlOne[i]) / 29) : Infinity;
        let growth = Math.min(maxGrowth, Math.max(1, Math.round(lvlOne[i] * 0.02)));
        // Same two-Hunter party in three consecutive 2019 battles.
        if (field === "hp" && row.rank === 1) {
          if (captain) growth = 2;
          else if (id === "004") growth = 1;
        }
        if (scar && field === "hp" && row.rank === 2) growth = 2;
        core[field] = String(lvlOne[i] - growth);
        core[field + "_up"] = String(growth);
      }
      return {...row, ...core,
        spd: akasha ? "7" : hermes ? "8" : secondary.spd,
        crt_chance: akasha ? "12" : secondary.crt_chance,
        crt_dmg: akasha ? "193" : secondary.crt_dmg,
        penetration: akasha ? "0" : secondary.penetration,
        block_chance: akasha ? "12" : secondary.block_chance,
        block_dec_dmg: akasha ? "40" : secondary.block_dec_dmg,
        attr_enhance: akasha ? "0" : secondary.attr_enhance,
        attr_resist: akasha ? "0" : secondary.attr_resist,
        hp_regen: String(Math.round(lvlOne[0] * (akasha ? 15 / akashaPanel[0] : 0.028))),
      };
    });
    return {...hunter, stat};
  });
}
