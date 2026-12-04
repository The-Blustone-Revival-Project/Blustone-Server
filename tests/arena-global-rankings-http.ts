import assert from "node:assert/strict";
import crypto from "node:crypto";
import {execFileSync,spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {createServer} from "node:http";
import {mkdtempSync,readFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
import {ServerState} from "../src/state.js";
import {createApp} from "../src/server.js";
import {LOCAL_MAIL_PORTRAIT_PATH} from "../src/mail.js";

const start = (id: number) => ({target_pvid: String(id), is_revenge: "0", bid: "0", is_friendship: "0"});
const completion = (id: number) => ({target_pvid: String(id), is_revenge: "0", play_info: JSON.stringify({is_win: 1, clear_time: 10, dead_cnt: 0,
  player_total_hp: 100, player_total_hp_max: 100, enemy_total_hp: 0, enemy_total_hp_max: 300,
  atk_max: 181, atk_total: 300, atk_cnt: 2})});

const exporter = fileURLToPath(new URL(
  import.meta.url.endsWith(".ts") ? "../scripts/export-arena-standings.ts" : "../scripts/export-arena-standings.js",
  import.meta.url,
));
const dir=mkdtempSync(path.join(tmpdir(),"blustone-global-rank-http-")),file=path.join(dir,"state.json"),clock=Date.now;
Date.now=()=>1_800_000_000_000;
let server:ReturnType<typeof createServer>|undefined;
try {
  const seed=new ServerState("http://localhost",file);
  const actors=["global-http-self","global-http-peer","global-http-third"].map(device_id=>seed.registerGuest({device_id},{}).ret_data as any);
  let ctx=createApp({baseUrl:"http://127.0.0.1",stateFile:file}),base="";
  const listen=async()=>{
    server=createServer(ctx.app);await new Promise<void>(resolve=>server!.listen(0,"127.0.0.1",resolve));
    const address=server.address();if(!address||typeof address==="string")throw new Error("No ephemeral loopback port");
    base=`http://127.0.0.1:${address.port}`;ctx.state.baseUrl=base;
  };
  const close=async()=>{if(server?.listening)await new Promise<void>((resolve,reject)=>server!.close(error=>error?reject(error):resolve()));};
  await listen();
  const client=async(auth:any)=>{
    const pair=crypto.generateKeyPairSync("ec",{namedCurve:"secp384r1"});
    const exchange=await fetch(base+"/shared_secret/Exchange",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},
      body:new URLSearchParams({publicKey:pair.publicKey.export({format:"der",type:"spki"}).toString("base64url")})});
    assert.equal(exchange.status,200);const bytes=Buffer.from(await exchange.arrayBuffer()),token=exchange.headers.get("pv-accesstoken");assert.ok(token);
    const key=crypto.createHash("sha384").update(crypto.diffieHellman({privateKey:pair.privateKey,
      publicKey:crypto.createPublicKey({key:bytes,format:"der",type:"spki"})})).digest();
    const sign=(value:Buffer)=>crypto.createHmac("sha384",key).update(value).digest("base64");assert.equal(exchange.headers.get("pv-signature"),sign(bytes));
    return async(route:string,extra:Record<string,string>={})=>{
      const plain=Buffer.from(String(new URLSearchParams({pvid:String(auth.pvid),otp:String(auth.otp),...extra})));
      const cipher=crypto.createCipheriv("aes-256-cbc",key.subarray(0,32),key.subarray(32));
      const response=await fetch(base+route,{method:"POST",headers:{"content-type":"application/octet-stream","pv-accesstoken":token,"pv-signature":sign(plain)},
        body:new Uint8Array(Buffer.concat([cipher.update(plain),cipher.final()]))});assert.equal(response.status,200);
      const encrypted=response.headers.get("content-type")?.startsWith("application/octet-stream")===true;
      let text:string;
      if(encrypted){
        const decipher=crypto.createDecipheriv("aes-256-cbc",key.subarray(0,32),key.subarray(32));
        const value=Buffer.concat([decipher.update(Buffer.from(await response.arrayBuffer())),decipher.final()]);
        assert.equal(response.headers.get("pv-signature"),sign(value));text=value.toString("utf8");
      }else text=await response.text();
      const result=JSON.parse(text);if(result.result_code===1)assert.equal(encrypted,true);return result;
    };
  };
  const clients=await Promise.all(actors.map(client));
  for(const call of clients)assert.equal((await call("/lobby/Enter")).result_code,1);
  const [self,peer]=clients;
  assert.equal((await self("/arena/GetGlobalRankList",{page:"1",page_scale:"10"})).result_code,2001);
  for(let index=0;index<clients.length;index++) {
    const call=clients[index];assert.equal((await call("/arena/Enter")).result_code,1);
    const owned=(await call("/lobby/GetCardInven")).ret_data;
    assert.ok(Array.isArray(owned));
    const members=owned.slice(0,4).map((card:any)=>card.inst_id);
    assert.equal((await call("/world/SetDeck",{deck_info:JSON.stringify([{type:5,list:[...members,0]}])})).result_code,1);
  }
  for(let index=0;index<clients.length;index++) {
    const call=clients[index], target=actors[index===0?1:0].pvid;
    const wins=index===0?1:index===1?2:0;
    for(let win=0;win<wins;win++) {
      assert.equal((await call("/arena/BattleStart",start(target))).result_code,1);
      if (index === 0) {
        const activeSave = readFileSync(file);
        const refused = spawnSync(process.execPath, [...process.execArgv, exporter, file, "1", "1"], {encoding: "utf8"});
        assert.equal(refused.status, 1);
        assert.equal(refused.stdout, "");
        assert.match(refused.stderr, /Finish active Arena attempts/);
        assert.deepEqual(readFileSync(file), activeSave);
      }
      assert.equal((await call("/arena/BattleComplete", completion(target))).result_code,1);
    }
  }
  const stable=readFileSync(file),page=(await self("/arena/GetGlobalRankList",{page:"1",page_scale:"2"}));
  const savedPreviewFlag = process.env.BLUSTONE_LAB_ARENA_WEEKLY_PREVIEW;
  const savedStandings = process.env.BLUSTONE_LAB_ARENA_PREVIOUS_STANDINGS_JSON;
  const exported = execFileSync(process.execPath, [
    ...process.execArgv, exporter, file, "1", "1",
  ], {encoding: "utf8"}).trim();
  const {rows: closingRows} = JSON.parse(exported);
  assert.deepEqual(closingRows.map((row: {pvid: number; point: number}) => [row.pvid, row.point]),
    [[actors[1].pvid, 20], [actors[0].pvid, 10]]);
  assert.deepEqual(readFileSync(file), stable, "Standings export preserves exact save bytes");
  try {
    delete process.env.BLUSTONE_LAB_ARENA_WEEKLY_PREVIEW;
    delete process.env.BLUSTONE_LAB_ARENA_PREVIOUS_STANDINGS_JSON;
    await close(); ctx = createApp({baseUrl:"http://127.0.0.1",stateFile:file}); await listen();
    const ordinary = await self("/reference/GetBattle");
    assert.equal(ordinary.result_code, 1);
    assert.equal(ordinary.ret_data.weekly_reward.length, 1);
    assert.equal(ordinary.ret_data.weekly_reward[0].honor, 200);
    assert.deepEqual((await self("/arena/PrevSeasonRanking")).ret_data, []);

    process.env.BLUSTONE_LAB_ARENA_WEEKLY_PREVIEW = "1";
    process.env.BLUSTONE_LAB_ARENA_PREVIOUS_STANDINGS_JSON = exported;
    await close(); ctx = createApp({baseUrl:"http://127.0.0.1",stateFile:file}); await listen();
    delete process.env.BLUSTONE_LAB_ARENA_WEEKLY_PREVIEW;
    const preview = await self("/reference/GetBattle");
    const items = await self("/reference/GetItem");
    assert.equal(items.result_code, 1);
    assert.deepEqual(items.ret_data.item.filter((row: {id: string}) => row.id === "FMD1")
      .map((row: {thumbnail_id: string}) => row.thumbnail_id), ["IT_FMD_S"]);
    assert.equal(preview.result_code, 1);
    assert.deepEqual(preview.ret_data.weekly_reward, ordinary.ret_data.weekly_reward);
    assert.deepEqual(preview.ret_data.league, ordinary.ret_data.league);
    const previous = await self("/arena/PrevSeasonRanking", {app_ver: "2.8.0.1", app_code: "SR", market: "1"});
    assert.equal(previous.result_code, 1);
    assert.deepEqual(previous.ret_data, closingRows);
    const rankIds = previous.ret_data.map((row: {pvid: number; img: string}) => {
      assert.equal(row.img, "");
      return row.pvid;
    });
    const profiles = await self("/relation/GetTargetUserInfo", {list: JSON.stringify(rankIds)});
    assert.equal(profiles.result_code, 1);
    assert.deepEqual(profiles.ret_data.list.map((row: {pvid: number}) => row.pvid), rankIds);
    const urls = new Set(profiles.ret_data.list.map((row: {profile_url: string}) => row.profile_url));
    const portraitUrl = base + LOCAL_MAIL_PORTRAIT_PATH;
    assert.deepEqual(urls, new Set([portraitUrl]));
    const portrait = await fetch(portraitUrl);
    assert.equal(portrait.status, 200);
    assert.match(portrait.headers.get("content-type") ?? "", /image\/png/);
    const png = Buffer.from(await portrait.arrayBuffer());
    assert.equal(png.readUInt32BE(16), 100);
    assert.equal(png.readUInt32BE(20), 100);
    const entry = await self("/arena/Enter");
    assert.equal(entry.ret_data.arena.season.season_no, 2);
    assert.equal(entry.ret_data.user.battle.season_no, 2);
    assert.equal(entry.ret_data.user.is_weekly_reward, 0);
    const claim = await self("/arena/WeeklyReward", {app_code: "SR", market: "1"});
    assert.equal(claim.result_code, 2001);
    assert.deepEqual(readFileSync(file), stable, "Encrypted reference reads preserve exact save bytes");

    const fresh = await client(actors[0]);
    const beforeFirstRead = readFileSync(file);
    assert.deepEqual((await fresh("/arena/PrevSeasonRanking")).ret_data, closingRows);
    assert.equal((await fresh("/arena/PrevSeasonRanking", {otp: ""})).result_code, 2001);
    assert.equal((await fresh("/arena/PrevSeasonRanking", {pvid: String(actors[1].pvid)})).result_code, 2001);
    assert.deepEqual(readFileSync(file), beforeFirstRead);
    // Exchange persists all transport bindings, including any earlier in-memory writes.
    await client(actors[1]);
    const bindings = JSON.parse(readFileSync(file, "utf8")).sessionBindings;
    assert.deepEqual(bindings.slice(-2).map(([, pvid]: [string, number]) => pvid), [0, 0]);
  } finally {
    if (savedPreviewFlag === undefined) delete process.env.BLUSTONE_LAB_ARENA_WEEKLY_PREVIEW;
    else process.env.BLUSTONE_LAB_ARENA_WEEKLY_PREVIEW = savedPreviewFlag;
    if (savedStandings === undefined) delete process.env.BLUSTONE_LAB_ARENA_PREVIOUS_STANDINGS_JSON;
    else process.env.BLUSTONE_LAB_ARENA_PREVIOUS_STANDINGS_JSON = savedStandings;
  }
  assert.equal(page.result_code,1);assert.equal(page.ret_data.season_no,1);
  assert.deepEqual(page.ret_data.list.map((r:any)=>[r.battle.pvid,r.battle.rank,r.battle.rating_point]),[[actors[1].pvid,1,20],[actors[0].pvid,2,10]]);
  for(const rival of page.ret_data.list) {
    assert.deepEqual(Object.keys(rival).sort(),["nickname","thumbnail","profile_status","country_code","status","user_exp","vip_exp","chain_bonus","card_book","battle","deck","gem"].sort());
    assert.deepEqual(Object.keys(rival.deck),["inst_1","inst_2","inst_3","inst_4","inst_5"]);
    assert.deepEqual(rival.gem,[]);assert.deepEqual(rival.chain_bonus,[]);
  }
  const beforePaging = readFileSync(file);
  const second=await self("/arena/GetGlobalRankList",{page:"2",page_scale:"2"});assert.equal(second.result_code,1);
  assert.deepEqual(second.ret_data.list.map((r:any)=>[r.battle.pvid,r.battle.rank]),[[actors[2].pvid,3]]);
  assert.deepEqual((await self("/arena/GetGlobalRankList",{page:"4294967295",page_scale:"100"})).ret_data.list,[]);
  assert.equal((await self("/arena/GetGlobalRankList",{page:"0",page_scale:"10"})).result_code,2001);
  assert.deepEqual(readFileSync(file),beforePaging,"Pages and refusals do not alter clocks, rankings, cards or session state");
  assert.equal((await peer("/relation/Block",{target_list:JSON.stringify([actors[0].pvid])})).result_code,1);
  const blocked=readFileSync(file),visible=await self("/arena/GetGlobalRankList",{page:"1",page_scale:"10"});
  assert.deepEqual((await self("/arena/PrevSeasonRanking")).ret_data, []);
  assert.deepEqual(visible.ret_data.list.map((r:any)=>r.battle.rank),[2,3]);assert.deepEqual(readFileSync(file),blocked);
  // Recreate app/server from disk; original independent client sessions remain valid.
  await close();ctx=createApp({baseUrl:"http://127.0.0.1",stateFile:file});await listen();
  const restored=await self("/arena/GetGlobalRankList",{page:"1",page_scale:"10"});assert.equal(restored.result_code,1);
  assert.equal(restored.ret_data.season_no, 1);
  assert.equal(visible.ret_data.season_no, 2);
  assert.ok(visible.ret_data.list.every((row: any) => row.battle.season_no === 2));
  assert.deepEqual(restored.ret_data.list, visible.ret_data.list.map((row: any) =>
    ({ ...row, battle: { ...row.battle, season_no: 1 } })));
  assert.deepEqual(readFileSync(file),blocked);
  {
    const [, buyer] = clients;
    let now = Date.now();
    Date.now = () => now;
    const target=actors[2].pvid;
    for (let win = 0; win < 4; win++) {
      now += 1_800_000;
      assert.equal((await buyer("/arena/BattleStart", start(target))).result_code, 1);
      assert.equal((await buyer("/arena/BattleComplete", completion(target))).ret_data.user.honor.cur, 75 + win * 25);
    }
    assert.equal((await buyer("/arena/BattleComplete", completion(target))).ret_data.user.honor.cur, 150);
    // Page B contains the two-star trace lots.
    if (Math.floor(now / 43_200_000) % 2 === 0) now += 43_200_000;
    const shop = (await buyer("/lobby/GetShopInst")).ret_data.list.find((row: any) => row.shop_id === "local_market_fight_chips");
    const offer = shop.item_list.find((row: any) => row.item_id === "local_library_trace_002");
    assert.equal(offer.price, 150);
    const purchase = await buyer("/shop/BuyItem", {shop_id: shop.shop_id, item_id: offer.item_id,
      serial: String(offer.serial), price: String(offer.price), cnt: "1"});
    assert.equal(purchase.result_code, 1);
    assert.equal(purchase.ret_data.user.honor.cur, 0);
    assert.equal(purchase.ret_data.add_result.item[0].added, 5);
    const purchased = readFileSync(file);
    assert.equal((await buyer("/arena/BattleComplete", completion(target))).result_code, 2001);
    await close(); ctx = createApp({baseUrl: "http://127.0.0.1", stateFile: file}); await listen();
    assert.equal((await buyer("/arena/BattleComplete", completion(target))).result_code, 2001);
    assert.deepEqual(readFileSync(file), purchased);
    console.log("Encrypted Market purchase spent 150 earned chips; stale Arena replay refused before and after restart.");
  }
} finally {
  if(server?.listening)await new Promise<void>((resolve,reject)=>server!.close(error=>error?reject(error):resolve()));
  Date.now=clock;rmSync(dir,{recursive:true,force:true});
}
console.log("Global ranking encrypted HTTP: independent actual accounts/registered defense5/earned local ratings, complete native Defender pages, rank-preserving blocks, zero-write paging/refusal and restored app with persisted client keys passed; no native UI/peer ranked-combat claim.");
