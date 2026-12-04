import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {mkdtempSync,readFileSync,writeFileSync,mkdirSync,rmdirSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {createApp} from '../src/server.js';
import {ServerState} from '../src/state.js';

const directory=mkdtempSync(path.join(tmpdir(),'blustone-mail-atomic-http-')),file=path.join(directory,'state.json');
const clock=Date.now;
let now=1_800_000_000_000;
Date.now=()=>now;
process.env.BLUSTONE_SOCIAL_OBJECTIVE_MODE="local-weekly";
process.env.BLUSTONE_VETERAN_GIFT_MODE="local-points";
process.env.BLUSTONE_VETERAN_POINTS_PER_TICKET="20";
const context=createApp({baseUrl:'http://127.0.0.1',stateFile:file});
const listener=context.app.listen(0,'127.0.0.1');
try {
  await new Promise<void>((resolve,reject)=>{listener.once('listening',resolve);listener.once('error',reject);});
  const address=listener.address();assert.ok(address&&typeof address!=='string');assert.notEqual(address.port,8080);
  const base=`http://127.0.0.1:${address.port}`;context.state.baseUrl=base;
  async function connect() {
    const pair=crypto.generateKeyPairSync('ec',{namedCurve:'secp384r1'});
    const exchange=await fetch(base+'/shared_secret/Exchange',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams({publicKey:pair.publicKey.export({format:'der',type:'spki'}).toString('base64url')})});
    assert.equal(exchange.status,200);const pub=Buffer.from(await exchange.arrayBuffer());
    const key=crypto.createHash('sha384').update(crypto.diffieHellman({privateKey:pair.privateKey,
      publicKey:crypto.createPublicKey({key:pub,format:'der',type:'spki'})})).digest();
    const token=exchange.headers.get('pv-accesstoken');assert.ok(token);
    const sign=(bytes:Buffer)=>crypto.createHmac('sha384',key).update(bytes).digest('base64');
    assert.equal(exchange.headers.get('pv-signature'),sign(pub));
    return async(route:string,payload:Record<string,string>)=>{
      const plain=Buffer.from(String(new URLSearchParams(payload))),aes=crypto.createCipheriv('aes-256-cbc',key.subarray(0,32),key.subarray(32));
      const response=await fetch(base+route,{method:'POST',headers:{'content-type':'application/octet-stream','pv-accesstoken':token,'pv-signature':sign(plain)},
        body:new Uint8Array(Buffer.concat([aes.update(plain),aes.final()]))});
      const bytes=Buffer.from(await response.arrayBuffer());
      if(!response.headers.get('content-type')?.startsWith('application/octet-stream'))return {status:response.status,body:JSON.parse(bytes.toString())};
      const decipher=crypto.createDecipheriv('aes-256-cbc',key.subarray(0,32),key.subarray(32));
      const decoded=Buffer.concat([decipher.update(bytes),decipher.final()]);assert.equal(response.headers.get('pv-signature'),sign(decoded));
      return {status:response.status,body:JSON.parse(decoded.toString())};
    };
  }
  const secure = await connect();
  const registered=await secure('/v2/account/RegisterGuest',{device_id:'mail-atomic-http'});assert.equal(registered.body.result_code,1);
  const auth={pvid:String(registered.body.pvid),otp:registered.body.ret_data.otp};
  assert.equal((await secure('/lobby/Enter',auth)).body.result_code,1);
  assert.equal((await secure('/mission/Start',{...auth,stage_id:'n_01_01'})).body.result_code,1);
  assert.equal((await secure('/mission/Complete',{...auth,stage_id:'n_01_01',play_info:'{"clear":1}'})).body.result_code,1);
  const state=context.state as any,game=state.gameByPvid.get(Number(auth.pvid));
  assert.equal(game.mail.received.length,1,'The accepted fixture win earns the existing LOCAL notice');
  const id=game.mail.received[0].id,mail=game.mail;
  const request=(operation:string,target_list:string)=>secure('/message/'+operation,{...auth,target_list});
  const failBoth=async(operation:string,target_list:string)=>{
    for(const kind of ['write','rename']) {
      const bytes=readFileSync(file),before=structuredClone(game),received=mail.received,deleted=mail.deleted,rows=[...received];
      const blocked=path.join(directory,'blocked-'+kind);mkdirSync(kind==='write'?file+'.tmp':blocked);
      if(kind==='rename')state.stateFile=blocked;
      try {
        const failed=await request(operation,target_list);assert.equal(failed.status,500);assert.notEqual(failed.body.result_code,1);
        assert.equal(failed.body.ret_data?.target_list,undefined);assert.equal(failed.body.ret_data?.unread_count,undefined);
      } finally {
        state.stateFile=file;rmdirSync(kind==='write'?file+'.tmp':blocked);
        if(existsSync(blocked+'.tmp'))rmSync(blocked+'.tmp');
      }
      assert.equal(game.mail,mail);assert.equal(mail.received,received);assert.equal(mail.deleted,deleted);
      for(let i=0;i<rows.length;i++)assert.equal(received[i],rows[i]);
      assert.deepEqual(game,before);assert.deepEqual(readFileSync(file),bytes);
    }
  };
  await failBoth('Read',String(id));
  assert.deepEqual((await request('Read',String(id))).body.ret_data,{unread_count:0,target_list:[id]});
  const beforeAttachment=readFileSync(file);
  assert.notEqual((await secure('/message/TakeAttachment',{...auth,message_id:String(id)})).body.result_code,1,
    'Native message_id request cannot invent an attachment for the owned notice');
  assert.deepEqual(readFileSync(file),beforeAttachment);
  await failBoth('Archive',String(id));
  assert.deepEqual((await request('Archive',String(id))).body.ret_data,{unread_count:0,target_list:[id]});
  await failBoth('RemoveReceived',id+',');
  assert.deepEqual((await request('RemoveReceived',id+',')).body.ret_data,{unread_count:0,target_list:[id]});
  assert.deepEqual(mail.deleted,[id]);assert.deepEqual(mail.received,[]);
  // Authored additional LOCAL rows exercise a mixed old-tombstone/fresh batch;
  // they are disposable test inputs, not new mail delivery or attachments.
  const extra=[mail.next_id++,mail.next_id++];
  mail.received.push(...extra.map(id=>({id,content:'Disposable batch fixture, no attachment.',created_datetime:1800000000,is_read:0,is_archived:0})));
  state.persist();
  const batch=[id,...extra],csv=batch.join(',')+',';
  await failBoth('RemoveReceived',csv);
  assert.deepEqual((await request('RemoveReceived',csv)).body.ret_data,{unread_count:0,target_list:batch});
  const settled=readFileSync(file),expected=structuredClone(game);
  mkdirSync(file+'.tmp');
  try {assert.deepEqual((await request('RemoveReceived',csv)).body.ret_data,{unread_count:0,target_list:batch});}
  finally {rmdirSync(file+'.tmp');}
  assert.deepEqual(readFileSync(file),settled,'Deleted retry performs no write or resurrection');
  assert.notEqual((await request('RemoveReceived',id+',999,')).body.result_code,1);
  assert.notEqual((await request('Read',String(extra[0]))).body.result_code,1);
  assert.deepEqual(readFileSync(file),settled);assert.deepEqual(game,expected);
  const cold=new ServerState(base,file);
  assert.deepEqual((cold as any).gameByPvid.get(Number(auth.pvid)),expected);
  assert.deepEqual(cold.mailAction('/message/RemoveReceived',{...auth,target_list:csv},{}).ret_data,{unread_count:0,target_list:batch});
  assert.deepEqual(readFileSync(file),settled);
  const peers=Array.from({length:3},(_,i)=>context.state.registerGuest({device_id:"mail-peer-"+i},{}).ret_data as {pvid:number;otp:string});
  const like=(peer:{pvid:number})=>secure("/relation/ToggleLike",{...auth,target_pvid:String(peer.pvid)});
  for (const peer of peers) assert.equal((await like(peer)).body.result_code,1);
  const inbox=async()=>(await secure("/message/GetReceivedList",auth)).body.ret_data.list;
  const ticketInventory=async()=>(await secure("/lobby/GetItemInven",auth)).body.ret_data.item.filter((r:{ref_id:string})=>r.ref_id==="GC6");
  const [pending]=await inbox();
  assert.deepEqual(pending.attachment.item_list,[{code:"GC6",quantity:1}]);
  assert.deepEqual(await ticketInventory(),[]);
  const message_id=String(pending.id);
  const take=()=>secure("/message/TakeAttachment",{...auth,message_id,app_ver:"1",market:"1",app_code:"_SR"});
  const webToken=(await secure("/pv_account/get_token",auth)).body.ret_data.token;
  const webClaim=(web_token:string,id=message_id)=>fetch(base+"/webview/my-info/claim-mail",{method:"POST",
    headers:{"content-type":"application/json"},body:JSON.stringify({web_token,message_id:id})});
  const page=async()=>(await fetch(base+"/webview/my-info?"+new URLSearchParams({web_token:webToken}))).text();
  assert.ok((await page()).includes('data-coupon="'+message_id+'"'));
  assert.equal((await webClaim("unissued")).status,403);
  assert.equal((await (await webClaim(context.state.accountFor(peers[0],{}).webToken)).json()).result_code,2001);
  const beforeClaim=readFileSync(file);
  mkdirSync(file+".tmp");
  try { assert.equal((await take()).status,500); }
  finally { rmdirSync(file+".tmp"); }
  assert.deepEqual(readFileSync(file),beforeClaim);
  assert.deepEqual(await ticketInventory(),[]);
  assert.equal((await inbox())[0].is_attachment_taken,0);
  const blocked=path.join(directory,"claim-rename");
  mkdirSync(blocked);
  state.stateFile=blocked;
  try { assert.equal((await webClaim(webToken)).status,500); }
  finally { state.stateFile=file; rmdirSync(blocked); rmSync(blocked+".tmp",{force:true}); }
  assert.deepEqual(readFileSync(file),beforeClaim);
  assert.deepEqual(await ticketInventory(),[]);
  assert.equal((await inbox())[0].is_attachment_taken,0);
  const receipt={message_id:pending.id,unread_count:0,content_result:{}};
  assert.deepEqual((await take()).body.ret_data,receipt);
  assert.deepEqual((await (await webClaim(webToken)).json()).ret_data,receipt);
  assert.ok(!(await page()).includes('data-coupon="'+message_id+'"'));
  const [ticket]=await ticketInventory();
  assert.equal(ticket.qty,1);
  const recipient=context.state.gameFor(context.state.accountFor(peers[0],{})),vip=recipient.vip_exp;
  assert.equal((await secure("/world/UseVIPTicket",{...auth,inst_id:String(ticket.inst_id),target_pvid:String(peers[0].pvid),qty:"1"})).body.result_code,1);
  assert.equal(recipient.vip_exp,vip+20);
  assert.deepEqual((await take()).body.ret_data,receipt);
  assert.equal((await ticketInventory()).reduce((sum:number,r:{qty:number})=>sum+r.qty,0),0);
  now+=7*86400_000;
  for (const peer of peers) {
    assert.equal((await like(peer)).body.ret_data.is_like,0);
    assert.equal((await like(peer)).body.ret_data.is_like,1);
  }
  const [next]=await inbox();
  assert.ok(next.id>pending.id);
  assert.equal((await (await webClaim(webToken,String(next.id))).json()).result_code,1);
  const reloaded=new ServerState(base,file);
  const owner=reloaded.gameFor(reloaded.accountFor(auth,{}));
  assert.equal(owner.items.find(item=>item.ref_id==="GC6")?.qty,1);
  assert.ok(owner.mail.received.every(row=>row.social_coupon==="claimed"));
  assert.equal(reloaded.gameFor(reloaded.accountFor(peers[0],{})).vip_exp,vip+20);

  const peerAuth={pvid:String(peers[0].pvid),otp:peers[0].otp};
  const peerSecure=await connect();
  const letter={...auth,receiver_pvid:peerAuth.pvid,sender_pvid:auth.pvid,content:"Meet in Midgard ❄️"};
  const send=(extra:Record<string,string>={})=>secure("/message/Send",{...letter,...extra});
  const outbox=async()=>(await secure("/message/GetSentList",auth)).body.ret_data;
  const received=async()=>(await peerSecure("/message/GetReceivedList",peerAuth)).body.ret_data;
  const senderGame=state.gameByPvid.get(Number(auth.pvid)), recipientGame=state.gameByPvid.get(Number(peerAuth.pvid));
  const priorInbox=recipientGame.mail, priorOutbox=senderGame.mail, bytes=readFileSync(file);
  for(const extra of [{item_code:"GC6",item_quantity:"1"},{receiver_pvid:auth.pvid},
      {sender_pvid:peerAuth.pvid},{content:" "},{content:"invalid\0text"},{from_admin:"1"}] as Record<string,string>[])
    assert.notEqual((await send(extra)).body.result_code,1);
  for(const mode of ["write","rename"]) {
    const block=mode==="write"?file+".tmp":path.join(directory,"blocked-send");
    mkdirSync(block);
    if(mode==="rename")state.stateFile=block;
    try {assert.equal((await send()).status,500);}
    finally{state.stateFile=file;rmdirSync(block);if(mode==="rename")rmSync(block+".tmp",{force:true});}
    assert.equal(senderGame.mail,priorOutbox);
    assert.equal(recipientGame.mail,priorInbox);
    assert.deepEqual(readFileSync(file),bytes);
  }
  const first=await send();
  assert.equal(first.body.result_code,1);
  assert.equal(first.body.content_result,null);
  const sentId=first.body.ret_data.id;
  assert.ok(Number.isSafeInteger(sentId) && sentId>pending.id);
  assert.equal((await send({content:"Second letter"})).body.ret_data.id,sentId+1);
  const incoming=await received(),outgoing=await outbox();
  assert.deepEqual(outgoing.list.map((r:{id:number})=>r.id),[sentId+1,sentId]);
  const msg=incoming.list.find((r:{id:number})=>r.id===sentId);
  assert.equal(msg.content,letter.content);
  assert.deepEqual([msg.sender_pvid,msg.receiver_pvid,msg.from_admin,msg.attachment,msg.is_read],
    [Number(auth.pvid),Number(peerAuth.pvid),0,null,0]);
  assert.deepEqual(outgoing.list[1],{...msg,is_read:1});
  const activeBytes=readFileSync(file);
  const activeReload=new ServerState(base,file);
  assert.equal((activeReload.mailAction("/message/GetSentList",auth,{}).ret_data as typeof outgoing).list.length,2);
  const corrupt=JSON.parse(activeBytes.toString());
  const badInbox=corrupt.gameStates.find(([id]:[number])=>id===Number(peerAuth.pvid))[1].mail;
  badInbox.received.find((r:{id:number})=>r.id===sentId).content="Different text";
  const invalidFile=path.join(directory,"damaged-mail.json");
  writeFileSync(invalidFile,JSON.stringify(corrupt));
  assert.throws(()=>new ServerState(base,invalidFile),/copies disagree/);
  assert.deepEqual(readFileSync(file),activeBytes);
  const peerMail=(op:string,id:number)=>peerSecure("/message/"+op,{...peerAuth,target_list:String(id)});
  assert.equal((await peerMail("Read",sentId)).body.ret_data.unread_count,incoming.unread_count-1);
  assert.equal((await peerMail("Archive",sentId)).body.result_code,1);
  assert.deepEqual((await received()).list.map((r:{id:number})=>r.id),[sentId+1]);
  assert.notEqual((await secure("/message/RemoveReceived",{...auth,target_list:String(sentId)})).body.result_code,1);
  assert.notEqual((await peerMail("RemoveSent",sentId)).body.result_code,1);
  const removeSent=()=>secure("/message/RemoveSent",{...auth,target_list:sentId+","+(sentId+1)+","});
  const beforeSentDelete=readFileSync(file),sentRows=senderGame.mail.sent;
  mkdirSync(file+".tmp");
  try { assert.equal((await removeSent()).status,500); }
  finally { rmdirSync(file+".tmp"); }
  assert.equal(senderGame.mail.sent,sentRows);
  assert.equal(senderGame.mail.sent_deleted,undefined);
  assert.deepEqual(readFileSync(file),beforeSentDelete);
  assert.deepEqual((await removeSent()).body.ret_data.target_list,[sentId,sentId+1]);
  assert.deepEqual((await outbox()).list,[]);
  assert.equal((await received()).list[0].content,"Second letter");
  assert.equal((await peerMail("RemoveReceived",sentId)).body.result_code,1);
  assert.equal((await peerSecure("/relation/Block",{...peerAuth,target_list:JSON.stringify([Number(auth.pvid)])})).body.result_code,1);
  assert.notEqual((await send()).body.result_code,1);
  assert.notEqual((await peerSecure("/message/Send",{...peerAuth,receiver_pvid:auth.pvid,sender_pvid:peerAuth.pvid,content:"Blocked"})).body.result_code,1);
  const savedMail=readFileSync(file),restored=new ServerState(base,file);
  assert.equal(JSON.parse(savedMail.toString()).version,23);
  assert.equal(restored.mailAction("/message/RemoveSent",{...auth,target_list:String(sentId)},{}).result_code,1);
  assert.deepEqual(readFileSync(file),savedMail);
  assert.equal((restored.mailAction("/message/GetReceivedList",peerAuth,{}).ret_data as typeof incoming).list[0].content,"Second letter");

} finally {
  await new Promise<void>((resolve,reject)=>listener.close(error=>error?reject(error):resolve()));Date.now=clock;
  assert.ok(path.resolve(directory).startsWith(path.resolve(tmpdir())+path.sep));rmSync(directory,{recursive:true,force:true});
}
console.log("Mail HTTP passed for player delivery, independent folders, blocks, atomic writes, weekly coupon claims, Veteran gift spending and cold replay.");
