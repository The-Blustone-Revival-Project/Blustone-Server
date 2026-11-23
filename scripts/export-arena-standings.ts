import {readFileSync} from "node:fs";
import {normalizeArena} from "../src/arena.js";
import {localArenaStandings, parseArenaPreviousStandings} from "../src/arena-rankings.js";

function exportStandings(file: string, serverId: number, seasonNo: number): string {
  const save = JSON.parse(readFileSync(file, "utf8"));
  if (!Array.isArray(save?.accounts) || !Array.isArray(save.gameStates))
    throw new TypeError("Expected accounts and game states");

  const accounts = new Map<number, {nickname: string; profileSettings?: {info_message?: string}}>();
  for (const account of save.accounts) {
    if (!account || !Number.isSafeInteger(account.serverId) || account.serverId < 1)
      throw new TypeError("Invalid saved account realm");
    if (account.serverId !== serverId) continue;
    if (!Number.isSafeInteger(account.pvid) || account.pvid < 1 || accounts.has(account.pvid))
      throw new TypeError("Invalid or duplicate realm account");
    accounts.set(account.pvid, account);
  }
  if (!accounts.size) throw new TypeError("Realm has no saved accounts");

  const standings = localArenaStandings(save.gameStates.flatMap((entry: unknown) => {
    if (!Array.isArray(entry) || entry.length !== 2 || !Number.isSafeInteger(entry[0]) || entry[0] < 1)
      throw new TypeError("Invalid saved game entry");
    const [pvid, game] = entry;
    if (!accounts.has(pvid)) return [];
    if (!game || typeof game !== "object" || Array.isArray(game)) throw new TypeError("Invalid realm game");
    const arena = normalizeArena(game.arena);
    if (arena.active) throw new TypeError("Finish active Arena attempts before exporting");
    return [{pvid, rating_point: arena.rating_point, win: arena.win, lose: arena.lose}];
  }));

  const rows = standings.filter(row => row.win > 0 || row.lose > 0).map(row => {
    const account = accounts.get(row.pvid)!;
    return {pvid: row.pvid, point: row.rating_point, country: "", nick: account.nickname,
      msg: account.profileSettings?.info_message ?? "", img: ""};
  });
  const snapshot = JSON.stringify({server_id: serverId, season_no: seasonNo, rows});
  parseArenaPreviousStandings(snapshot);
  return snapshot;
}

const [file, realm, season, ...extra] = process.argv.slice(2);
if (!file || !realm || !season || extra.length || !/^[1-9]\d*$/.test(realm) || !/^[1-9]\d*$/.test(season)) {
  process.stderr.write("Usage: export-arena-standings <disposable-save.json> <realm-id> <closing-season>\n");
  process.exitCode = 1;
} else {
  try {
    process.stdout.write(exportStandings(file, Number(realm), Number(season)) + "\n");
  } catch (error) {
    // JSON parse errors may echo parts of a private save.
    const detail = error instanceof TypeError || (error instanceof Error && error.message.startsWith("Malformed arena"))
      ? error.message : "Could not read the disposable save";
    process.stderr.write(detail + "\n");
    process.exitCode = 1;
  }
}
