import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {createServer} from 'node:http';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {repositoryPath} from '../src/paths.js';

const directory=mkdtempSync(path.join(tmpdir(),'blustone-expanded-progression-')),file=path.join(directory,'state.json');
const legacy052=path.join(directory,'old052.json'),legacy056=path.join(directory,'old056.json');
const previous={...process.env},clock=Date.now;Date.now=()=>1_800_000_000_000;
let server:ReturnType<typeof createServer>|undefined;
try {
  for(const key of Object.keys(process.env))if(key.startsWith('BLUSTONE_'))delete process.env[key];
  const baselineFile=repositoryPath('tests/fixtures/historical-game-data/current-e10-expanded-skills-progression.json');
  const profileFile=repositoryPath('tests/fixtures/historical-game-data/current-e10-expanded-character-progression.json');
  const baselineBytes=readFileSync(baselineFile),profileBytes=readFileSync(profileFile);
  const baseline=JSON.parse(baselineBytes.toString('utf8')),profile=JSON.parse(profileBytes.toString('utf8'));
  assert.equal(profile.preparedOnly,true);assert.equal(profile.expectedPackages,210);assert.equal(profile.resourceStamp,baseline.resourceStamp);
  assert.deepEqual(profile.env,{...baseline.env,BLUSTONE_MATERIAL_STAT_PROFILE:'archive-2019-expanded-projection',
    BLUSTONE_HUNTER_MIN_RANK_PROFILE:'expanded-material-catalogue-birth-rank-projection'},'Only the two explicit progression gates change');
  const compiled=import.meta.url.endsWith('.js'),moduleRoot=compiled?'dist/':'',extension=compiled?'js':'ts';
  const seeded=spawnSync(process.execPath,[...(compiled?[]:['--import','tsx']),'--input-type=module','--eval',`
    import assert from 'node:assert/strict';import {copyFileSync,readFileSync} from 'node:fs';
    import {ServerState} from './${moduleRoot}src/state.${extension}';
    import {starterReference,cardInstance} from './${moduleRoot}src/bootstrap.${extension}';
    import {mergeCardBook} from './${moduleRoot}src/game.${extension}';
    import {withPaidHunter} from './${moduleRoot}tests/hunter-recruitment-fixture.${extension}';
    Date.now=()=>1800000000000;
    const state=new ServerState('http://localhost',${JSON.stringify(file)});
    const auth=[0,1,2].map(i=>state.registerGuest({device_id:'expanded-progression-'+i},{}).ret_data);
    state.gameFor(state.accountFor(auth[0],{})).gacha_free_qty=90;
    const bright=await withPaidHunter('049',()=>state.gachaPremium({...auth[0],cnt:1,item_inst_id:0},{}));
    assert.equal(bright.result_code,1);assert.equal(bright.ret_data.card.ref_id,'049');assert.equal(bright.ret_data.card.rank,3);
    for(let i=0;i<auth.length;i++){
      const game=state.gameFor(state.accountFor(auth[i],{}));game.gold=13579+i;game.starter_cards[0].exp=610+i;
      game.starter_cards[0].skill_1_level=7;game.stage_stars['n_01_0'+(i+1)]=i+1;
      const mowgli={...cardInstance(game.starter_cards[1].inst_id,'002',1),exp:520+i};
      game.starter_cards[1]=mowgli;game.card_book=mergeCardBook(game.card_book,[mowgli]);
      game.decks[0].list=[mowgli.inst_id,game.starter_cards[0].inst_id,i===0?bright.ret_data.card.inst_id:0,0,0];
    }
    state.persist();
    const paid={};
    for(const [id,target] of [['052',${JSON.stringify(legacy052)}],['056',${JSON.stringify(legacy056)}]]){
      copyFileSync(${JSON.stringify(file)},target);const legacy=new ServerState('http://localhost',target);
      paid[id]=await withPaidHunter(id,()=>legacy.gachaPremium({...auth[0],cnt:1,item_inst_id:0},{}));
      assert.equal(paid[id].result_code,1);assert.equal(paid[id].ret_data.card.ref_id,id);assert.equal(paid[id].ret_data.card.rank,4);
      const historical=legacy.gameFor(legacy.accountFor(auth[0],{}));
      const oldCard=historical.recruited_cards.at(-1);oldCard.rank=1;
      for(const slot of [2,3,4,5])oldCard['skill_'+slot+'_level']=0;
      legacy.persist();
    }
    console.log(JSON.stringify({auth,refs:starterReference,items:state.itemReferenceDisplayRows(),paid,old052Games:JSON.parse(readFileSync(${JSON.stringify(legacy052)},'utf8')).gameStates}));
  `],{cwd:repositoryPath(),env:{...process.env,...baseline.env},encoding:'utf8',timeout:30_000,maxBuffer:4*1024*1024});
  assert.equal(seeded.status,0,seeded.stderr);const old=JSON.parse(seeded.stdout),auth=old.auth[0];
  const before=readFileSync(file),games=JSON.parse(before.toString('utf8')).gameStates;
  Object.assign(process.env,profile.env);delete process.env.BLUSTONE_STATE_FILE;
  const {createApp}=await import('../src/server.js'),{ServerState}=await import('../src/state.js');
  const ctx=createApp({baseUrl:'http://127.0.0.1',stateFile:file});
  assert.deepEqual(readFileSync(file),before,'Mode selection must not migrate any of three earned games');
  for(const historical of [legacy052,legacy056]){
    const bytes=readFileSync(historical);
    const restored=new ServerState('http://localhost',historical);
    const card=restored.gameFor(restored.accountFor(auth,{})).recruited_cards.at(-1);
    assert.equal(card?.rank,1);
    assert.deepEqual(readFileSync(historical),bytes,'Historical grade and save bytes are preserved');
  }
  assert.doesNotThrow(()=>new ServerState('http://localhost',file,{quickAdvancementMode:'local-owned-tickets'}));
  assert.deepEqual(readFileSync(file),before,'Explicit quick advancement startup leaves existing games byte-identical');
  server=createServer(ctx.app);await new Promise<void>(resolve=>server!.listen(0,'127.0.0.1',resolve));
  const address=server.address();assert.ok(address&&typeof address!=='string');assert.notEqual(address.port,8080);
  const base=`http://127.0.0.1:${address.port}`;ctx.state.baseUrl=base;
  const pair=crypto.generateKeyPairSync('ec',{namedCurve:'secp384r1'});
  const exchange=await fetch(base+'/shared_secret/Exchange',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},
    body:new URLSearchParams({publicKey:pair.publicKey.export({format:'der',type:'spki'}).toString('base64url')})});
  assert.equal(exchange.status,200);const pub=Buffer.from(await exchange.arrayBuffer()),token=exchange.headers.get('pv-accesstoken');assert.ok(token);
  const key=crypto.createHash('sha384').update(crypto.diffieHellman({privateKey:pair.privateKey,publicKey:crypto.createPublicKey({key:pub,format:'der',type:'spki'})})).digest();
  const sign=(bytes:Buffer)=>crypto.createHmac('sha384',key).update(bytes).digest('base64');assert.equal(exchange.headers.get('pv-signature'),sign(pub));
  const secure=async(route:string,values:Record<string,string>={})=>{
    const plain=Buffer.from(String(new URLSearchParams({...values,pvid:String(auth.pvid),otp:String(auth.otp)})));
    const cipher=crypto.createCipheriv('aes-256-cbc',key.subarray(0,32),key.subarray(32));
    const response=await fetch(base+route,{method:'POST',headers:{'content-type':'application/octet-stream','pv-accesstoken':token,'pv-signature':sign(plain)},
      body:new Uint8Array(Buffer.concat([cipher.update(plain),cipher.final()]))});
    assert.equal(response.status,200);assert.match(response.headers.get('content-type')??'',/^application\/octet-stream/);
    const decipher=crypto.createDecipheriv('aes-256-cbc',key.subarray(0,32),key.subarray(32));
    const bytes=Buffer.concat([decipher.update(Buffer.from(await response.arrayBuffer())),decipher.final()]);
    assert.equal(response.headers.get('pv-signature'),sign(bytes));return JSON.parse(bytes.toString('utf8'));
  };
  assert.equal((await secure('/lobby/Enter')).result_code,1);assert.deepEqual(JSON.parse(readFileSync(file,'utf8')).gameStates,games);
  const readsBefore=readFileSync(file),reference=await secure('/reference/GetCard');assert.equal(reference.result_code,1);const refs=reference.ret_data;
  assert.equal(refs.length,120);assert.deepEqual(refs,old.refs);
  const births:Record<string,number>={'021':2,'024':2,'039':3,'041':3,'052':4,'056':4};
  for(const [id,birth] of Object.entries(births)) {
    const row=refs.find((ref:any)=>ref.base.id===id);
    assert.equal(row.stat[0].rank,birth);assert.equal(row.stat[0].awk_step,0);
    assert.ok(row.stat.some((stat:any)=>stat.rank===1&&stat.awk_step===0));
  }
  const items=await secure('/reference/GetItem');assert.equal(items.result_code,1);
  assert.deepEqual(items.ret_data,old.items,"Retired progression switches leave native references and trace sources unchanged");
  const owner=games.find(([pvid]:any)=>pvid===auth.pvid)[1],owned=[...owner.starter_cards,...owner.recruited_cards];
  assert.deepEqual((await secure('/world/RefreshInven',{card_inst_list:JSON.stringify(owned.map(card=>card.inst_id))})).ret_data.card,owned);
  assert.deepEqual(JSON.parse(readFileSync(file,'utf8')).gameStates,games);assert.deepEqual(readFileSync(file),readsBefore);
  const beforeCouponRefusals = readFileSync(file);
  const couponTickets: Record<string, string>[] = [{}, { item_inst_id: '0' }];
  for (const gacha_type of ['3', '4', '7', '8']) {
    for (const ticket of couponTickets) {
      const reply = await secure('/shop/GachaPremium', { ...ticket, gacha_type, cnt: '1' });
      assert.equal(reply.result_code, 1);
      assert.deepEqual(reply.ret_data, {
        cnt: 0, card: null,
        user: { iap_qty: owner.gacha_iap_qty, free_iap_qty: owner.gacha_free_qty, gold: { cur: owner.gold } },
        error_code: 'GACHA_COUPON_UNRECONSTRUCTED', cost: 0, granted: 0,
      });
      assert.deepEqual(readFileSync(file), beforeCouponRefusals, 'Coupon refusal leaves the saved games byte-identical');
    }
  }
  const {withPaidHunter}=await import("./hunter-recruitment-fixture.js");
  const paid=await withPaidHunter("052",()=>secure('/shop/GachaPremium',{cnt:'1',gacha_type:'1',item_inst_id:'0'}));
  assert.deepEqual(paid,old.paid['052'],'Same paid receipt, fee and canonical birth grade across historical configuration switches');
  const expectedGames=structuredClone(old.old052Games),newOwner=expectedGames.find(([pvid]:any)=>pvid===auth.pvid)[1];
  const newCard=newOwner.recruited_cards.find((card:any)=>card.ref_id==='052');newCard.rank=4;
  for(const slot of [2,3,4])newCard[`skill_${slot}_level`]=1;
  assert.deepEqual(JSON.parse(readFileSync(file,'utf8')).gameStates,expectedGames,"The paid recruit changes only the owner’s paid state");
  assert.equal(newOwner.recruited_cards.length,owner.recruited_cards.length+1);assert.equal(newOwner.gacha_free_qty,owner.gacha_free_qty-30);
  const post052=readFileSync(file);new ServerState(base,file);assert.deepEqual(readFileSync(file),post052,'Valid new rank4 Windblade cold-loads without rewriting');
  const genovia=await withPaidHunter('056',()=>secure('/shop/GachaPremium',{cnt:'1',item_inst_id:'0'}));
  assert.equal(genovia.result_code,1);assert.equal(genovia.ret_data.card.ref_id,'056');assert.equal(genovia.ret_data.card.rank,4);
  assert.deepEqual(Object.keys(genovia.ret_data.card).sort(),Object.keys(old.paid['056'].ret_data.card).sort());
  const post056=JSON.parse(readFileSync(file,'utf8')),last=post056.gameStates.find(([pvid]:any)=>pvid===auth.pvid)[1];
  assert.equal(last.recruited_cards.length,owner.recruited_cards.length+2);assert.equal(last.gacha_free_qty,newOwner.gacha_free_qty-30);
  assert.deepEqual(post056.gameStates.slice(1),games.slice(1));const settled=readFileSync(file);new ServerState(base,file);assert.deepEqual(readFileSync(file),settled);
  assert.deepEqual(readFileSync(profileFile),profileBytes);assert.deepEqual(readFileSync(baselineFile),baselineBytes);
}finally{
  if(server?.listening)await new Promise<void>((resolve,reject)=>server!.close(error=>error?reject(error):resolve()));
  for(const key of Object.keys(process.env))if(!Object.hasOwn(previous,key))delete process.env[key];Object.assign(process.env,previous);
  Date.now=clock;rmSync(directory,{recursive:true,force:true});
}
console.log('Expanded progression encryptedHTTP: historical 210-package fixture comparison, canonical references and two historical rank-1 owners, three earned games, two real rank-4 purchases, and coupon refusal passed.');
