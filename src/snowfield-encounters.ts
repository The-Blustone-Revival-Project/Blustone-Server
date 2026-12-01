/** September 2019 preparation and battle observations, with local encounter
 * pacing. See docs/gameplay-coverage.md and the DataDump campaign atlas. */
type Encounter = { preview: string[]; sequence: string[]; power: number; hpPercent: number };
const white = "M004";
const yellow = "M003";
const orange = "M006";
const penguin = "M022";
const blueBoss = "M019";
const redBoss = "M020";
const owl = "M012";

export const snowfieldEncounters: Readonly<Record<string, Encounter | undefined>> = {
  n_01_02: { preview: [white, yellow, blueBoss], sequence: [orange, white, penguin, yellow, blueBoss], power: 650, hpPercent: 100 },
  n_01_03: { preview: [yellow, white, owl], sequence: [penguin, yellow, orange, white, owl], power: 800, hpPercent: 100 },
  n_01_04: { preview: [white, yellow, blueBoss], sequence: [orange, white, penguin, yellow, blueBoss], power: 950, hpPercent: 110 },
  n_01_05: { preview: ["017"], sequence: ["017"], power: 1140, hpPercent: 100 },
  n_01_06: { preview: [white, yellow, redBoss], sequence: [orange, white, penguin, yellow, redBoss], power: 1300, hpPercent: 125 },
  n_01_07: { preview: [yellow, white, owl], sequence: [penguin, yellow, orange, white, owl], power: 1450, hpPercent: 145 },
};

// A visual match can have multiple original namespaces. M022 lets other
// campaigns retain their neutral M001 record. Monster combat coefficients
// and shared levels are revival estimates. Early boss bars show 450 HP.
export const snowfieldOpponents = {
  [white]:   { attr: 2, level: 10, hp_page: "1", hp: "85", atk: "16" },
  [yellow]:  { attr: 3, level: 10, hp_page: "1", hp: "85", atk: "16" },
  [orange]:  { attr: 3, level: 10, hp_page: "1", hp: "75", atk: "15" },
  [penguin]: { attr: 2, level: 10, hp_page: "1", hp: "75", atk: "15" },
  [blueBoss]: { attr: 2, level: 10, hp_page: "3", hp: "450", atk: "24" },
  [redBoss]: { attr: 1, level: 10, hp_page: "4", hp: "500", atk: "27" },
  [owl]:     { attr: 3, level: 10, hp_page: "3", hp: "450", atk: "24" },
};
