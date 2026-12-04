import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { artwork, readBalanceTable } from "./economy-data.js";
import { addEconomyItem } from "./economy-inventory.js";
import type { LocalGameState } from "./game.js";
import { debitProgressionMaterials } from "./hunter-progression.js";
import { repositoryPath } from "./paths.js";
import { ingestOwnedSkinInstances } from "./skin-materials.js";

interface Costume {
  ref_id: string;
  target_card: string;
  res_prefix: string;
  title: string;
  packs: {name: string; bytes: number; sha256: string}[];
}
const data = readBalanceTable<{
  terms: {
    ticketId: string; ticketPrice: number; singleManda: number; bundleManda: number;
    bundleDraws: number; ticketsPerBundle: number; ticketsPerDuplicate: number;
    weeklyStreakDays: number; weeklyStreakTickets: number;
  };
  skins: Costume[];
}>("boutique");
export const boutiqueTerms = data.terms;
const catalogue = new Map(data.skins.map(row => [row.ref_id,row]));
const approved = new Set(catalogue.keys());
if (catalogue.size !== 50) throw new Error("Boutique requires all fifty authored art records");

export type OwnedBoutiqueSkin = ReturnType<typeof ingestOwnedSkinInstances>[number];
export function normalizeBoutiqueInventory(raw: unknown): OwnedBoutiqueSkin[] {
  const owned = ingestOwnedSkinInstances({skin: raw},approved);
  if (new Set(owned.map(row=>row.ref_id)).size !== owned.length)
    throw new Error("Duplicate owned Boutique reference");
  const equipped = owned.filter(row=>row.is_equiped === 1).map(row=>catalogue.get(row.ref_id)!.target_card);
  if (new Set(equipped).size !== equipped.length) throw new Error("Multiple Boutique outfits equipped on one family");
  return owned;
}

const ownerCache = new Map<string, Costume[]>();
export function availableCostumes(): readonly Costume[] {
  const source = process.env.BLUSTONE_PACKAGE_NAMES ?? "";
  const packageMode = process.env.BLUSTONE_PACKAGE_MODE;
  if (packageMode !== "pkgi1" && packageMode !== "pkgi1-tree") return [];
  const packDir = path.resolve(process.env.BLUSTONE_PACKAGE_DIR ?? repositoryPath("resources","runtime","packages"));
  const assetDir = path.resolve(process.env.BLUSTONE_RESOURCE_ASSET_DIR ?? repositoryPath("resources","runtime","assets"));
  const key = JSON.stringify([packageMode,source,packDir,assetDir]);
  const cached = ownerCache.get(key);
  if (cached) return cached;
  const selected = new Set(source.split(",").map(value => value.trim()));
  const rows = data.skins.filter(row=>row.packs.every(pack=>selected.has(pack.name)));
  for (const row of rows) for (const pack of row.packs) {
    const preferred = path.join(packDir,pack.name);
    const bytes = readFileSync(existsSync(preferred) ? preferred : path.join(assetDir,pack.name));
    if (bytes.length !== pack.bytes || createHash("sha256").update(bytes).digest("hex") !== pack.sha256)
      throw new Error(`Boutique original asset differs: ${pack.name}`);
  }
  ownerCache.set(key,rows);
  return rows;
}

const neutralStats = {rank:0,awk_step:0,spd:"0",hp:"0",atk:"0",def:"0",hp_up:"0",atk_up:"0",def_up:"0",
  crt_chance:"0",crt_dmg:"0",penetration:"0",block_chance:"0",block_dec_dmg:"0",attr_enhance:"0",attr_resist:"0",hp_regen:"0"};
export function boutiqueReference() {
  const rows = availableCostumes();
  return {
    skin: rows.map(({ref_id,target_card,res_prefix,title},index)=>({
      ref_id,target_card,res_prefix,title,desc:"",victory:"",regdate:0,order:index+1,dialog_list:[],price:[],
    })),
    // The client divides by a collection threshold. Keep it positive and all
    // combat modifiers neutral, independent of owned quantity.
    bonus: rows.length ? [{target_cnt: rows.length, ...neutralStats}] : [],
  };
}

export function boutiqueItemReference() {
  const thumbnailId = artwork.localPresentation.neutralEpisodeRewardTile.sprite[0];
  return { id:boutiqueTerms.ticketId,name:"Boutique Ticket",desc:"Spend Boutique Tickets in My Info.",
    use_type:0,effect:"",thumbnail_id:thumbnailId,rank:1,sell_price:0,collect_qty:0 };
}

export function boutiqueInstances(game: LocalGameState | undefined) {
  const owned = normalizeBoutiqueInventory(game?.skin_inventory ?? []);
  const available = new Set(availableCostumes().map(row=>row.ref_id));
  if (owned.some(row=>!available.has(row.ref_id))) throw new Error("Owned Boutique original art is unavailable");
  for (const card of [...(game?.starter_cards ?? []),...(game?.recruited_cards ?? [])]) {
    const id = card.skin_ref_id;
    if (id && id !== `Default_${card.ref_id}` &&
        !owned.some(row=>row.ref_id===id && row.is_equiped===1 && catalogue.get(row.ref_id)?.target_card===card.ref_id))
      throw new Error("Owned Boutique equipment does not match the saved Hunter");
  }
  return owned;
}

function ownedSkinId(raw: unknown) {
  if (raw === -1 || raw === "-1") return -1;
  const id = typeof raw === "string" && /^[1-9]\d*$/.test(raw) ? Number(raw) : raw;
  if (typeof id !== "number" || !Number.isSafeInteger(id) || id < 1)
    throw new TypeError("Expected an exact Boutique instance ID");
  return id;
}

export function markCostumeSeen(game: LocalGameState, rawId: unknown) {
  const id = ownedSkinId(rawId);
  const row = (game.skin_inventory ?? []).find(skin=>skin.inst_id===id);
  if (!row) throw new Error("Boutique instance is not owned");
  const changed = row.is_seen === 0;
  row.is_seen = 1;
  return changed;
}

export function equipCostume(game: LocalGameState, cardRef: unknown, rawId: unknown) {
  const id = ownedSkinId(rawId);
  const family = [...game.starter_cards,...game.recruited_cards].filter(card=>card.ref_id===cardRef);
  if (typeof cardRef !== "string" || !family.length || !data.skins.some(row=>row.target_card===cardRef))
    throw new Error("Equip requires an owned Hunter of the matching family");
  const owned = game.skin_inventory ?? [];
  const equipped = owned.find(row=>row.inst_id===id);
  if (id !== -1 && (!equipped || catalogue.get(equipped.ref_id)?.target_card !== cardRef))
    throw new Error("Boutique instance cannot be equipped to that Hunter");
  const refId = equipped?.ref_id ?? `Default_${cardRef}`;
  let changed = false;
  for (const row of owned.filter(row=>catalogue.get(row.ref_id)?.target_card===cardRef)) {
    const next = Number(row.inst_id===id);
    changed ||= row.is_equiped !== next;
    row.is_equiped = next;
  }
  for (const card of family) {
    changed ||= card.skin_ref_id !== refId || card.skin_id !== refId;
    card.skin_ref_id = refId;
    card.skin_id = refId;
  }
  return changed;
}

function grantCostume(game: LocalGameState, skin: Costume) {
  const owned = game.skin_inventory ??= [];
  if (owned.some(row=>row.ref_id===skin.ref_id)) return false;
  const inst_id = Math.max(2_000_000_000,...owned.map(row=>row.inst_id))+1;
  if (!Number.isSafeInteger(inst_id)) throw new Error("Boutique inventory is full");
  owned.push({inst_id,ref_id:skin.ref_id,is_seen:0,is_equiped:0});
  const count = owned.length;
  for (const card of [...game.starter_cards,...game.recruited_cards]) card.skin_total_count = count;
  return true;
}

/** Call on the detached event exchange candidate. */
export function grantEventCostume(game: LocalGameState, skinRef: string) {
  const skin = availableCostumes().find(row=>row.ref_id===skinRef);
  if (!skin || !grantCostume(game,skin)) throw new Error("Event costume is unavailable or already owned");
  return skin.title;
}

export function buyCostumeWithTickets(game: LocalGameState, ref: string) {
  const skin = availableCostumes().find(row=>row.ref_id===ref);
  if (!skin || game.skin_inventory?.some(row=>row.ref_id===ref))
    throw new Error("Boutique outfit is unavailable or already owned");
  const {items} = debitProgressionMaterials(game,[{ref_id:boutiqueTerms.ticketId,qty:boutiqueTerms.ticketPrice}]);
  game.items = items;
  grantCostume(game,skin);
  return skin.title;
}

export function drawCostumes(game: LocalGameState, bundle: boolean, random: () => number = Math.random) {
  const pool = availableCostumes();
  if (pool.length === 0) throw new Error("Boutique banner is unavailable");
  const {singleManda,bundleManda,bundleDraws,ticketsPerBundle,ticketsPerDuplicate} = boutiqueTerms;
  const cost = bundle ? bundleManda : singleManda;
  for (const value of [game.gacha_free_qty,game.gacha_iap_qty]) {
    if (!Number.isSafeInteger(value) || value < 0 || value > 0xffff_ffff) throw new Error("Invalid Manda wallet");
  }
  if (game.gacha_free_qty + game.gacha_iap_qty < cost) throw new Error("Insufficient Manda");
  const free = Math.min(cost,game.gacha_free_qty);
  let tickets = bundle ? ticketsPerBundle : 0;
  const outfits = Array.from({length:bundle ? bundleDraws : 1},()=>{
    const sample = random();
    if (!Number.isFinite(sample) || sample < 0 || sample >= 1) throw new Error("Invalid Boutique draw sample");
    const skin = pool[Math.floor(sample * pool.length)];
    if (!grantCostume(game,skin)) {
      tickets += ticketsPerDuplicate;
      return `${skin.title} (duplicate)`;
    }
    return skin.title;
  });
  if (tickets) addEconomyItem(game,boutiqueTerms.ticketId,tickets);
  game.gacha_free_qty -= free;
  game.gacha_iap_qty -= cost-free;
  return outfits.join(", ");
}

export function boutiqueExchangeRows(game: LocalGameState) {
  const available = availableCostumes();
  if (!available.length) return [];
  const total = game.items.filter(row=>row.ref_id===boutiqueTerms.ticketId&&row.lock===0).reduce((sum,row)=>sum+row.qty,0);
  return [
    {id:"boutique-ticket",name:"Boutique Tickets",qty:total,choices:available
      .filter(skin=>!game.skin_inventory?.some(row=>row.ref_id===skin.ref_id))
      .map(skin=>({id:skin.ref_id,label:`${skin.title} · ${boutiqueTerms.ticketPrice} tickets`}))},
    {id:"boutique-manda",name:"Manda for Boutique",qty:game.gacha_free_qty+game.gacha_iap_qty,choices:[
      {id:"boutique-single",label:`One outfit draw · ${boutiqueTerms.singleManda} Manda`},
      {id:"boutique-bundle",label:`Eleven outfit draws · ${boutiqueTerms.bundleManda} Manda`},
    ]},
  ].filter(row=>row.choices.length);
}

export function weeklyBoutiqueAward(counters: Record<string, number>, day: number) {
  const week = Math.floor((day+3)/7); // UTC Monday
  if (counters.boutiqueWeek !== week) {
    counters.boutiqueWeek = week;
    counters.boutiquePaid = 0;
    counters.boutiqueStreak = 0;
  }
  if (counters.boutiqueDay === day) return undefined;
  counters.boutiqueStreak = counters.boutiqueDay === day-1 ? counters.boutiqueStreak+1 : 1;
  counters.boutiqueDay = day;
  if (counters.boutiquePaid || counters.boutiqueStreak < boutiqueTerms.weeklyStreakDays) return undefined;
  counters.boutiquePaid = 1;
  return {ref_id:boutiqueTerms.ticketId,qty:boutiqueTerms.weeklyStreakTickets};
}
