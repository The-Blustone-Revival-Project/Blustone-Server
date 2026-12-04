import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {mkdtempSync,readFileSync,mkdirSync,rmdirSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {createApp} from '../src/server.js';
import {ServerState} from '../src/state.js';
import {FIXTURE_FUEL_ID,FIXTURE_FUEL_AP,SECOND_FUEL_ID} from '../src/supply.js';
import {earnSpecialSupply} from '../src/special-supply.js';

const directory=mkdtempSync(path.join(tmpdir(),'blustone-supply-atomic-http-')),file=path.join(directory,'state.json');
const clock=Date.now;let now=1_800_000_000_999;Date.now=()=>now;
const context=createApp({baseUrl:'http://127.0.0.1',stateFile:file});
const listener=context.app.listen(0,'127.0.0.1');
try {
  await new Promise<void>((resolve,reject)=>{listener.once('listening',resolve);listener.once('error',reject);});
  const address=listener.address();assert.ok(address&&typeof address!=='string');assert.notEqual(address.port,8080);
  const base=`http://127.0.0.1:${address.port}`;context.state.baseUrl=base;
  const pair=crypto.generateKeyPairSync('ec',{namedCurve:'secp384r1'});
  const exchange=await fetch(base+'/shared_secret/Exchange',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},
    body:new URLSearchParams({publicKey:pair.publicKey.export({format:'der',type:'spki'}).toString('base64url')})});
  assert.equal(exchange.status,200);const pub=Buffer.from(await exchange.arrayBuffer());
  const key=crypto.createHash('sha384').update(crypto.diffieHellman({privateKey:pair.privateKey,
    publicKey:crypto.createPublicKey({key:pub,format:'der',type:'spki'})})).digest();
  const token=exchange.headers.get('pv-accesstoken');assert.ok(token);
  const sign=(bytes:Buffer)=>crypto.createHmac('sha384',key).update(bytes).digest('base64');
  assert.equal(exchange.headers.get('pv-signature'),sign(pub));
  const secure=async(route:string,payload:Record<string,string>)=>{
    const plain=Buffer.from(String(new URLSearchParams(payload))),aes=crypto.createCipheriv('aes-256-cbc',key.subarray(0,32),key.subarray(32));
    const response=await fetch(base+route,{method:'POST',headers:{'content-type':'application/octet-stream','pv-accesstoken':token,'pv-signature':sign(plain)},
      body:new Uint8Array(Buffer.concat([aes.update(plain),aes.final()]))});
    const bytes=Buffer.from(await response.arrayBuffer());
    if(!response.headers.get('content-type')?.startsWith('application/octet-stream'))return {status:response.status,body:JSON.parse(bytes.toString())};
    const decipher=crypto.createDecipheriv('aes-256-cbc',key.subarray(0,32),key.subarray(32));
    const decoded=Buffer.concat([decipher.update(bytes),decipher.final()]);assert.equal(response.headers.get('pv-signature'),sign(decoded));
    return {status:response.status,body:JSON.parse(decoded.toString())};
  };
  const registered=await secure('/v2/account/RegisterGuest',{device_id:'supply-atomic-http'});assert.equal(registered.body.result_code,1);
  const auth={pvid:String(registered.body.pvid),otp:registered.body.ret_data.otp};
  const entered = await secure('/lobby/Enter', auth);
  assert.equal(entered.body.result_code, 1);
  assert.equal(entered.body.ret_data.user.ap_charge_time, 1_800_000_361);
  assert.equal(entered.body.ret_data.user.bp_charge_time, 1_800_001_801);
  const state=context.state as any,game=state.gameByPvid.get(Number(auth.pvid));
  // A pending first-clear award from an existing calendar must coexist with a new parcel.
  earnSpecialSupply(game.special_supply,'n_01_01');
  game.gacha_free_qty=17;game.gacha_iap_qty=13;state.persist();
  const request=(route:string,extra:Record<string,string>)=>secure(route,{...auth,...extra});
  const failBoth=async(route:string,extra:Record<string,string>)=>{
    for(const kind of ['write','rename']) {
      const bytes=readFileSync(file),before=structuredClone(game),supply=game.special_supply,rows=supply.rows;
      const bonusCalendar = game.login_bonus, bonusClaims = bonusCalendar.claimed;
      const blocked=path.join(directory,'blocked-'+kind);mkdirSync(kind==='write'?file+'.tmp':blocked);
      if(kind==='rename')state.stateFile=blocked;
      try {
        const failure=await request(route,extra);assert.equal(failure.status,500);assert.notEqual(failure.body.result_code,1);
        assert.equal(failure.body.ret_data?.target_inst,undefined);assert.equal(failure.body.ret_data?.target_inst_id,undefined);
      } finally {
        state.stateFile=file;rmdirSync(kind==='write'?file+'.tmp':blocked);
        if(existsSync(blocked+'.tmp'))rmSync(blocked+'.tmp');
      }
      assert.equal(state.gameByPvid.get(Number(auth.pvid)),game);assert.equal(game.special_supply,supply);assert.equal(supply.rows,rows);
      assert.equal(game.login_bonus, bonusCalendar);
      assert.equal(game.login_bonus.claimed, bonusClaims);
      assert.deepEqual(game,before);assert.deepEqual(readFileSync(file),bytes);
    }
  };
  const special='/supply/SpecialListReward',activity='/supply/ActivityReward';
  const calendar = '/lobby/V2_GetSupplyInst';
  const loginReward = '/supply/LoginBonusReward';
  await failBoth('/supply/RefreshSpecialList', {});
  await failBoth(calendar, {});
  const activityRefresh = await request('/supply/Refresh', {});
  assert.equal(activityRefresh.body.result_code, 1);
  assert.equal(activityRefresh.body.ret_data.login_bonus, undefined);
  assert.deepEqual(activityRefresh.body.ret_data.special.map((row:any)=>row.gold), [10,500]);
  assert.deepEqual(activityRefresh.body.ret_data.activity,[{id:FIXTURE_FUEL_ID,status:1},{id:SECOND_FUEL_ID,status:0}]);
  const ids=game.special_supply.rows.map((r:any)=>r.id);
  assert.equal(game.login_bonus.eligible, 0);
  await failBoth(calendar, {});
  assert.notEqual((await request(loginReward, {target_cnt: '1'})).body.result_code, 1);

  game.ap = 1;
  game.bp = 1;
  game.ap_updated_at = Date.now() - 1_800_000;
  game.bp_updated_at = game.ap_updated_at;
  state.persist();
  await failBoth(calendar, {});
  assert.notEqual((await request(loginReward, {target_cnt: '1'})).body.result_code, 1);
  const persist = state.persist.bind(state);
  const committed: number[][] = [];
  state.persist = () => {
    persist();
    const saved = JSON.parse(readFileSync(file, 'utf8')).gameStates
      .find(([pvid]: [number, unknown]) => pvid === Number(auth.pvid))[1];
    committed.push([saved.ap, saved.bp, saved.login_bonus.eligible]);
  };
  let visits;
  try {
    visits = await Promise.all([request(calendar, {}), request(calendar, {})]);
  } finally {
    state.persist = persist;
  }
  assert.deepEqual(committed, [[6, 2, 1]], 'overlapping visits and due recovery share one commit');
  for (const visit of visits) {
    assert.equal(visit.status, 200);
    assert.equal(visit.body.result_code, 1);
    assert.deepEqual(visit.body.ret_data.login_bonus, {cur_value: 1, cycle: 1, cycle_log: []});
  }
  assert.equal(game.ap, 6);
  assert.equal(game.bp, 2);

  await failBoth(loginReward, {target_cnt: '1'});
  const bonusGold = game.gold;
  const claim = () => request(loginReward, {target_cnt: '1'});
  const claims = await Promise.all([claim(), claim()]);
  assert.ok(claims.every(response => response.status === 200));
  const successes = claims.filter(response => response.body.result_code === 1);
  assert.equal(successes.length, 1);
  const [bonus] = successes;
  assert.equal(game.gold, bonusGold + 100);
  assert.equal(game.vip_exp, 20);
  assert.deepEqual(game.login_bonus.claimed, [1]);
  assert.deepEqual(bonus.body.ret_data.reward.user, {
    gold: {cur: bonusGold + 100}, vip_exp: {prev: 0, cur: 20},
    iap: {paid: {prev: 13, cur: 13}, free: {prev: 17, cur: 22}},
  });
  assert.deepEqual(bonus.body.ret_data.inst, {cur_value: 1, cycle: 1, cycle_log: [1]});
  assert.notEqual((await request(loginReward, {target_cnt: '1'})).body.result_code, 1);

  await failBoth(special,{id_list:JSON.stringify([ids[0]])});
  const firstGold=game.gold;
  const first=await request(special,{id_list:JSON.stringify([ids[0]])});assert.equal(first.body.result_code,1);
  assert.deepEqual(first.body.ret_data,{target_inst_id:[ids[0]],user:{gold:{prev:firstGold,cur:firstGold+10}}});
  assert.equal(game.gacha_free_qty,22);assert.equal(game.gacha_iap_qty,13);
  await failBoth(special,{id_list:JSON.stringify(ids)});
  const second=await request(special,{id_list:JSON.stringify(ids)});assert.equal(second.body.result_code,1);
  assert.equal(second.body.ret_data.user.gold.cur,firstGold+510);
  const settled=readFileSync(file);mkdirSync(file+'.tmp');
  try {assert.deepEqual((await request(special,{id_list:JSON.stringify(ids)})).body.ret_data,{target_inst_id:ids});}
  finally {rmdirSync(file+'.tmp');}
  assert.deepEqual(readFileSync(file),settled,'Settled replay needs no persistence or extra award');
  game.ap=1;game.bp=1;game.ap_updated_at=Date.now()-86_400_000;game.bp_updated_at=game.ap_updated_at;state.persist();
  await failBoth(activity,{id:FIXTURE_FUEL_ID});
  const reward=await request(activity,{id:FIXTURE_FUEL_ID});assert.equal(reward.body.result_code,1);
  assert.deepEqual(reward.body.ret_data.target_inst,{id:FIXTURE_FUEL_ID,status:2});
  assert.equal(reward.body.ret_data.user.ap.cur,game.max_ap+FIXTURE_FUEL_AP);assert.equal(game.bp,game.max_bp);
  assert.equal(reward.body.ret_data.user.ap.ap_charge_time,1_800_000_361);
  assert.equal(reward.body.ret_data.user.ap.prev,undefined,'Native Activity AP branch reads only cur/time');
  assert.equal(game.gacha_free_qty,22);assert.equal(game.gacha_iap_qty,13);
  assert.notEqual((await request(activity,{id:SECOND_FUEL_ID})).body.result_code,1);
  now += 6*3_600_000 - 1;
  assert.notEqual((await request(activity,{id:SECOND_FUEL_ID})).body.result_code,1);
  now++;
  await failBoth(activity,{id:SECOND_FUEL_ID});
  const secondFuel=await request(activity,{id:SECOND_FUEL_ID});
  assert.deepEqual(secondFuel.body.ret_data.target_inst,{id:SECOND_FUEL_ID,status:2});
  assert.equal(secondFuel.body.ret_data.user.ap.cur,game.max_ap+2*FIXTURE_FUEL_AP);
  assert.notEqual((await request(activity,{id:SECOND_FUEL_ID})).body.result_code,1);
  const final=readFileSync(file);assert.notEqual((await request(activity,{id:FIXTURE_FUEL_ID})).body.result_code,1);
  new ServerState(base,file);assert.deepEqual(readFileSync(file),final);
  const cold=new ServerState(base,file);
  assert.notEqual(cold.claimActivitySupply({...auth,id:FIXTURE_FUEL_ID},{}).result_code,1);
  assert.notEqual(cold.claimActivitySupply({...auth,id:SECOND_FUEL_ID},{}).result_code,1);
  assert.notEqual(cold.claimLoginBonus({...auth,target_cnt:'1'},{}).result_code,1);
  assert.deepEqual(readFileSync(file),final);
  now += 86_400_000;
  await failBoth(calendar, {});
  const next=(await request(calendar, {})).body.ret_data;
  assert.deepEqual(next.activity,[{id:FIXTURE_FUEL_ID,status:1},{id:SECOND_FUEL_ID,status:0}]);
  assert.deepEqual(next.special.map((row:any)=>row.gold),[500]);
  assert.ok(next.special[0].id>ids[1]);
  assert.equal(next.login_bonus.cur_value,2);
} finally {
  await new Promise<void>((resolve,reject)=>listener.close(error=>error?reject(error):resolve()));Date.now=clock;
  assert.ok(path.resolve(directory).startsWith(path.resolve(tmpdir())+path.sep));rmSync(directory,{recursive:true,force:true});
}
console.log('Supply encrypted HTTP: earned Special single/mixed claims, exact targeted native receipts, actual write/rename500 rollback, due AP/BP regeneration committed with daily claim, Manda preservation, Login Bonus visit and claim retries, and restart once-only settlement passed.');
