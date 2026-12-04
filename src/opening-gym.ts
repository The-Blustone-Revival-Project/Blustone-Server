import { cardInstance, starterReference } from "./bootstrap.js";
import { economy } from "./economy-data.js";
import { nextHunterIdentity } from "./economy-exchange.js";
import { mergeCardBook, type LocalGameState } from "./game.js";
import { hunterRegistrationTime } from "./hunter-registration.js";
import { trainingCurve } from "./training.js";

export type GymLesson = "train" | "advance";

export function openingGymCaptain(game: LocalGameState) {
  if (game.opening_recruit === undefined || !game.cleared_stage_ids.includes("n_01_07")) return;
  return game.starter_cards.find(card => card.ref_id === "009" && Number(card.rank) === 1 && Number(card.awk_step) === 0);
}

const lessons = {
  train: {key:"gym_training_partner_id", ref:economy.opening.gymTrainingPartner, rank:2},
  advance: {key:"gym_advancement_partner_id", ref:economy.opening.gymAdvancementPartner, rank:1},
} as const;

export function isOpeningGymPair(game: LocalGameState, lesson: GymLesson, target: number, sources: number[]) {
  const {key,ref} = lessons[lesson];
  return openingGymCaptain(game)?.inst_id === target && sources.length === 1 && game[key] === sources[0] &&
    game.recruited_cards.some(card => card.inst_id === sources[0] && card.ref_id === ref);
}

// Call only on the detached transaction. A consumed partner's ID remains reserved.
export function openingGymPartner(game: LocalGameState, lesson: GymLesson) {
  const {key,ref,rank} = lessons[lesson];
  if (game[key] !== undefined)
    return game.recruited_cards.find(card => card.inst_id === game[key] && card.ref_id === ref);
  if (!starterReference.some(card => card.id === ref && card.base.is_source === 1 &&
      card.stat.some(stat => stat.rank === rank && stat.awk_step === 0)))
    throw new Error("Opening Trainer reference is unavailable");
  const id = nextHunterIdentity(game,1);
  const partner = {...cardInstance(id,ref,rank), lock:0, regdate:hunterRegistrationTime(Date.now())};
  const curve = trainingCurve(partner);
  if (!curve) throw new Error("Opening Trainer level table is unavailable");
  partner.exp = curve.maxExp;
  game.recruited_cards.push(partner);
  game.card_book = mergeCardBook(game.card_book,[partner]);
  game.next_card_inst_id = id + 1;
  game[key] = id;
  return partner;
}
