// External-process compiled-server check. Uses a disposable copy of preserved state.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import {createServer} from 'node:net';
import {verifySingleJet} from '../scripts/resources/verify-single-jet.mjs';
import {preflight} from '../scripts/resources/verify.mjs';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const exerciseBulk=process.argv.includes('--exercise-bulk');
const exerciseSale=process.argv.includes('--exercise-sale');
const exerciseGuildEquipment=process.argv.includes('--exercise-guild-equipment');
const exerciseEquipmentUpgrade=process.argv.includes('--exercise-equipment-upgrade')||exerciseGuildEquipment;
const exerciseGemReplacement=process.argv.includes('--exercise-gem-replacement');
const exerciseGemSale=process.argv.includes('--exercise-gem-sale');
const exerciseGuildGems=process.argv.includes('--exercise-guild-gems');
const exerciseGuildRecords=process.argv.includes('--exercise-guild-records');
const exerciseGuildManagement=process.argv.includes('--exercise-guild-management');
const exerciseGuildInvitations=process.argv.includes('--exercise-guild-invitations');
const exerciseGuildMembership=process.argv.includes('--exercise-guild-membership')||exerciseGuildManagement||exerciseGuildInvitations;
if(exerciseGuildInvitations&&exerciseGuildManagement) throw new Error('Invitation and management fixtures are separate runs');
const exerciseGuildUpdate=process.argv.includes('--exercise-guild-local-update');
const exerciseGuildFound=process.argv.includes('--exercise-guild-local-found')||exerciseGuildUpdate;
const exerciseGemLevelReference=process.argv.includes('--exercise-gem-level-reference');
const exerciseEpisodeWallet=process.argv.includes('--exercise-episode-wallet');
const exerciseGemMount=process.argv.includes('--exercise-gem-mount')||exerciseGemReplacement;
const exerciseGemInventory=process.argv.includes('--exercise-gem-inventory')||exerciseGemMount||exerciseGemSale||exerciseGuildGems;
if(exerciseGuildGems&&(exerciseGemMount||exerciseGemSale)) throw new Error('Guild Gem lifecycle uses a distinct disposable fixture');
if(exerciseGemSale&&exerciseGemMount) throw new Error('Gem sale and mount fixtures are distinct verification runs');
const authoredGemReference={id:'AUTHORED_GEM',name:'Authored HP Gem',desc:'Local parser fixture',res_id:'G_1_001_R1',set_effect_id:1,rank:1,target:1};
const authoredGemStat={rank:1,awk_step:0,hp:'10000',atk:'0',def:'0',spd:'0',crt_chance:'0',crt_dmg:'0',penetration:'0',
  block_chance:'0',block_dec_dmg:'0',attr_enhance:'0',attr_resist:'0',hp_regen:'0',hp_up:'0',atk_up:'0',def_up:'0'};
const authoredGem={ref_id:'AUTHORED_GEM',inst_id:'9007199254740993',rank:1,level:1,position:0,target_inst_id:'0',ability:'opaque',
  abilities:{level_up_failed:0,main:authoredGemStat,sub:[{...authoredGemStat,hp:'0',atk:'1000'}]}};
const authoredGemInventory=exerciseGemSale?[authoredGem,{...authoredGem,inst_id:'18446744073709551615'},{...authoredGem,inst_id:'3'}]:[authoredGem];
const exerciseEquipment=process.argv.includes('--exercise-equipment')||exerciseEquipmentUpgrade;
const fixtureEquipmentMaterial=exerciseEquipmentUpgrade?
  (await import(pathToFileURL(path.join(root,'dist/src/search-capsules.js')).href)).SEARCH_CAPSULE_ID:'';
if(exerciseEquipmentUpgrade&&(exerciseBulk||exerciseSale)) throw new Error('Use separate disposable fixtures for equipment and roster transactions');
const authoredEquipment={id:'AUTHORED_WEAPON',type:1,rank:1,awk_step:0,hp:'0',atk:'10000',def:'0',spd:'0',
  crt_chance:'0',crt_dmg:'0',penetration:'0',block_chance:'0',block_dec_dmg:'0',attr_enhance:'0',attr_resist:'0',
  hp_regen:'0',hp_up:'0',atk_up:'2000',def_up:'0'};
const authoredEquipmentLevelPrice={level:exerciseEquipmentUpgrade?10:2,price_type:2,price:17,item1_qty:exerciseEquipmentUpgrade?1:0,item1_ref_id:fixtureEquipmentMaterial,item2_qty:0,item2_ref_id:'',
  item3_qty:0,item3_ref_id:'',item4_qty:0,item4_ref_id:''};
const authoredEquipmentRankPrice={rank:exerciseEquipmentUpgrade?2:1,attr:1,price_type:2,price:23,item_qty:exerciseEquipmentUpgrade?1:0,item_ref_id:fixtureEquipmentMaterial,card_qty:0};
const authoredEquipmentPrices=exerciseEquipmentUpgrade?[authoredEquipmentLevelPrice,{...authoredEquipmentLevelPrice,level:11,price:29}]:[authoredEquipmentLevelPrice];
if(exerciseSale && exerciseBulk) throw new Error('Use separate disposable fixture runs for sale and bulk promotion');
const exerciseSocial=process.argv.includes('--exercise-social');
const exerciseRupeeShop=process.argv.includes('--exercise-rupee-shop');
if(exerciseRupeeShop&&(!process.argv.includes('--fixture')||process.argv.some(arg=>arg.startsWith('--exercise-')&&arg!=='--exercise-rupee-shop')))
  throw new Error('Rupee shop requires a separate disposable --fixture exercise');
const exerciseVeteranGift=process.argv.includes('--exercise-veteran-gift');
if(exerciseVeteranGift&&(!process.argv.includes('--fixture')||process.argv.some(arg=>arg.startsWith('--exercise-')&&arg!=='--exercise-veteran-gift')))
  throw new Error('Veteran gifting requires a separate disposable --fixture exercise');
const exerciseProfile=process.argv.includes('--exercise-profile');
if(exerciseProfile&&(!process.argv.includes('--fixture')||process.argv.some(arg=>arg.startsWith('--exercise-')&&arg!=='--exercise-profile')))
  throw new Error('Profile editing requires a separate disposable --fixture exercise');
const exerciseBaitShop=process.argv.includes('--exercise-bait-shop');
if(exerciseBaitShop&&(!process.argv.includes('--fixture')||process.argv.some(arg=>arg.startsWith('--exercise-')&&arg!=='--exercise-bait-shop')))
  throw new Error('Bait shop requires a separate disposable --fixture exercise');
const exerciseArenaRanks=process.argv.includes('--exercise-arena-ranks');
if(exerciseArenaRanks&&(!process.argv.includes('--fixture')||process.argv.some(arg=>arg.startsWith('--exercise-')&&arg!=='--exercise-arena-ranks')))
  throw new Error('Arena standings require a separate disposable --fixture exercise');
const exerciseArenaComments=process.argv.includes('--exercise-arena-comments');
if(exerciseArenaComments&&(!process.argv.includes('--fixture')||process.argv.some(arg=>arg.startsWith('--exercise-')&&arg!=='--exercise-arena-comments')))
  throw new Error('Arena comments require a separate disposable --fixture exercise');
const exerciseLeader=process.argv.includes('--exercise-leader');
if(exerciseLeader&&(!process.argv.includes('--fixture')||process.argv.some(arg=>arg.startsWith('--exercise-')&&arg!=='--exercise-leader')))
  throw new Error('Leader selection requires a separate disposable --fixture exercise');
const exerciseInventorySync=process.argv.includes('--exercise-inventory-sync');
if(exerciseInventorySync&&(!process.argv.includes('--fixture')||process.argv.some(arg=>arg.startsWith('--exercise-')&&arg!=='--exercise-inventory-sync')))
  throw new Error('Inventory sync stock uses a separate disposable --fixture exercise');
const inventorySyncStock=[{inst_id:4294967301,ref_id:'AIRSHIP_TICKET',qty:0,lock:0,buy_cnt_gold:3,buy_cnt_manda:4},
  {inst_id:4294967302,ref_id:'AIRSHIP_TICKET',qty:7,lock:1}];
const monsterIndex=process.argv.indexOf('--exercise-monster');
const exerciseMonster=monsterIndex===-1?undefined:process.argv[monsterIndex+1];
if(monsterIndex!==-1 && (!process.argv.includes('--fixture') || typeof exerciseMonster!=='string' || !/^M[0-9]{3}$/.test(exerciseMonster)))
  throw new Error('Monster resource exercises require --fixture and one exact original namespace');
if((exerciseBulk || exerciseSocial || exerciseSale || exerciseEquipment || exerciseGemInventory || exerciseGuildRecords || exerciseGuildFound || exerciseGemLevelReference || exerciseEpisodeWallet || exerciseGuildMembership) && !process.argv.includes('--fixture')) throw new Error('Configured exercises require --fixture; private preserved saves are never mutation targets');
if(exerciseGuildMembership&&(exerciseGuildFound||exerciseGuildRecords||exerciseBulk||exerciseSocial||exerciseSale||exerciseEquipment||exerciseGemInventory||exerciseEpisodeWallet)) throw new Error('Guild membership proof requires a separate disposable run');
if(exerciseEpisodeWallet&&(exerciseGuildFound||exerciseGuildRecords||exerciseBulk||exerciseSocial||exerciseSale||exerciseEquipment||exerciseGemInventory)) throw new Error('Episode wallet proof requires a separate disposable run');
if(exerciseGuildFound&&(exerciseGuildRecords||exerciseBulk||exerciseSocial||exerciseSale||exerciseEquipment||exerciseGemInventory)) throw new Error('Local Guild creation requires a separate disposable verification run');
const profileIndex=process.argv.indexOf('--profile');
const profileName=profileIndex===-1?'current-e6':process.argv[profileIndex+1];
if(typeof profileName!=='string' || !/^[\w-]+$/.test(profileName)) throw new Error('Invalid verification profile');
const profile=JSON.parse(readFileSync(path.join(root,'tests/fixtures/historical-game-data',profileName+'.json'),'utf8'));
if(exerciseGemInventory && profileName!=='current-e6-gems') throw new Error('Gem reference fixture requires the prepared original Gem owner profile');
if(exerciseGuildRecords && profileName!=='current-e6-guild') throw new Error('Guild lobby fixture requires prepared original Guild owner profile');
if(exerciseGuildFound && profileName!=='current-e6-guild') throw new Error('Local Guild creation fixture requires original Guild profile');
if(exerciseGuildMembership && profileName!=='current-e6-guild') throw new Error('Guild membership fixture requires original Guild profile');
if(exerciseGuildEquipment && profileName!=='current-e6-guild') throw new Error('Guild equipment fixture requires original Guild profile');
preflight(root,profile);
const stamp=profile.env.BLUSTONE_RESLIST_STAMP;
const expectedNames=profile.env.BLUSTONE_PACKAGE_NAMES.split(',').map(name=>name.slice(0,-4));
const outputFolder = path.join(root, 'local/verification',profileName); mkdirSync(outputFolder, {recursive:true});
const port = 18081, base = `http://127.0.0.1:${port}`;
const requireFreePort=async()=>{
  const probe=createServer();
  await new Promise((resolve,reject)=>{probe.once('error',reject);probe.listen(port,'127.0.0.1',resolve);});
  await new Promise((resolve,reject)=>probe.close(error=>error?reject(error):resolve()));
};
// Do not accept a preexisting server's health response or overwrite a concurrent
// verifier's state copy. This check sends no HTTP request and stops no process.
await requireFreePort();
// Each invocation owns its disposable state directory even if another verifier
// races the port probe. Never overwrite a concurrent writer's state copy.
const folder = mkdtempSync(path.join(outputFolder,'run-'));
const stateFile = path.join(folder, 'state.json');
let bulkPvid, salePvid, equipmentPvid, gemPvid,founderPvid,episodePvid;
const preserved = process.argv.includes('--fixture') ? '' : path.join(root, 'local/private/preserved-state.json');
if (existsSync(preserved)) copyFileSync(preserved, stateFile);
else {
  // Public/CI checkouts use one disposable generated fixture, never a private account dump.
  rmSync(stateFile, {force:true});
  const { ServerState } = await import(pathToFileURL(path.join(root, 'dist/src/state.js')).href);
  const fixture = new ServerState(base, stateFile,{guildCreationMode:'disabled'});
  fixture.registerGuest({device_id:'standalone-generated-fixture'}, {});
  if(exerciseInventorySync) {
    const owner=fixture.registerGuest({device_id:'standalone-migration-verification'},{}).ret_data;
    const game=fixture.gameFor(fixture.accountFor(owner,{}));
    game.items=structuredClone(inventorySyncStock);game.next_item_inst_id=4294967303;
    const snapshot=JSON.parse(readFileSync(stateFile,'utf8'));
    snapshot.gameStates=snapshot.gameStates.map(([pvid,saved])=>[pvid,pvid===owner.pvid?game:saved]);
    writeFileSync(stateFile,JSON.stringify(snapshot),{mode:0o600});
  }
  if(exerciseGuildMembership) {
    const manager=fixture.registerGuest({device_id:'standalone-guild-manager'},{}).ret_data;
    fixture.registerGuest({device_id:'standalone-migration-verification'},{});
    const seeded=JSON.parse(readFileSync(stateFile,'utf8'));
    const makeGuild=(id,type,pvid)=>({id,name:'Authored Guild '+id,type,fc_point_limit:0,contribution:17,region:'EN',emblem_id:'GD_IMG_1',desc:'',rank:9,gvg_win_cnt:7,gvg_inf_win_cnt:8,
      member_cnt:1,members:[{pvid,contribution:3,newbie:0,role:1,fc_point:0}]});
    seeded.guilds=[makeGuild(7001,exerciseGuildInvitations?2:1,seeded.accounts[0].pvid),makeGuild(7002,exerciseGuildInvitations?3:2,manager.pvid)];
    if(exerciseGuildInvitations) {
      fixture.registerGuest({device_id:'standalone-guild-profile-0'},{});fixture.registerGuest({device_id:'standalone-guild-profile-1'},{});
      const latest=JSON.parse(readFileSync(stateFile,'utf8'));seeded.accounts=latest.accounts;seeded.gameStates=latest.gameStates;
      seeded.guilds.forEach(row=>{row.banished=[];row.invited_guests=[];});
    }
    if(exerciseGuildManagement) {
      const subordinate=fixture.registerGuest({device_id:'standalone-guild-subordinate'},{}).ret_data;
      const latest=JSON.parse(readFileSync(stateFile,'utf8'));seeded.accounts=latest.accounts;seeded.gameStates=latest.gameStates;
      seeded.guilds.forEach(row=>{row.banished=[];});
      seeded.guilds[1].members.push({pvid:subordinate.pvid,role:3,newbie:0,contribution:4,fc_point:0});seeded.guilds[1].member_cnt=2;
    }
    writeFileSync(stateFile,JSON.stringify(seeded),{mode:0o600});
  }
  if(exerciseBulk || exerciseSale || exerciseEquipmentUpgrade) {
    const auth=fixture.registerGuest({device_id:'standalone-migration-verification'},{}).ret_data;
    const account=fixture.accountFor(auth,{}),game=fixture.gameFor(account);
    if(exerciseEquipmentUpgrade) equipmentPvid=account.pvid;
    else if(exerciseSale) salePvid=account.pvid;
    else bulkPvid=account.pvid;
    // Deliberately disposable test sources, not recruitment or recovered rewards.
    // This branch is unreachable for preserved/private-state verification.
    game.recruited_cards=Array.from({length:exerciseSale?2:4},(_,i)=>({...game.starter_cards[0],
      inst_id:1000200+i,rank:exerciseSale && i===0?5:1,rank_up_cnt:0,exp:0,lock:0,awk_step:0,awk_overcome:0,overcome_cnt:0}));
    game.next_card_inst_id=1000300;game.gold=5000;
    if(exerciseSale) game.card_book=game.card_book.map(row=>row.ref_id===game.recruited_cards[0].ref_id
      ? {...row,rank:Math.max(row.rank,5)}:row);
    if(exerciseEquipmentUpgrade) {
      game.recruited_cards=[];game.gold=100;
      game.starter_cards.find(card=>card.ref_id==='001').weapon_rank=1;
      game.starter_cards.find(card=>card.ref_id==='001').weapon_level=9;
      game.items=[{inst_id:1,ref_id:fixtureEquipmentMaterial,qty:3,lock:0}];game.next_item_inst_id=2;
    }
    const seeded=JSON.parse(readFileSync(stateFile,'utf8'));
    seeded.gameStates=seeded.gameStates.map(([pvid,saved])=>[pvid,pvid===account.pvid?game:saved]);
    if(exerciseGuildEquipment) seeded.guilds=[{id:7001,name:'Authored Guild',type:1,fc_point_limit:0,contribution:100,region:'EN',emblem_id:'GD_IMG_1',desc:'',rank:7,gvg_win_cnt:8,gvg_inf_win_cnt:9,
      member_cnt:2,members:[{pvid:seeded.accounts[0].pvid,role:1,newbie:0,contribution:0,fc_point:0},{pvid:account.pvid,role:3,newbie:0,contribution:0,fc_point:0}]}];
    writeFileSync(stateFile,JSON.stringify(seeded),{mode:0o600});
  }
  if(exerciseGemInventory) {
    const auth=fixture.registerGuest({device_id:'standalone-migration-verification'},{}).ret_data;
    const account=fixture.accountFor(auth,{}),game=fixture.gameFor(account);gemPvid=account.pvid;
    game.gem=12;game.owned_gems=authoredGemInventory;
    const seeded=JSON.parse(readFileSync(stateFile,'utf8'));
    seeded.gameStates=seeded.gameStates.map(([pvid,saved])=>[pvid,pvid===account.pvid?game:saved]);
    if(exerciseGuildGems) seeded.guilds=[{id:7001,name:'Authored Guild',type:1,fc_point_limit:0,contribution:100,region:'EN',emblem_id:'GD_IMG_1',desc:'',rank:7,gvg_win_cnt:8,gvg_inf_win_cnt:9,
      member_cnt:2,members:[{pvid:seeded.accounts[0].pvid,role:1,newbie:0,contribution:0,fc_point:0},{pvid:account.pvid,role:3,newbie:0,contribution:0,fc_point:0}]}];
    writeFileSync(stateFile,JSON.stringify(seeded),{mode:0o600});
  }
  if(exerciseGuildRecords) {
    const member=fixture.registerGuest({device_id:'standalone-established-guild-member'},{}).ret_data;
    const joined=fixture.registerGuest({device_id:'standalone-migration-verification'},{}).ret_data;
    const seeded=JSON.parse(readFileSync(stateFile,'utf8'));
    seeded.guilds=[{id:7001,name:'Authored Established Guild',type:1,fc_point_limit:0,contribution:10,region:'',emblem_id:'GD_IMG_1',
      desc:'Disposable fixture',rank:1,gvg_win_cnt:0,gvg_inf_win_cnt:0,member_cnt:2,members:[
        {pvid:joined.pvid,contribution:3,newbie:0,role:1,fc_point:30},
        {pvid:member.pvid,contribution:7,newbie:1,role:4,fc_point:10}]}];
    writeFileSync(stateFile,JSON.stringify(seeded),{mode:0o600});
  }
  if(exerciseGuildFound) {
    const founder=fixture.registerGuest({device_id:'standalone-migration-verification'},{}).ret_data;
    const game=fixture.gameFor(fixture.accountFor(founder,{}));founderPvid=founder.pvid;game.gold=100;
    if(exerciseGuildUpdate){game.gacha_iap_qty=50;game.gacha_free_qty=5;}
    const seeded=JSON.parse(readFileSync(stateFile,'utf8'));
    seeded.gameStates=seeded.gameStates.map(([pvid,saved])=>[pvid,pvid===founderPvid?game:saved]);
    writeFileSync(stateFile,JSON.stringify(seeded),{mode:0o600});
  }
  if(exerciseEpisodeWallet) {
    const claimant=fixture.registerGuest({device_id:'standalone-migration-verification'},{}).ret_data;
    const game=fixture.gameFor(fixture.accountFor(claimant,{}));episodePvid=claimant.pvid;game.gold=100;game.gacha_iap_qty=55;game.gacha_free_qty=20;
    const {episodeChapters,episodeStoryIds}=await import(pathToFileURL(path.join(root,'dist/src/episode-progress.js')).href);
    game.episode_progress.cleared_ids=[...episodeStoryIds(episodeChapters.get('E02')),...episodeStoryIds(episodeChapters.get('E18'))];
    const seeded=JSON.parse(readFileSync(stateFile,'utf8'));seeded.gameStates=seeded.gameStates.map(([pvid,saved])=>[pvid,pvid===episodePvid?game:saved]);
    writeFileSync(stateFile,JSON.stringify(seeded),{mode:0o600});
  }
}
const before = JSON.parse(readFileSync(stateFile, 'utf8'));
let child;
const launch = async () => {
  const env={...process.env,...profile.env};
  env.BLUSTONE_RUPEE_SHOP_MODE=exerciseRupeeShop?'archive-2021-base-only':'disabled';
  if(exerciseRupeeShop)env.BLUSTONE_RUPEE_SHOP_DAILY_LIMIT='3';
  env.BLUSTONE_VETERAN_GIFT_MODE=exerciseVeteranGift?'local-points':'disabled';
  if(exerciseVeteranGift)env.BLUSTONE_VETERAN_POINTS_PER_TICKET='25';
  env.BLUSTONE_PROFILE_MODE=exerciseProfile?'archive-profile-projection':'disabled';
  if(exerciseBaitShop){env.BLUSTONE_BAIT_SHOP_MODE='archive-2018-projection';env.BLUSTONE_BAIT_SHOP_DAILY_LIMIT='2';}
  env.BLUSTONE_GUILD_CREATION_MODE=exerciseGuildFound?'local-gold':'disabled';
  env.BLUSTONE_GUILD_UPDATE_MODE=exerciseGuildUpdate?'local-manda-free-first':'disabled';
  env.BLUSTONE_GUILD_MEMBERSHIP_MODE=exerciseGuildMembership?'local-public-approval':'disabled';
  if(exerciseGuildMembership) env.BLUSTONE_GUILD_MEMBERSHIP_POLICY_JSON=JSON.stringify({maxMembers:40,memberRole:exerciseGuildManagement?3:4,newbie:exerciseGuildManagement?0:1});
  env.BLUSTONE_GUILD_MANAGEMENT_MODE=exerciseGuildManagement?'local-management':'disabled';
  env.BLUSTONE_GUILD_INVITATION_MODE=exerciseGuildInvitations?'local-invitations':'disabled';
  if(exerciseGuildManagement) env.BLUSTONE_GUILD_ROLE_POLICY_JSON=JSON.stringify({formerLeaderRole:3,maxSupervisors:1});
  if(exerciseGuildEquipment) {
    env.BLUSTONE_GUILD_LEVEL_BENEFITS_JSON=JSON.stringify([{level:0,contribution:0},{level:1,contribution:100,equipment_level_up:900}]);
    env.BLUSTONE_GUILD_BENEFIT_STRINGS_JSON=JSON.stringify({equipment_level_up:'Authored equipment description'});
    env.BLUSTONE_GUILD_CONTRIBUTION_POINTS_JSON=JSON.stringify({'1':1,'2':2,'3':3,'4':4});
    env.BLUSTONE_GUILD_CONTRIBUTION_REWARDS_JSON=JSON.stringify([{contribution:100,reward:{gold:1}}]);
  }
  if(exerciseGuildFound) env.BLUSTONE_GUILD_ACTION_PRICES_JSON=JSON.stringify([{action:1,price_type:2,price:17}]);
  if(exerciseGuildUpdate) env.BLUSTONE_GUILD_ACTION_PRICES_JSON=JSON.stringify([{action:1,price_type:2,price:17},{action:2,price_type:1,price:23},{action:3,price_type:1,price:31}]);
  if(exerciseGemInventory) env.BLUSTONE_GEM_REFERENCE_JSON=JSON.stringify([authoredGemReference]);
  if(exerciseGemSale) env.BLUSTONE_GEM_SELL_PRICES_JSON=JSON.stringify([{rank:1,level:1,price_type:2,price:13}]);
  if(exerciseGuildGems) {
    env.BLUSTONE_GEM_SELL_PRICES_JSON=JSON.stringify([{rank:1,level:1,price_type:2,price:13}]);
    env.BLUSTONE_GEM_DISASSEMBLE_PRICES_JSON=JSON.stringify([{level:1,price_type:2,price:13}]);
    env.BLUSTONE_GUILD_LEVEL_BENEFITS_JSON=JSON.stringify([{level:0,contribution:0},{level:1,contribution:100,gem_level_up:0}]);
  }
  if(exerciseGemLevelReference) env.BLUSTONE_GEM_LEVEL_PRICES_JSON=JSON.stringify([{level:2,price_type:2,price:17,possibility:12.5,failed_compensation:.375,add_sub_ability:1}]);
  if(exerciseGuildRecords) env.BLUSTONE_GUILD_ACTION_PRICES_JSON=JSON.stringify([{action:1,price_type:2,price:17},{action:2,price_type:1,price:23},{action:3,price_type:1,price:31}]);
  if(exerciseGemReplacement) {
    env.BLUSTONE_GEM_DISASSEMBLE_PRICES_JSON=JSON.stringify([{level:authoredGem.level,price_type:2,price:13}]);
    env.BLUSTONE_GEM_COMBINATIONS_JSON=JSON.stringify([{id:1,count:2,rank:0,awk_step:0,
      ...Object.fromEntries(['hp','atk','def','spd','crt_chance','crt_dmg','penetration','block_chance','block_dec_dmg','attr_enhance','attr_resist','hp_regen','hp_up','atk_up','def_up'].map(key=>[key,'0'])),hp:'6.00'}]);
  }
  if(exerciseSale) env.BLUSTONE_CARD_SELL_PROFIT_JSON=JSON.stringify([{rank:1,profit_type:2,profit_target:'',profit_qty:13}]);
  if(exerciseEquipment) env.BLUSTONE_EQUIPMENT_REFERENCE_JSON=JSON.stringify({'001':exerciseEquipmentUpgrade?
    [authoredEquipment,{...authoredEquipment,id:'AUTHORED_WEAPON2',rank:2,atk:'40000'}]:[authoredEquipment]});
  if(exerciseEquipment) {
    env.BLUSTONE_EQUIPMENT_LEVEL_PRICES_JSON=JSON.stringify(authoredEquipmentPrices);
    env.BLUSTONE_EQUIPMENT_RANK_PRICES_JSON=JSON.stringify([authoredEquipmentRankPrice]);
  }
  if(exerciseMonster) env.BLUSTONE_MONSTER_IDS=exerciseMonster;
  for(const key of ['BLUSTONE_PACKAGE_DIR','BLUSTONE_PACKAGE_TREE_DIR','BLUSTONE_UI_PACKAGE_TREE_DIR','BLUSTONE_RESOURCE_ASSET_DIR','BLUSTONE_CATALOG_PATH'])
    if(env[key])env[key]=path.resolve(root,env[key]);
  Object.assign(env,{BLUSTONE_PORT:String(port),BLUSTONE_BIND_HOST:'127.0.0.1',BLUSTONE_BASE_URL:base,BLUSTONE_STATE_FILE:stateFile});
  // Own the listener process directly. Windows kill(SIGTERM) cannot invoke a
  // wrapper's forwarding handler and would leave its server child orphaned.
  child = spawn(process.execPath, [path.join(root,'dist/src/server.js')],
    {cwd: folder, env, stdio:['ignore','pipe','pipe']});
  let logs=''; child.stdout.on('data', b=>{logs+=b;}); child.stderr.on('data', b=>{logs+=b;});
  child.once('error', error => { logs+=error.message; });
  for(let i=0;i<100;i++) {
    if(child.exitCode!==null || child.signalCode!==null) throw new Error('Compiled server exited: '+logs.slice(-1500));
    // Only our owned child's successful listen callback authorizes HTTP probes;
    // a racing process on the checked port must not become the test subject.
    try { if(logs.includes(`Blustone TypeScript server listening on 127.0.0.1:${port}`) &&
      (await fetch(base+'/healthz')).ok) return; } catch {}
    await delay(100);
  }
  throw new Error('Compiled server startup timed out: '+logs.slice(-1500));
};
const stop = async () => {
  if(!child)return;
  const owned=child;
  if(owned.exitCode===null && owned.signalCode===null) {const exited=once(owned,'exit');owned.kill();await exited;}
  child=undefined;
  for(let i=0;i<50;i++) {
    try {await requireFreePort();return;} catch(error) {if(error.code!=='EADDRINUSE')throw error;}
    await delay(100);
  }
  throw new Error('Verifier listener did not close; no replacement process was started');
};
let secret,token;
let friendPeer,friendId,ownerConnection,peerConnection,peerDetailSnapshot,selectedLeaderId,savedArenaBattle,arenaRanksProof,baitShopProof,profileProof,veteranGiftProof,rupeeShopProof;
async function exchange() {
  const pair=crypto.generateKeyPairSync('ec',{namedCurve:'secp384r1'});
  const response=await fetch(base+'/shared_secret/Exchange',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},
    body:new URLSearchParams({publicKey:pair.publicKey.export({format:'der',type:'spki'}).toString('base64url')})});
  assert.equal(response.status,200);const publicBytes=Buffer.from(await response.arrayBuffer());
  secret=crypto.createHash('sha384').update(crypto.diffieHellman({privateKey:pair.privateKey,publicKey:crypto.createPublicKey({key:publicBytes,format:'der',type:'spki'})})).digest();
  assert.equal(response.headers.get('pv-signature'),crypto.createHmac('sha384',secret).update(publicBytes).digest('base64'));
  token=response.headers.get('pv-accesstoken');assert.ok(token);
}
async function secure(route,values,{allowPlainRefusal=false}={}) {
  const plain=Buffer.from(String(new URLSearchParams(values)));const cipher=crypto.createCipheriv('aes-256-cbc',secret.subarray(0,32),secret.subarray(32,48));
  const response=await fetch(base+route,{method:'POST',headers:{'content-type':'application/octet-stream','pv-accesstoken':token,
    'pv-signature':crypto.createHmac('sha384',secret).update(plain).digest('base64')},body:Buffer.concat([cipher.update(plain),cipher.final()])});
  if(exerciseRupeeShop&&response.status!==200)
    writeFileSync(path.join(folder,'rupee-http-failure-body.txt'),(await response.text()).slice(0,8192));
  assert.equal(response.status,200,route+(exerciseRupeeShop?' (failed response body retained in owned fixture directory)':''));
  const bytes=Buffer.from(await response.arrayBuffer());
  // Native failure envelopes deliberately remain plaintext (sendResponse).
  // Opt in only for explicit negative probes; a plaintext success is never OK.
  if(allowPlainRefusal && response.headers.get('content-type')?.startsWith('application/json')) {
    const refused=JSON.parse(bytes);
    assert.ok(Number.isInteger(refused.result_code) && refused.result_code!==1,'Plain response must be an explicit refusal');
    return refused;
  }
  assert.ok(response.headers.get('content-type')?.startsWith('application/octet-stream'),route+' must return encrypted bytes');
  const decipher=crypto.createDecipheriv('aes-256-cbc',secret.subarray(0,32),secret.subarray(32,48));const decoded=Buffer.concat([decipher.update(bytes),decipher.final()]);
  assert.equal(response.headers.get('pv-signature'),crypto.createHmac('sha384',secret).update(decoded).digest('base64'));
  const text=decoded.toString('utf8');
  if(exerciseGemInventory && ['/lobby/GetGemInven','/card_handler/EquipGem'].includes(route) && !allowPlainRefusal &&
    !((exerciseGemSale||exerciseGuildGems) && route==='/lobby/GetGemInven' && JSON.parse(text).ret_data?.length===0))
    assert.ok(text.includes('"inst_id":9007199254740993'),'Large Gem identity must be an exact integer JSON token, never a strtod string');
  const {parseStateWithGemIds}=await import(pathToFileURL(path.join(root,'dist/src/gem-wire.js')).href);
  return parseStateWithGemIds(text);
}
try {
  await launch(); await exchange();
  const guest=await secure('/v2/account/RegisterGuest',{device_id:'standalone-migration-verification'});
  const auth={otp:String(guest.ret_data.otp),pvid:String(guest.pvid)};
  const lobby=await secure('/lobby/Enter',auth);assert.ok(lobby.ret_data);
  const myInfo=(guest.ret_data.url_list??[]).find(row=>row.url_key==='my_info');
  assert.equal(!!myInfo,exerciseProfile,'my_info is advertised only by the explicitly enabled profile fixture');
  if(exerciseProfile) {
    assert.equal(myInfo.address,base+'/webview/my-info');assert.equal(myInfo.param_format,'?web_token=%s&sns=%s&lang=%s');
    const nativeToken=await secure('/pv_account/get_token',auth);
    assert.deepEqual(Object.keys(nativeToken.ret_data),['token']);assert.ok(typeof nativeToken.ret_data.token==='string'&&nativeToken.ret_data.token.length>0);
    const webToken=nativeToken.ret_data.token;
    const args=[webToken,'','en'];let argument=0;
    const pageUrl=myInfo.address+myInfo.param_format.replace(/%s/g,()=>encodeURIComponent(args[argument++]));
    assert.equal(argument,3,'Native key3 format order is web token, available SNS list, language');
    const page=await fetch(pageUrl);assert.equal(page.status,200);assert.match(page.headers.get('content-type'),/text\/html/);
    assert.match(page.headers.get('content-security-policy'),/connect-src 'self'/);assert.equal(page.headers.get('referrer-policy'),'no-referrer');
    assert.ok((await page.text()).includes('VSWebViewBridge'));
    const post=async body=>{const response=await fetch(base+'/webview/my-info/update',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});return {status:response.status,body:await response.json()};};
    const baseline=JSON.parse(readFileSync(stateFile)).gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
    const oldOwner=before.accounts[0].pvid;
    const first=await post({web_token:webToken,pvid:oldOwner,patch:{nick_name:'HTTP Captain One',info_message:'Welcome aboard 🌟'}});
    assert.equal(first.status,200);assert.equal(first.body.result_code,1);
    assert.deepEqual(first.body.ret_data,{nick_name:'HTTP Captain One',info_message:'Welcome aboard 🌟',rename_price:100,manda:baseline.gacha_free_qty+baseline.gacha_iap_qty});
    const firstSaved=JSON.parse(readFileSync(stateFile)),firstGame=firstSaved.gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
    assert.equal(firstSaved.version,7);assert.equal(firstGame.gacha_free_qty,baseline.gacha_free_qty);assert.equal(firstGame.gacha_iap_qty,baseline.gacha_iap_qty);
    assert.deepEqual(firstSaved.accounts.find(account=>account.pvid===Number(auth.pvid)).profileSettings,{info_message:'Welcome aboard 🌟',rename_count:1});
    assert.equal(firstSaved.accounts.find(account=>account.pvid===oldOwner).nickname,before.accounts[0].nickname,'Foreign pvid cannot redirect a token-owned edit');
    const patch={nick_name:'HTTP Captain Two',info_message:'Ready to explore 🌟'};
    const second=await post({web_token:webToken,patch});assert.equal(second.status,200);assert.equal(second.body.result_code,1);
    const free=Math.min(baseline.gacha_free_qty,100),settled=JSON.parse(readFileSync(stateFile)),game=settled.gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
    assert.equal(game.gacha_free_qty,baseline.gacha_free_qty-free);assert.equal(game.gacha_iap_qty,baseline.gacha_iap_qty-(100-free));
    assert.deepEqual(settled.accounts.find(account=>account.pvid===Number(auth.pvid)).profileSettings,{info_message:patch.info_message,rename_count:2});
    assert.deepEqual(second.body.ret_data,{...patch,rename_price:100,manda:game.gacha_free_qty+game.gacha_iap_qty});
    const noopBytes=readFileSync(stateFile);assert.deepEqual((await post({web_token:webToken,patch})).body,second.body);assert.deepEqual(readFileSync(stateFile),noopBytes);
    const badPage=await fetch(base+'/webview/my-info?web_token=invalid');assert.equal(badPage.status,403);
    assert.equal((await post({web_token:'invalid',patch})).status,403);assert.deepEqual(readFileSync(stateFile),noopBytes);
    const brief=(await secure('/relation/GetTargetUserInfo',{...auth,list:JSON.stringify([Number(auth.pvid)])})).ret_data.list[0];
    assert.equal(brief.nick_name,patch.nick_name);assert.equal(brief.profile_status,patch.info_message);
    const login=await secure('/v2/account/Login',auth);assert.equal(login.result_code,1);
    assert.equal(login.ret_data.nick_name,patch.nick_name);assert.equal(login.ret_data.profile_status,patch.info_message);assert.equal(typeof login.ret_data.profile_status,'string');
    auth.otp=String(login.ret_data.otp);
    profileProof={webToken,pageUrl,patch,view:second.body.ret_data,game};
  }

  if(exerciseBaitShop) {
    const refs=(await secure('/reference/GetItem',auth)).ret_data;
    assert.equal(refs.item.find(row=>row.id==='LU003').name,'High-quality Bait');
    const offer=refs.global_item.find(row=>row.item_id==='LU003');
    assert.equal(offer.provide_qty,10);assert.equal(offer.buy_limit,2);
    assert.deepEqual(offer.price_list,[{price_type:1,buy_cnt:1,price:6},{price_type:1,buy_cnt:2,price:6}]);
    const inventory=(await secure('/lobby/GetItemInven',auth)).ret_data;
    assert.equal(inventory.item.filter(row=>row.ref_id==='LU003').length,0);
    assert.deepEqual(inventory.global_item.find(row=>row.item_id==='LU003'),{item_id:'LU003',price_type:1,buy_cnt:0});
    const saved=JSON.parse(readFileSync(stateFile)),baseline=saved.gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
    const packet={...auth,target_ref_id:'LU003',price_type:'1',item_inst_id:'0',qty:'1'};
    for(const forged of [{qty:'10'},{price:'0'},{target_ref_id:'LU001'}]) {
      const prior=JSON.parse(readFileSync(stateFile)).gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
      assert.equal((await secure('/shop/BuyGlobalItem',{...packet,...forged},{allowPlainRefusal:true})).result_code,2001);
      const current=JSON.parse(readFileSync(stateFile)).gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
      assert.equal(current.gacha_free_qty,prior.gacha_free_qty);assert.equal(current.gacha_iap_qty,prior.gacha_iap_qty);
      assert.deepEqual(current.items,prior.items,'Forged selectors cannot alter owned stock');
    }
    let id;
    for(let index=0;index<2;index++) {
      const purchase=await secure('/shop/BuyGlobalItem',packet);assert.equal(purchase.result_code,1);
      const data=purchase.ret_data;assert.equal(data.jackpot_level,1);assert.equal(data.jackpot_multiply,1);
      assert.equal(data.item.length,1);assert.equal(data.item[0].ref_id,'LU003');assert.equal(data.item[0].added,10);assert.equal(data.item[0].qty,10);
      if(index===0)id=data.item[0].inst_id;else assert.equal(data.item[0].inst_id,id);
      assert.ok(Number.isSafeInteger(id)&&id>0);
      const spent=(index+1)*6,free=Math.min(baseline.gacha_free_qty,spent);
      assert.deepEqual(data.user,{iap:{iap_qty:baseline.gacha_iap_qty-(spent-free),free_iap_qty:baseline.gacha_free_qty-free}});
      assert.deepEqual(data.target_inst,{item_id:'LU003',price_type:1,buy_cnt:{prev:index,cur:index+1}});
      assert.deepEqual(data.consumed_inst_list,[]);
      const raw=JSON.parse(readFileSync(stateFile));assert.equal(raw.version,6);
      const game=raw.gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
      assert.deepEqual(game.items.find(row=>row.ref_id==='LU003'),{inst_id:id,ref_id:'LU003',qty:(index+1)*10,lock:0});
    }
    const capped=readFileSync(stateFile);
    assert.equal((await secure('/shop/BuyGlobalItem',packet,{allowPlainRefusal:true})).result_code,2001);
    assert.deepEqual(readFileSync(stateFile),capped,'Capped purchase must not write');
    const owned=(await secure('/lobby/GetItemInven',auth)).ret_data;
    assert.deepEqual(owned.item.find(row=>row.ref_id==='LU003'),{inst_id:id,ref_id:'LU003',qty:20,lock:0});
    assert.equal(owned.global_item.find(row=>row.item_id==='LU003').buy_cnt,2);
    const syncBytes=readFileSync(stateFile);
    assert.deepEqual((await secure('/world/RefreshInven',{...auth,item_ref_list:'["LU003"]'})).ret_data,
      {item:[{inst_id:id,ref_id:'LU003',qty:20,lock:0}]});
    assert.deepEqual(readFileSync(stateFile),syncBytes,'Absolute bait repair cannot grant or write');
    baitShopProof={id,packet,game:JSON.parse(syncBytes).gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1]};
  }

  if(exerciseRupeeShop) {
    const owner={secret,token};await exchange();
    const other=await secure('/v2/account/RegisterGuest',{device_id:'standalone-rupee-foreign-owner'});
    const peer={otp:String(other.ret_data.otp),pvid:String(other.pvid)},connection={secret,token};
    assert.equal((await secure('/lobby/Enter',peer)).result_code,1);({secret,token}=owner);
    assert.ok(!before.accounts.some(row=>row.pvid===Number(auth.pvid)),'Imported coupon belongs only to a newly registered disposable actor');
    await stop();
    const initial=JSON.parse(readFileSync(stateFile)),actorGame=initial.gameStates.find(([id])=>id===Number(auth.pvid))[1];
    const id=4294967331,pack='local_rupee_pack',coupon='local_rupee_coupon';
    assert.ok(!actorGame.items.some(row=>row.inst_id===id||row.ref_id===coupon));
    actorGame.items.push({inst_id:id,ref_id:coupon,qty:2,lock:0});actorGame.next_item_inst_id=Math.max(actorGame.next_item_inst_id,id+1);
    writeFileSync(stateFile,JSON.stringify(initial));await launch();
    const refs=(await secure('/reference/GetItem',auth)).ret_data;
    const nativeSelection=refs.item.filter(row=>row.use_type===11);assert.equal(nativeSelection.length,1);assert.equal(nativeSelection[0].id,pack);assert.equal(nativeSelection[0].effect,'5000');
    assert.equal(refs.item.find(row=>row.id===coupon).use_type,0);
    const offer=refs.global_item.find(row=>row.item_id===pack);assert.equal(offer.provide_qty,1);assert.equal(offer.buy_limit,3);
    assert.equal(offer.ticket_ref_id,coupon);assert.equal(offer.ticket_qty,1);
    assert.deepEqual(offer.price_list,[1,2,3].map(buy_cnt=>({price_type:1,buy_cnt,price:5})));
    const manda={...auth,target_ref_id:pack,price_type:'1',item_inst_id:'0',qty:'1'},ticket={...manda,price_type:'4',item_inst_id:String(id)};
    for(const forged of [{price:'0'},{qty:'10'},{price_type:'2'},{price_type:'4'}]){
      const bytes=readFileSync(stateFile);assert.equal((await secure('/shop/BuyGlobalItem',{...manda,...forged},{allowPlainRefusal:true})).result_code,2001);assert.deepEqual(readFileSync(stateFile),bytes);
    }
    const foreignBytes=readFileSync(stateFile);({secret,token}=connection);
    assert.equal((await secure('/shop/BuyGlobalItem',{...ticket,...peer},{allowPlainRefusal:true})).result_code,2001,'Foreign actor cannot consume the source coupon');
    assert.deepEqual(readFileSync(stateFile),foreignBytes);({secret,token}=owner);
    const baseline=JSON.parse(readFileSync(stateFile)).gameStates,baseGame=baseline.find(([pvid])=>pvid===Number(auth.pvid))[1];
    const first=await secure('/shop/BuyGlobalItem',manda);assert.equal(first.result_code,1);
    const free1=Math.min(baseGame.gacha_free_qty,5),paid1=baseGame.gacha_iap_qty-(5-free1);
    assert.deepEqual(first.ret_data,{jackpot_level:1,jackpot_multiply:1,user:{gold:{prev:baseGame.gold,cur:baseGame.gold+5000},iap:{iap_qty:paid1,free_iap_qty:baseGame.gacha_free_qty-free1}},
      target_inst:{item_id:pack,price_type:1,buy_cnt:{prev:0,cur:1}},consumed_inst_list:[]});
    const expected=structuredClone(baseline),expectedGame=expected.find(([pvid])=>pvid===Number(auth.pvid))[1];
    expectedGame.gold+=5000;expectedGame.gacha_free_qty-=free1;expectedGame.gacha_iap_qty=paid1;
    assert.deepEqual(JSON.parse(readFileSync(stateFile)).gameStates,expected,'Manda purchase changes only gold and actual currency debit');
    const second=await secure('/shop/BuyGlobalItem',ticket);assert.equal(second.result_code,1);
    assert.deepEqual(second.ret_data,{jackpot_level:1,jackpot_multiply:1,user:{gold:{prev:baseGame.gold+5000,cur:baseGame.gold+10000}},
      target_inst:{item_id:pack,price_type:4,buy_cnt:{prev:0,cur:1}},target_item_inst:{inst_id:id,qty:1},consumed_inst_list:[]});
    expectedGame.gold+=5000;expectedGame.items.find(row=>row.inst_id===id).qty=1;
    assert.deepEqual(JSON.parse(readFileSync(stateFile)).gameStates,expected,'Coupon purchase changes only gold and selected absolute coupon quantity');
    assert.deepEqual((await secure('/world/RefreshInven',{...auth,item_ref_list:JSON.stringify([coupon])})).ret_data,{item:[{inst_id:id,ref_id:coupon,qty:1,lock:0}]});
    const third=await secure('/shop/BuyGlobalItem',manda);assert.equal(third.result_code,1);
    const free2=Math.min(expectedGame.gacha_free_qty,5);expectedGame.gacha_free_qty-=free2;expectedGame.gacha_iap_qty-=5-free2;expectedGame.gold+=5000;
    assert.deepEqual(third.ret_data,{jackpot_level:1,jackpot_multiply:1,user:{gold:{prev:baseGame.gold+10000,cur:baseGame.gold+15000},iap:{iap_qty:expectedGame.gacha_iap_qty,free_iap_qty:expectedGame.gacha_free_qty}},
      target_inst:{item_id:pack,price_type:1,buy_cnt:{prev:1,cur:2}},consumed_inst_list:[]});
    assert.deepEqual(JSON.parse(readFileSync(stateFile)).gameStates,expected,'Second Manda purchase has no jackpot/item award or unrelated clock mutation');
    const capped=readFileSync(stateFile);assert.equal((await secure('/shop/BuyGlobalItem',ticket,{allowPlainRefusal:true})).result_code,2001);assert.deepEqual(readFileSync(stateFile),capped,'Shared cap refuses funded fourth coupon purchase without a debit');
    const saved=JSON.parse(capped);assert.equal(saved.version,8);
    assert.equal(saved.accounts.find(row=>row.pvid===Number(auth.pvid)).rupeeShopCounter.manda,2);assert.equal(saved.accounts.find(row=>row.pvid===Number(auth.pvid)).rupeeShopCounter.coupon,1);
    const inventory=(await secure('/lobby/GetItemInven',auth)).ret_data;
    assert.deepEqual(inventory.item.find(row=>row.inst_id===id),{inst_id:id,ref_id:coupon,qty:1,lock:0});
    assert.deepEqual(inventory.global_item.filter(row=>row.item_id===pack),[1,2,4].map((price_type,i)=>({item_id:pack,price_type,buy_cnt:[2,0,1][i]})));
    rupeeShopProof={id,pack,coupon,ticket,game:expectedGame};
  }

  if(exerciseVeteranGift) {
    const owner={secret,token};
    await exchange();
    const registered=await secure('/v2/account/RegisterGuest',{device_id:'standalone-veteran-gift-recipient'});
    const peer={otp:String(registered.ret_data.otp),pvid:String(registered.pvid)},connection={secret,token};
    assert.equal((await secure('/lobby/Enter',peer)).result_code,1);
    ({secret,token}=owner);
    assert.ok(!before.accounts.some(row=>row.pvid===Number(auth.pvid)||row.pvid===Number(peer.pvid)),
      'Only newly registered disposable accounts may participate in the owned-stock import');
    // Stop ONLY this verifier's owned listener before editing its disposable
    // state. Neither a live writer nor a preserved/private save is a target.
    await stop();
    const saved=JSON.parse(readFileSync(stateFile)),actorGame=saved.gameStates.find(([id])=>id===Number(auth.pvid))[1];
    const targetGame=saved.gameStates.find(([id])=>id===Number(peer.pvid))[1],id=4294967311;
    assert.ok(!actorGame.items.some(row=>row.inst_id===id||row.ref_id==='GC6'));
    const peerItems=structuredClone(targetGame.items),baselineVip=targetGame.vip_exp,baselineSenderVip=actorGame.vip_exp;
    actorGame.items.push({inst_id:id,ref_id:'GC6',qty:3,lock:0});actorGame.next_item_inst_id=Math.max(actorGame.next_item_inst_id,id+1);
    writeFileSync(stateFile,JSON.stringify(saved));
    await launch();
    const refs=(await secure('/reference/GetItem',auth)).ret_data.item;
    assert.equal(refs.filter(row=>row.id==='GC6').length,1);
    assert.equal(refs.find(row=>row.id==='GC6').use_type,0);
    assert.match(refs.find(row=>row.id==='GC6').desc,/25 Veteran Points/);
    const packet={...auth,inst_id:String(id),target_pvid:peer.pvid,qty:'1'};
    for(const forged of [{target_pvid:auth.pvid},{target_pvid:'9000001'},{target_pvid:'18446744073709551615'}]) {
      const bytes=readFileSync(stateFile);
      assert.equal((await secure('/world/UseVIPTicket',{...packet,...forged},{allowPlainRefusal:true})).result_code,2001);
      assert.deepEqual(readFileSync(stateFile),bytes,'Self/unknown recipient refusals happen while stock is funded');
    }
    const expected=qty=>({consumed_item_list:[{inst_id:id,qty}]});
    const first=await secure('/world/UseVIPTicket',packet);assert.equal(first.result_code,1);assert.deepEqual(first.ret_data,expected(1));
    const syncBytes=readFileSync(stateFile);
    const expectedFirst=structuredClone(saved.gameStates);
    expectedFirst.find(([pvid])=>pvid===Number(auth.pvid))[1].items.find(row=>row.inst_id===id).qty=2;
    expectedFirst.find(([pvid])=>pvid===Number(peer.pvid))[1].vip_exp=baselineVip+25;
    assert.deepEqual(JSON.parse(syncBytes).gameStates,expectedFirst,'First gift changes only sender quantity and recipient VIP EXP, including no clock/resource changes');
    assert.deepEqual((await secure('/world/RefreshInven',{...auth,item_ref_list:'["GC6"]'})).ret_data,
      {item:[{inst_id:id,ref_id:'GC6',qty:2,lock:0}]});
    assert.deepEqual(readFileSync(stateFile),syncBytes,'Absolute sender stock read cannot grant or write');
    ({secret,token}=connection);
    const own=(await secure('/world/GetUserDetail',{...peer,list:JSON.stringify([Number(peer.pvid)])})).ret_data[0];
    assert.equal(own.vip_exp,baselineVip+25);
    assert.deepEqual((await secure('/world/RefreshInven',{...peer,item_ref_list:'["GC6"]'})).ret_data,
      {item:peerItems.filter(row=>row.ref_id==='GC6')},'Recipient gets points, not a transferred ticket stack');
    assert.equal((await secure('/lobby/Enter',peer)).ret_data.user.vip_exp,baselineVip+25);
    assert.deepEqual(JSON.parse(readFileSync(stateFile)).gameStates.find(([pvid])=>pvid===Number(peer.pvid))[1].items,peerItems);
    ({secret,token}=owner);
    // Lobby has existing lazy full-energy clock updates in memory. Restart
    // our child before the next transaction audit so a later persist cannot
    // flush unrelated pending read clocks into the disk-only baseline.
    await stop();await launch();
    const beforeSecond=JSON.parse(readFileSync(stateFile)).gameStates;
    const second=await secure('/world/UseVIPTicket',{...packet,qty:'2'});assert.equal(second.result_code,1);assert.deepEqual(second.ret_data,expected(2));
    const settled=JSON.parse(readFileSync(stateFile)),sender=settled.gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
    beforeSecond.find(([pvid])=>pvid===Number(auth.pvid))[1].items.find(row=>row.inst_id===id).qty=0;
    beforeSecond.find(([pvid])=>pvid===Number(peer.pvid))[1].vip_exp=baselineVip+75;
    assert.deepEqual(settled.gameStates,beforeSecond,'Funded repeat changes only the second actual debit and configured recipient points');
    assert.equal(sender.items.find(row=>row.inst_id===id).qty,0);assert.equal(sender.vip_exp,baselineSenderVip);
    const recipient=settled.gameStates.find(([pvid])=>pvid===Number(peer.pvid))[1];assert.equal(recipient.vip_exp,baselineVip+75);assert.deepEqual(recipient.items,peerItems);
    const exhausted=readFileSync(stateFile);
    assert.equal((await secure('/world/UseVIPTicket',packet,{allowPlainRefusal:true})).result_code,2001);assert.deepEqual(readFileSync(stateFile),exhausted);
    veteranGiftProof={owner,peer,connection,id,packet,baselineVip,baselineSenderVip,peerItems};
  }

  if(exerciseEpisodeWallet) {
    const free=await secure('/episode/Reward',{...auth,id:'E02'});assert.equal(free.result_code,1);
    assert.deepEqual(free.ret_data.user,{free_iap:{prev:20,cur:50},iap_qty:55,free_iap_qty:50});
    const gold=await secure('/episode/Reward',{...auth,id:'E18'});assert.equal(gold.result_code,1);
    assert.deepEqual(gold.ret_data.user,{gold:{prev:100,cur:100100},iap_qty:55,free_iap_qty:50});
    const settledBytes=readFileSync(stateFile);
    assert.equal((await secure('/episode/Reward',{...auth,id:'E02'})).ret_data.user,null,'Null-user replay takes native early-return path');
    assert.deepEqual(readFileSync(stateFile),settledBytes);
  }
  if(exerciseGemInventory) {
    assert.equal(Number(auth.pvid),gemPvid);
    assert.deepEqual((await secure('/reference/GetGem',auth)).ret_data,[authoredGemReference]);
    assert.deepEqual((await secure('/lobby/GetGemInven',auth)).ret_data,authoredGemInventory);
    const beforeMount=readFileSync(stateFile);
    assert.equal((await secure('/card_handler/EquipGem',{...auth,target_inst_id:'1000001',price_type:'2',combination:'{}'},
      {allowPlainRefusal:true})).result_code,2001,'Inventory read support must not fake an unproved mount');
    assert.deepEqual(readFileSync(stateFile),beforeMount);
    if(exerciseGemSale) {
      const current=JSON.parse(readFileSync(stateFile,'utf8')).gameStates.find(([pvid])=>pvid===gemPvid)[1];
      assert.deepEqual((await secure('/reference/GetGemSellPrice',auth)).ret_data,[{rank:1,level:1,price_type:2,price:13}]);
      const singleton={...auth,inst_id:authoredGem.inst_id};
      assert.deepEqual((await secure('/gem/Sell',singleton)).ret_data,{user:{gold:{cur:current.gold+13},item:[]}});
      const batch={...auth,inst_id_list:'[18446744073709551615,3]'};
      assert.deepEqual((await secure('/gem/Sell',batch)).ret_data,{user:{gold:{cur:current.gold+39},item:[]}});
      const soldBytes=readFileSync(stateFile);
      assert.equal((await secure('/gem/Sell',batch,{allowPlainRefusal:true})).result_code,2001,'Already sold request never duplicates credit');
      assert.deepEqual(readFileSync(stateFile),soldBytes);
      assert.deepEqual((await secure('/lobby/GetGemInven',auth)).ret_data,[]);
    }
    if(exerciseGemMount) {
      const current=JSON.parse(readFileSync(stateFile,'utf8')).gameStates.find(([pvid])=>pvid===gemPvid)[1];
      const target=current.starter_cards.find(card=>card.ref_id==='001');
      const request={...auth,target_inst_id:String(target.inst_id),price_type:'2',
        combination:'{"weapons":[9007199254740993,0],"armors":[0,0],"accessories":[0,0]}'};
      const reply=await secure('/card_handler/EquipGem',request);assert.equal(reply.result_code,1);
      assert.deepEqual(reply.ret_data.gems,[{...authoredGem,target_inst_id:String(target.inst_id),position:1}]);
      assert.deepEqual(reply.ret_data.user,{gold:{cur:current.gold},gdp:{cur:0},iap_qty:current.gacha_iap_qty,free_iap_qty:current.gacha_free_qty,item:[]});
      const mounted=readFileSync(stateFile);
      assert.deepEqual((await secure('/card_handler/EquipGem',request)).ret_data.gems,reply.ret_data.gems,'No-write desired-grid retry must echo authoritative rows');
      assert.deepEqual(readFileSync(stateFile),mounted);
      const removed=await secure('/card_handler/EquipGem',{...request,combination:'{"weapons":[0,0],"armors":[0,0],"accessories":[0,0]}'},{allowPlainRefusal:true});
      if(exerciseGemReplacement) {
        assert.equal(removed.result_code,1);assert.equal(removed.ret_data.user.gold.cur,current.gold-13);
        assert.deepEqual(removed.ret_data.gems,[authoredGem],'Removed Gem must retain full rolls and lossless wire identity');
        const removedBytes=readFileSync(stateFile);
        const emptyRequest={...request,combination:'{"weapons":[0,0],"armors":[0,0],"accessories":[0,0]}'};
        assert.deepEqual((await secure('/card_handler/EquipGem',emptyRequest)).ret_data,removed.ret_data,'Lost removal response retry repairs native ownership');
        assert.deepEqual(readFileSync(stateFile),removedBytes,'Removal replay must not debit or persist');
        const quoted=(await secure('/reference/GetGemDisassemblePrice',auth)).ret_data;
        assert.deepEqual(quoted,[{level:authoredGem.level,price_type:2,price:13}]);
        const setRows=(await secure('/reference/GetGemCombinationEffect',auth)).ret_data;
        assert.equal(setRows[0].hp,'6.00','Wire percentage must remain unscaled');
        assert.equal((await secure('/card_handler/EquipGem',request)).ret_data.user.gold.cur,current.gold-13,'Fresh mount into empty slot remains free');
      } else {
        assert.equal(removed.result_code,2001,'Missing removal fees never mean free unmount');
        assert.deepEqual(readFileSync(stateFile),mounted);
      }
    }
  }
  if(exerciseSocial) {
    ownerConnection={secret,token};
    await exchange();
    const registered=await secure('/v2/account/RegisterGuest',{device_id:'standalone-friend-verification'});
    friendPeer={otp:String(registered.ret_data.otp),pvid:String(registered.pvid)};
    peerConnection={secret,token};
    assert.equal((await secure('/relation/GetFriendReceivedCount',friendPeer)).ret_data,0);
    ({secret,token}=ownerConnection);
    const suggested=(await secure('/relation/GetSuggestedFriendList',{...auth,start:'0',length:'10'})).ret_data;
    assert.equal(suggested.start,0);assert.equal(suggested.length,suggested.list.length);
    assert.ok(suggested.list.some(row=>row.target_pvid===Number(friendPeer.pvid) && row.type==='candidate' && row.friend_id===0));
    const brief=(await secure('/relation/GetTargetUserInfo',{...auth,list:JSON.stringify([Number(friendPeer.pvid)])})).ret_data.list[0];
    assert.equal(brief.pvid,Number(friendPeer.pvid));assert.ok(brief.nick_name);
    assert.ok(!('otp' in brief) && !('device_id' in brief) && !('ref_id_leader' in brief),'Candidate brief must not expose credentials or a synthetic party');
    const detailBefore=readFileSync(stateFile);
    const peerGame=JSON.parse(detailBefore).gameStates.find(([pvid])=>pvid===Number(friendPeer.pvid))[1];
    const peerDetails=(await secure('/world/GetUserDetail',{...auth,list:JSON.stringify([Number(friendPeer.pvid)])})).ret_data;
    assert.ok(Array.isArray(peerDetails));assert.equal(peerDetails.length,1);peerDetailSnapshot=peerDetails;
    const detail=peerDetails[0];assert.equal(detail.pvid,Number(friendPeer.pvid));
    assert.equal(detail.inst_id_leader,peerGame.leader_inst_id);assert.equal(detail.vip_exp,peerGame.vip_exp);
    assert.equal(detail.group_exp,peerGame.exp);
    for(let slot=1;slot<=5;slot++) {
      const id=peerGame.decks.find(deck=>deck.type===1).list[slot-1]??0;
      assert.equal(detail['inst_id_'+slot],id);
      if(!id)assert.equal(Object.hasOwn(detail,'ref_id_'+slot),false,'Empty profile positions cannot clone a leader');
    }
    assert.deepEqual(readFileSync(stateFile),detailBefore,'Candidate detailed profile must not write or regenerate energy');
    const searched=(await secure('/relation/FriendSearch',{...auth,target_nick_name:brief.nick_name,start:'0',end:'10'})).ret_data;
    assert.equal(searched.start,0);assert.equal(searched.length,searched.list.length);
    assert.ok(searched.list.some(row=>row.target_pvid===Number(friendPeer.pvid)));
    const requested=await secure('/relation/FriendRequest',{...auth,target_pvid:friendPeer.pvid});
    assert.equal(requested.result_code,1);friendId=requested.ret_data.friend_id;
    assert.ok(Number.isSafeInteger(friendId) && friendId>0);
    assert.equal(requested.ret_data.target_pvid,Number(friendPeer.pvid));
    ({secret,token}=peerConnection);
    assert.equal((await secure('/relation/GetFriendReceivedCount',friendPeer)).ret_data,1);
    const accepted=await secure('/relation/FriendReqAccept',{...friendPeer,target_friend_id:String(friendId)});
    assert.deepEqual(accepted.ret_data,{friend_id:friendId});
    assert.equal((await secure('/relation/GetFriendReceivedCount',friendPeer)).ret_data,0);
    const received=(await secure('/relation/GetList',{...friendPeer,type:'1'})).ret_data;
    assert.equal(received.list.length,1);assert.equal(received.list[0].target_pvid,Number(auth.pvid));
    assert.equal(received.list[0].type,'friend');
    ({secret,token}=ownerConnection);
    const sent=(await secure('/relation/GetList',{...auth,type:'1'})).ret_data;
    assert.equal(sent.list.length,1);assert.equal(sent.list[0].friend_id,friendId);
    assert.equal(sent.list[0].target_pvid,Number(friendPeer.pvid));
    const missionReadBefore=readFileSync(stateFile);
    assert.deepEqual((await secure('/world/GetFriendMissionRecord',auth)).ret_data,[],
      'Fresh accepted peer has no earned campaign marker; compiled encrypted read must be a bare array');
    assert.deepEqual(readFileSync(stateFile),missionReadBefore,'Friend mission read cannot write the disposable save');
    assert.deepEqual((await secure('/relation/GetLikeCnt',{...auth,target_pvid:friendPeer.pvid})).ret_data,
      {target_pvid:Number(friendPeer.pvid),cnt:0});
    for(const state of [1,0,1])
      assert.deepEqual((await secure('/relation/ToggleLike',{...auth,target_pvid:friendPeer.pvid})).ret_data,
        {target_pvid:Number(friendPeer.pvid),is_like:state},'Repeated native request is a new toggle');
    const likedPeer=(await secure('/relation/GetList',{...auth,type:'1'})).ret_data.list.find(row=>row.target_pvid===Number(friendPeer.pvid));
    assert.equal(likedPeer.like_cnt,1);assert.equal(likedPeer.is_like,1);
    ({secret,token}=peerConnection);
    assert.deepEqual((await secure('/relation/GetLikeCnt',{...friendPeer,target_pvid:friendPeer.pvid})).ret_data,
      {target_pvid:Number(friendPeer.pvid),cnt:1});
    const ownLikeView=(await secure('/relation/GetTargetUserInfo',{...friendPeer,list:JSON.stringify([Number(friendPeer.pvid)])})).ret_data.list[0];
    assert.equal(ownLikeView.like_cnt,1);assert.equal(ownLikeView.is_like,0);
    ({secret,token}=ownerConnection);
    assert.ok(!(await secure('/relation/GetSuggestedFriendList',{...auth,start:'0',length:'10'})).ret_data.list.some(row=>row.target_pvid===Number(friendPeer.pvid)),
      'Accepted peer must leave discovery candidates');
    const oldId=friendId;
    assert.deepEqual((await secure('/relation/Unfriend',{...auth,target_friend_id_list:JSON.stringify([oldId])})).ret_data,{friend_id_list:[oldId]});
    friendId=(await secure('/relation/FriendRequest',{...auth,target_pvid:friendPeer.pvid})).ret_data.friend_id;
    assert.ok(friendId>oldId,'Deleted relation identity must never be reused');
    assert.deepEqual((await secure('/relation/Unfriend',{...auth,target_friend_id_list:JSON.stringify([oldId])})).ret_data,{friend_id_list:[oldId]});
    ({secret,token}=peerConnection);
    assert.equal((await secure('/relation/GetFriendReceivedCount',friendPeer)).ret_data,1,'Stale unfriend must not remove fresh request');
    assert.notEqual((await secure('/relation/FriendReqCancel',{...friendPeer,target_friend_id_list:JSON.stringify([friendId])},{allowPlainRefusal:true})).result_code,1,'Recipient cannot cancel sender request');
    assert.deepEqual((await secure('/relation/FriendReqReject',{...friendPeer,target_friend_id_list:JSON.stringify([friendId])})).ret_data,{friend_id_list:[friendId]});
    ({secret,token}=ownerConnection);
    friendId=(await secure('/relation/FriendRequest',{...auth,target_pvid:friendPeer.pvid})).ret_data.friend_id;
    assert.deepEqual((await secure('/relation/FriendReqCancel',{...auth,target_friend_id_list:JSON.stringify([friendId])})).ret_data,{friend_id_list:[friendId]});
    friendId=(await secure('/relation/FriendRequest',{...auth,target_pvid:friendPeer.pvid})).ret_data.friend_id;
    ({secret,token}=peerConnection);
    assert.deepEqual((await secure('/relation/FriendReqAccept',{...friendPeer,target_friend_id:String(friendId)})).ret_data,{friend_id:friendId});
    ({secret,token}=ownerConnection);
  }
  if(exerciseBulk) {
    assert.equal(Number(auth.pvid),bulkPvid,'Only disposable seeded account may be exercised');
    const request={...auth,src_rank:'1',src_cnt:'4',target_rank:'2',target_cnt:'1',price:'1200'};
    const beforeBulk=JSON.parse(readFileSync(stateFile,'utf8')).gameStates.find(([pvid])=>pvid===bulkPvid)[1];
    const refused=await secure('/gym/RankUpBundle',{...request,price:'0'},{allowPlainRefusal:true});
    assert.notEqual(refused.result_code,1,'Forged quote must refuse before consumption');
    assert.deepEqual(JSON.parse(readFileSync(stateFile,'utf8')).gameStates.find(([pvid])=>pvid===bulkPvid)[1],beforeBulk);
    const upgraded=await secure('/gym/RankUpBundle',request);assert.equal(upgraded.result_code,1);
    assert.deepEqual(upgraded.ret_data.card.removed_inst_id_list,[1000201,1000202,1000203]);
    assert.deepEqual(upgraded.ret_data.card.target_list,[{inst_id:1000200,rank:{cur:2},rank_up_cnt:{cur:0},exp:{cur:0}}]);
    assert.deepEqual(upgraded.ret_data.user.gold,{cur:3800});
    assert.notEqual((await secure('/gym/RankUpBundle',request,{allowPlainRefusal:true})).result_code,1,'Insufficient remaining sources must refuse');
  }
  if(exerciseSale) {
    assert.equal(Number(auth.pvid),salePvid,'Only disposable seeded sale account may be exercised');
    assert.deepEqual((await secure('/reference/GetExtra',auth)).ret_data.card_sell_profit,
      [{rank:1,profit_type:2,profit_target:'',profit_qty:13}],'Published quote must match explicit authored sale policy');
    const current=()=>JSON.parse(readFileSync(stateFile,'utf8')).gameStates.find(([pvid])=>pvid===salePvid)[1];
    const prior=current();
    assert.notEqual((await secure('/shop/SellCard',{...auth,inst_id_list:JSON.stringify([prior.starter_cards[0].inst_id])},
      {allowPlainRefusal:true})).result_code,1,'Protected main hunter must refuse');
    assert.deepEqual(current(),prior);
    const request={...auth,inst_id_list:JSON.stringify([1000200,1000201])};
    const sold=await secure('/shop/SellCard',request);assert.equal(sold.result_code,1);
    assert.deepEqual(sold.ret_data,{user:{gold:{cur:5026}},item:[]},'Sale uses reference minimum rank, despite one rank5 instance');
    assert.equal(current().recruited_cards.length,0);
    const settled=current();
    assert.notEqual((await secure('/shop/SellCard',request,{allowPlainRefusal:true})).result_code,1,'Replayed sold sources cannot credit again');
    assert.deepEqual(current(),settled);
  }
  for(const route of ['/reference/GetStage','/reference/GetCard','/lobby/GetCardInven','/episode/GetLog']) {
    const reply=await secure(route,auth);assert.ok(reply.ret_data!==undefined,route);
  }
  const syncInventory=(await secure('/lobby/GetCardInven',auth)).ret_data;
  assert.ok(syncInventory.length>0);
  if(exerciseLeader) {
    const ownerPvid=Number(auth.pvid),initial=JSON.parse(readFileSync(stateFile)).gameStates.find(([pvid])=>pvid===ownerPvid)[1];
    const target=syncInventory.find(card=>card.inst_id!==initial.leader_inst_id);assert.ok(target);
    // Inventory reads can already have lazily refreshed in-memory clocks.
    // Two real lock toggles restore the original card and persist that prior
    // state before measuring the leader operation's exact isolated change.
    for(let repeat=0;repeat<2;repeat++)assert.equal((await secure('/card_handler/ToggleLock',{...auth,target_inst_id:String(target.inst_id)})).result_code,1);
    const prior=JSON.parse(readFileSync(stateFile)).gameStates.find(([pvid])=>pvid===ownerPvid)[1];
    selectedLeaderId=target.inst_id;
    const request={app_code:'_SR',app_ver:'28010',...auth,target_inst_id:String(selectedLeaderId)};
    assert.equal(Object.hasOwn(request,'market'),false);
    assert.equal((await secure('/card_handler/SetLeader',request)).ret_data,selectedLeaderId,'Native leader receipt is a scalar ID');
    const updated=JSON.parse(readFileSync(stateFile)).gameStates.find(([pvid])=>pvid===ownerPvid)[1];
    assert.deepEqual(updated,{...prior,leader_inst_id:selectedLeaderId},'Only the selected owned leader word changes');
    const saved=readFileSync(stateFile);
    assert.equal((await secure('/card_handler/SetLeader',request)).ret_data,selectedLeaderId);
    assert.deepEqual(readFileSync(stateFile),saved,'Current-leader retry is a no-write acknowledgement');
    assert.equal((await secure('/world/GetUserDetail',{...auth,list:JSON.stringify([ownerPvid])})).ret_data[0].inst_id_leader,selectedLeaderId);
  }
  const cardSyncId=syncInventory[0].inst_id,syncBefore=readFileSync(stateFile);
  assert.deepEqual((await secure('/world/RefreshInven',{...auth,card_inst_list:JSON.stringify([cardSyncId])})).ret_data,
    {card:[syncInventory[0]]},'Compiled encrypted sync must return the exact absolute owned DTO');
  assert.deepEqual((await secure('/world/RefreshInven',{...auth,card_inst_list:'[]'})).ret_data,{card:[]});
  assert.deepEqual((await secure('/world/RefreshInven',{...auth,item_ref_list:'[]'})).ret_data,{item:[]});
  assert.deepEqual((await secure('/world/RefreshInven',{...auth,item_ref_list:'[]',card_inst_list:JSON.stringify([cardSyncId])})).ret_data,
    {item:[],card:[syncInventory[0]]},'Combined callback receives both absolute child collections');
  if(exerciseInventorySync) {
    assert.deepEqual((await secure('/world/RefreshInven',{...auth,item_ref_list:'["AIRSHIP_TICKET","unowned-reference","AIRSHIP_TICKET"]'})).ret_data,
      {item:inventorySyncStock},'All owned stacks and zero-quantity tombstones survive encrypted item sync');
    assert.deepEqual((await secure('/world/RefreshInven',{...auth,item_ref_list:'["AIRSHIP_TICKET"]',card_inst_list:JSON.stringify([cardSyncId])})).ret_data,
      {item:inventorySyncStock,card:[syncInventory[0]]});
  }
  for(const route of ['/world/UseItem','/world/GetFriendlyBattleInfo'])
    assert.equal((await secure(route,auth,{allowPlainRefusal:true})).result_code,2001,'Unsupported world receivers cannot acknowledge a mock success');
  assert.deepEqual(readFileSync(stateFile),syncBefore,'Targeted sync and unsupported world actions cannot write the disposable save');
  if(exerciseArenaRanks) {
    const owner={secret,token};
    const register=async device=>{
      await exchange();
      const registered=await secure('/v2/account/RegisterGuest',{device_id:device});
      const account={otp:String(registered.ret_data.otp),pvid:String(registered.pvid)},connection={secret,token};
      assert.equal((await secure('/lobby/Enter',account)).result_code,1);
      return {account,connection};
    };
    const friend=await register('standalone-arena-rank-friend');
    const other=await register('standalone-arena-rank-nonfriend');
    ({secret,token}=owner);
    const request=await secure('/relation/FriendRequest',{...auth,target_pvid:friend.account.pvid});assert.equal(request.result_code,1);
    ({secret,token}=friend.connection);
    assert.equal((await secure('/relation/FriendReqAccept',{...friend.account,target_friend_id:String(request.ret_data.friend_id)})).result_code,1);
    const earn=async(account,connection,wins)=>{
      ({secret,token}=connection);
      assert.equal((await secure('/arena/Enter',account)).result_code,1);
      for(let index=0;index<wins;index++) {
        assert.equal((await secure('/arena/BattleStart',{...account,target_pvid:'9000001',bid:'0',is_revenge:'0',is_friendship:'0'})).result_code,1);
        const play_info=JSON.stringify({is_win:1,clear_time:10,dead_cnt:0,player_total_hp:100,player_total_hp_max:100,
          enemy_total_hp:0,enemy_total_hp_max:300,atk_max:181,atk_total:300,atk_cnt:2});
        assert.equal((await secure('/arena/BattleComplete',{...account,target_pvid:'9000001',is_revenge:'0',play_info})).result_code,1);
      }
    };
    // Points arise from accepted encrypted local BattleComplete operations;
    // these authored metrics do not claim native device combat validation.
    await earn(auth,owner,1);await earn(friend.account,friend.connection,3);await earn(other.account,other.connection,2);
    ({secret,token}=owner);
    const entered=(await secure('/arena/Enter',auth)).ret_data.user.battle;assert.equal(entered.rank,3);
    const comment={...auth,comment_info:JSON.stringify({win_message:'Clear skies'})};
    const battle=(await secure('/arena/SaveComment',comment)).ret_data.user.battle;assert.equal(battle.rank,3);
    const expected={list:[{pvid:Number(friend.account.pvid),rating_point:30,win:3,lose:0,rank:1},
      {pvid:Number(auth.pvid),rating_point:10,win:1,lose:0,rank:3}]};
    const bytes=readFileSync(stateFile);
    const ranked=(await secure('/arena/GetFriendRankList',{...auth,start:'99',length:'0',target_pvid:other.account.pvid})).ret_data;
    assert.deepEqual(ranked,expected,'Friend list includes self and accepted friend, retaining rank2 gap occupied by a nonfriend');
    for(const row of ranked.list)assert.deepEqual(Object.keys(row).sort(),['pvid','rating_point','rank','win','lose'].sort());
    assert.deepEqual((await secure('/arena/GetMyRank',auth)).ret_data,{rank:3});
    assert.equal((await secure('/arena/GetGlobalRankList',auth,{allowPlainRefusal:true})).result_code,2001);
    assert.deepEqual((await secure('/arena/SaveComment',comment)).ret_data.user.battle,battle,'Settings replay uses the same current rank without another write');
    assert.deepEqual(readFileSync(stateFile),bytes,'Encrypted ranking reads/refusal/replay preserve durable state exactly');
    const persisted=JSON.parse(bytes);assert.equal(persisted.version,5);
    for(const [account,points,wins] of [[auth,10,1],[friend.account,30,3],[other.account,20,2]]) {
      const saved=persisted.gameStates.find(([pvid])=>pvid===Number(account.pvid))[1];
      assert.equal(saved.arena.rating_point,points);assert.equal(saved.arena.win,wins);
    }
    const globalRanks=(await secure('/arena/GetGlobalRankList',{...auth,page:'1',page_scale:'10'})).ret_data;
    assert.equal(globalRanks.season_no,1);
    assert.deepEqual(globalRanks.list.map(row=>[row.battle.pvid,row.battle.rank,row.battle.rating_point]),
      [[Number(friend.account.pvid),1,30],[Number(other.account.pvid),2,20],[Number(auth.pvid),3,10]],
      'Full global Defender pages use actual local earned standings and real owned parties');
    assert.deepEqual(readFileSync(stateFile),bytes,'Valid global pages are also strictly read-only');
    arenaRanksProof={owner,friend,other,expected,battle,comment,globalRanks};
  }
  if(exerciseArenaComments) {
    const originalBattle=(await secure('/arena/Enter',auth)).ret_data.user.battle;
    // Persist any prior lazy clock refresh before measuring the settings-only operation.
    for(let repeat=0;repeat<2;repeat++)assert.equal((await secure('/card_handler/ToggleLock',{...auth,target_inst_id:String(cardSyncId)})).result_code,1);
    const ownerPvid=Number(auth.pvid),beforeComments=JSON.parse(readFileSync(stateFile));
    const ownerGame=beforeComments.gameStates.find(([pvid])=>pvid===ownerPvid)[1];
    const comment='Well played, friends 🌟',request={...auth,comment_info:JSON.stringify({win_message:comment})};
    const reply=await secure('/arena/SaveComment',request);savedArenaBattle=reply.ret_data.user.battle;
    assert.deepEqual(savedArenaBattle,{...originalBattle,win_message:comment},'Comment receipt replaces the complete current battle profile');
    const afterComments=JSON.parse(readFileSync(stateFile));assert.equal(afterComments.version,5);
    assert.deepEqual(afterComments.gameStates.find(([pvid])=>pvid===ownerPvid)[1],ownerGame,'Saving messages cannot change gameplay or resource clocks');
    assert.equal(afterComments.accounts.find(account=>account.pvid===ownerPvid).arenaComments.win_message,comment);
    const saved=readFileSync(stateFile);assert.deepEqual((await secure('/arena/SaveComment',request)).ret_data.user.battle,savedArenaBattle);
    assert.deepEqual(readFileSync(stateFile),saved,'Repeated message settings acknowledge without another write');
    const detail=(await secure('/world/GetUserDetail',{...auth,list:JSON.stringify([ownerPvid])})).ret_data[0];
    assert.equal(detail.win_message,comment);assert.equal(detail.lose_message,savedArenaBattle.lose_message);
  }
  const friendFloors=await secure('/mirage/GetFriendInfo',auth);
  assert.equal(friendFloors.result_code,1);assert.deepEqual(friendFloors.ret_data,[]);
  const guildBoot=(await secure('/lobby/GetGuildInfo',auth)).ret_data;
  assert.deepEqual(guildBoot.my_guild,
    exerciseGuildEquipment||exerciseGuildGems?{guild_id:7001,status:3,newbie:0,role:3,contribution:0}:
    exerciseGuildRecords?{guild_id:7001,status:3,newbie:0,role:1,contribution:3}:
      {guild_id:0,status:0,newbie:0,role:0,contribution:0},'Guild boot membership remains flat PLAY_DATA');
  if(guildBoot.my_guild.guild_id) assert.deepEqual(guildBoot.guilds,[before.guilds.find(record=>record.id===guildBoot.my_guild.guild_id)],'RequestMyInfo hydrates complete matching INFO cache');
  else assert.equal(Object.hasOwn(guildBoot,'guilds'),false,'Unaffiliated bootstrap response remains unchanged');
  assert.deepEqual((await secure('/guild/GetNotifications',auth)).ret_data,{guild_notifications:[]},'Named notification child reaches native cache replacement');
  if(exerciseGuildGems) {
    const initial=JSON.parse(readFileSync(stateFile,'utf8')).gameStates.find(([pvid])=>pvid===gemPvid)[1],target=String(initial.starter_cards.find(card=>card.ref_id==='001').inst_id);
    const request=cells=>({...auth,target_inst_id:target,price_type:'2',combination:`{"weapons":[${cells}],"armors":[0,0],"accessories":[0,0]}`});
    assert.equal((await secure('/card_handler/EquipGem',request(authoredGem.inst_id+',0'))).ret_data.user.gold.cur,initial.gold,'Guild empty-before mount fee0');
    assert.equal((await secure('/card_handler/EquipGem',request('0,0'))).ret_data.user.gold.cur,initial.gold-13,'Guild polish0 does not reduce raw removal13');
    let settled=readFileSync(stateFile);await secure('/card_handler/EquipGem',request('0,0'));assert.deepEqual(readFileSync(stateFile),settled);
    assert.equal((await secure('/gem/Sell',{...auth,inst_id:authoredGem.inst_id})).ret_data.user.gold.cur,initial.gold,'Raw sale13 restores only original removal cost');
    settled=readFileSync(stateFile);assert.equal((await secure('/gem/Sell',{...auth,inst_id:authoredGem.inst_id},{allowPlainRefusal:true})).result_code,2001);assert.deepEqual(readFileSync(stateFile),settled);
  }
  if(exerciseGuildEquipment) {
    assert.deepEqual((await secure('/reference/GetGuildLevelBenefits',auth)).ret_data,[{level:0,contribution:0},{level:1,contribution:100,equipment_level_up:900}]);
    assert.deepEqual((await secure('/reference/GetGuildLevelBenefitsStr',auth)).ret_data,{equipment_level_up:'Authored equipment description'});
    assert.deepEqual((await secure('/reference/GetGuildContributionPoints',auth)).ret_data,{'1':1,'2':2,'3':3,'4':4});
    assert.deepEqual((await secure('/reference/GetGuildContributionReward',auth)).ret_data,[{contribution:100,reward:{gold:1}}]);
    const saved=JSON.parse(readFileSync(stateFile,'utf8')).gameStates.find(([pvid])=>pvid===equipmentPvid)[1],target=saved.starter_cards.find(card=>card.ref_id==='001');
    const request={...auth,inst_id:String(target.inst_id),part:'1',price_type:'2',source_inst_ids:'null'};
    assert.equal((await secure('/card_handler/LevelUpEquipment',request)).ret_data.user.gold.cur,85,'Guild aggregate100 selects900/1000 multiplier, native binary32 fee17→15');
    assert.equal((await secure('/card_handler/RankUpEquipment',request)).ret_data.user.gold.cur,62,'Guild rank price23 stays raw without level multiplier');
    assert.equal((await secure('/card_handler/LevelUpEquipment',request)).ret_data.user.gold.cur,36,'Post-rank level price29 uses900/1000→26');
    const settled=readFileSync(stateFile);
    assert.equal((await secure('/guild/ReceiveContributionReward',auth,{allowPlainRefusal:true})).result_code,2001);assert.deepEqual(readFileSync(stateFile),settled);
  }
  if(exerciseGuildMembership&&!exerciseGuildInvitations) {
    const apply=id=>secure('/guild/Apply',{...auth,guild_id:String(id),desc:''});
    assert.equal((await apply(7001)).ret_data.my_guild.status,3);
    let settled=readFileSync(stateFile);assert.equal((await apply(7001)).result_code,1);assert.deepEqual(readFileSync(stateFile),settled);
    assert.equal((await secure('/guild/CancelApplication',auth,{allowPlainRefusal:true})).result_code,2001);assert.deepEqual(readFileSync(stateFile),settled);
    assert.equal((await secure('/guild/Leave',auth)).ret_data.user,null);
    assert.equal((await apply(7002)).ret_data.my_guild.status,1);
    assert.equal((await secure('/guild/CancelApplication',auth)).result_code,1);
    assert.equal((await apply(7002)).ret_data.my_guild.status,1);
    const applicantConnection={secret,token};await exchange();
    const manager=await secure('/v2/account/RegisterGuest',{device_id:'standalone-guild-manager'});
    const managerAuth={pvid:String(manager.pvid),otp:String(manager.ret_data.otp)},managerConnection={secret,token};
    let rows=(await secure('/guild/GetApplicants',managerAuth)).ret_data.applicants;assert.equal(rows.length,1);assert.equal(rows[0].pvid,Number(auth.pvid));
    const decision={...managerAuth,target_pvid:JSON.stringify([Number(auth.pvid)]),granted:'0'};
    assert.equal((await secure('/guild/ConfirmApplication',decision)).ret_data.applicants.length,0);
    ({secret,token}=applicantConnection);assert.equal((await secure('/lobby/GetGuildInfo',auth)).ret_data.my_guild.status,0);
    assert.equal((await apply(7002)).ret_data.my_guild.status,1);
    ({secret,token}=managerConnection);decision.granted='1';
    assert.equal((await secure('/guild/ConfirmApplication',decision)).ret_data.guilds[0].member_cnt,exerciseGuildManagement?3:2);
    settled=readFileSync(stateFile);assert.equal((await secure('/guild/ConfirmApplication',decision)).result_code,1);assert.deepEqual(readFileSync(stateFile),settled);
    ({secret,token}=applicantConnection);assert.deepEqual((await secure('/lobby/GetGuildInfo',auth)).ret_data.my_guild,{guild_id:7002,status:3,newbie:exerciseGuildManagement?0:1,role:exerciseGuildManagement?3:4,contribution:0});
    if(exerciseGuildManagement) {
      const subordinate=before.accounts.find(account=>account.deviceId==='standalone-guild-subordinate');
      ({secret,token}=managerConnection);
      assert.equal((await secure('/guild/Appoint',{...managerAuth,target_pvid:auth.pvid,role:'2'})).result_code,1);
      ({secret,token}=applicantConnection);
      const banned=await secure('/guild/Banish',{...auth,target_pvid:String(subordinate.pvid)});assert.equal(banned.ret_data.user,null);
      assert.deepEqual(banned.ret_data.guilds[0].banished,[subordinate.pvid]);
      settled=readFileSync(stateFile);assert.equal((await secure('/guild/Banish',{...auth,target_pvid:String(subordinate.pvid)})).result_code,1);assert.deepEqual(readFileSync(stateFile),settled);
      ({secret,token}=managerConnection);
      const transfer={...managerAuth,target_pvid:auth.pvid,role:'1'};
      assert.equal((await secure('/guild/Appoint',transfer)).ret_data.my_guild.role,3);
      settled=readFileSync(stateFile);assert.equal((await secure('/guild/Appoint',transfer)).result_code,1);assert.deepEqual(readFileSync(stateFile),settled);
      assert.equal((await secure('/guild/Leave',managerAuth)).result_code,1);
      ({secret,token}=applicantConnection);assert.equal((await secure('/lobby/GetGuildInfo',auth)).ret_data.my_guild.role,1);
    }
  }
  if(exerciseGuildInvitations) {
    const recipientConnection={secret,token};await exchange();
    const manager=await secure('/v2/account/RegisterGuest',{device_id:'standalone-guild-manager'});
    const managerAuth={pvid:String(manager.pvid),otp:String(manager.ret_data.otp)},managerConnection={secret,token};
    const offer=()=>secure('/guild/Invite',{...managerAuth,target_pvid:auth.pvid});
    assert.deepEqual((await offer()).ret_data.guilds[0].invited_guests,[{pvid:Number(auth.pvid)}]);
    let settled=readFileSync(stateFile);await offer();assert.deepEqual(readFileSync(stateFile),settled);
    ({secret,token}=recipientConnection);
    const message=(await secure('/guild/GetNotifications',auth)).ret_data.guild_notifications[0];assert.equal(message.message,2);assert.equal(message.sender,Number(managerAuth.pvid));
    assert.equal((await secure('/lobby/GetGuildInfo',auth)).ret_data.my_guild.status,0);
    assert.equal((await secure('/guild/ReadNotifications',{...auth,notification_id:JSON.stringify([message.id])})).ret_data.guild_notifications[0].read,1);
    assert.equal((await secure('/guild/ConfirmInvitation',{...auth,guild_id:'7002',agreed:'0'})).result_code,1);
    ({secret,token}=managerConnection);await offer();({secret,token}=recipientConnection);
    assert.equal((await secure('/guild/Apply',{...auth,guild_id:'7001',desc:''})).ret_data.my_guild.status,1);
    settled=readFileSync(stateFile);assert.equal((await secure('/guild/ConfirmInvitation',{...auth,guild_id:'7002',agreed:'1'},{allowPlainRefusal:true})).result_code,2001);assert.deepEqual(readFileSync(stateFile),settled);
    await secure('/guild/CancelApplication',auth);
    const accept={...auth,guild_id:'7002',agreed:'1'};
    assert.equal((await secure('/guild/ConfirmInvitation',accept)).ret_data.my_guild.status,3);
    settled=readFileSync(stateFile);await secure('/guild/ConfirmInvitation',accept);assert.deepEqual(readFileSync(stateFile),settled);
    const ids=(await secure('/guild/GetNotifications',auth)).ret_data.guild_notifications.map(row=>row.id);
    const remove={...auth,notification_id:JSON.stringify(ids)};assert.deepEqual((await secure('/guild/DeleteNotifications',remove)).ret_data.guild_notifications,[]);
    settled=readFileSync(stateFile);await secure('/guild/DeleteNotifications',remove);assert.deepEqual(readFileSync(stateFile),settled);
    const profiles=(await secure('/relation/GetTargetUserInfo',{...auth,list:JSON.stringify(before.accounts.slice(0,5).map(account=>account.pvid))})).ret_data.list;
    assert.equal(profiles.length,5,'Native UserPool five-user batch must not hit Arena-specific three-profile guard');
  }
  if(exerciseGuildRecords) {
    const member=before.accounts.find(account=>account.deviceId==='standalone-established-guild-member');
    const detailBytes=readFileSync(stateFile);
    assert.deepEqual((await secure('/guild/GetDetailInfo',{...auth,guild_id:'[7001,4294967297]'})).ret_data,{guilds:before.guilds},'Full established INFO must retain all native members and ignore unsupported unknown widths');
    assert.deepEqual((await secure('/guild/GetDetailInfo',{...auth,guild_id:'[]'})).ret_data,{guilds:[]});
    assert.deepEqual((await secure('/guild/Search',{...auth,keyword:'established'})).ret_data,{guilds:before.guilds},'Keyword search returns full known Guild rows');
    assert.deepEqual((await secure('/guild/Search',{...auth,keyword:'not present'})).ret_data,{guilds:[]});
    assert.deepEqual((await secure('/guild/GetRecommendations',auth)).ret_data,{guilds:before.guilds},'Recommendations use known corpus without invented eligibility');
    assert.deepEqual((await secure('/guild/GetRanking',{...auth,page:'0',size:'10'})).ret_data,before.guilds,'Ranking is native BARE array, not discovery wrapper');
    assert.deepEqual((await secure('/guild/GetRanking',{...auth,page:'2147483647',size:'2147483647'})).ret_data,[]);
    assert.deepEqual((await secure('/reference/GetGuildPrices',auth)).ret_data,
      [{action:1,price_type:2,price:17},{action:2,price_type:1,price:23},{action:3,price_type:1,price:31}]);
    const established=before.guilds[0];
    assert.deepEqual((await secure('/guild/GetUserGuilds',{...auth,target_pvid_list:JSON.stringify([Number(auth.pvid)])})).ret_data,
      {user_guilds:[{pvid:Number(auth.pvid),id:established.id,name:established.name,type:established.type,
        fc_point_limit:established.fc_point_limit,contribution:established.contribution,region:established.region,emblem_id:established.emblem_id}]});
    assert.equal((await secure('/guild/GetUserGuilds',{...auth,target_pvid_list:'[]'},{allowPlainRefusal:true})).result_code,2001);
    assert.equal((await secure('/guild/Update',auth,{allowPlainRefusal:true})).result_code,2001,'Supplied price does not enable unproved name/country settlement');
    assert.equal((await secure('/guild/GetDetailInfo',{...auth,guild_id:'[7001,7001]'},{allowPlainRefusal:true})).result_code,2001);
    assert.deepEqual(readFileSync(stateFile),detailBytes,'Detail reads do not mutate personal affiliation or gameplay');
    const leaderConnection={secret,token};await exchange();
    assert.deepEqual((await secure('/lobby/GetGuildInfo',{otp:member.otp,pvid:String(member.pvid)})).ret_data,
      {my_guild:{guild_id:7001,status:3,newbie:1,role:4,contribution:7}},'Personal contribution must not copy total Guild value');
    ({secret,token}=leaderConnection);
  }
  if(exerciseGemLevelReference) {
    const bytes=readFileSync(stateFile);
    assert.deepEqual((await secure('/reference/GetGemLevelUpPrice',auth)).ret_data,
      [{level:2,price_type:2,price:17,possibility:12.5,failed_compensation:.375,add_sub_ability:1}]);
    assert.equal((await secure('/gem/LevelUp',{...auth,inst_id:'1',max_tries:'7'},{allowPlainRefusal:true})).result_code,2001);
    assert.deepEqual(readFileSync(stateFile),bytes,'Price publication must not authorize unproved random upgrades');
  }
  assert.equal((await secure('/guild/Found',auth,{allowPlainRefusal:true})).result_code,2001,'Missing fees must not create a free Guild');
  if(exerciseGuildFound) {
    const request={...auth,name:'New Guild',desc:'Updated',type:'1',fc_point_limit:'500',region:'EN',emblem_id:'GD_IMG_1'};
    const created=await secure('/guild/Found',request);assert.equal(created.result_code,1);
    const founderBefore=before.gameStates.find(([pvid])=>pvid===founderPvid)[1];
    assert.deepEqual(created.ret_data.user,{gold:{prev:100,cur:83},iap:{prev:founderBefore.gacha_iap_qty,cur:founderBefore.gacha_iap_qty},free_iap:{prev:founderBefore.gacha_free_qty,cur:founderBefore.gacha_free_qty},iap_qty:founderBefore.gacha_iap_qty,free_iap_qty:founderBefore.gacha_free_qty},'Generic SyncUser requires coherent wallet pairs AND Manda scalars');
    assert.deepEqual(created.ret_data.my_guild,{guild_id:1,status:3,newbie:0,role:1,contribution:0});
    assert.equal(created.ret_data.guilds[0].member_cnt,1);assert.equal(created.ret_data.guilds[0].rank,0);
    const createdBytes=readFileSync(stateFile);
    assert.equal((await secure('/guild/Found',request,{allowPlainRefusal:true})).result_code,2001,'Creation replay must not spend again');
    assert.deepEqual(readFileSync(stateFile),createdBytes);
    assert.deepEqual((await secure('/lobby/GetGuildInfo',auth)).ret_data,{my_guild:created.ret_data.my_guild});
    assert.equal((await secure('/guild/Search',{...auth,keyword:'new'})).ret_data.guilds[0].id,1);
    assert.deepEqual((await secure('/guild/GetRanking',{...auth,page:'0',size:'10'})).ret_data,[],'New local Guild gets no fabricated ranking');
    if(exerciseGuildUpdate) {
      const update={...request,name:'Renamed',region:'JP',desc:'Updated settings'};
      const updated=await secure('/guild/Update',update);assert.equal(updated.result_code,1);
      assert.deepEqual(updated.ret_data.user,{gold:{prev:83,cur:83},iap:{prev:50,cur:1},free_iap:{prev:5,cur:0},iap_qty:1,free_iap_qty:0},'Generic deltas and unconditional quantity scalars must agree');
      assert.equal(updated.ret_data.guilds[0].name,'Renamed');
      const updatedBytes=readFileSync(stateFile),repeated=await secure('/guild/Update',update);
      assert.equal(repeated.ret_data.user.iap_qty,1);assert.deepEqual(repeated.ret_data.user.iap,{prev:1,cur:1});
      assert.deepEqual(readFileSync(stateFile),updatedBytes,'State-derived retry repairs receipt without another debit/write');
    }
  }
  assert.deepEqual((await secure('/reference/GetSkinRef',auth)).ret_data,{skin:[],bonus:[]});
  assert.deepEqual((await secure('/lobby/GetSkinInst',auth)).ret_data,{skin:[]});
  assert.equal((await secure('/skin/Buy',auth,{allowPlainRefusal:true})).result_code,2001,'Missing paid skin data must not grant mock ownership');
  for(const route of ['/dailyquest/GetRefList','/dailyquest/GetInstList'])
    assert.deepEqual((await secure(route,auth)).ret_data,[],'Absent quest data must use native collections');
  for(const route of ['/dailyquest/RequestReward','/linearquest/Reward'])
    assert.equal((await secure(route,{...auth,daily_quest_id:'TEST_ONLY_QUEST',id:'TEST_ONLY_QUEST',serial:'1',target_val:'5'},
      {allowPlainRefusal:true})).result_code,2001,'Missing quest data must not grant mock success');
  const ordinaryReferences=(await secure('/reference/GetCard',auth)).ret_data;
  const laterRoster = ['current-later-episodes-skills', 'current-snowfields'].includes(profileName);
  if ((profile.env.BLUSTONE_REVIVAL_BALANCE ?? process.env.BLUSTONE_REVIVAL_BALANCE) === 'blustone-2') {
    const row = ordinaryReferences.find(card => card.base.id === '004').stat.find(stat => stat.rank === 1);
    assert.deepEqual(['hp','atk','def'].map(field => Number(row[field]) + Number(row[field + '_up'])),
      [156,174,179], 'Authenticated Tyltyl Lv1 core before bonuses');
    if (laterRoster) {
      for (const [id, expected] of [['008',[543,362,372]],['023',[637,507,358]]]) {
        const panel = ordinaryReferences.find(card => card.base.id === id).stat.find(stat => stat.rank === 3 && stat.awk_step === 0);
        assert.deepEqual(['hp','atk','def'].map(field => Number(panel[field]) + Number(panel[field + '_up'])),expected);
      }
    }
    const stages = (await secure('/reference/GetStage',auth)).ret_data;
    const opening = stages.filter(stage => /^n_01_0[1-7]$/.test(stage.id));
    assert.equal(opening.length,7);
    assert.deepEqual(opening.map(stage => stage.gold),[56,54,54,54,56,52,52]);
    assert.deepEqual(opening.map(stage => stage.character_exp),[100,100,150,100,50,40,60]);
    assert.ok(opening.every(stage => stage.ap_cost === 6));
    if (profileName === 'current-snowfields' && !exerciseMonster) {
      assert.deepEqual(opening.map(row => row.power), [1,650,800,950,1140,1300,1450]);
      const lapis = (await secure('/reference/GetTargetStageMonster',{...auth,stage_id:'n_01_05'})).ret_data.n_01_05;
      assert.deepEqual(lapis.wave_list.flat().map(row => row.ref_id), ['017']);
      const foe = (await secure('/reference/GetMonster',{...auth,list:'["017"]'})).ret_data['017'];
      assert.deepEqual([foe.res_prefix, foe.hp, foe.hp_page], ['C017', '2700', '10']);
      assert.equal(foe.skill_list.length,1);
      assert.deepEqual(foe.skill_list[0].effect.map(effect => [effect.base_number,effect.duration,effect.interval]),[['-350','4000','1000']]);
      for (const [stage_id,boss] of [['n_01_02','M019'],['n_01_03','M012'],['n_01_04','M019'],['n_01_06','M020'],['n_01_07','M012_L20']]) {
        const encounter = (await secure('/reference/GetTargetStageMonster',{...auth,stage_id})).ret_data[stage_id];
        assert.deepEqual(encounter.wave_list.map(wave => wave.length), [4,1]);
        assert.equal(encounter.wave_list[1][0].ref_id, boss);
        assert.equal(encounter.show_thumbnail[2], boss);
        const ids = encounter.wave_list.flat().map(actor => actor.ref_id);
        const refs = (await secure('/reference/GetMonster',{...auth,list:JSON.stringify(ids)})).ret_data;
        for (const id of ids) assert.equal(refs[id].res_prefix, id.split('_L')[0]);
      }
    }
  }
  if(exerciseEquipment) {
    assert.deepEqual(ordinaryReferences.find(card=>card.base.id==='001').equipment,exerciseEquipmentUpgrade?
      [authoredEquipment,{...authoredEquipment,id:'AUTHORED_WEAPON2',rank:2,atk:'40000'}]:[authoredEquipment]);
    assert.deepEqual((await secure('/reference/GetCardEquipmentLevelUpPrice',auth)).ret_data,authoredEquipmentPrices);
    assert.deepEqual((await secure('/reference/GetCardEquipmentRankUpPrice',auth)).ret_data,[authoredEquipmentRankPrice]);
    const beforeUpgradeRefusals=readFileSync(stateFile);
    for(const route of ['/card_handler/LevelUpEquipment','/card_handler/RankUpEquipment'])
      assert.equal((await secure(route,{...auth,inst_id:'1000001',part:'1',price_type:'0',source_inst_ids:'null'},
        {allowPlainRefusal:true})).result_code,2001,'Configured quote must not imply implemented settlement');
    assert.deepEqual(readFileSync(stateFile),beforeUpgradeRefusals,'Upgrade refusal must preserve complete account/save bytes');
    assert.ok(ordinaryReferences.filter(card=>card.base.id!=='001').every(card=>card.equipment.length===0),
      'Equipment reference input must not spread to other Hunters');
    const {parseHunterEquipment,calculateHunterEquipment}=await import(pathToFileURL(path.join(root,'dist/src/hunter-equipment.js')).href);
    const parsed=parseHunterEquipment([authoredEquipment]);
    assert.equal(calculateHunterEquipment(parsed,0,1,1).stats.atk,100);
    assert.equal(calculateHunterEquipment(parsed,0,1,10).stats.atk,280);
  if(exerciseEquipmentUpgrade&&!exerciseGuildEquipment) {
      assert.equal(Number(auth.pvid),equipmentPvid);
      const current=()=>JSON.parse(readFileSync(stateFile,'utf8')).gameStates.find(([pvid])=>pvid===equipmentPvid)[1];
      const target=current().starter_cards.find(card=>card.ref_id==='001');
      const request={...auth,inst_id:String(target.inst_id),part:'1',price_type:'2',source_inst_ids:'null'};
      for(const [route,rank,level,gold,quantity] of [['LevelUpEquipment',1,10,83,2],['RankUpEquipment',2,10,60,1],['LevelUpEquipment',2,11,31,0]]) {
        const reply=await secure('/card_handler/'+route,request);assert.equal(reply.result_code,1);
        assert.equal(reply.ret_data.user.gold.cur,gold);assert.deepEqual(reply.ret_data.user.item,[{inst_id:1,qty:quantity}]);
        assert.equal(Object.hasOwn(reply.ret_data,'item'),false,'Native equipment quantities belong inside user');
        const card=reply.ret_data.user.card[0];assert.equal(card.inst_id,target.inst_id);
        assert.equal(card.weapon_rank,rank);assert.equal(card.weapon_level,level);
        assert.equal(current().gold,gold);
      }
      const settled=readFileSync(stateFile);
      assert.notEqual((await secure('/card_handler/RankUpEquipment',request,{allowPlainRefusal:true})).result_code,1);
      assert.deepEqual(readFileSync(stateFile),settled,'Post-rank replay must refuse without another charge');
    }
  }
  let monsterReference;
  if(exerciseMonster) {
    monsterReference=(await secure('/reference/GetMonster',{...auth,list:JSON.stringify([exerciseMonster])})).ret_data;
    assert.deepEqual(Object.keys(monsterReference),[exerciseMonster]);
    assert.equal(monsterReference[exerciseMonster]._server,exerciseMonster);
    assert.equal(monsterReference[exerciseMonster].res_prefix,exerciseMonster,'Native draw prefix is the actor namespace, not its owner package');
    assert.equal(monsterReference[exerciseMonster].hp,'100','Resource widening must preserve neutral fixture balance');
    assert.equal(monsterReference[exerciseMonster].atk,'10');
    assert.equal(monsterReference[exerciseMonster].def,'5');
  }
  const materialReferenceSets = {
    'current-e6-materials18': ['009','010','012','013','014','017','030','036','040','048','049','054'],
    'current-later-episodes-skills': [
      '007','008','009','010','011','012','013','014','016','017','018','019','020','021','023','024','028',
      '030','035','036','039','040','041','043','046','048','049','052','054','056','057','064','068','071',
    ],
  };
  const materialsIds=materialReferenceSets[laterRoster ? 'current-later-episodes-skills' : profileName] ?? ['009','010','012','013','017','036','040','049'];
  if (profileName === 'current-snowfields') materialsIds.splice(materialsIds.indexOf('035'),0,'032');
  const expectedReferenceCount=profile.env.BLUSTONE_CARD_REFERENCE_PROFILE==='materials'?6+materialsIds.length:6;
  assert.equal(ordinaryReferences.length,expectedReferenceCount,'Compiled ordinary reference profile');
  if(profile.env.BLUSTONE_CARD_REFERENCE_PROFILE==='materials') {
    assert.deepEqual(ordinaryReferences.slice(6).map(row=>row.base.id),materialsIds);
    assert.ok(ordinaryReferences.slice(6).every(row=>row.is_main===0 && row.skill.length===5));
    if(profile.env.BLUSTONE_MATERIAL_STAT_PROFILE==='archive-2019-projection') {
      const {materialArchiveObservations}=await import(pathToFileURL(path.join(root,'dist/src/material-stat-projection.js')).href);
      const observations=materialArchiveObservations();
      for(const card of ordinaryReferences.slice(6)) if(observations[card.base.id])
        for(const stat of card.stat) for(const [key,value] of Object.entries(observations[card.base.id].values))
          assert.equal(stat[key],value,'Compiled opt-in historical field must match its pinned observation');
    }
    const items=(await secure('/reference/GetItem',auth)).ret_data;
    for(const card of ordinaryReferences) {
      const bindings=items.item.filter(item=>item.use_type===3 && item.effect===card.base.id);
      assert.equal(bindings.length,1,'One compiled item post-processing binding per ordinary Hunter');
      assert.ok(bindings[0].collect_qty>0,'Compiled Library navigation threshold');
      if(process.env.BLUSTONE_TRACE_THRESHOLD_PROFILE==='archive-images-2017-2018') {
        const requirements={'002':40,'003':80,'004':20,'005':40,'006':20,'009':20,'012':80,'013':40,'017':20,'036':80,'040':80};
        assert.equal(bindings[0].collect_qty,requirements[card.base.id]??1,
          'Compiled historical requirement must preserve exact named quantities and unresolved fallback');
      }
    }
    for(const role of [1,2,3,4])
      assert.ok(ordinaryReferences.some(card=>card.base.role===role && card.base.is_source===0),'Compiled nonempty ordinary Library role');
    assert.ok(ordinaryReferences.slice(6).every(card=>!items.trace.some(link=>
      link.item_id===items.item.find(item=>item.use_type===3 && item.effect===card.base.id).id)),
      'No acquisition source manufactured for added references');
  }
  const areas=(await secure('/reference/GetArea',auth)).ret_data;
  const origin=areas.area.find(area=>area.id==='n_00');
  assert.ok(origin,'Hidden origin ordinal must remain present');
  assert.deepEqual(origin.stage,[],'Hidden origin must not steal a campaign stage');
  assert.deepEqual(origin.achieve_reward,[],'Hidden origin must not publish synthetic rewards');
  const campaignLinks=areas.area.flatMap(area=>area.stage);
  assert.equal(campaignLinks.length,190);
  assert.equal(new Set(campaignLinks.map(link=>link.stage_id)).size,190,'Campaign stage ownership must be unique');
  assert.deepEqual(campaignLinks.filter(link=>link.stage_id==='n_01_01').map(link=>link.area_id),['n_01']);
  const manifestReply=await fetch(base+'/reslist_'+stamp+'.list');assert.equal(manifestReply.status,200);
  const manifest=await manifestReply.text();
  const lines=manifest.trim().split(/\r?\n/),rows=lines.slice(3);
  assert.equal(lines[0],stamp);assert.equal(Number(lines[1]),profile.expectedPackages);
  assert.equal(rows.length,profile.expectedPackages);
  const columns=rows.map(row=>row.split(','));
  assert.deepEqual(columns.map(row=>row[0]),expectedNames,'Exact ordered package selection');
  assert.ok(columns.every(row=>row.length===6 && row[1]===stamp && row[3]==='0' &&
    Number.isSafeInteger(Number(row[2])) && Number(row[2])>=20 && /^[a-f0-9]{32}$/i.test(row[4]) && /^[a-f0-9]{32}$/i.test(row[5])));
  assert.equal(Number(lines[2]),columns.reduce((sum,row)=>sum+Number(row[2]),0),'Manifest total package bytes');
  const first=columns[0][0];const resource=await fetch(base+'/'+first+'_'+stamp+'.pkg',{headers:{Range:'bytes=0-63'}});
  assert.equal(resource.status,206);assert.equal((await resource.arrayBuffer()).byteLength,64);
  const verifiedOriginals=[];
  const pinManifest=profileName==='current-e7'?'episode07-originals.json':
    profileName==='current-e6-materials18'?'character-materials18-originals.json':
    profileName==='current-e6-guild'?'guild-originals.json':profileName==='current-e6-gems'?'gem-originals.json':null;
  const pins=pinManifest?JSON.parse(readFileSync(path.join(root,'resources/manifests',pinManifest),'utf8')):[];
  if(exerciseEquipment) {
    const registry=JSON.parse(readFileSync(path.join(root,'resources/reference/hunter-equipment-materials.json'),'utf8'));
    const owner=registry.packs.find(pack=>pack.records.some(record=>record.name==='C001_WEP'));
    assert.ok(owner,'Missing exact original equipment owner');
    if(!pins.some(pin=>pin.name===owner.package)) pins.push({name:owner.package,bytes:owner.bytes,sha256:owner.sha256});
  }
  if(exerciseMonster) {
    const registry=JSON.parse(readFileSync(path.join(root,'resources/reference/monster-art-namespaces.json'),'utf8'));
    const owner=registry.packs.find(pack=>Object.hasOwn(pack.namespaces,exerciseMonster));
    assert.ok(owner,'Missing exact original monster owner');
    if(!pins.some(pin=>pin.name===owner.package)) pins.push({name:owner.package,bytes:owner.bytes,sha256:owner.sha256});
  }
  if(pins.length) {
    for(const pin of pins) {
      const row=columns.find(row=>row[0]===pin.name.slice(0,-4));assert.ok(row,'Verification requires a separately selected original owner manifest row');
      const file=[profile.env.BLUSTONE_PACKAGE_DIR,profile.env.BLUSTONE_RESOURCE_ASSET_DIR]
        .map(dir=>path.resolve(root,dir,pin.name)).find(file=>existsSync(file));assert.ok(file);
      const url=base+'/'+row[0]+'_'+stamp+'.pkg';
      const reply=await fetch(url);assert.equal(reply.status,200);
      const bytes=Buffer.from(await reply.arrayBuffer());
      assert.equal(Number(reply.headers.get('content-length')),bytes.length);
      verifiedOriginals.push(verifySingleJet(bytes,row,pin,readFileSync(file)));
      for(const [start,end,range] of [[0,63,'bytes=0-63'],[bytes.length-64,bytes.length-1,`bytes=${bytes.length-64}-`]]) {
        const ranged=await fetch(url,{headers:{Range:range}});
        assert.equal(ranged.status,206);
        assert.equal(ranged.headers.get('content-range'),`bytes ${start}-${end}/${bytes.length}`);
        assert.equal(ranged.headers.get('accept-ranges'),'bytes');
        assert.equal(Number(ranged.headers.get('content-length')),64);
        assert.deepEqual(Buffer.from(await ranged.arrayBuffer()),bytes.subarray(start,end+1));
      }
    }
    assert.equal(verifiedOriginals.length,pins.length);
  }
  const portrait=await fetch(base+'/local-profile/replica-100.png');assert.equal(portrait.status,200);assert.match(portrait.headers.get('content-type'),/image\/png/);
  await stop(); await launch();
  if(exerciseGemInventory) {
    assert.deepEqual((await secure('/reference/GetGem',auth)).ret_data,[authoredGemReference]);
    const expectedGem=exerciseGemMount?{...authoredGem,target_inst_id:String(before.gameStates.find(([pvid])=>pvid===gemPvid)[1].starter_cards.find(card=>card.ref_id==='001').inst_id),position:1}:authoredGem;
    assert.deepEqual((await secure('/lobby/GetGemInven',auth)).ret_data,exerciseGemSale||exerciseGuildGems?[]:[expectedGem]);
  }
  // Reuse persisted transport key and bound credentials, proving process restart continuity.
  const afterLobby=await secure('/lobby/Enter',auth);assert.ok(afterLobby.ret_data);
  if(exerciseRupeeShop) {
    const bytes=readFileSync(stateFile),saved=JSON.parse(bytes),proof=rupeeShopProof,game=saved.gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
    assert.equal(saved.version,8);assert.equal(game.gold,proof.game.gold);assert.equal(game.gacha_free_qty,proof.game.gacha_free_qty);assert.equal(game.gacha_iap_qty,proof.game.gacha_iap_qty);
    assert.deepEqual(game.items,proof.game.items);
    assert.deepEqual((await secure('/world/RefreshInven',{...auth,item_ref_list:JSON.stringify([proof.coupon])})).ret_data,{item:[{inst_id:proof.id,ref_id:proof.coupon,qty:1,lock:0}]});
    assert.equal((await secure('/shop/BuyGlobalItem',proof.ticket,{allowPlainRefusal:true})).result_code,2001);
    assert.deepEqual(readFileSync(stateFile),bytes,'Restarted funded cap refusal and absolute coupon read preserve stock/currency and bytes');
  }
  if(exerciseVeteranGift) {
    const bytes=readFileSync(stateFile),saved=JSON.parse(bytes),proof=veteranGiftProof;
    const sender=saved.gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
    const recipient=saved.gameStates.find(([pvid])=>pvid===Number(proof.peer.pvid))[1];
    assert.equal(sender.vip_exp,proof.baselineSenderVip);assert.equal(recipient.vip_exp,proof.baselineVip+75);
    assert.deepEqual(recipient.items,proof.peerItems);
    assert.deepEqual((await secure('/world/RefreshInven',{...auth,item_ref_list:'["GC6"]'})).ret_data,
      {item:[{inst_id:proof.id,ref_id:'GC6',qty:0,lock:0}]});
    ({secret,token}=proof.connection);
    assert.equal((await secure('/world/GetUserDetail',{...proof.peer,list:JSON.stringify([Number(proof.peer.pvid)])})).ret_data[0].vip_exp,proof.baselineVip+75);
    ({secret,token}=proof.owner);
    assert.equal((await secure('/world/UseVIPTicket',proof.packet,{allowPlainRefusal:true})).result_code,2001);
    assert.deepEqual(readFileSync(stateFile),bytes,'Restarted absolute stock/detail reads and exhausted retry cannot regrant or write');
  }
  if(exerciseProfile) {
    const bytes=readFileSync(stateFile),saved=JSON.parse(bytes),account=saved.accounts.find(row=>row.pvid===Number(auth.pvid));
    assert.equal(saved.version,7);assert.equal(account.nickname,profileProof.patch.nick_name);
    assert.deepEqual(account.profileSettings,{info_message:profileProof.patch.info_message,rename_count:2});
    assert.equal(account.webToken,profileProof.webToken);
    const page=await fetch(profileProof.pageUrl);assert.equal(page.status,200);const html=await page.text();
    assert.ok(html.includes(profileProof.patch.nick_name)&&html.includes(profileProof.patch.info_message));
    const brief=(await secure('/relation/GetTargetUserInfo',{...auth,list:JSON.stringify([Number(auth.pvid)])})).ret_data.list[0];
    assert.equal(brief.nick_name,profileProof.patch.nick_name);assert.equal(brief.profile_status,profileProof.patch.info_message);
    assert.equal((await secure('/pv_account/get_token',auth)).ret_data.token,profileProof.webToken);
    const repeat=await fetch(base+'/webview/my-info/update',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({web_token:profileProof.webToken,patch:profileProof.patch})});
    assert.equal(repeat.status,200);assert.deepEqual((await repeat.json()).ret_data,profileProof.view);
    const game=JSON.parse(readFileSync(stateFile)).gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
    assert.equal(game.gacha_free_qty,profileProof.game.gacha_free_qty);assert.equal(game.gacha_iap_qty,profileProof.game.gacha_iap_qty);
    assert.deepEqual(readFileSync(stateFile),bytes,'Restarted profile reads and equal edit preserve durable bytes');
  }

  if(exerciseBaitShop) {
    const inventory=(await secure('/lobby/GetItemInven',auth)).ret_data;
    assert.deepEqual(inventory.item.find(row=>row.ref_id==='LU003'),{inst_id:baitShopProof.id,ref_id:'LU003',qty:20,lock:0});
    assert.equal(inventory.global_item.find(row=>row.item_id==='LU003').buy_cnt,2);
    const bytes=readFileSync(stateFile),game=JSON.parse(bytes).gameStates.find(([pvid])=>pvid===Number(auth.pvid))[1];
    assert.equal(game.gacha_free_qty,baitShopProof.game.gacha_free_qty);assert.equal(game.gacha_iap_qty,baitShopProof.game.gacha_iap_qty);
    assert.equal((await secure('/shop/BuyGlobalItem',baitShopProof.packet,{allowPlainRefusal:true})).result_code,2001);
    assert.deepEqual((await secure('/world/RefreshInven',{...auth,item_ref_list:'["LU003"]'})).ret_data,
      {item:[{inst_id:baitShopProof.id,ref_id:'LU003',qty:20,lock:0}]});
    assert.deepEqual(readFileSync(stateFile),bytes,'Restart retains cap, stock, wallet and read-only repair');
  }

  if(exerciseArenaComments)assert.deepEqual((await secure('/arena/Enter',auth)).ret_data.user.battle,savedArenaBattle,
    'Complete own Fight Club messages/profile survive compiled schema5 restart');
  if(exerciseArenaRanks) {
    ({secret,token}=arenaRanksProof.owner);
    assert.deepEqual((await secure('/arena/Enter',auth)).ret_data.user.battle,arenaRanksProof.battle,
      'Arena profile, messages and non-first rank survive compiled process restart');
    const bytes=readFileSync(stateFile);
    assert.deepEqual((await secure('/arena/GetFriendRankList',auth)).ret_data,arenaRanksProof.expected);
    assert.deepEqual((await secure('/arena/GetGlobalRankList',{...auth,page:'1',page_scale:'10'})).ret_data,arenaRanksProof.globalRanks);
    assert.deepEqual((await secure('/arena/GetMyRank',auth)).ret_data,{rank:3});
    assert.deepEqual((await secure('/arena/SaveComment',arenaRanksProof.comment)).ret_data.user.battle,arenaRanksProof.battle);
    assert.equal((await secure('/arena/GetGlobalRankList',auth,{allowPlainRefusal:true})).result_code,2001);
    assert.deepEqual(readFileSync(stateFile),bytes,'Restarted ranking reads and no-op preferences never rewrite persisted standings');
    ({secret,token}=arenaRanksProof.friend.connection);
    const friendBytes=readFileSync(stateFile);
    assert.deepEqual((await secure('/arena/GetMyRank',arenaRanksProof.friend.account)).ret_data,{rank:1});
    assert.deepEqual(readFileSync(stateFile),friendBytes,'Independent friend transport/account retains its own standing after restart');
    ({secret,token}=arenaRanksProof.owner);
  }
  if(exerciseLeader) {
    assert.equal(afterLobby.ret_data.inst_id_leader,selectedLeaderId);
    assert.equal((await secure('/world/GetUserDetail',{...auth,list:JSON.stringify([Number(auth.pvid)])})).ret_data[0].inst_id_leader,selectedLeaderId,
      'Native scalar leader selection survives compiled process restart');
  }
  const restartedCardSync=await secure('/world/RefreshInven',{...auth,card_inst_list:JSON.stringify([cardSyncId])});
  assert.equal(restartedCardSync.ret_data.card[0].inst_id,cardSyncId,'Owned card selector survives compiled restart');
  if(exerciseInventorySync)assert.deepEqual((await secure('/world/RefreshInven',{...auth,item_ref_list:'["AIRSHIP_TICKET"]'})).ret_data,
    {item:inventorySyncStock},'Absolute item stacks, counters and zero stock survive compiled restart');
  if(exerciseSocial) {
    const owned=(await secure('/relation/GetList',{...auth,type:'1'})).ret_data;
    assert.equal(owned.list.length,1);assert.equal(owned.list[0].friend_id,friendId);
    assert.equal(owned.list[0].like_cnt,1);assert.equal(owned.list[0].is_like,1,'Owned like must survive compiled restart');
    assert.deepEqual((await secure('/world/GetFriendMissionRecord',auth)).ret_data,[],
      'Fresh friend mission cache remains empty across compiled restart');
    assert.deepEqual((await secure('/world/GetUserDetail',{...auth,list:JSON.stringify([Number(friendPeer.pvid)])})).ret_data,peerDetailSnapshot,
      'Actual peer detailed profile survives compiled restart');
    ({secret,token}=peerConnection);
    const peer=(await secure('/relation/GetList',{...friendPeer,type:'1'})).ret_data;
    assert.equal(peer.list.length,1);assert.equal(peer.list[0].friend_id,friendId);
    assert.equal(peer.list[0].target_pvid,Number(auth.pvid));
    ({secret,token}=ownerConnection);
  }
  if(exerciseMonster)
    assert.deepEqual((await secure('/reference/GetMonster',{...auth,list:JSON.stringify([exerciseMonster])})).ret_data,monsterReference,
      'Exact monster identity/prefix/fixture stats must survive compiled restart');
  if(profile.env.BLUSTONE_MATERIAL_STAT_PROFILE==='archive-2019-projection' || exerciseEquipment)
    assert.deepEqual((await secure('/reference/GetCard',auth)).ret_data,ordinaryReferences,
      'Historical reference policy must survive restart without changing records');
  if(exerciseEquipment) {
    assert.deepEqual((await secure('/reference/GetCardEquipmentLevelUpPrice',auth)).ret_data,authoredEquipmentPrices);
    assert.deepEqual((await secure('/reference/GetCardEquipmentRankUpPrice',auth)).ret_data,[authoredEquipmentRankPrice]);
  }
  assert.equal(await (await fetch(base+'/reslist_'+stamp+'.list')).text(),manifest,'Manifest must remain byte-identical after compiled restart');
  const after=JSON.parse(readFileSync(stateFile,'utf8'));
  if(exerciseGuildGems) assert.deepEqual(after.guilds,before.guilds,'Gem transactions never change Guild membership or counters');
  if(exerciseGuildEquipment) assert.deepEqual(after.guilds,before.guilds,'Guild metadata, contribution and members are not changed by configured Gym fee');
  if(exerciseGuildMembership) {
    assert.deepEqual(after.guilds[0],before.guilds[0],'Public join/departure preserves the Guild and counters');
    const expected=structuredClone(before.guilds[1]);expected.member_cnt=exerciseGuildManagement?1:2;
    const joined={pvid:Number(auth.pvid),role:exerciseGuildManagement?1:4,newbie:exerciseGuildManagement?0:1,contribution:0,fc_point:0};
    if(exerciseGuildManagement){expected.members=[joined];expected.banished=[before.accounts.find(account=>account.deviceId==='standalone-guild-subordinate').pvid];}
    else expected.members.push(joined);
    assert.deepEqual(after.guilds[1],expected);assert.deepEqual(after.guildPending,[]);
    if(exerciseGuildInvitations) {
      assert.deepEqual(after.guildInvitations.map(row=>row.state),['declined','accepted']);
      assert.ok(after.guildNotifications.every(row=>row.deleted===1));assert.equal(after.nextGuildNotificationId,3);
      assert.deepEqual((await secure('/guild/GetNotifications',auth)).ret_data,{guild_notifications:[]},'Deleted ownership tombstones survive restart without reviving letters');
    }
    assert.equal((await secure('/lobby/GetGuildInfo',auth)).ret_data.my_guild.status,3,'Approved ownership survives compiled restart');
  }
  if(exerciseGuildFound) {
    assert.equal(after.nextGuildId,2);assert.equal(after.guilds.length,1);
    assert.equal(after.guilds[0].members[0].pvid,founderPvid);
    assert.equal((await secure('/lobby/GetGuildInfo',auth)).ret_data.my_guild.guild_id,1,'Creation survives compiled restart');
    if(exerciseGuildUpdate) assert.equal((await secure('/guild/GetDetailInfo',{...auth,guild_id:'[1]'})).ret_data.guilds[0].name,'Renamed','Updated settings survive compiled restart');
  }
  if(exerciseGuildRecords) {
    assert.deepEqual(after.guilds,before.guilds,'Established joined Guild records must survive compiled restart and unrelated writes');
    assert.deepEqual((await secure('/guild/GetDetailInfo',{...auth,guild_id:'[7001]'})).ret_data,{guilds:before.guilds},'Full details remain available across compiled restart');
  }
  for(const saved of before.gameStates) {
    const entry=structuredClone(saved);
    // The Search migration remembers a prior Sylvester victory only when its saved receipt proves a full clear.
    const search=entry[1].search;
    const wave=search?.last?.receipt?.wave;
    if(search?.cleared_explore===undefined && search?.last?.attempt?.ref_id==='017' &&
        Number.isInteger(wave?.max_wave) && wave.max_wave>0 && wave.cleared_wave===wave.max_wave) {
      search.cleared_explore=['017'];
    }
    const found=after.gameStates.find(row=>JSON.stringify(row[0])===JSON.stringify(entry[0]));
    if(exerciseEpisodeWallet&&entry[0]===episodePvid) {
      const actual=structuredClone(found[1]),expected=structuredClone(entry[1]);expected.gold=100100;expected.gacha_free_qty=50;
      expected.episode_progress.reward_ids.push('E02','E18');
      for(const key of ['ap_updated_at','bp_updated_at']){delete actual[key];delete expected[key];}
      assert.deepEqual(actual,expected,'Only original explicit rewards/claims persist; other wallets/gameplay unchanged');continue;
    }
    if(exerciseGemInventory && entry[0]===gemPvid) {
      const actual=structuredClone(found[1]),expected=structuredClone(entry[1]);
      if(exerciseGemMount){expected.owned_gems[0].target_inst_id=String(expected.starter_cards.find(card=>card.ref_id==='001').inst_id);expected.owned_gems[0].position=1;}
      if(exerciseGemReplacement) expected.gold-=13;
      if(exerciseGemSale){expected.gold+=39;expected.owned_gems=[];}
      if(exerciseGuildGems) expected.owned_gems=[];
      for(const key of ['ap_updated_at','bp_updated_at']) {delete actual[key];delete expected[key];}
      assert.deepEqual(actual,expected,'Gem read/restart must preserve full raw inventory and legacy scalar separately');
      continue;
    }
    if(exerciseEquipmentUpgrade&&entry[0]===equipmentPvid) {
      const expected=structuredClone(entry[1]),actual=structuredClone(found[1]);
      expected.gold=exerciseGuildEquipment?36:31;const target=expected.starter_cards.find(card=>card.ref_id==='001');
      target.weapon_rank=2;target.weapon_level=11;
      expected.items[0].qty=0;
      for(const key of ['ap_updated_at','bp_updated_at']) {delete actual[key];delete expected[key];}
      assert.deepEqual(actual,expected,'Equipment transaction must persist only exact selected fields and authored gold fees');
      continue;
    }
    if(exerciseSale && entry[0]===salePvid) {
      const expected=structuredClone(entry[1]),actual=structuredClone(found[1]);
      expected.gold=5026;expected.recruited_cards=[];
      for(const key of ['ap_updated_at','bp_updated_at']) {delete actual[key];delete expected[key];}
      assert.deepEqual(actual,expected,'Sale must persist only exact roster removals and authored gold reward after restart');
      continue;
    }
    if(exerciseBulk && entry[0]===bulkPvid) {
      const expected=structuredClone(entry[1]);
      expected.gold=3800;expected.recruited_cards=[{...expected.recruited_cards[0],rank:2,exp:0,rank_up_cnt:0}];
      expected.card_book=expected.card_book.map(row=>row.ref_id===expected.recruited_cards[0].ref_id?{...row,rank:Math.max(row.rank,2)}:row);
      const actual=structuredClone(found[1]);
      // Lobby legitimately advances full-fuel clocks; every other owned field
      // must equal the exact single-promotion fixture projection after restart.
      for(const key of ['ap_updated_at','bp_updated_at']) {delete actual[key];delete expected[key];}
      assert.deepEqual(actual,expected,'Compiled bulk transaction persisted wrong ownership or unrelated gameplay');
      continue;
    }
    if(exerciseGuildMembership&&(entry[0]===Number(auth.pvid)||entry[0]===before.accounts.find(account=>account.deviceId==='standalone-guild-manager')?.pvid)) {
      const actual=structuredClone(found[1]),expected=structuredClone(entry[1]);
      for(const key of ['ap_updated_at','bp_updated_at']){delete actual[key];delete expected[key];}
      assert.deepEqual(actual,expected,'Membership preserves complete gameplay except normal registration/lobby fuel clock anchors');continue;
    }
    if(exerciseGuildRecords&&entry[0]===Number(auth.pvid)) {
      const actual=structuredClone(found[1]),expected=structuredClone(entry[1]);
      for(const key of ['ap_updated_at','bp_updated_at']) {delete actual[key];delete expected[key];}
      assert.deepEqual(actual,expected,'Joined Guild reads must preserve all gameplay except normal lobby fuel clocks');
      continue;
    }
    if(exerciseGuildFound&&entry[0]===founderPvid) {
      const actual=structuredClone(found[1]),expected=structuredClone(entry[1]);expected.gold=83;
      if(exerciseGuildUpdate){expected.gacha_iap_qty=1;expected.gacha_free_qty=0;}
      for(const key of ['ap_updated_at','bp_updated_at']) {delete actual[key];delete expected[key];}
      assert.deepEqual(actual,expected,'Creation changes only configured gold fee in founder gameplay');continue;
    }
    assert.deepEqual(found,entry,'Existing account gameplay state changed');
  }
  const report={compiled_process:true,unrelated_working_directory:true,encrypted_ecdh_hmac_aes:true,
    direct_compiled_process:true,launcher_process_verified:false,
    configured_rupee_shop_fixture:exerciseRupeeShop,rupee_shop_restart_fixture:exerciseRupeeShop,
    owned_rupee_coupon_fixture_import:exerciseRupeeShop,original_rupee_identity_verified:false,
    configured_veteran_gift_fixture:exerciseVeteranGift,veteran_gift_restart_fixture:exerciseVeteranGift,
    owned_gc6_fixture_import:exerciseVeteranGift,veteran_gift_original_benefit_verified:false,
    encrypted_profile_edit_fixture:exerciseProfile,profile_edit_restart_fixture:exerciseProfile,
    compiled_my_info_url_advertised:exerciseProfile,
    encrypted_bait_shop_fixture:exerciseBaitShop,bait_shop_restart_fixture:exerciseBaitShop,
    encrypted_bulk_rank_up_fixture:exerciseBulk,
    encrypted_hunter_sale_fixture:exerciseSale,
    configured_equipment_reference_fixture:exerciseEquipment,
    configured_equipment_upgrade_fixture:exerciseEquipmentUpgrade,
    configured_guild_equipment_fixture:exerciseGuildEquipment,
    configured_gem_inventory_fixture:exerciseGemInventory,
    configured_gem_mount_fixture:exerciseGemMount,
    configured_gem_replacement_fixture:exerciseGemReplacement,
    configured_gem_sale_fixture:exerciseGemSale,
    configured_guild_gem_fixture:exerciseGuildGems,
    configured_gem_level_reference_fixture:exerciseGemLevelReference,
    configured_guild_lobby_fixture:exerciseGuildRecords,
    configured_local_guild_creation_fixture:exerciseGuildFound,
    configured_local_guild_update_fixture:exerciseGuildUpdate,
    configured_local_guild_membership_fixture:exerciseGuildMembership,
    configured_local_guild_management_fixture:exerciseGuildManagement,
    configured_local_guild_invitation_fixture:exerciseGuildInvitations,
    episode_native_wallet_preservation_fixture:exerciseEpisodeWallet,
    encrypted_social_lifecycle_fixture:exerciseSocial,
    encrypted_social_cleanup_fixture:exerciseSocial,
    encrypted_social_discovery_fixture:exerciseSocial,
    encrypted_social_likes_fixture:exerciseSocial,encrypted_inventory_sync_fixture:exerciseInventorySync,encrypted_leader_selection_fixture:exerciseLeader,encrypted_arena_comments_fixture:exerciseArenaComments,
    encrypted_arena_ranking_fixture:exerciseArenaRanks,arena_ranking_restart_readonly_fixture:exerciseArenaRanks,
    encrypted_monster_resource_fixture:exerciseMonster??null,
    historical_material_projection:profile.env.BLUSTONE_MATERIAL_STAT_PROFILE==='archive-2019-projection',
    quest_empty_collections_and_claim_refusal:true,
    guild_flat_lobby_and_skin_empty_contracts:true,
    profile:profileName,resource_stamp:stamp,exact_manifest_selection:true,manifest_restart_exact:true,
    added_original_jet_groups:verifiedOriginals,live_profile_activation:false,
    ordinary_reference_count:ordinaryReferences.length,authenticated_mirage_friend_floors:true,
    compiled_library_navigation_bindings:profile.env.BLUSTONE_CARD_REFERENCE_PROFILE==='materials',native_library_rendering_verified:false,
    compiled_historical_trace_requirements:profile.env.BLUSTONE_CARD_REFERENCE_PROFILE==='materials'&&process.env.BLUSTONE_TRACE_THRESHOLD_PROFILE==='archive-images-2017-2018',
    authenticated_lobby_and_references:true,unique_campaign_area_ownership:true,hidden_origin_rewards_absent:true,
    episode_log:true,resource_packages:rows.length,resource_range_206:true,
    compiled_portrait:true,persisted_transport_and_credentials:true,
    preserved_existing_games:before.gameStates.filter(([pvid])=>(!exerciseBulk || pvid!==bulkPvid) && (!exerciseSale || pvid!==salePvid) && (!exerciseEquipmentUpgrade || pvid!==equipmentPvid)).length,
    fixture_games_intentionally_promoted:exerciseBulk?1:0,
    apk_install_or_device_actions:false};
  writeFileSync(path.join(outputFolder,'standalone-verification.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report));
} finally { await stop(); }
