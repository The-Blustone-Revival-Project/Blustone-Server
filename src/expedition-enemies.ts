import { campaignStageIds } from "./campaign.js";
import { campaignRegion, readBalanceTable } from "./economy-data.js";

type Core = readonly [hp: number, atk: number, def: number];
type Anchor = { area: number; power: number; regular: Core; boss: Core };
const tuning = readBalanceTable<{
  anchors: Anchor[];
  observedPreviews: Record<string, {opponents: {art: string; rank: number; level: number}[]; itemCount: number} | undefined>;
  regularScales: [hpScale: number, atkScale: number][];
  formationByRegion: string[];
  formations: Record<string, {regular: string[]; boss: string[]}>;
  attributes: Record<string,number>;
}>("expedition-encounters");

export interface ExpeditionEnemy {
  refId: string;
  art: string;
  attr: number;
  rank: number;
  level: number;
  hp_page: string;
  hp: string;
  atk: string;
  def: string;
}

function opponent(stageId: string, art: string, rank: number, level: number, pages: number, core: Core): ExpeditionEnemy {
  return {
    // The client caches the wire ID. Preserve original art under res_prefix.
    refId: `EXP1_${stageId}_${art}`,
    art,
    attr: tuning.attributes[art],
    rank, level,
    hp_page: String(pages),
    hp: String(Math.round(core[0])),
    atk: String(Math.round(core[1])),
    def: String(Math.round(core[2])),
  };
}

function expeditionEncounter(stageId: string, ordinal: number) {
  const position = campaignRegion(stageId);
  const highIndex = tuning.anchors.findIndex((anchor) => ordinal <= anchor.area);
  if (!position || highIndex < 1) throw new Error(`Missing Expedition tuning for ${stageId}`);
  const low = tuning.anchors[highIndex - 1];
  const high = tuning.anchors[highIndex];
  const fraction = (ordinal - low.area) / (high.area - low.area);
  const interpolate = (from: number, to: number) => from * (to / from) ** fraction;
  const formation = tuning.formations[tuning.formationByRegion[position.region]];
  const rank = Math.min(5, position.region + 1);
  const level = Math.min(30, 10 + Math.floor((ordinal - 7) / 2));
  const observed = tuning.observedPreviews[stageId];
  const regulars = observed?.opponents.slice(0, -1) ?? formation.regular.map(art => ({art, rank, level}));
  const mobs = regulars.map(({art, rank, level}, index) => {
    const [hpScale, atkScale] = tuning.regularScales[index];
    return opponent(stageId, art, rank, level, 1, [
      interpolate(low.regular[0], high.regular[0]) * hpScale,
      interpolate(low.regular[1], high.regular[1]) * atkScale,
      interpolate(low.regular[2], high.regular[2]),
    ]);
  });
  const leader = observed?.opponents.at(-1) ?? {art: formation.boss[(ordinal - 8) % formation.boss.length], rank, level: Math.min(30, level + 5)};
  const boss = opponent(stageId, leader.art, leader.rank, leader.level, Math.min(7, leader.rank + 2), [
    interpolate(low.boss[0], high.boss[0]),
    interpolate(low.boss[1], high.boss[1]),
    interpolate(low.boss[2], high.boss[2]),
  ]);
  const enemies = [...mobs, boss];
  const preview = observed ? enemies.map(enemy => enemy.refId) : [mobs[1].refId, mobs[3].refId, boss.refId];
  return {
    enemies, preview, itemCount: observed?.itemCount ?? 4,
    sequence: enemies.map((enemy) => enemy.refId),
    power: Math.round(interpolate(low.power, high.power)),
    hpPercent: 100,
  };
}

/** Authored balance for the post-opening Expedition encounters.
 * The opening fights and client-shipped Episode actors have separate data. */
export const expeditionEncounters: Readonly<Record<string, ReturnType<typeof expeditionEncounter> | undefined>> =
  Object.fromEntries(campaignStageIds.slice(7).map((id, index) => [id, expeditionEncounter(id, index + 8)]));
