import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {createServer} from "node:net";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
import {setTimeout as delay} from "node:timers/promises";
import crypto from "node:crypto";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL('../',import.meta.url));
const repositoryPath=(...parts)=>path.join(root,...parts);

const dir=mkdtempSync(path.join(tmpdir(),"blustone-startup-"));
const probe=createServer();
probe.listen(0,"127.0.0.1");await once(probe,"listening");
const address=probe.address();assert.ok(address && typeof address!=="string");
await new Promise((resolve,reject)=>probe.close(error=>error?reject(error):resolve()));
const port=String(address.port);
const child=spawn(process.execPath,[repositoryPath("dist/src/server.js")],{
  cwd:dir,stdio:"pipe",env:{...process.env,BLUSTONE_PACKAGE_NAMES:"E_NEW.jet",BLUSTONE_CAMPAIGN:"minimal",BLUSTONE_MONSTER_IDS:"M999",BLUSTONE_STATE_FILE:path.join(dir,"state.json"),
    BLUSTONE_BIND_HOST:"127.0.0.1",BLUSTONE_PORT:port},
});
const finished=once(child,"exit");
let log="";child.stderr.on("data",chunk=>{log+=chunk});child.stdout.on("data",chunk=>{log+=chunk});
try{
  const url="http://127.0.0.1:"+port;
  let manifest="";
  for(let tries=0;tries<100&&!manifest;tries++){
    if(child.exitCode!==null)throw new Error(log);
    try{const reply=await fetch(url+"/reslist_1634804.list");if(reply.ok)manifest=await reply.text();}catch{}
    if(!manifest)await delay(100);
  }
  assert.deepEqual(manifest.split(/\r?\n/).slice(0,2),["1634804","777"],log);
  const status=await (await fetch(url+"/healthz")).json();
  assert.equal(status.resource_version,1634804);
  const pair=crypto.generateKeyPairSync('ec',{namedCurve:'secp384r1'});
  const exchange=await fetch(url+'/shared_secret/Exchange',{method:'POST',body:new URLSearchParams({
    publicKey:pair.publicKey.export({format:'der',type:'spki'}).toString('base64url')})});
  assert.equal(exchange.status,200);
  const pub=Buffer.from(await exchange.arrayBuffer());
  const key=crypto.createHash('sha384').update(crypto.diffieHellman({privateKey:pair.privateKey,
    publicKey:crypto.createPublicKey({key:pub,format:'der',type:'spki'})})).digest();
  const sign=bytes=>crypto.createHmac('sha384',key).update(bytes).digest('base64');
  assert.equal(exchange.headers.get('pv-signature'),sign(pub));
  async function post(route,params) {
    const plain=Buffer.from(new URLSearchParams(params).toString());
    const cipher=crypto.createCipheriv('aes-256-cbc',key.subarray(0,32),key.subarray(32));
    const response=await fetch(url+route,{method:'POST',headers:{'content-type':'application/octet-stream',
      'pv-accesstoken':exchange.headers.get('pv-accesstoken'),'pv-signature':sign(plain)},
      body:Buffer.concat([cipher.update(plain),cipher.final()])});
    assert.equal(response.status,200,route);
    const decipher=crypto.createDecipheriv('aes-256-cbc',key.subarray(0,32),key.subarray(32));
    const bytes=Buffer.concat([decipher.update(Buffer.from(await response.arrayBuffer())),decipher.final()]);
    assert.equal(response.headers.get('pv-signature'),sign(bytes),route);
    const payload=JSON.parse(bytes.toString());assert.equal(payload.result_code,1,route);
    return payload.ret_data;
  }
  const guest=await post('/v2/account/RegisterGuest',{device_id:'canonical-install-check'});
  const auth={otp:guest.otp,pvid:String(guest.pvid)};
  await post('/lobby/Enter',auth);
  const cards=await post('/reference/GetCard',auth);
  assert.equal(cards.filter(card=>card.base.is_source===0).length,113);
  assert.equal(cards.find(card=>card.base.id==='009').base.is_main,1);
  const stages=await post('/reference/GetStage',auth);
  assert.equal(stages.filter(stage=>/^n_\d{2}_\d{2}$/.test(stage.id)).length,190);
  const markets=await post('/lobby/GetShopInst',auth);
  assert.equal(markets.list.length,6);
  const skins=await post('/reference/GetSkinRef',auth);
  assert.equal(skins.skin.length,50);
  const resource=manifest.split(/\r?\n/)[3].split(",")[0];
  const range=await fetch(url+'/'+resource+'_1634804.pkg',{headers:{Range:'bytes=0-63'}});
  assert.equal(range.status,206);assert.equal((await range.arrayBuffer()).byteLength,64);
  console.log("Independent server boot, signed/encrypted guest login, 113 ordinary Hunter references, six Markets, 50 outfits, 777 package manifest and ranged download passed.");
}finally{child.kill("SIGTERM");await finished;rmSync(dir,{recursive:true,force:true});}
