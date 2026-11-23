## Host CPU limit (2026-11-20)

User requires a hard limit of eight logical CPUs for compilation and asks
that agent workloads be CPU-capped. Run host builds and tests on this
machine under `taskset -c 0-7`, including worker subprocesses. Keep heavy
jobs serial. The rootless Linux Android lab applies CPU quotas of six to
Android and one each to the replica and bridge. Its Podman build path
limits build steps to eight CPUs and runs stages serially.

## Saved Android testing accounts (2026-11-18)

Linux viewer bottom-bar Accounts adds named local guest creation, per-profile
native state swap/reload and sign-out. AI tools android_accounts,
android_account_create, android_account_switch, android_account_logout; CLI
account commands support --wait. Finish battles/sequences and release pointers.
Private immutable SHA256 archives + atomic registry/transition rollback persist
in blustone-linux-macros:/lab-data/accounts; do not prune. Only native cloud,
USER.db and ETC.db are replayed; SDK/WebView caches are backed up but cold-created
to avoid an observed pre-login Ads initialization stall. Native stored SNS IDs
must be {id:string} objects, unlike the Server wire strings. Registration uses
normal live Server endpoints; replica remains sole state writer. Bridge reads
lab save RO as container0/rootless, cap-drop ALL. No original-account grants.
Details Instrumented android-lab/CONTROL.md and LINUX.md. Existing lab guest
1000004 Development stays level100/50 stages; fresh managed guests start level1/
0 stages. First native resource catalogue initialization can prompt/download
from the local replica. Main source save and recovered original3 accounts/games
verified unchanged. Private evidence local/account-switcher-20261118.

## Verified Windows checkout cleanup (2026-11-18)

User explicitly authorized removal after migration. Removed ONLY the three old
Windows Blustone checkouts under Users/shaha/Documents/GitHub, after per-file
SHA256 verification of shared keepers and a second source check before unlink.
41,495files / 14,073,474,241logicalbytes removed; Windows free space increased
by14,166,564,864bytes (~14.17GB). Preserved154 additional differing/Windows-only
versions under Server local/migration-20261118/windows-retired, plus existing
windows-conflicts/windows-git and Git bundles. No unique bytes discarded.
Detailed plan, deletion ledger and result: local/migration-20261118/windows-cleanup/.
The Windows source checkout paths are NOW ABSENT; use /mnt/Shared/Code repos.
Shared repositories, saves, resources and Android named volumes were retained.
Live lab readiness/video connection rechecked; no restart or game input.
Other Windows projects and OS files were untouched.

## Linux recovery and Android testing platform (2026-11-18)

Copied33,071 missing Windows project files (13,730,753,375bytes), exclusively,
SHA256 verified; all missing files in the three checkouts recovered. Six prior
conflicts retained separately, no overwrite. Windows Git metadata and extra
refs preserved. Inventory/evidence: Server local/migration-20261118/REPORT.txt.
All968resources hashverified, Server build+262testprograms PASS; DataDump8
validateddatasets/3941provenanceclaims. Android87Pythontests(6skips)+Node
viewer/pointer/codec/preset tests and disposable compiled preset+restore PASS.

User authorized isolated Android emulator/browser setup, freshguest and instant
DEVELOPMENT shortcuts; fully authorized browser interaction on this lab. Original
recovered Server var/state.json remains SHA d8c7c860...905e41f7c95d; ALL3original
account/game records remain exact in the isolated copy. New guest alone receives
authored debug progression, wallet/fuel and level boosts; not earned progress.
Do not apply these grants to recovered/other accounts or public runtime.

RootlessPodman live lab: viewer http://127.0.0.1:18181/, replica18180; River's
18080..18082 preserved. Instrumented/android-lab/linux.py manages it; read
android-lab/LINUX.md. Named blustone-linux-* volumes persist; do not prune.
280resources/stamp1634696, current-later-episodes-skills, tutorials skipped.
Released +15APK exact, no rebuild. Existing hash-guarded FAST guest graphics
preset cold-restart verified; backups private. SurfaceFlinger identifies Mesa
Intel Arc(MTL), renderD128. RTX4060 present/renderD129 but not selected. Mesa
EGL/GLES backend replaces CPU fallback; original libraries/SDK retained. Rejected
desktop-EGL adapter trial is private/inactive. Direct VP8 browser decoding avoids
this WebView's unsupported H264 configuration. Native logging helper supports
Podman; fast telemetry off/native level2 verified. No host desktop control,
phone/BlueStacks, collector, release or publication action.

Village45samples: native59.6..60.0fps/median60; delivered59.09fps. Browser decoded
58.32fps/102.84seconds/0new drops, full720x1280. Virtual display60Hz. NOT120fps
or all-scene qualification. ShortnativeSnowfieldFirstExpedition replay WIN/3stars,
2manualattackCONTACTS, viewer56..58fps observed; returnedVillage/noactivebattle.
This is NOTsustainedcombatFPSqualification. Global revival/native gameplay
completeness remains pending; separate isolated development/testing platform.

## Server v1.2.0 published (2026-10-26)

Public Latest: https://github.com/The-Blustone-Revival-Project/Blustone-Server/releases/tag/v1.2.0
Release424346994; immutable tag source7a7ac10e16f4cb4c6c945fec0956fe38d9c7b2d6.
All three uploaded assets match staged digests; anonymous metadata/checksum and
ZIP-range downloads verified. v1.1.0 remains intact. Installer now ships with
this release; resources remain the same verified968-file bundle. Default139 /
1634683 unchanged. Qualification: Server docs/releases/1.2.0-qualification.md.
No APK build/install, live restart, game input or save mutation. Goal ACTIVE;
stock/proxy assertion producer and broader native gameplay remain unverified.

## Discord clean-install report investigation (2026-10-26)

Goal ACTIVE; newhumanrequest investigated communitystock/proxy crash vsassets.
Keep reportsSEPARATE: Matthias explicitlystockAPK+mitmproxy; Stinger screenshot
APKunspecified andseparatelyrewritingnative. BrowserreadoriginalDiscordimage:
PrepareforBattle/SnowfieldFirstExpedition, ASSERTION !sVal.empty(), beforeBegin.
Exactoriginal CGMLevelDB.Put G794c90 emptyVALUE assertline63 atG794d0a; patch
false->true atELF784cfe/G794cfe existsInstrumented+15. Notgetter/notamissing-
textureerror. Emptywriteproducer/key/caller UNKNOWN; assetsnotprovenrootcause.
Instrumented isnotstock+logging: native/localUIseed/bootstrapcompat changes.
Stockpathnotcertifiedequivalent, notdeclaredimpossible. NOassertionsilencingfix.

Read Server docs/discord-clean-install-and-assertion-2026-10-26.md. Currentpublic
ServerLatest remainsv1.1.0(Oct11); publicmain914b78e(Oct23) was137commits newer
atinspection. ResourceZIP ALREADYpublished1,113,549,668bytes/SHA8bee83d69c5105ae
...32df3ae1; retainedlocalresources-e6.zip EXACTsamepublicdigest. ALL968ZIPmembers
streamhashverified againstCURRENTmanifest,1,113,400,848payloadbytes. Manifest
inventorysamev1.1/current; all139/170/280selectedpacks included, no extraomitted
localartfromscope. Git/Dockerimage omit runtime; Compose needs importedhostmount.
Bareunconfigurednodeexecution previouslyadvertised2-package protocolfixture.
Default139 alsoselectslessartthan170/280 evenwhenfullbundleinstalled.

Added scripts/resources/setup.py +npmrunsetup: verifyexistingall968first; warm
noHTTP; otherwisestream pinnedexistingpublicZIP oroffline--bundle, validateSHA/
size/exactmembernames/allpayloads BEFOREimport. No overwriteconflicts; owned
.part cleanup, staged exclusive resourcepublication, interruptedretry/concurrent
writers protected. No state/config imports. README first-run nowsetupbefore
verify/start, no private migration-save requirement, stock/instrumented split,
Dockerhostmount, proper npmstart wrapper. Bare executable without explicit
PACKAGE_NAMES nowrefusesbeforelisten; explicit researchfixtures stillallowed.
Resourcepreflighterrors pointtonpmrunsetup. CItests installer before release.

13Pythonfixturetests PASS, compiledCLIguard PASS, build PASS, fullnpmtest262PASS
(261prior+newstartup test), resourcepreflightregression PASS. Actualhostnpmsetup
verified968ready/no download. Logs local/resource-setup-focused-20261026.log and
resource-install-full-tests-20261026.log. No actualcold1GBdownloadneeded; fixtures
exercise loopbackHTTP andoffline/import/interrupt/path/hash/concurrency cases.
Newsetup belongschangedsource, NOToldv1.1sourcearchive untilnextServerrelease.
No release/Discordmessage/APKbuild/install/liveNode/apprestart/gameinput/saveedit/
original/DD/phone/Docker/collector/inference action. Native screenshotcause still
needs matchingAPKhash/launchcommand/resliststampcount +sanitizedPutcaller/key/log.
DoNOTaskprivateDBdumps/clear/reinstall. Existingrevivalgoal remainsACTIVE.

## Nine later material skill graphs (2026-10-23)

Goal ACTIVE. Previous turn made progress inc24e9c9(E11..18 original280batch).
Newoptin BLUSTONE_MATERIAL_SKILL_PROFILE=episode-indexed-later-projection keeps
old14 donors EXACT +9 new:008Akasha87/019Balian84/023Hermes61/028Octavia78/
043Papillon76/046Harley39/057Pansy117/064Geranium43/068Selene46.23total.
Exactbaseart/actor/role/element/Ragecost verified; NOTordinaryfinalmagnitudes.
035Joy hasNOgraph;071Anemone ONLYsource38role1Offense vsordinarycatalogue
Defense2 -> EXCLUDE, don'tretunerole. C008B/C028B/C068A variants notmerged.

Pansy117 EVCB0301_C057 chosenwhole:slot2stat21attackban+slot5teamblock align
ordinarysymbolicmechanics morecloselythan116workarounds; cooldown5000retained.
No partialmerge. All9missingtype3 stayempty; only046/057/068 have5, othersempty5.
All31otherrefs(includingold14) exact. Sourcecoefficients/rankgates/selectors/
timing/critical retained. Localserials/growth0/display/cutin limits unchanged.
NOnewstats/birth/grants/equipment/book/acquisition/recruitment policy. Actual
paid008before/afterreply+postdrawstate identical(rank1samefeeunderoldpolicy).

Read Server docs/later-material-skills-workflow-2026-10-23.md and nativeboundary.
Native rawversusnormalizedfields matter:stat22Rage callsAddSkillPoint usingraw
magnitude, not normalizedcoefficient*reference. refselector10=GetCriticalBonus,
NOTRageconstant. Stat20positive/rawguard excludesMonsterGroupID thenHunter
switchcontrol.046stat17+effect6/stat14interval0 nestsas4; donotpreflatten.
Noeffect7/shield/resurrection row exists in selected9. Ordinaryexecution pending.
Sharedvalidatorrefactor retainsoldsixAPI/ordering/errorstrings, frozen donors/
pinnedinput/defensivecopies andold8/14 regressions PASS. Goldenmanifest36original
body/Q/EFT/SNDpins+45 AT->S2->I2chains PASS, including explicitread-onlyDD match.

Inactive current-later-episodes-skills differsONLYskillmode fromcurrent-later-
episodes. Same280groups/stamp1634696/policies. Native referencecacherefresh not
verified. Build/focuspure-art/P384-AESHTTP/oldmodes PASS; fullnpmtestPASS261
programs(259+2), all13profileprogramsPASS. Logs local/later-material-skills-
{focused,profile-tests,full-tests}-20261023.log. Read-onlyreview no concreteissue.

PRIVATEcurrent-save old/newcopies preserveALL3actualschema14games andfiles;
live source bytes exact. FinalPansy117 restorechecked23donors andNOownednew9.
Private snapshots/summaries ignored local/private. Other saves owningnew9 would
receiveGLOBALreferencechanges; reverify independently beforeactivation.

Freshread-onlyBlueStacksselection/captureagainshowedDESKTOP,notgame; noinputs.
No liveactivation/RPC/claim/saveedit/restart/observer/battle/cast/APKpatch/build/
install/release/original/DD/phone/Docker/collector/inference. LastliveCDNprobe
prior170/stamp1634693/listener42732, nofreshPID/battleassertion. Native280cache/
icons/formulas/skills/damage/heal/retreat/Rage and E6S04 remainpending. GoalACTIVE.

## E11–E18 batch original-resource continuation (2026-10-23)

Goal ACTIVE. Previous turn made progress inf3b1ae3(character259PASS). Newinactive
current-later-episodes:280groups/stamp1634696, exact210expanded-character prefix
and ALLnonresourcepolicies retained +70 originalpacks/73,697,109bytes. Ancestor
73 +new70 =143 provenancepins, both preferred/fallback conflicts guarded; strict
future/idempotent/overflow/create-only/inspect/unknown-option tests. Oldprofiles
byteexact. No new ordinary balance, ownedgrant, reward or earnedclear.

Read Server docs/later-episodes-batch-workflow-2026-10-23.md and combat/dialogue
readiness docs. Batch61stories E11..18 has19directchapterbattles but23ACTUAL
structuralcombatdependencies: outcomeXMLs introduceCB1304/1305/1704/1705.
Read-only audit-later-episodes.py follows win/lose/lose2 and combat_goto:84entry/
outcomeXMLs/2027reachable nodes +sharedEP0000A/B50nodes. Conditions/scripts NOT
hostexecuted. SomeE13LOSS pointswin-labelledEP2007B and continues; doNOTforcewin.
47uniqueoriginal literalowners (45entry/outcome+2sharedloss), flat774JETcensus.

Aggregateowners: CUTIN_E1801+E1802 bothCUT_E1801; CUTIN003/EF inCUT_002;
N010_BG insideN010; BG011_1 inDIAL_BG011. ExactN502 NPCbundle original, noalias.
EnvironmentCORRECTION: game_res7→CSVPreFixSTI001/ST001, NOTST007; game_res200→
STI007/ST007, NOTST200. EarlierE10docs corrected; oldcoverage alreadyhadboth.
M014 ownsM040/41/42; M012 ownsM034/35/36. M100originalRUN AT→M100_R01 S2 has
auxiliarylayout unsupportedbyboundedhostdecoder; bytes/hash/EOF retained,
NOreconstructedalias. Native rendering pending, not proved impossible.

C509/C510 specialdialogue IDs defaultdrawpath sourceclosed: MakeDlgID fallback
formats C509/C510 directly→SwitchChar/AddChar→SRCreateSpinePortrait binaryload;
noordinaryGetCardData oninspected defaultpath. Wornskin/otherconsumers remain
separate. Combat refs009/010 retained. NEVERinvent509/510ordinaryHunterrows.
Old29refsexact→40 with11neutralunowned libraryrows008/019/023/028/035/043/046/
057/064/068/071. Allskills/stats/birth policies retained; noacquisitionlinks.
E18has5stories andNObattlegraph; don'tinventfinalcombat orgrantchapterrewards.

Build+focusedgraph/preparer/compiledP384-AESHTTP PASS. All13profileprogramsPASS.
HTTPsnapshotON actual280manifest and8exactoriginalPKGI1s(M100/M014/C509/C510/
N502/CUT_E1801/ST902/CFE), raw/coldfirst206/ranges/416/secondappidentity PASS.
3disposableearnedgames paidBright3/legacyMowgli1 unchanged. RootPRIVATEcurrent
sourcecopy restore210→280 preservesALL3actualschema14games/copiedfiles/live
sourcebytes; all29priorrefsexact, new11unowned. Evidenceignored local/private.
Logs local/later-episodes-{focused,profile-tests}-20261023.log +auditJSON.
RuntimeTSUNCHANGED; prior259 runtimePASS separate, notrerun forthisresource-only
checkpoint. Native280 boot/cache/memory/variants/portraits/voice/earnedentry/
all23battles/loss/rewards PENDING. No liveprofile/server/client activation/RPC/
input/saveedit/observer/battle/cast/APKbuild/install/release/original/DD/phone/
Docker/collector/inference actions. InputHELD after prior desktopcapture, no new
restoremessage. Lastliveprobeprior170/stamp1634693/listener42732; nofreshUI/PID.
E6S04 gate unchanged. GoalACTIVE; not100percentfunctionality.

## Expanded character stats and selective birth progression (2026-10-23)

Goal ACTIVE. Previous turn made progress in4c7b0c5 (six added skill graphs256PASS).
New opt-in archive-2019-expanded-projection keeps old8 numeric observations
EXACT and adds021/024/039/041/052 (13 total). Every12 wire numeric fields match
pinned2019TSV; shown level/gear UNKNOWN, repeated rank bases LOCAL, fixture growth
unchanged.056Genovia source has???/non-numeric-core-stats and staysNEUTRAL
HP1000/ATK100/DEF50.020Sienna unselected. Default observations helper remains8;
new13 ID list frozen, source validator pin/status/timestamp/numeric checks.

New expanded-material-catalogue-birth-rank-projection keeps old8 and adds the6
skill donors with community grades0212/0242/0393/0413/0524/0564 (14 total).
Only ordinary rows below grade filtered; numerical values/order/awakened rows
retained.001..006/main/otherunselected rows remain exact, legacyMowgli1valid.
Native first-stat-rank/factory contract reused. Unsupported existing owned rank
REFUSES without rewriting/promotion; actual oldpaid052/056rank1 captures tested.
Valid paid052/056rank4 reloads; fee30/target policy/receiptshape unchanged except
expected rank and eligible initial skill keys. No quick-ticket authority added.
Existing local_library_trace_<six>.rank follows first-stat display grade; other
metadata and REAL acquisition links exact. No new redeemable trace/item/grant.

Inactive current-e10-expanded-character-progression differs ONLYstat+birth
flags from expanded-skills210. Same210 resources/order/stamp1634695, previous
skill14mode and otherpolicies unchanged. Read Server docs/material-expanded-
character-progression-2026-10-23.md + HTTPevidence note. Allprofilesbytepreserved.
Build/focusedsource/pure/encryptedHTTP/oldmode checks PASS; fullnpmtestPASS259
programs(256+3), all11profileprogramsPASS. Logs local/material-progression-
{focused,profile-tests,full-tests}-20261023.log. Independent review clear.

PRIVATEcurrent-save copies under oldexpandedskills and newcombined modes
preserveALL3actualschema14gameobjects, copiedfiles and live source bytes. None
currentlyownsaffectednew6. Private snapshots/summaries retained local/private.
TheseareGLOBALreferencepolicies: otherusers' compatibleownednew6wouldreceive
changedstats/grades; unsupportedranks refuse ratherthanmigrate. Reverifyactual
ownershipbeforeactivation; doNOTreuse privatecopy check as universal guarantee.

No liveprofile/server/client activation/RPC/input/claim/saveedit/observer/battle/
cast/APKpatch/build/install/release/original/DD/phone/Docker/collector/inference.
Lastliveprobeprior170/stamp1634693/listener42732; nofreshUI/PID/battleclaim.
BlueStacksinputHELDafterprior desktopcaptures; no newrestoremessage. Native210
boot/reference-cache/portraits/stats/skills/combat and E6S04 remainpending.
Originalordinary stats/growth/fullskills stillincomplete. GoalACTIVE.

## Six additional original skill-graph adoptions (2026-10-23)

Goal ACTIVE. Previous turn made progress in2835409(Mail254PASS). New opt-in
BLUSTONE_MATERIAL_SKILL_PROFILE=episode-indexed-expanded-projection preserves
all8 existing material donors EXACT and adds6:021Rebecca index137,024Riko136,
039Gullveig10,041Edward140,052Windblade134,056Genovia135. Sourceidentity/art/
role/element and ordinary Ragecost agree.020Sienna staysNEUTRAL (onlygraph3vs
ordinarycost4); reject039index138cost3 and041index37cost4. DonorchoiceisLOCAL,
not original ordinary balance. Rawrankgates/cost/cooldown/critical/effectorder/
selectors/floatingcoefficients/timings retained; growth/displaybindings missing.

NONEhas originaltype3; empty3 retained, and missing5 for021/041 stays empty.
All23otherrefs exact(including22priorlive +020). No stat/birth/ownedlevel/book/
equipment/acquisition/price/recruitment policy changes. New6 stats stayneutral;
existingselectivebirth covers8only; disposablepaid052stillLOCALrank1samefee.
14materialgraphs nowavailable, not14fullyrecoveredordinaryskilltables.

Read Server docs/material-expanded-skills-workflow-2026-10-23.md + nativeboundary.
Ordinary SetCard G87c466 and Episode ParseActor Gb1c130 bothcall SRSKILL_INFO
Gf219ac. Server sendsraw052type5twoeffects:HPintervalnegative6 convertsBEFORE
nesting into33/32main; totalmain3/nested0.056non-HPtype5 becomesnested3 under
stat17; main1/nested1. DoNOTpre-expand/flatten serverrawinputs. Sharedparser
sourceproof isNOTnativeordinaryactivation/damage/healproof.

Inactive current-e10-expanded-skills-progression changesONLYskillmode versus
compatible210. Same210groups/stamp1634695 (sameCDNbytes), sameallotherpolicies.
Reference-cache refresh stillnativePENDING. Goldenartmanifest+Python verify24
originalbody/Q/EFT/SNDpins, exactEOF/provenance/selection and30AT->S2->I2 icons.
Python includedinpuretest. Source/compiled/P384-AESHTTP focusedPASS, old8mode
regressionsPASS, fullnpmtestPASS256programs(254+2), all11profileprogramsPASS.
Logs local/material-expanded-{focused,profile-tests,full-tests}-20261023.log.
Independent source/art review found no concretecode issue.

RootPRIVATEcurrent-save copies under old/new210source-module modes preserve
ALL3actualschema14game objects and sourcefile bytes; NOcurrentgameowns these6.
Snapshots/summaries retainedignored local/private. Important:opt-inchangesGLOBAL
references; unrelatedsave alreadyowningnew6wouldgainnewgraphs. Reverifybefore
activation; no per-accountmigration guard. HTTPfixture3earnedgames/paidBright3/
legacyMowgli1 retainedexact; matchingold/newpaid052response+postdrawstateexact.

No liveprofile/server/client activation/RPC/input/claim/saveedit/observer/battle/
cast/APKpatch/build/install/release/original/DD/phone/Docker/collector/inference.
Lastliveprobeprior170/stamp1634693/listener42732; nofreshUI/PID/battleclaim.
BlueStacks inputheldafterprior desktopcaptures; no newrestoremessage. Native
compatible210/expandedicons/formulas/skills and E6S04 remainpending. GoalACTIVE.

## Atomic Mail state and exact callback contracts (2026-10-23)

Goal ACTIVE. Previous goalturn made progress inaa0efb1 (atomic Supply252PASS).
This turn fixes Mail Read/Archive/RemoveReceived failed-persistence divergence.
Read/Archive catch restores flag0 on the SAME normalized row. Remove catch
restores exact prior received array and previous length of SAME deleted array;
rows, tombstones, mailbox/game objects and peers remain exact. Successful
unread_count/target_list shapes, CSV request trailing comma, duplicate ordering,
known deletion replay and LOCAL one-victory/no-attachment policy are unchanged.
No wallet/resource-clock/item mutation, source/grant or save schema change.

Read Server docs/mail-atomic-settlement-2026-10-23.md and mail-native-callbacks-
and-atomicity-2026-10-23.md. Fresh original ELF audit confirms supported list/
common/unread callbacks use ret_data named fields and uint64 target IDs/u32
unread; no SyncUser or wallet update. Native CSRMail wrapper can mark read
optimistically BEFOREHTTP response, so server rollback does NOTprove hot-client
flag recovery. Native UI/cache testing remains pending.

TakeAttachment is DIFFERENT /message/TakeAttachment(message_id:uint64), with
content_result passthrough and optional NONZERO-only absolute iap_quantity/
free_iap_quantity u32 updates. No closed game-specific item/AP application or
app/UI claim caller was recovered. Keep attachment claims/outbound Send refused;
do not borrow Supply/genericUser receipts or invent content_result economics.

Build and focusedstate/encryptedHTTP/existingMail PASS. Real temporary-write and
rename500 faults cover Read/Archive/single and mixed old-tombstone+fresh batch
delete; same refs/all3account/game/save bytes preserved. No-write repeats work
with blockedtmp; committed retries/cold tombstones/unknownbatch refusal pass.
HTTP earns existingnotice from disposable accepted mission model completion;
extra rows are authored test inputs only, not new production delivery. Correct
native message_id attempt refuses the OWNED no-attachment notice unchanged.
Full npmtest PASS254 programs (252prior +2new). Logs Server local/mail-atomic-
{focused,full-tests}-20261023.log. Independent integration review clear.

No live RPC/mail operation/save edit/profile switch/server restart/observer/
BlueStacks input/battle/cast/APK build/install/release/original/DD/phone/Docker/
collector/inference action. Existing process has not activated the source fix.
BlueStacks inputs remainHELD after prior desktop captures; no new humanrestore.
Last liveprobe was prior170/stamp1634693/listener42732; no fresh client/screen/
battle assertion thisturn. Compatible210 and native E6S04 validation pending.

## Atomic Supply settlement and native counterproof (2026-10-23)

Goal ACTIVE. Previous turn made progress in1433f0c (compatible210 bridge).
This turn fixes REAL Special and Activity Supply persistence bugs: temporary
write/rename failure could leave gold/AP and claimed flags ahead of the save.
Special now restores prior gold and ONLY newly claimed row flags, preserving
all nested references and previously claimed rows. Activity validates ID/clock/
cycle before touching existing-game clocks, plans regeneration detached, then
commits AP/BP/both anchors/daily marker together; failure restores all5 scalars.
Native uint32 AP and charge-time bounds now refuse unsupported results before
mutation; overflow above max_ap up to0xffffffff is preserved. LOCAL10gold/AP
rules, UTCcycle, IDs and exact receipt shapes are unchanged. No schema change.

Read Server docs/supply-atomic-settlement-2026-10-23.md and companion native
receipt-boundaries doc. Important COUNTERPROOF: Special/Activity do NOT use
generic SyncUser. Special gold-only user reply DOES NOT zero Manda; optional
currency setters skip absent keys. Activity reads ONLY nested ap.cur and
ap.ap_charge_time (u32), not prev. Do not add generic wallet scalars here.
Login Bonus is separate and unchanged. Returned target IDs/status stay exact.

Build and focused state/encrypted HTTP tests PASS. Real tmp-write+rename500
failure checks cover single/mixed Collect All, same object/nested refs, all3
peers/game/account/save bytes, due AP/BP recovery+residual anchors, retry/cold
once-only claim, invalid/claimed/future/backward-clock/no-regen-write refusals,
Manda preservation and native capacity. Last valid AP0xffffffff success also
passes final compiled state test. Full npmtest PASS252 programs (250prior+2new).
Logs local/supply-atomic-{focused,full-tests,final-build}-20261023.log.

Reward-data audit did NOT establish new GetItem rows. Read episode-reward-item-
join-boundary-2026-10-23.md.73text batches/3626unique extracted image rows have
no exact SK13/SK23/CERUM03 joins; named materials/historical prices and IT_GCO
art cannot identify their internal IDs. GC2/3/4/8 likewise remain unbound.
No coupon pool, item metadata, original quantity or reward grant was invented.

Fresh read-only BlueStacks capture via returned current window3868648 again
showed desktop, not game; no activation/click sent. Inputs remain HELD. No live
claim/game RPC/save edit/profile switch/server restart/observer/battle/cast,
APK build/install/release, original/DD/phone/Docker/collector/inference action.
Source build does not activate fixes in the existing process. Last live CDN
probe remains prior170/stamp1634693/listener42732; client/screen/gameplay remain
unverified. Compatible210 native activation and E6S04 remain pending. GoalACTIVE.

## Compatible E10 bridge verified (2026-10-23)

Goal ACTIVE. Previous turn made progress in598fd59: original M012 recovery and
inactive209-group E10. This turn adds current-e10-compatible-progression with
210groups/stamp1634695. It keeps the exact first170 resource groups and EVERY
nonresource policy from current-restoration-fever-compatible-progression, then
appends40 missing E10 groups. Current fever CFE_PUB is retained. No activation.

Read Server docs/e10-compatible-progression-readiness-2026-10-23.md. New helper
scripts/profiles/prepare-e10-compatible.mjs delegates to existing pure source
preparers for73 unique provenance pins, both preferred/fallback copies, exact
policy/order, global peer freshness, idempotence, overflow and create-only
publication. All earlier profile bytes remain exact. All prior22 Hunter rows
remain exact; seven neutral unowned additions020/021/024/039/041/052/056 grant
no ownership or acquisition rights. Birth maps and real trace links unchanged.

Private root verification copied CURRENT var/state.json under local/private.
Independent source-module restore with170 and210 preserved ALL3 actual schema14
games exactly; neither copy was rewritten and live bytes stayed unchanged.
All prior22 references were exact. No private credentials/payloads were printed
or committed. This was offline compatibility verification, not native gameplay.

npm run test:e10-compatible PASS: server TypeScript build, source guard tests,
compiled signed P384/AES HTTP. Disposable3-game fixture includes actual paid
Bright049 rank3, legacy Mowgli1, distinct earned skills/decks/wallet/progression.
Snapshot ON verified actual210 manifest, original M012/cutin PKGI1 full/raw/range,
invalid416 and independent fresh lazy app snapshots. All11 profile test programs
PASS. Logs local/e10-compatible-{focused,profile-regressions}-20261023.log.
Runtime TS unchanged; prior250 runtime program PASS is a separate checkpoint.

Fresh read-only live CDN probe: HTTP200/170groups/stamp1634693. Listener42732
freshly confirmed on8080. No client PID, screen or battle state freshly verified.
BlueStacks inputs stay HELD after prior failed activation/non-game capture;
no new human restore reply. No battle/cast/helper/observer/game RPC/restart/live
save or policy change, APK build/install/release, original/DD/phone/Docker/
collector/inference changes. Future native activation must retain explicit
local-linear-100/snapshot/recruit049 and separately configured provider overrides;
profile defaults alone do not capture a running process's overrides. E6S04 and
native210 boot/cache/earned later entry/combat/rewards remain pending.

## E10 original aggregate recovery and continuation (2026-10-23)

Goal ACTIVE. Previous goalturn made progress: committed Guildrecords2be9092,
250testprogramsPASS. This turn closes a REAL E10artgap: M012.jet already owns
M034/M035/M036. Direct monsterpack filenames neednotmatch internal namespaces.
Fresh Server==allowedDD original bytes, SHA9ba4e884.../866108/135records exactEOF;
independentreview confirmed36ATs withcompleteAT->S2->I2chains. NOsubstitution.
Inactive current-e10 now209 orderedgroups/stamp1634694: prior205 E9 +M012 +3
CUT_E100x.72provenancepins, allpriorpolicies exact, oldprofilesbyteunchanged;
futurepeer freshness/idempotence/overflow/create-only/copyconflict guardsPASS.

Read Server docs/e10-aggregate-monsters-readiness-2026-10-23.md. Scripts
profiles/prepare-e10.mjs and resources/audit-e10.py; tests/resource-profile-e10.mjs.
All10profileprogramsPASS; revisedfocusedE10PASS9originalXMLgraphs/227reachable
nodes/13literalbg-BGM-cutowners, all8dialoguecharacterbody-Q-SNDselections,
originalCB1001+CB1002bindings/backdrops andunchanged29Hunterreference/ownership
snapshot. Last250runtimeprogramsremainpriorverified; noruntimeTSchangedthisturn.
No liveprofileactivation; futureE10runtime MUSTretain existingcompatible
materialstat/skill/birth policies. Original E10SK13x30/SK23x30metadata/settlement
stillunknown; no laterstoryclear/reward/Huntergrant. E6S04stillpending.

Neworiginalhelp recovery: guild-fuel-help-and-refresh-native-2026-10-23.md.
UI_CSV HELP_DATA documentsonce-dailyrequest/max5helpers/TOTAL60Fuel/donorfree.
NOTproofuniform12, timing, cap/overflow, timezoneorrollingreset. RequestMyInfo
actuallyPOSTs /lobby/GetGuildInfo(auth5); ordinaryVillage/scene callers canSyncAP.
ItsboolisHTTPcreationflag;11012isbanishrefresh, NOTfuelpush. APimplementation
staysUNCHANGED/noAPpayout; lastturnLOCALTTLstillnotoriginaldailyresetlaw.
GvGdefenderproducerboundary docrecovers OccupyDefender camp/orderstrings,
DeployDefender filteredJSONstringcardrefs; originalseason/cards/reservation
receiptandlifetime remainmissing. NOguessedwar/provider/ordinaryownershipjoin.

BlueStacksinputstillHELDafterlastturnfailedactivation/desktopcapture, nonew
restoremessage. NoUI/observer/battle/cast/liveRPC/restart/save/policy/original/
DD/phone/Docker/collector/inference/APKbuild/install/release changes. Lastknown
live42732/67901/client27060/+15/170groups/1634693 remainsHISTORICAL. GoalACTIVE.

## Guild request/support records (2026-10-23)

Goal ACTIVE. Server adds opt-in guildFuelMode / BLUSTONE_GUILD_FUEL_MODE=
local-requests; requires persistent state, local-memory Guild Chat, explicit
1..86400-second request TTL and contribution actions1..4 (action4 >=0).
DEFAULT DISABLED; no live policy/save/process/profile changes. Native creation
is outer11000/inner11010 with EMPTY message. SupportFuel accepts native auth
plus request_id, records up to5 distinct other joined same-server/Guild donors,
and credits configured LOCAL member+aggregate contribution ONCE. NO AP payout,
wallet, roster, account or game progression mutation. Native constructor12 is
NOT proof of12AP/support. Recipient AP settlement remains unrecovered.

Native callback reads ONLY fuel_requests[0]. Inner11011 is a separate donor
relay bound to its committed receipt, not authority to create support. Fanout
uses current count and recipient-specific supported flags, authenticated sender
who and owner pvid. Forgery/self/duplicate/expired/full/foreign actions refuse.
Persist BEFORE delivery; no durable outbox or hot-cache lost-reply repair claim.
Schema20 retains nonempty global ledger, donor points/relay receipts/cooldown.
Membership cancellation committed in same rename transaction; rejoin cannot
reactivate or bypass cooldown. Modeoff retains scoped reads/expired timestamps.
Real write+rename failures restore nested refs and saved bytes. Earlier cohorts
and active mixed paid dispatch receipts survive schema20 and cold modeoff.

Correction: FUEL_INFO +0x20=REGDATE, +0x24=EXPDATE. Requester UpdateFuelTime
receives EXPDATE at Gba6236, formats remaining time; it does not grant AP.
Read Server docs/guild-fuel-record-workflow-2026-10-23.md. Focused compiled
pure/state/encrypted HTTP+WS/cohort checks and build PASS; full suite PASS250
programs (247prior +3new). Logs Server local/guild-fuel-{focused,full-tests}-
20261023.log. Read-only integration review found no concrete issues.

Human reported BlueStacks restored; fresh activation still failed with exact
'failed to activate captured window'. Fresh returned-window retry captured
desktop, not game. INPUTS HELD; no battle started or observer attached. Last
known safe Village/runtime42732/67901/client27060/+15/170groups/1634693 remain
HISTORICAL, not newly verified. No restart/live RPC/cast/helper/APK build/install/
release/original/DD/phone/Docker/collector/inference changes. Exclusive control
authorization persists. Native paused-HUD/fishing/new workflow validation pending.

## Sequential individual dispatch skips (2026-10-23)

Goal ACTIVE. New opt-in dispatchSkipMode / BLUSTONE_DISPATCH_SKIP_MODE=
local-manda-sequential supports BOTH currentrow andwhole-jobskip. Older
local-manda-all STILLrefusesindividualrows buthandlesexistingrowhistory
withcompressedwholequote. Defaultdisabled; requireslocal-timed andexpired
capturedpass/flags0/0/exactownedjob/auth/nativecontextfields. Nativeclickedrow
packetquotes1Manda; supportedLOCALbackendrequiresfirstunfinished/currentrow,
notfuture/elapsed/alreadypaid. Freefirst/U32fundssum policyunchanged. Perrow
replylistcontainsONLYselectedserial soParseSkipcannotfinishnextrowearly.

OriginalsnapshotUNCHANGED; nestedrow_skips receipts {serial,completed_at,
charged_fee:1} replayagainstoriginalschedule. Setselectedend=paidAt thenrebase
laterbegin/end withcapturedper-runduration, matchingNextAutoCombat prediction.
Same-secondpaymentsvalid; naturallycompletedrowsmaycreatepaidserialgaps.
Future0/0projection retainsvectorlength+GetSkipPricedeadline. PuretestsSIMULATE
nativeParseSkip writingONLYselectedmodelend withfuturemodelzeros (NOTnextUI
row); predictedsourcequote matchesreplayedcompresseddeadline afterpayments.
Wholefinishafterrows usesexactf32quote withNONDECREASINGpaid-prefixends,
notlegacystrict-increasingschedulehelper. Future/duplicate requestsrefuseNULL;
no successreplay/time-restamp, no extracharge. SkipdoesNOTrecoverAP, award
EXP/gold/items/stars orreleaseHunters. OrdinaryEndusescompresseddeadline and
collectsallcapturedrewardsonce; terminalrepairnonadditive.

Schema19whileanyactiverow_skips; alloldheaders/newrowsandinvalid19capture
refusebeforeoverwrite. Requiredquests[]/dispatches[]included. Replayvalidates
canonicalindices/fee1/order/currenteligibility/expiredpass/clockbounds without
readingcurrentDate. Capturednewconfigchangesdontretuneoldjobs. Modeoffcoldload
keepshistory/holds; Endremovesactivecapturesandreturnstohighestremaining2or17.
Realwrite+renamefailurerestoreswallet/game/journalnestedrefs. Allactualolder
14/15/16/17cohorts ->19(mixedrow+whole) ->17 preserved/verified.

Read Server docs/dispatch-row-skips-native-2026-10-23.md. Compiledfocusedpure/
state/encryptedHTTP+legacywhole/timed/instant/allcohortchecks andbuild PASSED.
Fullnpmtest PASSED247programs (ALL244priorplus3new). Logs
 local/dispatch-row-skips-{focused,full-tests}-20261023.log. Originalrates,
backendtimingpolicy/priority andnativeUI remainunverified; source-compatible
LOCALimplementation only. No livepolicy/profile/save/process/APK/UIchanges;
lastknown42732/67901/client27060/+15/170groups/1634693 unchanged. Taskbarrestore
stillpending; exclusivecontrolretained/inputheld. No battle/cast/helper/restart/
liveRPC/original/DD/phone/Docker/collector/inference/APKbuild/install/release.
Nextnativefishingguide andnewworkflowvisual/coldreloadchecks remainpending.

## Whole-job paid dispatch finish and future-row projection (2026-10-23)

Goal ACTIVE. New opt-in dispatchSkipMode/BLUSTONE_DISPATCH_SKIP_MODE=
local-manda-all additionallyrequireslocal-timed. ONLYnativewhole-jobserial-1,
is_tuto0/is_iap_pass0, exactownedjob, expiredcapturedpass, start<=now<original
lastend andexactrecomputedGetSkipPrice quote. Capturedserverrate/rewards and
freefirstManda debit remainLOCAL; cachedskip_price doesNOTpriceFinishNow.
U32components+combinedfundschecked (nativeBHS), fee/timeI32subset; default,
perrow/pass/tutorial/stalequote/elapsed/duplicate/context/authrefusals NULL.
SkipdoesNOTrecover/debitAP, awardEXP/gold/items, orreleaseHunters. OrdinaryEnd
collects once atpaidcompletion; duplicateSkip NEVERsuccessreplays(native
ParseSkiprestampscurrenttime). LostreplyneedsRefresh+wallet/lobbyreconcile or
coldboot; nocompletehotcacherepairclaim. PersistenterrorsHTTP500explicitNULL.

DispatchJob originalsnapshot REMAINSUNCHANGED; newnestedpaid_finish holds
{completed_at,charged_fee}, recomputedonrestoreagainstoriginalschedule/pass.
Schema18whileanypendingpaidcapture; requiredquests[]+dispatches[]present.
Oldheaders/newcapture, missing18capture andinvalidfee/time/pass refusebefore
overwrite. Modeoffretainscapture+hold+completedprojection; ordinarytimedEnd
removescapture andreturnstohighestremainingversion2or17/etc. Capturedrate
survivesfutureconfigretune. Realwrite/renamefailure restoreswholegame/journal
nestedrefs. Coexistenceactual14/15/16/17 ->18 ->17 passedallmaps/peersexact.

NormalunpaidStart/duplicate/Refresh/Mission wire nowzerosONLYfuturequeued
begin/end0/0; storedschedulecomplete. NativeUIrequiresBOTHnonzero toshowrow;
itsBT_CLEAR otherwisehasnofuturegate. Existingall-nonzeroforecasts exposed
futureSkipbuttons andlastrowSkipcouldcollapseFinishNowquote. Source-compatible
LOCALprojection preservesarraylength, deadlineandprice; onlycompletedprefix+
currentrowvisible. NativeNextAutoCombat canappendnextUIrow. PaidFinishprojects
allendUTC=paidstamp whilebegin/rewards stayoriginal; neverpersistprojection
asnormalcanonicalschedule. Per-rowcompressionstillPENDING,separatelyneeded.

Read Server docs/dispatch-paid-finish-workflow-2026-10-23.md and
 docs/dispatch-future-row-projection-native-2026-10-23.md. Fullsuite PASSED244
programs (ALL240priorinexactorder+4new); build andtest:dispatch-paid-finish
compiledpure/state/encryptedHTTP/ordinary/instant/allcohortchecks passed.
Logs local/dispatch-paid-finish-{focused,full-tests}-20261023.log. No live
policy/profile/save/server/APK change orUIinput; taskbarrestorationstillpending
fromactivationfailure. Lastknownruntime42732/67901/client27060/+15/170groups/
1634693 unchanged. No battle/cast/helper/restart/liveRPC/phone/original/DD/
Docker/collector/inference/APKbuild/install/release actions. Nativefishingguide
andallnewnativeworkflowvalidation remainpending; exclusivecontrolretained.

## Pass-entitled instant Expedition dispatch (2026-10-23)

Goal ACTIVE. New opt-in BLUSTONE_DISPATCH_INSTANT_MODE=local-entitled /
dispatchInstantMode restores /mission/EntrustByIAP behind existinglocal-timed
policy AND separatelysupplied currentownerpass expiry>servernow. Equality
expires. SourceAuto button selects instantONLYwithpass; otherwiseordinary
Entrust. NOprestartMandaquote/budget and NOTongoingGetSkipPrice. Zeroadditional
Manda isexplicitLOCALpolicy; normalAP/configuredgoldEXP/capsulerewards apply.
No passsale/acquisition/extension/inference. No defaultprofile/liveactivation.

Read Server docs/expedition-instant-pass-native-2026-10-23.md. Preparecomplete
entrust.data Start/AP, skip.data inrangeserials/stringitempreviews+bothabsolute
Manda scalars, end.data.result specializedawards; oneatomiccollectedjournal
commit. Unexpectedproducerfields/expiredmissingpass/pendingjob/Mirage/invalid
countdeckstage/unearnedstars/funds/overflowrefuse. Fullwrite+rename rollback
restoresnestedgame/journalrefs. Existing schema2-or-newer terminaljournal has
active:null/last_id/last_deck; newschemaNOTneeded. Endrepairnonadditive; repeating
instantrequest isNEWfundedwork because nativebuilderhasNONONCE/jobID. No
transportexactlyonceclaim. Ownerconfiguredpass hydratesfreshidleGetMissionInst
viaid0/stage''/cnt0/sec0/list[]+pass, with NOjob/reward/savewrite. It doesNOT
repair a pre-existingnonzeronativejobcache. Modeoffdoesnotpublishidlepass.

Separate src/expedition-skip-quote.ts recovers GetSkipPrice G9bacc8: low32
scheduleprefix/remainingtime, exactf32 dividebyserverrate,+1,truncuint. NOTceil;
exact100/100 costs2 andremaining0 gives1. Cachedskip_price+70unusedthere;
nojob/rate0/wrapping quirks projected only, strictpaid-admission helperseparate.
Originalrateunknown; conflictingoldFinishNow screenshotscannotfilluniversal
rate. OngoingSkipstillret_data:null refusal: clickedrowserial vsallserial-1
andstampedcompletiontimes requireexplicitnewaccelerationjournal beforeenable.

Fullnpmtest PASSED240programs (ALL237priorinexactorder+3new), build and
 test:dispatch-instant passedquote/state/encryptedHTTP/ordinarytimed/Mirage
regressions. Logs local/dispatch-instant-{focused,full-tests}-20261023.log.
Instrumented+15APK/profile170/stamp1634693/runtime42732/67901/client27060 last
knownunchanged; gameinputHELDafteractivationfailure/taskbarrestorationpending.
NoUI/battle/cast/restart/liveRPC/saveedit/phone/original/DD/Docker/collector/
inference/APKbuild/install/release actions. Nextnativefishingguide/coldreload
remainpending; exclusivecontrolauthorizationretained. No nativeinstantclaim.

## Manda jewel removal and Windows test runner (2026-10-23)

Goal ACTIVE. Gem Equip now supports explicit suppliedprice_type1/Manda quotes
aswellasgold2. BothnativebuttonsuseSIGNEDfundscomparisons; selectedgoldbalance,
Manda components/sum and selectedfee must fitnonnegative signed32. Freefirst
Manda spending isLOCALpriority; sourceonlyprovescombinedfunds. Selectedcurrency
OLDcellquotes recomputed; swapschargeeverychangedoldcell; missingquote/type4/
crossHunter/busy/locked/duplicate/overflowrefuse. ExactGemrows+bothabsolute
Manda scalars repairno-op/lostreplyretry; realwrite/renamefailure restoresGem
array/gold/paid/free. NonewGemgrants/references/abilities/counter/schema.

Read Server docs/gem-manda-removal-native-2026-10-23.md forbutton/request/receipt
ARMproof. Separate config/policies/gem-removal-observed-gold-manda.json adds
historical1/6/7/15 Manda2/15/17/40 +gold2500/15000/17500/40000; originalgoldonly
inputUNCHANGED. FivepinnedmanualTSVanchors reused; screenshotbytesunavailable;
no interpolation/finaltable/nativeinteractionclaim. Explicitinputonly,nodefault.
Currentprofile/quotes/Gemstock/livewallet/save/APK unchanged/unactivated.

Fullnpmtest PASSED237programs and focusedtest:gem-manda-removal passedcompiled
pure/state/encryptedHTTP+goldregressions. New scripts/test.mjs reads curated
 tests/suite.json, preservingALL234priorprogramsinexactorder+3newchecks and
separateprocessisolation. Original8193charshellchainhitWindowscmd8191limit;
shortnpmtest nowworks. Logs local/gem-manda-removal[-full]-tests-20261023.log.
LastverifiedupperVillage; Black/wallpapercapture/activationfailureawaitstaskbar
restoration. NoUIinputs/battle/cast/serverrestart/hostlivegameplayRPC/phone/
original/DD/Docker/collector/inference/APKbuild/install/release actions.
Nextnativefishingtutorial/coldreload remains pending; exclusivecontrolretained.

## Sparse Gem fee evidence accepted (2026-10-23)

Optional config/policies/gem-removal-observed-gold.json supplies ONLYhistorical
gold2quotes levels1/6/7/15=2500/15000/17500/40000. Existingexplicitenv
BLUSTONE_GEM_DISASSEMBLE_PRICES_JSON acceptsarray; NOdefault/mode/activation.
Sourceclosure originaldetailSetCaseGbc5448..5508/rawtablelookup established;
see docs/gem-removal-observed-gold-2026-10-23.md andsidecarprovenance. Five
manualTSVanchors+fullsource/rowhashes checked; screenshotbytesUNAVAILABLE,
no freshvisualreview. Undated/crossversionhistoricalprojection, NOTfinaltable.
No interpolation: Lv15 is40000, not37500. Missing/payment1nativeUI can show0
fromsentinel despite serverrefusal; NOTfreepermission. NoGemidentity/roll/
acquisition/ownershipgrant. test:gem-observed-removal compiledchecks+durable
replacementpassed. LatestDDreleasechecked2026-10-17/local6d2c3cc; nofish-IDjoin.
Liveconfig/save/APK unchanged; nativefishing stillawaits taskbarrestoration.

## Fishing End wire correction (2026-10-23)

Original ARM register audit proved item/card additions belong directly under
ret_data, NOT user. Both ordinary and tutorial producers corrected; oldtext
and HTTP/state/practice tests corrected. See Server
 docs/fishing-end-item-parent-correction-2026-10-23.md for exactfp/r8provenance,
optionalquestfieldnull/empty behavior, andtype17soldfish/FS001_Vpopup closure.
No neutralquestfieldsrequired; no quest/wallet/grant changes. Both focused
fishing suites/build passed. Runtime remains UNCHANGED/unactivated; native
settlement stillPENDING/taskbarrestore requested. NoAPKbuild/install/release.

## Current continuation (2026-10-23): fishing first-catch provider host-verified

Goal ACTIVE. New explicit LOCAL fishing tutorial provider is IMPLEMENTED and
host-verified, NOT yet activated or verified natively. Live server42732/exec67901
still serves prior Mirage configuration and170/stamp1634693/+15 client27060.
No battle/cast/helper started; last verified scene upperVillage. Latest Windows
capture returned black/wallpaper; activation failed after freshselection+retry.
Taskbar restore requested asynchronously; no game inputs issued. Do not infer
current game pixels from earlier screenshots or restart to fix window capture.

Read docs/fishing-local-first-catch-2026-10-23.md for source addresses, complete
additional env settings and guide control. The native fishing gate is27/2, NOT
27/0. Main has27/0 cleared, noLU003/noownedfish/nocast journal. Tutorial follows
TutorialThrow/TutorialWait and ends with sentinel-1/is_win1, withoutordinaryBegin
or provenbaitconsumption. Do NOT preclear27/2, grantbait, inventfishIDs, or widen
ordinarypositive-log planner to accept-1. Separate defaultdisabled mode
local-first-catch supplies an explicit LOCAL PracticeFish+10goldautosale; FS001
andFS001_V are originalart, authoreditem/species association remains LOCAL.

Schema17 captures account tutorial policy/reference hash/soldstack/time. Entire
fish metadata+all3prices pinned; tombstoneqty0 retained; journalrestoresmodeoff
when referencesremain. No successreplay/additiveduplicate. Pendingordinarycast
blocks tutorial beforeterminalduplicate cleanup10203. End doesNOTsettutorial
flags; nativeClear27/2 remains required. Earnedrecord survivesautosale andonly
strictlylongerordinaryrecordsreplaceit. Bothwrite/renamefailuresrollbackallrefs.
Fullnpmtest/build passed; test:fishing-tutorial passed pure/state/encryptedHTTP,
realbaitpurchase, duplicates/pending/rollback/schema16->17allcohortpreservation
andordinarypracticepolicy/artpins. Laterstatechecks27/2refusal/longerrecord passed.
Logs local/fishing-tutorial-{full-tests,focused}-20261023.log. NoAPKbuild/install/
release owed. No live stateedit, hostgameplayRPC, original/DD/phone/Docker/
collector/inference changes. ExistingMiragequota/historyMUSTremainunchanged.

TutorialHook: pairedtaps>=0.1sec, normalphaseuntil70; STOPforcomments/furyguide,
leavealone scripted1.5secondfury, resumeONLYnativeinstruction thenreach100.
OrdinaryWait: oneBT_LOOTINGtap atNOW_CATCH. Keep timedinputprompt; nosource/log
work whilecast/battleactive. Firstnativecompleteguide+resultart+End/Clearproof
andcoldreload are NEXT, thenactual6Manda10bait purchase/ordinarycast. Never
claim nativefirstcatch fromhosttest. Existingbattleinstructionsbelowstillapply.

## Current continuation (2026-10-23): native Mirage re-entry and schema14 durable

Goal ACTIVE. Safe upper Village, no battle/helper. Exclusive BlueStacks control
was handed back by the human. Current listener42732/exec67901/client27060,
unchanged +15APK. JDWP8701 is STALE: rebind to fresh instrumented PID first.
Compatible170/stamp1634693, LOCALteam100-EXP curve, snapshot and recruit049
retained. New Server feature cd30f31 enables explicit terminal adoption into
existing re-entry. Initial legacy capture is DONE; one-time flag now DISABLED.
The matching captured re-entry policy remains enabled. Full restart settings:

```powershell
$env:BLUSTONE_RUPEE_SHOP_MODE='archive-2021-base-only'
$env:BLUSTONE_RUPEE_SHOP_DAILY_LIMIT='3'
$env:BLUSTONE_MIRAGE_MODE='local-configured'
$env:BLUSTONE_MIRAGE_POLICY_JSON=Get-Content -Raw config/policies/mirage-local-zero-reward.json
$env:BLUSTONE_MIRAGE_REENTRY_JSON=Get-Content -Raw config/policies/mirage-local-zero-reward-reentry.json
$env:BLUSTONE_MIRAGE_REENTRY_ADOPTION='disabled'
node scripts/start-local.mjs --profile current-restoration-fever-compatible-progression --team-level-profile local-linear-100 --resource-snapshot --recruit-card 049 --state-file var/state.json
```

Native: boot/GetInfo keptschema12/noSeries/oldrun/allgamesEXACT; nativeRetry
GetNextFloor->samefloorreset capturedschema14/gen2used2 withoriginalgen1
begin1792756155/claims[1,2]/abandonedtrue/completedfalse intact. Freshmap
clearedoldCOMPLETElabels; 5familiesHP10000/deckempty. SecondRetrywarningYes
createdgen3used3/day20749, archivingUNPLAYEDgen2. ThirdRetryatquota abandoned
currentgen3 (NOgen4), entry/deckempty/all11ownedHP1000. NoEnd/Reward/RegisterDeck
or battle during adoptioncheck. Quota3TOTALattempts/UTC/free/samefloor is LOCAL.
No more attempts until configured nextUTCday; do not edit history/clock/policy.

All main gameplay exact against pre-adoption except AP/BP clocks; both peer
games EXACT, allRupeecounters EXACT, wallet18700/free239635/paid240000 unchanged.
Coldserver/clientreload withADOPTIONDISABLED passed: schema14/run/series/history
and ALL3games EXACT acrossreload; onlymainOTP/loginTime changed. Nativequota
countdown retained (~10h22 atobservation); noGetNextFloor onreload. SafeVillage.
See Server docs/mirage-terminal-adoption-native-2026-10-23.md +setupdoc.
Traces local/native-mirage-adoption[-reload]-20261023-server.log; screenshots
local/native-validation-20261023/mirage-adoption/. Privatepre/post/reload copies
remain local/private/native-20261023-20261023T001531493. No hostlivegameplayRPC/
saveedit or original/DD/phone/Docker/collector/inference changes. No APK build/
install/release owed. Fullsuite+focusedstate/pure/encryptedHTTP+oldHTTP passed.

Combat control: the new host --episode-controls --frame now has POSITIVE
pausedCB0602 ownedFC/UI_BATTLE/path/visibility proof (3.243602s/1121reads).
All ancestorsroot->BATTLE_ROOT0/0; AUTO_TOGGLE andAUTO_LOCK1/1, OFFchild1/0:
ANCESTOR_HIDDEN, settingUNAVAILABLE. Episode DELIBERATELY calls
EnableIngameUIState(2), leavingtimer only; speed/AUTO/lock hidden. Do NOT seek
or force DASH/TAP in Episode. FCdefault0x16 and Mirage are different. Hidden
OFFchild alone doesnot provepersistedAI value. See Instrumented fd1560b +
docs/episode-controls-observer-2026-10-23.md. Reader isEpisode-only/refusesMirage.

This E6 party uses Bright/C0491000018, NOT Tyltyl; fixedKarl5 remainsunowned.
PausedBrightHP1720/SP2.609351/frontNene601.408020 verified. ResumeCaptain swap
visible, but Karlskill contact/heal NOTverified. NativeLOSS; returnedthrough
thirdlossoption toE6map. All3games/accounts EXACT overEpisodeattempt. S04still
uncleared. Prior inputgaps remained TOO LONG; do not repeat this pacing. Prepare
fastcontrols/skillplan BEFOREBegin, keep reasoning/commandpayloads minimal in
livecombat, immediateattackbursts/eligibleabilities/swaps; PAUSE before any
source/logwork. No observer is a livecombatcontroller. CurrentNode session has
blustoneClick(x,y,n=1) helper: ONE skyclick +200ms +freshcapture; blustoneDrag
likewise ONEdrag+capture (currentlyno200ms). No autonomousUIloops. Use fresh
visiblelabels/positions; EpisodeMap settles/moves (oldStory4point hitStory1).

Broad revival remains incomplete: E6S04/healing, original numeric gaps, truthful
abandonedmap labels and fullMiragefloorwin remain open. Older runtime/context
sections below are historical and superseded by this continuation.

## Current continuation (2026-10-23): native Mirage trial and safe release

Goal ACTIVE. Safe upper Village, no battle/helper. User explicitly handed
exclusive control back after taking over stair1; Codex resumed. Server30580/
exec32101, native client4750, unchanged +15APK. Compatible170/stamp1634693,
LOCALteam100-EXP curve, snapshots, Rupee2021cap3 and recruit049 retained.
Mirage now explicitly ENABLED with local-configured and public policy JSON
config/policies/mirage-local-zero-reward.json. Preserve these plus prior Rupee
options on restart. The captured single attempt is abandoned, not completed;
no automatic new enrollment. Do not change its captured recipe or edit the save.

Native verified Search -> redNPC thirdMiragechoice -> Floor1, separate five-
Hunter formation/RegisterDeck, real combat and carry, two zero-gold claims,
third-stair LOSS, Retry warning/Yes -> GetNextFloor -> reset/stay GetInfo ->
roster release -> Village. Stair1 was HUMAN-ASSISTED after Codex reacted too
slowly; stair2 Codex WIN; stair3 Codex LOSS. No Codex manual-heal claim.
After abandon: entry/deck empty, state0, abandonedtrue, claims[1,2], highest0,
all11ownedHP1000. Native map labels all3 COMPLETE despite failure: inactive
state0+retainedstair3 presentation is NOT third-win/floor-completion proof.
See Server docs/mirage-native-validation-2026-10-23.md and setup doc.

Post-release all main gameplay EXACT except AP/BP clocks; both peer games
EXACT. Rupee journal EXACT; OTP/login time changed at deliberate restart.
Wallet18700/free239635/paid240000 unchanged. New schema12 abandoned journal
is retained. Evidence local/native-validation-20261023/mirage/; private backups
local/private/native-20261023-20261023T001531493/pre-mirage-restored-20261023T144814.json
and post-mirage-abandon.json. Trace local/native-mirage-20261023-server.log.
No APK patch/build/install/release, DD/original/phone/Docker/collector change.

**Combat control correction — explicit user instruction, 2026-10-23:**
React VERY QUICKLY after battle entry: spam ordinary attacks, activate timely
abilities and switch endangered heroes. AUTO alone is not sufficient. Prepare
combat controls/skill costs/swap plan BEFORE Begin; do no source/log analysis
while an unpaused fight is running. Use short attack bursts with immediate
fresh HUD checks; stop at result/stage change. Do not start another fight
until the AUTO/manual-skill toggle and healing inputs are understood. Root's
third-stair heal plan did not activate; manual Captain-for-Tyltyl swap did.
Outside-input warnings during stair1 were the human taking control, not an
emulator mystery. Honor control handoffs and do not claim their actions.

Combat source follow-up now committed: Instrumented1549917/14cf907,
docs/battle-auto-manual-skill-controls-2026-10-23.md. Actual currentcycle
OFF0->ALL2->DASH1->OFF0. DASH/TAP supports automaticattacks withMANUALskills/
swaps; fullAUTO2 installs skill/exchangeAI that can spendRage/movehealers.
OFFisstaticglyph, DASHcaptionTAP, ALLcaptionAUTO; AUTO+isnotafourthmode.
LegacyPopup+658/(toggle+1)%3 is the WRONG handler/readout for currentMirage.
Currentmode is UserDB BATTLE_AUTOCOMBAT per game+2ec MODE; qualified current
PA_AUTO_* panels/local271/effective270+ancestors needed before trustingpixels.
One DOWN/opaque255 bubble activates an eligible benchheal; noholdtime tested.
Normalpause blocks OnTouch unlessmaskbit10, so pausedREADdoesnotprove toggle.
NativeDASHselection/manualheal stillNOTverified; qualifybeforeanotherfight.

New source progress while UI was unavailable: Instrumented commit e71ab29,
docs/fishing-cache-repair-boundary-2026-10-23.md closes actual PLC001/distance
selectors1..3 and thumbnail_id+"_V" (FS001/FS001_V original spritepair).
A partial End cache-repair seam exists, but cannot repair general item/bait
inventory and has consume/race/record limits; no implementation/native claim.
Server9a02b00 documents Tyltyl bag Lv1/10 HP0->7/displaycost487, exactDDidx598;
full equipment rows/materials/discount remain unknown, no activation.

## Current continuation (2026-10-23): native Rupee exchange verified

Goal ACTIVE. Safe lower Village, no battle/helper. Server listener54288,
exec session15153, client4192, unchanged +15 APK. Active compatible170 profile,
stamp1634693, local team curve, resource snapshot, recruit049. Restart from
Server checkout with the explicit shop options preserved:

```powershell
$env:BLUSTONE_RUPEE_SHOP_MODE='archive-2021-base-only'
$env:BLUSTONE_RUPEE_SHOP_DAILY_LIMIT='3'
node scripts/start-local.mjs --profile current-restoration-fever-compatible-progression --team-level-profile local-linear-100 --resource-snapshot --recruit-card 049 --state-file var/state.json
```

One native five-Manda purchase completed: quote, confirmation, Successful
Purchase coin5000, updated wallet and quota all rendered. Gold13700→18700,
green239640→239635, paid240000 unchanged. Daily remaining3/3→2/3; stored
Rupee counter manda1/coupon0/day20749. No stock was granted. One empty coupon
contact displayed the original insufficient-ticket message with no new POST.
Exactly ONE purchase request was sent. Schema1→8 captures the account journal.

Cold server/client restart loaded schema8; native popup still showed18700,
Manda479635, remaining2/3 and coupon0. Zero packages and zero new purchases on
that reload. All three games were exact across reload; against prepurchase,
only main gold/free Manda and normal AP/BP clocks changed. All other main
fields, both peer games and their counters were exact. Private pre/post
snapshots retained under local/private/native-20261023-20261023T001531493.

The2021 quote5000/5 is historical. IDs, shared cap3, free-first settlement,
UTC reset and no-jackpot policy remain LOCAL; funded coupons/original producer
and jackpot/VIP variants remain unverified. Pure/state/external compiled
ECDH+encrypted fixture checks passed. No transaction code was edited. See
Server docs/rupee-shop-native-validation-2026-10-23.md and older source docs.

Guild read-only screens remain verified under LOCAL teamLevel16, not a recovered
team curve. E6S04, Bright heal, exact fever-rank2 and broader Mirage gameplay
remain pending. JDWP8701 is stale; rebind before use. Resource snapshots are
immutable per app; restart after resource changes. No APK patch/build/install/
release, original/DataDump/phone/Docker/collector/inference changes this turn.

## Current continuation (2026-10-23): native Guild entry

Goal ACTIVE. Safe lower Village, no battle or helper. Listener 21292 / exec
session 12467, client 3400, same installed +15 APK. Active resource profile:
current-restoration-fever-compatible-progression, 170 groups, stamp 1634693.
Current explicit options: recruit049, LOCAL team curve, resource snapshot.
Equivalent restart command from the Server checkout:

```powershell
node scripts/start-local.mjs --profile current-restoration-fever-compatible-progression --team-level-profile local-linear-100 --resource-snapshot --recruit-card 049 --state-file var/state.json
```

The original team curve is UNKNOWN. The default legacy two-row table remains.
Explicit local-linear-100 extends the fixture to 100 levels at 100 EXP/step.
Existing earned EXP1500 now displays native Level16; no EXP or rewards granted.
First boot fetched all170 originals, including GUILD/MIRAGE/CFE. The next
reference reload fetched zero native packages. All three games survived intact.

Native Guild Bar introduction, attendant, Join Guild discovery/banner/empty
recommendations and Rank tab rendered. Only the main game's native tutorial33
clear and AP/BP clocks changed; every other main field and both other games
were exact. No creation, membership, fee or reward transaction was attempted.
Keep zero GetDetailInfo query refusal: its preload sends own Guild0, but empty
success dispatches default INFO into joined rendering and an unsafe empty
Guild-level-table path. Do not invent a blank Guild or missing numeric tables.

See Server docs/guild-native-entry-2026-10-23.md and Instrumented
 docs/guild-nonmember-entry-2026-10-23.md. E6S04, Bright heal and the exact
fever-rank2 transition remain pending. JDWP8701 is stale; rebind before use.

Full230-program npm test passed. The later snapshot conditional/range P2 was
fixed in ad2c16c and independently re-reviewed; focused compiled HTTP checks
passed. Local-curve save/load/revert and earned level4-to5 checks passed.
Snapshot bytes/config stay fixed per app and use RAM: restart after changing
resource inputs. Live warm manifest repeat5.87ms and original16-byte range
5.05ms/206 were verified; native fresh-download acceleration remains unproved.
No APK patch/build/install/release, original/DataDump/phone/Docker/collector or
inference-service changes. Root retains exclusive Windows input authorization.

## Compatible170 migration in progress (2026-10-23)

GoalACTIVE. Server50816/session88963 now runs current-restoration-fever-
compatible-progression/170groups/stamp1634693/recruit049, sourceccd9258.
Oldserver40988/session58280 intentionallystopped aftersafeVillage/clientclose.
Nativeclient2922/same+15APK freshboot is downloadingoriginalresources; no
battle/helper. Do NOTrestart justfor aslowdownload; inspect exactlivehandle
and local/native-restoration170-20261023-server.log. RootownsWindowsinput.

All140nonresourcepolicies retained, all14priorcompiledrefs EXACT;8neutral/
unownedrefsadded (22total). ThreefakeaccountHTTP andprivatecopyofall3live
savedgamesexactundernewconstructor; originalsaveunchangedbycopycheck.
Rootbuild/compiledencryptedHTTP+9profiles PASS, independentreviewclear.
Preactivationprivatebackup: local/private/native-20261023-20261023T001531493/
pre-restoration170-125800.json. Actualpersisted3gamesremainexactduringdownload.

Nativeboot/Guildread-onlyexploration next; no E7gatebypass, Guildfee/provider,
membershipgrant or Miragefloor/provider policy enabled. Original33pins verified.
NoAPKpatch/build/install/release; nooriginal/DD/phone/Docker/Collector changes.

## Fast Bright observer and broader fever dependency candidate (2026-10-23)

GoalACTIVE. Runtimeunchanged: client23967/server40988/session58280,
current-e6-fever-compatible-progression/140groups/stamp1634691/same+15APK.
FreshsafeE6map/noactivebattle/helper. All3gamesEXACT to pre-bright-held backup.

Newclosedpairedselection works with --episode-badge --frame aswellasfullskills;
C004default/touchhelpers unchanged. RootnativeFastBrightqualified C049/1000018,
HP1696.800049/SP6.219475/concreteowner+friendlyRage.506reads/1.679391s versus
priorallactor3416reads/9.969624s. SourcealreadyFRONT; supportskillrefusesfront.
Resume+normalKarldrag movedKarltoleftbench, Brightstayedfront; noexchangeclaim.
Nohealcontactsent,24promptattacksthen nativeLOSS/thirdoption→safeE6map/nocrash.
Capturedignored local/verification/bright-fast-held-before-20261023.txt.

Server699c862 adds INACTIVE current-restoration-fever170/stamp1634692:
exact169E7/Guild/Mirage/materialunion plusoriginalCFE_PUB/33provenancepins.
Existingprofiles/settings/references preserved; currentlivecompatiblepolicy
is NOT replaced by thisolder169policy union. Do not activate without explicit
compatibility review of currentownedmaterialranks/skills/progression.
Purecreate-only helper+corruption/freshness tests and actualcompiledHTTP PASS;
root explicit build+newscript alsoPASS. E10candidatewouldlack namedM034/35/36
originalpacks in allowedprimaryinputs; addingcutinsonlycannotclaimcomplete.
NoAPKpatch/build/install/release, original/DD/phone/Docker/Collector untouched.

## Native original fever restoration check (2026-10-23)

Goal ACTIVE, safe E6 map/Story04 uncleared, client23967/server40988/session58280,
140groups/stamp1634691/current-e6-fever-compatible-progression, same+15APK.
Root READ-ONLY --episode-fever --frame qualified both CFE4/CFE3_B as exact
CSRUIImageNode/concrete emplace owners under expected RUNNER_ROOT, cached
rank0/phase7; snapshot2.98s, observerterminal. No nativegetter/inputauthority.
A full108-tap ordinary battle with visible FEVER then nativeLOSS returned
through third option to E6map without crash. Exactrank2 transition NOTcaptured;
keepcandidate/unprovedcompletefix, no further blindnullguard. All3gamesEXACT
across trials/resourceboot/regression; entire state differs only outsidegames.

Episode Nene/Captain/Mowgli/Bright/fixedKarl order survived fresh app boot and
appeared in prep. No Brighthealclaimed. Both earliertrial outcomes/recovered
CFE4fault and the originalassetrestoration are documented. Newfeverobserver
hostcompile/pureownership/mode and existinghealer tests passed. JDWP8701now
boundto23967. No helper/battle active. Server focusedbuild/HTTP+9-profile tests
PASS; no Docker/original/DD/phone changes; no APKreleaseowed.

## Active original fever resource candidate (2026-10-23)

Supersedes runtime details immediately below. Server listener40988/session58280
now serves current-e6-fever-compatible-progression:140 groups/stamp1634691,
exact139-compatible baseline plus original pinned CFE_PUB.jet. Latestbuilt
Bibi serial0 code now loaded. Sameexplicit recruit049 and state file. Existing
profiles preserved; older E7/E8/E9 candidates require new dependency/stamp
review before activation. Transport/build/9-profile tests PASS; independent
reviewclear. Native downloaded140uniquegroups including CFE_PUB206 and reached
Village23967/AP58/BP10/132stars. All3savedgames remain EXACT to pretrial.

Current UI safe E6 map after fresh catalogue entry, no battle/helper. Native
fever-node/level2 transition verification PENDING; boot is not crash-fix proof.
Root has exclusive input; agent preparing bounded READ-ONLY fever UI observer.
No APK/native patch/rebuild/install or release; originals/DD/Docker untouched.
See Server docs/fever-original-resource-restoration-2026-10-23.md and
Instrumented docs/fever-cfe4-crash-source-2026-10-23.md.

## Current continuation: restored UI, Bright trials and fever crash (2026-10-23)

The user restored BlueStacks; exclusive input resumed. Older UI-held notes
below are historical. Goal ACTIVE. Safe Village freshly verified after app
relaunch, client 23461/same +15 APK, server listener 46444/session 66496,
loaded revision 9882693/current-e6-materials-compatible-progression with
recruit049, 139 groups/stamp 1634683. Bibi serial0 source/build is newer and
NOT hotloaded. E9 205-group profile remains inactive. No APK rebuild/release.

Two native CB0602 attempts: first native LOSS, second native SIGSEGV after
friendly bodies disappeared. No Bright heal or E6S04 clear claimed. Read-only
observer qualified living C049/1000018/HP1720 and friendly Rage group at
SP2.916827 (trial1), SP4.287144 (trial2). Front support skill explicitly
refused by original ornithopter-only toast. Bench contacts lacked attributable
cut-in/debit/heal proof. Moving hearts and input latency remain a constraint.

Episode editor removal leaves holes; reselect fills earliest hole. Back
returned correct party to prep but NO SetDeck/server save mutation. Latest
session trial order Nene/Captain/Mowgli/Bright/fixed Karl; ordinary type1
remains Mowgli/Nene/Captain/Bright/0, Arena4/5 retain Tyltyl. Episode editor
party persistence across reboot is unproved. Do not grant fixed Karl ownership.

Crash ARM-PC0x7782b1 CMUpdatable::SetVisible, LR0x9c298b
CSRGameBase::SetFeverLV, r0=0/fault0x271. Source trace identifies null CFE4
image lookup; lifetime/resource root cause pending. Do not blame heal graph.
No further battle until crash path understood. All three games exact across
both attempts AND relaunch; preboot entire state file byte-exact. AP58/BP10,
132 stars, no battle/helper. JDWP8701 is STALE to dead7068; rebind to fresh PID.
See Instrumented docs/bright-e6-native-trials-2026-10-23.md for evidence.
Original/DataDump/phone/Docker/Collector/inference unchanged.

## Latest source continuation: E9 ready, Bibi display bound, UI unavailable (2026-10-23)

Goal ACTIVE. UIHELD after two failed Windowsactivation attempts includingfresh
reselection; userrestorequestionpending. No new nativeinput/Episodebattle.
Client7068/listener46444 remainLIVE; whole private save EXACT topretrial copy.
Do NOTrestart processes merelybecause capturefailed. Freshwindowobservation
required afterrestoration; prior exclusiveauthorizationremains valid.

LIVE CODE remains Bright-validated9882693. Source/build NOWnewerBibi040active
serial0 is NOT hotloaded; no liveprofile/save changes. NewBibi bindingmatches
exact040|1|1 SUB_SERIAL0/rawFORMULAR andwholeSTAT70active; other2..5serial1,
Bright0/40icons/numericgraphs unchanged. Nativepopup uses separate1-rowdisplay
list/rawbase-400, not normalizedcombat-4/mainstat33companion. Types3/5semantic
mismatches remain. See bibi-skill-display-binding/material-native-bibi-preflight
docs. NativeBibi acquisition/rendering/activation STILLpending.

InactiveE9 current-e9.json prepared183->205 exactorderedgroups, stamp1634690.
22neworiginals20,045,894bytes/68totalprovenancepins; N006_BG isINSIDEN006.jet,
no separateBGpack.7stories/CB0901+CB0902/9entry-winXMLs fullyreachable, stage99
alreadyselected. Actualbootstrap24->29refs, prior24EXACT,5newneutral/unowned.
No activation/grants/statretune; E6S04stilluncleared; E7/E8/E9nativepending.

Build/full230runtimeprograms/all9profiles/compiledBibi projection+HTTP PASS,
independentreviews clear. HistoricalE8/E9publicationfixtures injectfixedpeers,
separatelytestfreshdefaultall-peeradvancement; oldprofilesbyteunchanged.
InstrumentedhostBrightobservercompiled+CLI/Marker tests PASS; nativepending.
No Docker/Collector/inference/APKbuild/install/release or original/DDchanges.

## Current UI constraint and Bright observer preparation (2026-10-23)

Goal ACTIVE; UIINPUTS HELD because Windowscontrol returned failed-to-activate
capturedwindow TWICE, including freshapp/window reselection. Capture showed
desktop/wallpaper ratherthan game. Humanrestorequestionpending; thisisNOTa
newpermission request or proofclientstopped. Sourceworkcontinues. Reobserve
freshactualBlueStackswindowafteruserrestore before anygameinput.
Read-onlyPIDcheck: client7068 STILLrunning; listener46444 STILLserving8080.
All3savedgames EXACT topre-bright-e6-trial.json; NO newEpisodebattle started.
Do notrestartclient/server merelybecause windowcapture failed.

Host-only Brightqualification addedinInstrumented/tools/InspectNativeInput.java:
--episode-skills --frame --heal-source-ref=C049 --heal-source-serial=1000018.
ExistingC004/default/badge/touchguards unchanged. Hostcompile+pureCLItests and
existingMarker/CDN tests PASS, independentreviewclear. Nativeprobe/heal still
PENDING. Doesnotauthorizeinput. No APKbuild/release or livepatch.

## Latest continuation: Bright paid/native progression and skill display (2026-10-23)

Goal ACTIVE. Current listener46444/session66496, instrumentedclient7068/+15APK.
Profile current-e6-materials-compatible-progression, explicit recruit049,
139groups/stamp1634683 unchanged. SafeVillage/no ordinary/Search/Arena battle
or helper. ExclusiveBlueStackscontrol remainsresumed. JDWP8701 oldforward is
stale after clientrestarts; explicitlyrebind before a new read-only observer.

Newmaterial-only cataloguebirthmode projects EXACT8materialIDs; originalfirst6
references/current001/002rank1 savedowners preserved. Globalbirthmode still
rejects oldMowgli1; neverforcepromote. Full230-programnpmtest/build/compiled
newtest/resourcepreflight/reviewPASS, actual3gameprivateCOPY+liveidle reload
wholebytesEXACT. No oldprofile/sourceasset/DataDump/APK edits.

OneNATIVEpaid30greenManda draw got049Bright1000018/rank3/EXP0/lock1, skills
[1,1,1,0,0], roster10->11/cardbook049rank3/allocator1000019. Green239640,
paid240000. OriginalRecruitedbody/name/LittleMatchBoy/SupportFire/3stars verified.
Automatic4staroffer preview Lv1->Lv1/7367->7896 appeared, CLOSED/no purchase.
Partialmode doesNOTenablequickticket settlement; originalIAP stillunknown.

Original40AT->S2->I2 skillicons nowbound LOCAL for8 opt-in Hunters; native
Brighticons1/2/3 render,4/5locked. Brightskill1 soleeffect serial1->0 joins
EXACTSKILL_REF049|1|1 SUB_SERIAL0; nativepopup nowcalculates756 vsraw[value].
NOcoefficient/cost/timing/value_calc/effect_desc changes, other7serials intact.
NativeBrightHP1720/ATK829/DEF756/power7367. Missing3/4/5 effects STILLempty.
Finalfull230-programnpmtest+build andcompiledprojection/resource/HTTP/
paidprogression/compatibility PASS,
independentreviewclear. Formula display isNOT actualheal delivery/tick proof.

NativeordinaryBuildTeam HOMEdiscarded edits/noSetDeck. Prep-supportportrait->
BuildTeam->selectBright->TOPLEFTBACK sendsSetDeck200/saves. Currenttype1
[1000002,1000004,1000001,1000018,0]; Arena4/5retainTyltyl1000005. C004-specific
healobservers CANNOTqualifyBright1000018/C049; restoreTyltylviaBack/save or
prepareproperBrightownerreader before E6trial. No healDOWNsentthisturn.

NativeSnowfield9WIN/12prompttaps/BrightreservebodyHP1720/Victory/Next verified.
Snowfield27/30,total132stars,n09[0,2]->[0,1,2],AP58/BP10,capsules65.
BrightEXP10;001EXP630/002EXP530/003EXP530;004EXP1120unchanged. Gold13700,
teamEXP1500/honor30 unchanged; other2games EXACT. E6S04stilluncleared.
See docs/bright-native-acquisition-2026-10-23.md for ignored evidence/backups.
No Docker/Collector/inference use or instrumentedAPKbuild/release owed.

## Latest continuation: ordinary same-Hunter rule enforced (2026-10-23)

Goal ACTIVE; same+15APK, exclusive BlueStacks control resumed, safe lowerVillage,
no ordinary/Search/Arena battle/helper. CURRENT listener45504/session3003 on
current-e6-materials139/stamp1634683. Whole private save bytes EXACT across
idle source reload; prior listener62012 intentionally stopped.131stars unchanged.

NativeBuildTeam REFUSED secondownedNene1000017 beside1000004 with exact same-
character toast. Captainrestored; all3complete games EXACT topretest. SetDeck
type1 now rejects distinctinst IDs sharingexactref_id before batch mutation/
clock refresh/persist. Otherdeck/legacyload behavior unchanged; no guessed
awakened/costume-family rule. NewtestrealpaidduplicateNeneproductionIDs, whole
batch/bytes/nestedrefs/idempotence/validdistinctrefs/restart. Full229-program
npmtest/build+compilednewtest PASS; independentreviewclear. Existingprofile
testfixtureupdated to paid distinctNene while retaining5thslot/privacychecks.

See docs/e6-earned-strategy-2026-10-23.md: duplicateNene strategy DISPROVED,
all originalNeneSTAT donors lackpassive3/5, no numericDEFvalue inferred.
Mowgli skill1 hasexistingLOCALfixturegrowth and may support earnedpaidupgrade;
othercurrentactivecoefficients zerogrowth. No fee/grant/training spent here.
Original20starter skill names stillmissingidentityjoin: native rawnamefield
closed but no publictablemapping; docs/starter-skill-name-boundary-2026-10-23.md.
No inventedtitles. No APKbuild/release/Docker/Collector/inference/DataDumpchange.
E6S04 remainsuncleared; inactiveE7/E8 preserved. Further material-Hunter native
recruitment/skill validation and original progression evidence remain useful.

## Latest continuation: native Gym/leader and missing-data closure (2026-10-23)

Goal ACTIVE; exclusive BlueStacks control remains resumed. Safe lowerVillage,
no ordinary/Search/Arena attempt. Same listener62012/139/stamp1634683/+15.
Native Gym intro/HunterList10/100, Nene detail, SetLeader confirmation/crown/
listmarker verified. SelectedNene1000004 then restoredCaptain1000001 natively;
ALL3complete saved games EXACT to immediatepretest. Native formation removal/
re-add also restoredexactordereddeck. No gold/card/skill/gear spend.
NeneSkill3 empty effect/display and zero upgradegrowth observed; no fabricated
passive value. CaptainEquipment gates at4stars in native UI. See appended
docs/native-validation-2026-10-23.md and owned-leader transaction note.

Current read-only native item cache POSITIVELY containsVIP1->ICON_VE/count22,
RP1->IT_CO/DUMMYmissing; qualifiedowner/no nativegetters/observerterminal0.
Blankrewardthumbnail is NOT missingmetadata; mesh/residency/scale stillunknown.
See docs/vip-thumbnail-native-boundary-2026-10-23.md. No guessed rankart alias.
OriginalCoherentNene rows47/63/77 ALL lackskill3/5; symbolicDEFformula alone
cannot supplymissingmagnitude. NativeordinaryduplicateNene strategy REFUSED: same character cannot be in a
team. Captainrestored/all3savedgamesexact; no battle. See nativevalidation.
No APK build/release or Docker/Collector/inference change.

## Latest continuation: native campaign and rankings verified (2026-10-23)

Goal ACTIVE. Human explicitly RESUMED exclusive BlueStacks control; earlier
Escape/input hold superseded. Safe Snowfield map, NO active battle.
Current local listener62012/current-e6-materials/139groups/stamp1634683/+15APK.
Native n_01_10 WIN after prompt12 ordinary taps; Next→Snowfield26/30.
Persisted130→131 totalstars, stage10[0,2]→[0,1,2], AP60→59, capsule63→64,
four participants+10EXP each. Gold/teamEXP/BP/honor unchanged; other2games exact.
Native Overall/Friend rank1/30 and own profile4portraits/power26243 verified.
Native day8claim+100gold/+20VIPEXP verified; VIPthumbnail remains unresolved.
Profile2070 date source-closed to epoch0+original format, not fixed/guessed.

Campaign Start/Complete now persist detached game+quest before publishing live
state; write/rename failure tests prove rollback and retry. Full228-program
npm test/build PASS. See docs/campaign-atomic-persistence-2026-10-23.md and
docs/native-validation-2026-10-23.md for evidence and private backup locations.

Inactive current-e8 profile prepared:169→183 exactgroups/14originalpacks,
46provenancepins/24materialrefs. All8profileprograms PASS. NOT activated.
E6S04/CB0602 still uncleared; earned gates remain. E8 CERUM02 reward unknown.
See docs/e8-readiness-2026-10-23.md. No APK build/release owed; no Docker,
Collector, inference, original or DataDump change. Only Server writes.
Continue more native systems and original-provider recovery; revival not done.

## Latest continuation: supplied complete Gem polishing (2026-10-23)

Previous checkpoint9cbe534 verified the newer DataDump17 publication and found
method-only changes, no balance retune. Goal ACTIVE (goal tool rechecked).
Only Server source/docs/tests changed. No live profile/private save/device/APK/
original asset/Docker/Collector/inference change. Input hold persists. Updated
Docker retention rule: if Docker work resumes retain about3–4 distinct family
versions, inspect references first, preserve cache/exports/data/volumes; no
Docker build/cleanup was performed here. No APK rebuild/release owed.

/gem/LevelUp now supports OPTIONAL BLUSTONE_GEM_POLISH_MODE=
local-supplied-sequence with BLUSTONE_GEM_POLISH_POLICY_JSON. Default disabled.
Explicit outerclassification local-supplied-sequence and owners{PVID:[{inst_id,
steps:[{before:FULLGEM,after:FULLGEM}]}]} required. No outcome, growth, substat or
probability is generated. Original RNG/main/sub growth/compensation/batch/economy
laws remain UNKNOWN; ANVILHEATED display is NOT a backend probability table.
Every complete Gem includes raw ability/abilities/main/sub/failed counter.
Current owner/instance/ref/rank/placement/fullstate bound, original reference/
next-level gold2 quote prerequisite, JSON/accessor/dense/finite native float32
checks. Exact complete before/after states, not copied current stats+newlevel.

LOCAL supported transition law: beforelevel1..14; failures retain level and
increment count, success adds1level/resets count, final15 allowed. LOCALmaxtries
1..100; affordability uses checked effective current quote*max; charge per
actual try and stop at first supplied success. Missing/stale sequence or no
funds refuses ENTIRE work, no partial attempts or rollover. Active mounted
ordinary/Search/Arena actors refuse; existing Mirage/dispatch route guards
apply. Guild TYPE2 selected from current aggregate/INFO references and native
float32 fee arithmetic; no-affiliation/null/presentzero remain distinct.

Complete positive receipt: achievement:null,user:{gold:{cur:SIGNED32},item:[]},
positive actualtries, ONEcomplete owned Gem. Exact fulluint64 ID emitted numeric
via Gem wire codec (including18446744073709551615), not rounded strtod string.
No stock/Gem/Manda/AP/EXP grant, deletion or guessed item consumption. Both
accepted failures and batched prior failures→success are valid result1 work.

Schema16 top-level gemPolishJournals captures normalized reference/price hash,
complete per-owner plans and cursor arrays, while retaining all earlier optional
cohorts. Old headers reject journals. Captured policy/ref/quote changes refuse;
current owned ability/level/result must agree with completed cursor. Legitimate
later mounting/sale preserves journal, though changed placement can stale a
future exactbound step. Disabled mode keeps data/history and requires supplied
reference/price dependencies. Cursor and wallet/Gem commit atomically; real
write/rename failure restores exact live references/fields and prior file.

No native operation nonce: another funded identical request is NEW work, not
an idempotent receipt. After response loss reconcile absolute Gem inventory and
gold before another call; exhausted sequence never replays or recharges old
work. No transport exactly-once or native animation/scene validation claimed.
See docs/gem-supplied-polish-2026-10-23.md and prior native callback/producer notes.

Validation: build + npm run test:gem-polish PASS; full227-program npm test PASS.
State: failures/batches/checked budget/signed limits/native float32/getter
refusal, maximumfull64 wire, stale/corrupt policy/history, modeoff/sale,
mountedbusy and atomic write/rename. EncryptedHTTP: exactIDs/authoritative
main+sub results/tries/gold, replacement app+persisted client keys and peer/save
preservation. Cohort: real Mirage schema14 current+archived paid first aid and
abandon→actual configured fishing15→Gem16; Guild aggregate fee5/7 vsraw10/15,
missingbenefit refusal, unrelated saves/restart/modeoff/allolderstate retention.
Independent review clear after fixing float32overflow/accessor pre-coercion.
No new original Gem acquisition or default/live feature activation.

Guild/GvG re-audit did NOT justify new mutations: AutoRegister still lacks full
season/GetInst owner; fuel callbacks update request/UI, not a proven AP payout
or donor claim/expiry/cooldown law. Do not fill those gaps from constructor5/12
or a contribution animation. Future work remains original provider recovery,
more game systems and separately authorized native validation; revival not done.

## Latest continuation: DataDump2026-10-17 artifact audit (2026-10-23)

Previous checkpoint66387ff supplied paid material progression/launcher selection.
Goal ACTIVE. Source Server clean at continuation start; DataDump HEAD6d2c3cc.
GitHub latest release2026-10-17 is newer than previous14. Downloaded five public
assets ONLY into ignored Server/local/datadump-release-2026-10-17-audit; rawSHA/
sizes match GitHub asset digests, downloaded SUMS and manifest. Local CRLF release
copies are different byte products; don't compare their raw hashes blindly.
Published source consolidation changed after media migration; read-only git show
5956fae recovers exact frozen manifest pin. No DataDump/original/private writes.

All eight normalized datasets, three other derived tables and numeric/tier/
class/confidence values unchanged. Fourteen hero rows change ONLY method notes;
three curated evidence tables added. No gameplay stat/skill/economy retune follows.
See docs/datadump-2026-10-17-use-audit.md. Updated Docker retention instructions
acknowledged; Docker/Collector/inference remain untouched. Native input hold
persists. Parallel supplied-Gem transition implementation is the next checkpoint.

## Latest continuation: real paid material-Hunter progression proof (2026-10-17)

Previous checkpoint79e420c restored actual-owned local global ranking pages.
Goal ACTIVE. No live/default profile/private save/device/APK/original assets/
Docker/Collector/inference changed. Input hold persists. Server/Instrumented
writes only; DataDump read only. No client rebuild/release owed.

No new gacha pool was needed: existing gachaPremium accepts a published non-main
BLUSTONE_RECRUIT_CARD selection with actual fee/capacity/allocator/book ownership.
The launcher used env={processenv,...profile.env}, so its saved004 overrode an
inherited target. New explicit --recruit-card overrides that profile default.
It validates canonical three-digit/non-main syntax; absent well-formed IDs still
refuse at the server reference gate without grants. Merely launching/selecting
a target grants nothing. Coupon/rate/featured-pool laws remain unrecovered.

New INACTIVE current-e6-materials-progression profile combines existing indexed
Episode skill projection,2019 material-stat projection and COMMUNITY birth-grade
projection. Same139 original package order/bytes/stamp1634683 as skills baseline;
only material-stat/min-rank flags added. Existing selected-target/default004 and
pricing stay unchanged. No new original balance/distribution claim. Do not
apply blindly to old live rank1 Mowgli saves: existing constructor rejects
incompatible ownership BEFORE overwriting; no automatic promotion/erase/migration.
Use separate compatible disposable state for experiments. Isolated host recipe
is in docs/material-hunter-acquisition-workflow-2026-10-17.md.

New compiled encrypted tests/material-hunter-progression-http.ts creates fresh
production ServerState accounts with existing LOCAL300k startup wallets, NOT
seeded material owners, trace stock, Manda top-ups or forged clear history.
Actual paid single handler recruits ALL8: Captain009rank1/Vincent010rank4/
Karl012rank3/Denali013rank2/Lapis017rank1/Bear036rank3/Bibi040rank3/Bright049rank3.
Exact30 free-first Manda each/240 total, eight unique allocations, native single
card object/reward metadata, locks/five skill keys/book entries verified.

Each actual owned Hunter trains skill1→2 using existing fees, becomes leader
and CASE1 party, and gains local mission EXP only when snapshotted participant.
The test submits a protocol-reported win; it does NOT measure native combat.
Prior nonparticipants, original starters/peer/Episode progress preserved.
Constructor restoration plus closing/replacing HTTP app on a new ephemeral port
reuses original secure client/token and verifies absolute inventory/save-byte
identity. This is app/transport restoration in SAMEOSprocess, not OS restart.
Unknown999 gives no card/charge/save. Malformed/main CLI invocations exit before
state-file creation; positive launcherPROCESS execution still unverified (option
precedence reviewed, actualpaidapp paths tested). No native battle/HP/Rage/cutin/
portrait/training-pixel proof. Old live save never loaded or edited for this test.

Build/compiled progression HTTP PASS; full224-program runtime regression PASS.
Global focused pure/state/compiledHTTP + independent compiled-process verifier
and process restart PASS. Independent acquisition/global reviews clear. README,
profile, launcher and durable docs updated. DataDump GitHub releases API verified
latest2026-10-14 published2026-10-14T17:21:51Z, matching local released evidence;
no newer release fetched or inferred. Full revival remains incomplete. Next:
more original system/provider recovery and separately authorized native validation.

## Latest continuation: actual-owned global Fight Club pages (2026-10-17)

Previous checkpoint6980524 added eight indexed material skill graphs; f35813e
made Search saves atomic. Goal ACTIVE. Server only; DataDump read only. No live
profile/private save/device/APK/original asset/Docker/Collector/inference changes.
Input hold persists. No native battle or APK rebuild/release owed.

/arena/GetGlobalRankList now publishes ret_data{season_no:1,list:[Defender]}
from actual loaded same-realm local participants and their explicit owned
DEFENSE5 parties. Original RequestWorldRank auth5+U32page/page_scale and shared
ParseDefender complete grammar were already recovered; later owned-friendly
projection supplied the missing DTO. Fixed fake Arena rival/unentered peers/
cross-realm accounts never become world-ranking rows. Existing local ratingDESC/
PVIDASC order, sequential ranks and season1 are LOCAL, not original world rules.

Mutual block visibility precedes paging but keeps established rank gaps/self.
Canonical page1..U32 and LOCALscale1..100; BigInt offsets prevent wrap. Empty
out-of-range pages are valid. Every selected row requires complete actual
saved defense/card/equipment/Gem projection; one bad row refuses whole page.
No deck creation/copying, enrollment, energy regeneration, fees, identity or
rank mutation, or file write occurs. Mounted Gem mirror target links preserved;
private card/account fields omitted. Read fields use loaded maps, not gameFor.

Generic ownedDefenseRival now accepts exact positive SAFE numeric full64 PVID,
including4294967297, instead of unnecessarily narrowing global IDs toU32.
Existing friendlyBattleRival wrapper still checks its original supported U32
request boundary. No unsafe-number aliases/full-U64-string account support.
Native ParseWorldRanking stores independent row BATTLE_ENEMY objects; identical
transient aliases are row-local. Bounded row-click handler opens MyInfo/UserInfo,
not BattleStart/fees/actors. Thus no actual-peer ranked combat was invented.
Any future combined actor map must remap coherently; don't reuse row aliases.

New pure/state/compiled encrypted HTTP tests PASS, including actual accepted
local Arena ratings, registered owned defense5, native full DTO parents, Gems,
ties/pages/mutual blocks/cross-realm/private omission, wide IDs, stale energy,
whole-page refusal and exact nested references/file preservation. Original
client sessions survive replacement HTTP app from persisted file. Independent
compiled PROCESS verifier now checks complete global pages and equality after
process restart: node scripts/verify-independent.mjs --fixture
--exercise-arena-ranks PASS. Missing-page legacy probe still correctly2001.
Build/focused global command PASS; full224-program runtime regression PASS.
Independent review clear. Native rendered leaderboard/profile remains PENDING.
See docs/arena-global-rankings-2026-10-17.md; original parser note qualified and
OpenAPI updated. Parallel material paid-progression proof is next checkpoint.

## Latest continuation: eight indexed material-Hunter skill graphs (2026-10-17)

Previous checkpointf35813e made Search persistence atomic; before that098622c
added configured fishing. Goal ACTIVE. Server-only implementation/docs/tests;
no live profile/private save/device/APK/original asset/Docker/Collector/inference
change. Device input hold persists. DataDump read only. No APK release owed.

Optional BLUSTONE_MATERIAL_SKILL_PROFILE=episode-indexed-projection requires
BLUSTONE_CARD_REFERENCE_PROFILE=materials. Default neutral output unchanged.
New src/material-skill-projection.ts adopts exact original indexed Episode
skill graphs as explicit LOCAL ordinary policy, not recovered ordinary balance:
009→13/EVCB0201_009;010→130/CB0302_010_1;012→143/CB0601_012_1;
013→4/EVCB0201_013;017→150/CB0401_017_1;036→68/CB0601_036_1;
040→70/EVCB0301_040;049→93/CB0202_049_1. Every active cost agrees with
independently pinned ordinary SKILL_REF text. Both source files SHA-pinned;
identity/base art/role/element and entire embedded/source graph checked.

CRITICAL variant/scope distinctions: Karl143 is cooldown5000/type4base1.0,
not duplicate144 cooldown6000/base1.2. Bear68 supplies crit50 and rank4 selfheal;
Bibi70 matches ordinary cost3 while69/115 cost4 do not. Bright93 uses sourceDEF
rather than73 destinationmaxHP and omits crit, wrapped explicit LOCAL0.
Denali4 retains encounter team-maxHP/timed healing; ordinary text's DEF-based
formula is NOT recovered or substituted. Do not merge stronger alternatives,
rescale effects or change cost to fit a preferred graph. Locke/Dino/etc. remain
outside this eight-ref policy even when broader material packages are selected.

Exact type/target_rank/selector/effect order/floating coefficients/raw duration
and interval preserved. All five native slots retained; missing source slots
empty. Sequential serials, up_number0/duration_up0, empty formula/description/
presentation bindings and absent metadata0 are LOCAL wire wrappers. No original
ordinary growth/probability/magnitudes claim. Existing first-six refs and all
reference stats/base/equipment/dialogue/owned ranks/levels/skill keys0 untouched.
Publishing references grants no Hunter and expands no gacha/trace eligibility.

Positive source-only presentation closure: native parser strict-string copies
cut_in_id/icon_id but has no nonempty gate in inspected function. Battle skill
HUD uses actual role/attribute/cost through CSRGameUIIconSkill.SetData and
original generic role sprites; prologue uses actorRef/ResID/ResPrefix. These
closed battle paths do not require guessed per-skill icon/cut bindings. Detail/
training icons and actual material-Hunter combat/portrait/resource readiness
remain UNVERIFIED. Exact sources/addresses in
 docs/material-skill-indexed-projection-2026-10-17.md.

INACTIVE config/profiles/current-e6-materials-skills.json adds only new skill
flag to current-e6-materials: same139 package order/bytes/stamp1634683, existing
starter skills/stat/recruitment/persistence unchanged. No live/default selection
or broader169 activation. Character-material helper now calls its supplied
skillSlots policy explicitly, rather than naming it always-neutral.

Verification: build PASS; complete npm test220-program run PASS. Final
npm run test:material-skills (build + parity unit + compiled encrypted HTTP)
PASS. Unit checks exact source graphs/costs/rank/order/wrappers, corrupt-source
refusal, default/first-six preservation, caller-copy safety and unknown/profile
guards. HTTP restores a neutral-profile prior save with all8 AUTHORED disposable
material owners and progressed starter data, proves14 refs/eight skill changes,
full owned key/rank/level/peer preservation and complete post-auth read/save-byte
identity across targeted inventory/reference reads and restart. No native input.
Independent implementation/source review clear. README/OpenAPI/.env document flag.

Release14 recheck: normalized565 skill/113 hero estimate tables unchanged from
10-11.2; new3626-image lane is evidence, not a new original table. Fishing names/
quoted historical prices newly retained with source hashes in
 docs/fishing-release14-display-boundary-2026-10-17.md, but no original wire-ID,
metadata/pool/tuning join. No price/grade table or fish grant inferred. Next:
more original numeric/provider recovery, material acquisition/ordinary mechanics,
and separately authorized native validation. Full revival remains incomplete.

## Latest continuation: atomic Missing Hunter Search saves (2026-10-17)

Previous checkpoint098622c added configured fishing casts. Goal ACTIVE. No live
profile/private save/device/APK/original asset/Docker/Collector/inference change;
device input hold persists. Server/Instrumented writes only; DataDump read only.

Search previously mutated live capsule/helper/log/trace/Manda state before its
persist callback; failed write/rename left memory diverging from the save.
searchAction now plans on a detached game, marks whether persistence is needed,
stages that complete candidate for the synchronous writer, restores the account
map in finally and publishes only AFTER durable success. Existing capsule/trace/
array identities are preserved on success. Failed persistence leaves all live
nested values/references, prior file and other account data untouched. Idle
reads/refusals/acknowledged replays do not write. No economy or native DTO change.

New tests/search-atomic-state.ts proves write AND rename failure for Begin/End
(new and existing trace)/Retry/Reset and guided-waiver Begin/End; genuine local
campaign-earned capsules, log/waiver/helper/allocator/Manda/refusal/replay and
successful restart. Source and compiled focused test plus existing Search
battle/repeat/guided-recruitment tests PASS; build PASS. Documentation:
docs/search-atomic-persistence-2026-10-17.md. Parallel indexed material skill
reference work is the next checkpoint; no live activation or native combat claim.

## Latest continuation: persisted configured fishing catches (2026-10-17)

Previous checkpoint3a8a2b6 prepared the inactive169-group restoration profile.
Goal ACTIVE. Only Server code/docs/tests changed. No live profile/private save/
device/APK/original asset/Docker/Collector/inference change. Device input hold
persists; no new battle. DataDump read only. No APK rebuild/release owed.

Optional BLUSTONE_FISHING_CAST_MODE=local-configured plus complete
BLUSTONE_FISHING_CAST_POLICY_JSON now implements the missing full persisted
Begin → End win/loss → keep/automatic sale → records/standalone sale producer.
Default disabled; fixture tests are not startup profiles. Original fish IDs,
RNG/grade/length distribution, minigame tuning, bait costs/debit timing and
original grade-to-general-stack mapping remain UNKNOWN. All supplied tuning,
context/outcome cycles and economics are explicitly LOCAL authored laws.

Fresh immutable ELF closure proves exact no-catch sentinel empty STRING,
not0/-1/omitted. ParseEnd compares initialized BSS NULL_STR and skips BOTH
AddInven/UpdateRecord for empty. GetRecord bare rows fish_id/grade/length use
signed32; actual catch changes both record fields only when strictly longer.
Both GetRecord and GetInven INSERT MISSING keys; existing cached rows never
replace. docs/fishing-no-catch-record-native-2026-10-17.md pins GOT/initializer/
array/sentinel/achievement:null proof; prior lifecycle doc supplies requests.

New src/fishing-casts.ts validates exact plain JSON, finite float32 tuning,
explicit place/distance/lure contexts, type17 fish metadata/lure membership,
positive signed32 lengths/grades1..3, and optional supplied sale prices. Bait
requires separately published metadata: currently historical LU003 offer can
supply it; LU001 identity alone is insufficient. No automatic bait/stock grant.
Begin binds unlocked actual bait by exact ID/qty, captures deterministic outcome
and positive owner-scoped log; no debit yet. Same pending context returns same
log/tuning without writes. Different/unknown contexts and unavailable bait refuse.

LOCAL stock law is new-stack-per-catch: each win earns exactly one allocated
general instance plus separate grade count and a captured dynamic grade binding.
Keep permits later existing local-bound sale using that earned bridge (explicit
empty external bindings map allows fresh owners). Auto-sale follows native
ParseEnd addition BEFORE optional ParseSell removal/absolute count replacement.
End-all bait debit applies to both win and loss as explicit LOCAL policy.
First loss preserves absent owned_fish, allocator and gold; only bait/journal
change. Generated stack qty must0..1 even when corrupt grade totals agree;
independent review caught this inflation gap and it is fixed/tested. Imported
base-bound stacks may hold more. No unbound positive fish ownership accepted.

Schema15 captures policy/reference hash/imported bindings/full bounded history
(10000 casts, no pruning). Silent retuning, malformed ownership/logs, stale
references and inconsistent grade/stack totals refuse before overwrite.
Current/archived Mirage first aid/re-entry and older cohorts coexist. Disabled
mode retains reads/earned data, requires fish reference dependencies, and
refuses cast mutations. Begin/End persistence failures restore original field
and journal references plus optional-key absence, including rename failure.

End sends only log_id/is_win; a pending owned log can settle exactly once.
LOCAL terminal10203 maps to source-backed native consume cleanup without
replaying additive success. Original server meaning is not claimed. With a
newer pending cast, old terminal result returns2001 so native does not clear
that newer consume marker. Unknown/invalid logs refuse2001. Lost-response
in-session fish-count/record cache repair remains UNSOLVED: insert-only reads
cannot replace stale entries. Cold native model reload is necessary; no native
end-to-end recovery or minigame/rendering validation claimed.

Validation: build PASS; npm test216-program dispatch PASS; newly added217th
cohort test PASS in source and compiled runs. Final npm run test:fishing-casts
(build + state + compiled encrypted HTTP + cohort) PASS. HTTP buys its bait via
real shop, captures pending cast, restores app/transport keys, catches/keeps/
sells, loses, checks records, repeat/stale results, peer isolation and modeoff.
Cohort test creates REAL Mirage re-entry and paid aid in current+archived runs,
then schema15 cast/restart/unrelated saves and both modes disabled, preserving
Mirage journals and older settings. OpenAPI/README/.env guide updated.
See docs/fishing-configured-casts-2026-10-17.md for exact policy/setup/limits.
Next meaningful work: recover original fish item/tuning tables or another
missing original system; native validation remains pending input reauthorization.

## Latest continuation: combined restoration profile and fishing producer (2026-10-17)

Previous checkpoint badc0f0 restored configured Mirage re-entry. Goal ACTIVE.
No live profile/private save/device/APK/original asset/Docker/Collector/inference
changes. Device input hold persists. Server/Instrumented writes only; DataDump
read only. No APK rebuild or release owed. This checkpoint is prepared locally.

New INACTIVE config/profiles/current-restoration.json combines the exact ordered
139-group current-e6-materials baseline with 17 E7, 11 materials18, GUILD and
MIRAGE originals: 169 groups, stamp1634688. Thirty additions total39,315,842
original bytes. resources/manifests/restoration-originals.json contains32 unique
pins including existing LEVELING/ST002 prerequisites. Every imported original
joins its hash/bytes/path provenance ledger; conflicting copies refuse.

scripts/profiles/prepare-restoration.mjs preserves materials/reference and stat/
skill flags. The older E7 profile lacks the materials reference flag, so do not
activate it as a substitute for this union. Partial/reordered unions, malformed
settings, missing/corrupt originals and overflow refuse. Already-combined inputs
also advance beyond every source stamp, preventing different lists sharing a
future E7/Guild/etc. stamp. Inspect-only does not write; repeat preparation is
idempotent and conflicting existing outputs are never overwritten.

Combined native GetCard wire catalogue has22 ordinary references: all14 prior
rows exact plus007/011/014/016/018/030/048/054. Added stat/skill rows remain
explicit neutral LOCAL fixtures (HP1000/ATK100/DEF50, empty effects); original
balance is UNKNOWN. Publishing references grants no Hunter. Starter inventory,
birth defaults, acquisition/drop/exchange definitions and owned cards unchanged.

Verification: build PASS; all SEVEN profile programs PASS. Compiled ephemeral
HTTP checks169 manifest rows and downloads all32 pinned PKGI containers, proving
outer MD5/size and exact table/offset/EOF/inner original bytes/SHA/MD5. Restoring
a disposable existing14-reference account under the union preserves all prior
rows, ownership and complete save bytes using targeted RefreshInven reads.
Ordinary inventory legitimately regenerates/repairs resource clocks; do not
change production semantics merely to force byte preservation in a test.
Runtime214-program suite was not rerun: production runtime source unchanged.
Independent review clear. docs/restoration-resource-profile-2026-10-17.md has
commands and limits. Native169 boot/RAM/cache/render/E7 combat UNVERIFIED;
historical bad_alloc makes host package checks insufficient native proof.

New docs/fishing-catch-lifecycle-native-2026-10-17.md closes Begin/catch/End:
Begin sends auth5+place_id+cast_dist+lure_id; success returns log_id and float
minigame tuning, not a fish. Wait persists that log via PutConsume. EndWithSell
reads SIGNED consume ID, log0 short-circuits locally, and sends ONLY auth5+
log_id+is_win (literal1 iff argument1). Client never chooses fish/grade/length.
Success clears consume before ParseEnd; errors10203/10204 also clear it, while
generic2001 retains it. ParseEnd produces fish_id/grade/length and updates
separate grade counts/records. Generic item deltas are independent stock;
consumed_inst_list removes general instances. Optional ret_data.sell follows
ParseEnd and can replace grade counts. Endpoint name alone does not prove an
automatic sale. Fish IDs/RNG/lengths/tuning/bait-debit phase and grade-to-general-
instance join remain UNKNOWN. No new catch grant/runtime fishing behavior.
Next useful server work: explicit optional configured fishing lifecycle grounded
in this producer contract, keeping all unknown tables labeled LOCAL.

## Latest continuation: Mirage re-entry, floor choices and native clock (2026-10-17)

Previous checkpointdee622b added optional first aid. This checkpoint supplies
configured multi-attempt/multi-floor Mirage with native offer/choice flow.
Goal ACTIVE. No live profile/private save/device/APK/original asset/Docker/
Collector/inference changes; input hold persists. Server/Instrumented writes
only, DataDump read only. No rebuild/release owed. Native scene validation
remains PENDING; encrypted host/API runs are not native combat evidence.

Original choice proof: ALL SIX detected reset1 GetInfo callers are behind
GetNextFloor. Active Retry shows Yes/No first; completed Retry requests floor
straight away. Different target opens RetryConfirm: first button accepts
(reset1,stay0), second keeps current floor for a NEW attempt (reset1,stay1);
Close sends no reset. Equal floor automatically sends stay1. Failure's scalar0
must never be promoted into a floor assignment. docs/mirage-reentry-choice-native-2026-10-17.md pins the complete caller chain.

CRITICAL clock discovery: original main popup OnRefresh unconditionally compares
begin_ltime+86400 with synchronized local seconds, hides Retry/counts down when
>=, and shows it only after current>deadline. No native midnight rounding.
Old actual-start wire value blocked same-day Retry/abandon. PRIVATE journal
begin remains actual start for quota/history/cohort auditing; detached WIRE
begin now projects eligibility: active/ready uses start-86401; inactive same-day
exhaustion uses configured midnight so+86400 is next boundary. Cached boundary
becomes ready at+1second due strict BGE; fresh boundary reads renew immediately.
Legacy active one-floor mode gets ready projection too so its existing local
abandon becomes reachable. Clock source and bounded other-consumer audit are
in docs/mirage-reentry-clock-native-2026-10-17.md. No native patch was needed.

Optional BLUSTONE_MIRAGE_REENTRY_JSON / mirageReentryPolicy raw keys EXACT:
payment:'free-local',daily_attempts1..100,day_offset_minutes-840..840,
on_unavailable:'abandon-local',floors:[ADDITIONAL complete MiragePolicy],
transitions:[{floor,cleared,failed}] completeknowncoverage. Initial basepolicy
separate; no recursive/duplicate/missing floor, unknown actor/assets or implicit
transition. Initial attempt counts1. Midnight/calendar and free payment are
LOCAL choices; original help confirms1/day but initial-count/timezone/payment/
floor-delta transactions remain unknown. Do not borrow shop3refreshes or the
unrelated UTC+9 water-bottle event into run rules. Image evidence pinned.

First valid GetInfo captures schema14 root mirageSeries alongside current
mirageRuns, all policies/history/day/usage/generation/highest/offer/last-choice.
Existing captured legacy attempts cannot silently gain a series. Changed base/
series config refuses before writes. Header14 requires both records/mandatory
arrays and all earlier cohorts remain accepted; older schemas reject series.
Globalbase config is compared with captured INITIAL policy even while current
floor differs. All floors' enemies/static resource/environment/hero data are
validated before capture and restoration, independently of current party HP.

GetNextFloor persists ONLY an exact current-run SHA256/day/generation offer;
no HP/money/attempt consumed. Reset consumes actual current choice, reenrolls
real current families/fullHP under captured LOCAL rank/EXP/ID policy, clears
party, archives old claim/paid-aid history, and updates quota/ownedHP/currentrun/
series atomically. Stay is a genuine same-floor attempt and consumes allowance.
Actual ownership is not archived/held by old generations. Historical rewards
and spent Manda remain; no refund/regrant. New attempt has its own first-aid
schedule. Highest completed floor persists globally through easier attempts.

Lost reset reply returns CURRENT cache for same consumed choice, no new heal/
quota/save and no HP rewind. Battle/claim/heal/day changes stale proposals;
refresh selection rather than overwrite later progress. Source has no nonce:
no complete anti-replay/battle authority claimed. Quota/destination-expiry/
10000archive supported-cap unavailability offers currentfloor abandon when
active or preserving inspection when inactive. No floor0/unknown substitute.
All-dead/expired cohorts remain escapable. Stay on an expired current floor
refuses without spending while another offered floor remains selectable.
Midnight renews availability, never wipes/heals ongoing run. Clock rollback
refuses. Old no-series configured NextFloor returns current floor only to reach
legacy abandon; no new allowance is retrofitted.

All214 regression programs, six resource suites, build and focused compiled
policy/state/HTTP proofs PASS. Actual separate P384/HMAC/AES HTTP traverses
3-stair floor1→6-stair floor21→Stayfresh21→quotaabandon; CURRENT lostreset repair
after HP8500 never heals/recharges; schema14/history/highest/keys/OTP/modeoff/
ordinary wallets/progress/peer isolation preserved. Source state tests cover
day rollover/offset/private-vs-wire clock, all3+6claims, paid-aid archive/no
refund, stale/deadline/cap choices, all-dead expiry exit, exact nestedref/file
rollback at capture/proposal/reset/inspect/abandon, header downgrades, old cohort
retention, immutable config and legacy behavior. An older first-aid HTTP test
now explicitly distinguishes projected clock from unchanged private start.
Independent final source review found no actionable issues. Complete documented
configuration example passes production parsers. No live/native claim.

Setup: docs/mirage-local-reentry-2026-10-17.md. Operator must explicitly select
Mirage profile/mode and full policies; all live settings remain unchanged.
NEXT broader revival: native scene validation only once human input hold lifted;
more original item/reward/character data and other missing game workflows.
Keep objective broad: configured Mirage replayability is progress, not goal
completion or recovered original balance/assignment/calendar/economy parity.

## Latest continuation: configured Mirage first aid (2026-10-17)

Previous checkpoint89856df restored configured one-floor lifecycle. This adds
optional priced first aid for real enrolled unconscious Hunters. Goal ACTIVE.
No live profile/private save/device/APK/original asset/Docker/Collector/inference
changes; input hold persists. Server/Instrumented writes only, DataDump read
only. No rebuild/release owed. Native Mirage/first-aid UI still PENDING.

Native /mirage/Revive RequestHealHunter sends auth5+target_inst_id only.
Parse_HealHunter consumes FLAT inst_id(full64), mirage_remain_hp(SIGNED32),
revive_price(SIGNED32), user.iap.free_iap_qty and user.iap.iap_qty(SIGNED32).
These are ABSOLUTE setters, no prev/cur wrapper. Matched callback requires
result1 and ret_data presence before HP/price/wallet mutation. UI confirmation
uses captured price and unsigned comparison against summed paid/free Manda.
Therefore0 is affordable/free, not proof of exhausted first aid. Original
price/cap/negative-sentinel law and exact HP0 visibility remain unrecovered.
Addresses: docs/mirage-revive-native-2026-10-17.md. Image/localization audit
adds original first-aid label, but NO numeric pricing/cap or owned kit ID.

Optional revive_prices:[3,5] in a NEW complete Mirage policy is an authored
example only. Dense1..100 positive signed32 prices explicitly define LOCAL
use tiers/cap. Absent field preserves disabled first aid and schema12. Existing
captured policy cannot silently acquire/reorder/retune first-aid prices.
Enabled policy requires revive_ids numeric paid-use history, initially[], and
writes schema13 on capture. Every earlier schema1..12 refuses this first-aid
policy; schema13 requires it. Missing/invalid history and inconsistent derived
price refuse before overwrite. Older features, schema12 runs, prior profiles/
Rupee/resource-coupon/dorm counters and transport keys remain preserved.

Revive admits an actually owned/enrolled target with HP0 in active state1 only.
Foreign/unentered/alive-never-revived/pendingwin/finished targets refuse. LOCAL
payment uses existing free Manda first, then paid; each balance and sum must fit
nonnegative signed32. Restores full native carry10000 in owned and entry HP,
clears old End receipt, appends paid target ID and advances next price. Repeated
IDs allowed only as new paid uses after an admitted subsequent death. No item,
Hunter, currency or entitlement grant. Rank/EXP/skills/book/decks/enemy/reserve
carry stay unchanged. Wallet+cards+cache+history persist atomically and real
write/rename failure restores exact scalars/nested refs/journal reference.

Previously paid target still alive returns CURRENT HP, wallet and price without
charge, heal or save. It never returns an old receipt that overwrites later
wallet changes, nor reheals partly injured carry. Native request has no nonce;
no original anti-cheat/fresh-terminal-report authority is claimed.

LOCAL exhaustion marker is-1 (NOT a proved original sentinel). Native unsigned
affordability rejects it for supported wallets. Runtime context explicitly
opts into that exact marker so the cap cannot strand normal combat; other
negative prices remain refused. Old readiness callers require explicit optin.
Native marker display/visibility remains unverified. Abandon remains available.
Completion/abandon keeps payment history without retaining enrollment; future
card deletion therefore need not orphan active ownership. No Manda refund.
Modeoff preserves wallet/HP/history/cache; mutations refuse until identical
policy reenabled. Captured run continuation and existing replays unchanged.

All212 regression programs, six resource suites, build, focused source/compiled
pure/state and separate compiled P384/HMAC/AES HTTP proofs PASS. Tests cover
free2/paid10 -> price3 ->free0/paid9 ->price5 ->paid4, fullHP, actual new losses,
same/different target history, current-wallet/HP response-loss repair, signed
cap, normal3-stair completion aftercap, exact rollback, auth/forged/funds/phase/
ownership/default-no-policy refusal, key+OTP/modeoff restart, immutable prices,
schema1..12 injection/missing history, prior cohort retention through another
save, and completed/abandoned history. Independent final review clean. No
native combat/first-aid interaction or original economy claim.

Setup: docs/mirage-local-first-aid-2026-10-17.md; mode remains optin and live
profile unchanged. NEXT broader revival: native scene verification only once
human input hold is lifted; reconstruct repeat-entry/floor assignment and
original reward/material identities. Preserve full goal; optional local first
aid is another capability, not completion or original-game parity.

## Latest continuation: configured Mirage floor lifecycle (2026-10-17)

Previous checkpointc7057c9 prepared assets/family/End codecs. This checkpoint
wires an optional REAL-owned one-floor Mirage run through encrypted server
routes. Goal ACTIVE. No live profile/private save/device/APK/original asset/
Docker/Collector/inference changes; input hold persists. Server/Instrumented
writes only, DataDump read only. No rebuild/release owed. Native Mirage scene
validation still PENDING; host/API proof is not native battle evidence.

BLUSTONE_MIRAGE_MODE=local-configured plus COMPLETE explicit policy JSON and
selected prepared current-e6-mirage resources enables GetInfo/RegisterDeck/
End/Reward. Default guarded behavior remains. createApp requires original
MIRAGE/ST002/LEVELING selected, pinned and coherently wrapped/stamped, including
when modeoff restores captured cache. Enabled asset failure precedes state read.
No default enemy/floor/balance/gold/reward data; all configured values LOCAL.
Original-help floor bands require3/6/9 stairs at1..20/21..40/41+. Every enemy in
ALL stairs must match supported canonical ordinary reference/stat/EXP/skills;
implicit gear neutral, overcome0. Exact original assets/ENV2+15/layers verified.
No art/enemy identity from screenshots alone and no item/fragment/Gem producer.

First valid nonempty GetInfo captures real owned ordinary families. REQUIRED
local enrollment policy rank-exp-id-projection selects highest rank, then EXP,
then lowest owned ID per char_id; original combat-power/tie law UNKNOWN. Entry
HP10000 and unenrolled-1 are explicit LOCAL new-attempt initialization, admitted
only when prior owned carry is absent/1000. Unknown historical carry refuses.
All-zero section requests do not enroll or write. Sections use exact0/1 flags;
response ref_stair corresponds to request ref_stair_list. No invented Begin.

Schema12 root mirageRuns captures immutable full policy/cache/membership/claim
prefix and lastEnd report/absolute receipt per owner. Older schemas refuse this
field; schema12 requires journal(s), quest/dispatch arrays and all earlier
feature cohorts survive. Restart binds entry HP to actual owned cards and pins
all enemies/assets before migration writes. Changed policy refuses startup.
Modeoff/unsetJSON retains native cache reads and active commitment holds while
all Mirage mutations refuse. Reenable exact captured policy to finish/abandon.

RegisterDeck preserves source-shaped bare numeric ID list, only living entered
unique character families, and keeps enemy/reserve damage. End binds exact
floor/stair/selected IDs/enemy count; normal HP0..10000 and one surviving camp
are LOCAL admission, ties/nonterminal reports refuse. Cache+owned carry+receipt
persist atomically; matching End retries return saved absolute receipt without
writes. Failure omits ret_data entirely for native's unsafe non1 parser.

Reward pays explicit gold once, advances inline cur_stair/state/enemies (native
close need not GetInfo). Claimed-stair retry returns CURRENT cache and gold
prev=cur, no replay grant or rewind. Completion records actual highest=floor,
clears membership/End and restores ordinary LOCAL unentered HP1000. Other cards,
book/allocator/wallets/energy clocks/progress unchanged. Real write/rename failure
restores exact game scalars/array/nested refs and journal reference/absence.

LOCAL escape: GetInfo reset1 is ABANDON ONLY, not original retry/new-floor law.
All flags validate BEFORE mutation. It releases all known commitments/HP1000,
sets inactive state0/highest0, preserves partial paid claim prefix/currentstair/
enemy carry/policy, marks abandoned:true, drops pendingEnd and grants nothing.
Repeat completion/abandon is read-only. This prevents all-dead roster traps.
Captured cohort remains valid until completion/abandon, evaluated at entrytime;
hero deadline limits NEW enrollment and stays frozen on wire. It does NOT
silently retune/expire/wipe an ongoing run. Native countdown behavior unverified.

GetFriendInfo now projects real captured highest floors from accepted same-server
friends only, checking both blocks; pending/unrelated/fixture rivals excluded.
Active attempts hold Hunter/gem/deck/combat mutations as additional LOCAL safety;
completion/abandon releases ordinary routes. No fresh attempt, new floor,
revival, fragment shop, original prices/payouts/rotation or anti-cheat claimed.

All210 regression programs, six resource profiles, build, focused compiled
policy/context/state/social/gate checks and separate compiled P384/HMAC/AES
three-stair lifecycle PASS. HTTP proof preserves key/OTP across modeoff restart;
actor entire game returns to baseline except configured gold; peer exact.
Tests cover loss/reserve retry, duplicate End, Reward response-loss repair,
startup original-resource gates, immutable policy, expired ongoing completion,
all-dead abandon/invalidflag/no-reward release, schema1..11 injection, missing
carry, unsupported later enemy, write/rename rollback, friend privacy/clock
preservation and modeoff guards. Independent native/code review closed readiness,
retry and commitment traps before shipment. No native combat/UI claim.

Setup and complete explicit three-stair example:
docs/mirage-local-run-2026-10-17.md. NEXT: validate native scene once user input
hold is lifted; recover/configure repeat-entry/floor assignment/Revive and source
fragment item data without sacrificing captured run integrity. Keep revival
objective broad; one configured floor is a new capability, not completion.

## Latest continuation: Mirage resources, family correction and End planner (2026-10-17)

Previous checkpoint2e4bc86 corrected ordinary transcendence source admission.
This checkpoint advances Mirage restoration; it DOES NOT enable a Mirage run.
Goal ACTIVE. No live profile/private save/device/APK/original asset/Docker/
Collector/inference changes. Input hold persists. Server/Instrumented writes
only; DataDump read only. No rebuild/release owed.

IMPORTANT native owner correction: Mirage duplicate-party comparison uses
base.char_id, NOT base.name. SetCard allocates A/control and returns A+0xc;
name at A+30 is object+24, char_id at A+3c is object+30. The map/GetCardData/
FindCardByID/card+4c/GetCardInfo chain preserves that object pointer into
OnClickBottom. Earlier Mirage docs misread allocation-relative offsets.
Readiness now takes owned ref_id+char_id; different names in one family refuse,
shared names in distinct families pass. Existing distinct-ref check is still
additional LOCAL readiness. Overcome char_id logic was confirmed correct.
Full chain: docs/mirage-character-family-owner-correction-2026-10-17.md.

Inactive config/profiles/current-e6-mirage.json preserves exact139 baseline
names and appends only original MIRAGE.jet ->140/stamp1634687. LEVELING/ST002
already selected and are independently pinned prerequisites. Preparer verifies
all3 original bytes/provenance, conflicting duplicate copies, complete baseline,
future/overflow/malformed stamps and idempotence. No folded extras, synthetic
art/enemies/floors/grants or activation. Script --inspect-only writes nothing.
Actual compiled ephemeral HTTP proof:140 ordered/coherent manifest rows and
all3 downloaded PKGI containers have exact tables/offsets/EOF, original SHA/MD5,
outer MD5 and size. Baseline/profile/originals unchanged; no saved account used.
See docs/mirage-resource-profile-preparation-2026-10-17.md.

src/mirage-end.ts supplies pure report decoder + bound carry transition.
Exact native JSON-string player/enemy collections; full64 numeric player IDs;
positive signed32 floor/stair and normal HP0..10000 are LOCAL supported bounds.
Complete existing cache/readiness binds exact owned selected camp and enemies.
Exactly one surviving camp required (LOCAL ambiguity handling); player win
->state2, loss->state1. Updates only selected entry/enemy HP and state, retaining
reserve HP, healed participants, reference/progression fields and coordinates.
Native reply uses remain_hp_percent; request uses hp_percent. Canonical report
fingerprint prepared for future retry journal. No runtime registration/End/
reward/journal or automatic enrollment/HP1000 migration is enabled. Default End
still omits ret_data on refusal. Details: docs/mirage-end-planner-2026-10-17.md.

GetInfo request sends exact strings0/1 reset/stay and section bits1/2/4/8/16;
reset0 XOR-suppresses populated caches; reset1 bypasses suppression. Request
ref_stair_list corresponds to response ref_stair. No enrollment IDs/HP/price/
run nonce sent. Guarded callback independently parses present sections; entry
resets all native owned carry before rows. Original enrollment strongest-copy
law/ties, reset/stay semantics/pricing remain unknown. Native source evidence:
docs/mirage-getinfo-enrollment-boundary-2026-10-17.md.

Published final2.8 help gives3/6/9 battles at floors1..20/21..40/41+, fixed
strongest-copy enrollment, current-floor HP carry, daily re-entry availability
(not automatic ongoing-run midnight wipe) and full-HP first aid. Original
payouts/balance/enemies/first-aid price/cap still missing. New idx3586 popup
explicitly offers floor223 retreat/weaker enemies/reduced rewards, no formula.
Do not mix Forest of Mirage event data into Ruins. Updated historical-image note.

All205 regression programs, six resource-profile suites, build, focused source/
compiled cache/RegisterDeck/End, preserving refusal/carry checks and actual
compiled profile HTTP proof PASS. Independent native End review clean. New
End tests cover owner/floor/stair/camp binding, reserve isolation/healing,
uint64 precision, malformed/foreign/duplicate reports, loss/win and ambiguous
camp refusal. No native Mirage combat/rendering or original balance claim.

NEXT: implement explicit LOCAL full run policy and durable owner-bound journal,
then wire GetInfo enrollment/RegisterDeck/End/Reward together atomically. Capture
policy and participant choice, preserve unsupported historical carry, commit
cache+owned HP+retry receipt together, defend stale End/Reward/reset replays and
emit inline next-stair/enemy data (Reward close need not GetInfo). Define source-
missing assignment/payout/reset rules explicitly instead of inventing originals.
Future protection checks must use represented enrolled commitments: legacy
HP1000/-1 and unrepresented carry are not interchangeable. No native Begin
request exists in the verified cached scene entry. Profile remains INACTIVE;
device input hold persists. Do not present these prerequisites as a playable run.

## Latest continuation: native transcendence source admission (2026-10-16)

Previous checkpoint86bded4 restored optional ordinary transcendence. This
checkpoint replaces its exact-ref source restriction with proven native
character-family and resource-card selection. Goal ACTIVE. No device/live
profile/save/APK/original asset/Docker/Collector/inference changes; input hold
persists. Server/Instrumented writes only, DataDump read only. No release owed.

Normal sources match base.char_id, including DISTINCT published reference IDs;
current source rank must meet recipe required grade and awake_step must be0.
Special sources require published is_source1, native derived mask bit2 and
SOURCE FIRST stat rank equal TARGET FIRST stat rank. This bypasses normal
family/current-grade/awake-zero gates. Failure falls through to normal checks.
Both branches still require unique published source reference/current stat row,
real owned distinct IDs, unlocked/unprotected sources and zero ordinary/awake
counters. These last economic guards remain explicit LOCAL policy; no credit
transfer, excess-copy refunds or extra original source records are invented.

IMPORTANT correction: native reference+3e is NOT raw base.source_field.
SetCard indexes source_field but replaces its parsed result with an ID mask:
exact901/902/903/904→3, exact912/913/914→4, every other ID/length→7.
Bit0→reference+3d, bit1→+3f, bit2→+3e. Raw source_field changes do not control
Overcome admission. Current runtime catalogue contains no newly installed
resource/family source records; tests use explicitly authored records. Do not
convert item inventory records into Hunter references or grant ticket cards.

Native ordinary preview reads target GetDefaultOvercome only and increments
one in SetOvercomeNext. A bounded source scan found no selected-source counter
sum; this does NOT prove backend credit transfer absent. Keep nonzero source
counter refusal. Detailed addresses/derived mapping and bounded negative
results are in docs/hunter-overcome-native-2026-10-16.md.

All204 regression programs, TypeScript build, source/compiled planner and full
focused compiled+encrypted HTTP suite PASS; independent native-branch review
clean. New cases cover distinct-ref family acceptance, missing/duplicate ref/
current-row refusals, valid-row normal awake rejection, 901..904 fallback,
912..914/unlisted/exact-length masks, raw-field nonauthority, matching FIRST
rank, special current-grade/awake bypass, mismatched-rank fallback, protected
and upgraded-source refusal and exact detached one-step settlement. Schema11,
policy capture, effects/costs, default disabled state and ownership unchanged.
Native UI validation remains pending. Resource-profile code/data unchanged;
five profile suites passed at the preceding checkpoint.

OV1 follow-up: original Episode E06 grants10/E14 grants30. Native IAP
ArrangeMD uses a display-order entry14; Fishing announcement whitelist includes
OV1 with GC2/7/8/9. Neither recovers item name/type/effect/icon or a Metron join.
Do not adopt14 as use_type or turn this evidence into guessed material stock.
See docs/ov1-native-item-owner-2026-10-16.md for exact owners and next dependency.

## Latest continuation: ordinary Hunter transcendence (2026-10-16)

Previous checkpoint bc500b9 restored real-friend defense preparation. This
checkpoint adds optional ordinary /gym/Overcome with combined duplicate,
material and gold settlement. Goal ACTIVE; native UI validation PENDING.
No live profile, device, original assets, APK, Docker, Collector or inference
changes. Input hold persists. Server/Instrumented writes only; DataDump read
only. No rebuild or release owed.

BLUSTONE_HUNTER_OVERCOME_MODE=local-configured requires explicit
BLUSTONE_HUNTER_OVERCOME_POLICY_JSON: three raw effect rows cnt1..3 and ALL
12 unique base-rank1..4/count1..3 recipes. Native missing-recipe lookup returns
an unsafe sentinel used by popup consumers; never publish a sparse table.
Native effect percentage10 means+10%, applied by native stat validation;
server never pre-multiplies GetCard stats. Original magnitudes/costs/material
IDs remain UNKNOWN. Thirteen historical quotes from ten DataDump sources are
preserved with hashes/locators; conflicting quotes remain unbound evidence.
No historical recipe, material stock or original item ID is auto-adopted.

Ordinary target rank3..5, count below rank-2, awake0; recipe selects FIRST
reference stat rank and next count. LOCAL strict sources: exact same ref,
unlocked, untranscended, awake0, grade at least required and absent from all
leader/deck/Gem/dispatch commitments. Native char_id/resource-source domain
and existing-source credit transfer remain unreconstructed. All configured
card/item/gold costs apply together; locked items cannot fund payment.
Full64 material IDs stay exact; removed_item reports deltas, removed_card
bare IDs, target.overcome_cnt scalar, user gold/deck. Rank/EXP/skills/book/
allocator and clocks remain unchanged. Active combat and dispatched target
refuse. New local_overcome_* metadata is inert and grants no stock or offer.

First successful operation captures the FULL canonical policy atomically
in schema11, with mandatory dispatch/quest arrays. File-write and rename
failure restore exact arrays/scalars/captured-policy reference or absence.
Mode off plus unset policy retains earned effect reference and item metadata;
any changed effect/cost/metadata refuses startup. Existing positive counts
without a bound policy refuse activation. Mere config/reference reads do not
capture policy. Default mutation2001; default reference keeps legacy fallback.

All204 npm test programs, five resource-profile suites, TypeScript build,
source/compiled reference/planner/state and independent review PASS. Compiled
ephemeral P384/HMAC/AES HTTP checks pass: actual busy refusal, combined payment,
wide-ID deltas, source removal, scalar-only upgrade, schema11 restart, mode-off
retained tables/absolute sync, changed-policy byte-preserving startup refusal.
Tests cover first/later real write and rename rollback, rank cap, immutable
policy, older schemas, prior counters/profile/dorm retention and ledger survival
after the last upgraded Hunter is removed. No native battle/buff/UI claim.

Setup/limits: docs/hunter-overcome-local-policy-2026-10-16.md.
Native addresses: docs/hunter-overcome-native-2026-10-16.md.
Image evidence: docs/hunter-overcome-image-quotes-2026-10-16.md.

## Latest continuation: real-friend defense preparation (2026-10-16)

Previous checkpoint9b6d219 restored optional owned SU ticket consumption.
This checkpoint reconstructs optional friendly opponent preparation with actual
owned rosters and collision-free response aliases. Goal ACTIVE; native friendly
scene/battle validation PENDING. No live profile/private save/device/client/APK/
original asset/Docker/Collector/inference changes. Input hold persists. Work
only Server/Instrumented; DataDump read-only. No release/rebuild owed.

BLUSTONE_FRIENDLY_BATTLE_MODE=local-owned-defense enables authenticated
/world/GetFriendlyBattleInfo; default remains2001. Only accepted unblocked real
same-server friends qualify, with both block directions checked. Native-only-
friends error10177 is used for pending/unaccepted/blocked targets; self/unknown/
different-server/forged selectors refuse. Actor ordinary/Arena/Search activity
blocks preparation. Both loaded owned games are read directly; no game creation,
energy regeneration, save write, friendship change or ID allocation occurs.

Actor explicit attack4 is source-proven; target explicit defense5 is LOCAL
policy because the request supplies no target formation selector. Dense five
slots, unique owned nonzero IDs, at least one participant and valid ordinary
stat/gear references required. No copying/default fallback. Native scene54 skips
normal BP gate and finishes through local FCFriendlyResult, not ranked Complete;
the server adds no fee, battle reservation, honor/rating/EXP/gold/item settlement.

Per-account owned IDs overlap below900000001, while native global actor lookup
uses full64 serial without camp. Response-only defender aliases9100000001..5
preserve slot order and all current public native card fields. Empty slots stay
inst_id0. Stored cards and own attack IDs are never renumbered. Unknown private
card fields are whitelisted OUT; getter-based or malformed records refuse.
Aliases are checked against BOTH users' cards and Gem identities.

Native Gem join is now positively closed: MakeStageInstG94227e/G942282 compares
card+10/+14 with Gem PLAY_DATA target+48/+4c, EORing both wordsG942286..28c.
Changing only card IDs would silently lose mounted effects. New Gem projection
validates full existing registry/stock/owners/native positions/equipment ranks,
then aliases Gem instances from9200000001 and remaps target_inst_id to defender
aliases. Original raw ability/stat units and known fields stay intact, rather
than reserializing normalized fractions. Only mounted Gems for selected cards
are public; unrelated/unmounted inventory stays private. Invalid/unknown Gems
or occupied aliases refuse. Actor mounted Gems are validated too. No silent
empty-Gem substitute, stock grants or own/source mutations.

Public rival includes actual peer nickname/status/EXP/arena counters/comments
and leader-or-first-selected thumbnail. Friendly rank0, unknown country and
empty chain/current neutral book effects are LOCAL presentation choices. Current
book reference is checked neutral; future positive bonuses require proper
projection. Baseline gear1/1 retains neutral fixture behavior; nonbaseline gear
requires matching configured slot/rank/awakening rows. Skills/skin/progression
are copied as owned. Original balance/aggregate law and native visuals remain
incomplete. No account extra_data/tokens or unrelated owned cards are exposed.

All201 npm test programs, five profile suites, build and independent review
PASS. Source/compiled model/state cases cover dense explicit teams, overlapping
real account IDs, aliases numeric/string/U64 occupancy, raw Gem effect equality,
privacy/detachment, malformed/future-nonneutral/readiness refusal, auth/pending/
both block directions/cross-server/busy gates, exact expired-clock/save/account/
graph preservation and successful reads with blocked.tmp writes. Compiled
ephemeral-loopback P384/HMAC/AES proof uses actual Request/Accept-created friends,
real peer profile, response-only mirrored cards, missing-team and disabled-mode
refusal, exact save bytes/expired energy and persisted key/OTP process restart.
HTTP proof has no Gems; source/compiled state independently covers Gem links and
normalized effect equivalence. No native fight, damage or result was claimed.

docs/friendly-battle-local-defense-2026-10-16.md owns setup/policies/limits;
native evidence remains in docs/friendly-battle-preparation-native-2026-10-16.md.
npm run test:friendly-battle repeats built model/state/HTTP checks. Remaining:
native friendly validation when control resumes, further original areas/rewards
and original progression/entitlement reconstruction. Goal ACTIVE.

## Historical continuation: optional owned SU ticket advancement (2026-10-16)

Previous checkpoint5cc833d corrected actual new Hunter registration times.
This checkpoint implements a narrow optional /world/UseItem policy for already
owned SU1/SU2. Goal ACTIVE/native purchase/recovery UI PENDING. No live profile,
private save, device input, client/APK, original asset, Docker, Collector or
inference changes. Input hold persists. DataDump remains read-only.

New native closure separates two LOCAL records. Gacha result UI produces the
temporary immediatly_rankup marker in PlayData JSON+330 (bundleGb03fae and
singleGce03ce); IsAvailableCondition consumes it. It is NOT server extra_data.
Successful IAP callbacks write UserDB /IMMEDIATLY_ADVENCED_CARD atGcb6c56,
then AddItemGcb6df2 and owned SU countGcb7034 precede automatic UseItemGcb7296.
Successful callbacks remove recovery atGcb650c/7566/7d94/Gdc53d4. Recovery
rechecks target/owned stock without the initial offer timer/competitor gate.
Persistent recovery target high words narrow in some callers; wide native target
recovery is unverified. Current tested ownership namespace is low-word.

BLUSTONE_QUICK_ADVANCEMENT_MODE=local-owned-tickets requires import-time
BLUSTONE_HUNTER_MIN_RANK_PROFILE=catalogue-birth-rank-projection plus compatible
owned state. Default remains2001. Actual owned unlocked SU1 consumes1 for ordinary
current3/firststat3; SU2 for current4/firststat4. Next ordinary stat and level1
reference are required. Next rank/level1 follows native preview; resetting
rank_up_cnt0 is EXPLICIT LOCAL completed-promotion policy, not original backend
counter recovery. EXP comes from next-grade level1 min_exp, not hardcoded0.
Target locks permit improvement; skills/equipment/date/other fields stay intact.
Book maximum updates with existing local policy. No original IAP verification,
ticket issuance, product offers, startup grants or purchase rights introduced.

Direct owned-stock button sends only auth5 +inst_id/full64,target_id/full64,qty1.
No entitlement flag/type/effect/price. Pure plan validates exact unique owned
source/target, stock/lock/natural grade/ordinary state, references and credits.
Unsafe already-rounded IDs refuse; ticket receipt uses RawJSON exact numericU64.
Native consumed_item_list qty1 is a DELTA, not remaining or consumed_inst_list.
card.target_inst has inst_id/rank/rank_up_cnt/exp pairs; neutral dailyquest_min_
stage string, daily/linear/achievement arrays are present. No user/resource DTO.
No initial one-hour or competing-copy offer gate is imposed on owned recovery
stock. No max-level gate is invented. Busy combat/arena/search or dispatched
targets refuse. No game creation, energy regeneration or ID allocation occurs.

Ticket qty, target fields and book persist together; real.tmp and blocked rename
failures restore exact original fields/row refs/book ref/bytes. Promoted same-
ticket replay refuses, with no general nonce/exactly-once claim. Combined
RefreshInven restores absolute item/card snapshots after a lost response. Zero
stock remains a server row. Inert use_type0 SU1/SU2 metadata has local labels/
blank original art/effects and no offers; it remains when any loaded stock row
exists, including0, even if consumption is disabled. Reserved against fish-ID
collisions. No new owned fields or schema. docs/quick-advancement-local-ticket-
2026-10-16.md records setup, native-vs-local boundary and original gaps.

All199 npm test programs, five profile suites, build and independent review
PASS. Focused source/compiled state tests cover both tickets, U64 source IDs,
non-max-level/credited/expired-offer targets, explicit level1 curve, foreign/
locked/wrong/empty/duplicate/awake/busy/dispatch/forged refusal, last ticket0,
real write+rename rollback, no wallet/clock/skill/date/allocator changes and
replay/restart/disabled metadata. Compiled child HTTP proof owns ephemeral
loopback/disposable authored Nene3+SU1 stock: actual P384/HMAC/AES consumption
delta and3→4/credit0/EXP0/book, unchanged peer/wallet/skills/count, same key/OTP
restart, absolute combined sync, prerequisite startup refusal and disabled mode.
npm run test:quick-advancement repeats built state+HTTP checks. No live UI claim.

Friendly battle research also closes user-info success→rival_pvid marker→scene
0x54 atGd980c0/Gd98148/Gd98178; friend-only error10177 mapsONLY_FRIENDS.
Scene54 bypasses normal BP gate; OnFinishG947b6a uses local FCFriendlyResult
G947f0a/G947f20 instead of normal network CompleteG947e06. Recorded in
docs/friendly-battle-preparation-native-2026-10-16.md. Route remains guarded
because account-local serial collisions still need a coherent transient rival
projection and deck/gem/bonus policy. Next meaningful area; goal ACTIVE.

## Historical continuation: actual Hunter registration timestamps (2026-10-16)

Previous checkpoint ee4cd10 added optional native minimum-rank references.
This checkpoint fixes zero registration dates on actual new gacha and trace
grants, backed by newly closed native field/unit evidence. Goal ACTIVE; no live
profile/save/device/client/APK/original asset/Docker/Collector/inference changes.
Input hold persists. Server/Instrumented edit boundary and read-only DataDump
remain. No original ticket entitlement or successful UseItem is introduced.

CSRCard.parseG8680a4 loads regdateG8681ac/1b4→operator[]G8681b6. Numeric
conversion is effectivelyU32 (including VCVT.U32.F64G8681f6), stored with zero
high word into card+18 atG868200. GetJustRankUpRemainedTG867a3c reads that
exact low wordG867a5e and returns positive signed32 regdate+3600−serverTime,
or0, for numeric refs below900. Clock GetCurServerTimeG797628 uses realtime
milliseconds/1000 plus server-time seconds adjustment. Full proof appended
docs/quick-advancement-use-item-native-2026-10-16.md; original ARM unchanged.

cardInstance previously supplied regdate0 to every new owned recruitment.
New actual gacha/trace batches now sample bounded floor(Date.now()/1000) ONCE,
before debit/ID/ownership mutation. Invalid negative/fractional/unsafe/overU32
host clocks refuse without purchase mutation. Trace reuse covers guided awards.
Existing dated or zero-dated owned records remain untouched, including reload;
generic starter/transient Arena/Search templates retain0. No backfill, simulated
entitlement, timer extension, currency/card grant or new schema. Existing lazy
resource recovery remains its separate preceding boundary.

All198 npm test programs, five profile suites, build and independent review
PASS. New focused source/compiled check covers actual gacha11 and trace2 batches,
second truncation/U32 edges, different grant dates, untouched old/template dates,
real write failure rollback, invalid-clock no-debit and restart. Existing trace
DTO test now expects its actual grant timestamp instead of template0. Compiled
encrypted minimum-rank HTTP proof additionally bounds real gacha wire regdate
between host epoch seconds and verifies exact date after persisted key/OTP
restart. docs/hunter-registration-time-2026-10-16.md and OpenAPI own semantics.
No native popup/live deployment claim. Actual pending purchase lifecycle,
result counter/entitlement and further areas/rewards remain pending; goal ACTIVE.

## Historical continuation: native minimum-rank reference prerequisite (2026-10-16)

Previous checkpoint113f122 added historical effective advancement fees.
This checkpoint closes more quick-advancement gates and adds an optional
minimum-rank reference projection addressing a proven native prerequisite.
Goal ACTIVE/native projected UI PENDING. No live profile/save/device/client/
APK/original asset/Docker/Collector/inference changes. Input hold persists.
Work only Server/Instrumented; DataDump remains read-only.

Native IsAvailableConditionGcb45d8..45e4 admits current ranks3/4, then
GetCardData/GetMinRankGcb45f4..4600 must equal current rank. Same-reference
greater-rank or equal-rank credited competitor exclusion is also closed.
GetMinRankG87b302 loads CardInfo+a0/a4 and reads FIRST stat entry's rank,
NOT a min-scan or separate rarity field. Existing ordinary1..5 fixture rows
therefore block that popup for higher-born characters. PreviewGcb5a06..5a16
copies rank+1 and level1; SetLV derives EXP from the existing level table.
It preserves credited counter in the detached preview, which does NOT prove
the actual receipt's rank_up_cnt. More timer/pending-state details and exact
addresses are in docs/quick-advancement-use-item-native-2026-10-16.md.

docs/quick-advancement-presentation-evidence-2026-10-16.md adds source-bound
original text/XML and a preserved package crop: before AND after labelsLv1,
2603→5093. Crop does not retain full star badges;4star stays a separate full
transcription claim. Original strings include dynamic%s-star title and bought-
but-unapplied recovery text; static4star fallback does not map both SU IDs.
SU1/SU2 metadata/entitlement/pending lifecycle and actual award counter remain
incomplete. /world/UseItem stays guarded2001; no tickets or payment rights granted.

BLUSTONE_HUNTER_MIN_RANK_PROFILE=catalogue-birth-rank-projection uses accepted
characterIdentities COMMUNITY-SOURCED rarity1..4 for non-main ordinary IDs.
Only ordinary stat rows below that grade are removed; row order and ALL kept
numeric/growth fields stay unchanged. First ordinary row must match birth and
coverage through5 must remain. Unknown/awakened identities stay untouched.
The main001 user-name fixture is EXEMPT: catalogue Lantern rarity3 is not an
authoritative identity join for it. This preserves main001 and fixed Search
helper001/rank1. Current first ranks:0011/0022/0033/0041/0052/0061.
This is a community projection, not a recovered original server rarity table.

Default legacy references/factories remain unchanged. Fresh opt-in Mowgli
starter and transient Arena default factories use the first supported rank.
Gacha keeps old known birth choices; previously unmapped material-backed refs
use their projected first row, including guarantee admission. Trace005/006
remain2/1. Prices, acquisition pools and dorm capacity remain independent.
Factory skill initialization remains its existing grade-based behavior;
existing earned skills/EXP/equipment/ranks are not rewritten.

Projected mode checks EVERY stored owned rank/awakening against published
stat coverage during restore BEFORE persistence. Legacy Mowgli1/Nene1 refuse
with clear restore-legacy error; no automatic upgrade, deletion or renumber.
Compatible saves load byte-identically, and returning to legacy preserves
their higher grades. No new state schema or owned fields. Review separately
configured sale-profit rank keys when selecting this profile. See
docs/hunter-minimum-rank-projection-2026-10-16.md for setup/limits/native audit.

All197 npm test programs, five resource-profile suites, build and independent
review PASS. Source/compiled policy-state test proves retained stat equivalence,
main/helper safety, ordered first rows, fresh factories, Mowgli2/Nene3 grants,
material-backed unmapped grade support, real compatible/incompatible old saves
in separate import-isolated processes, exact file-byte refusal and legacy return.
Compiled HTTP proof owns ephemeral-loopback children/disposable states, verifies
encrypted P384/HMAC/AES refs/new registration/owned starters, default0022 and
override0033 native single-draw receipts plus persisted transport restart.
An old0021 state refuses before listener startup with original bytes preserved.
npm run test:hunter-min-rank repeats built state+HTTP proofs. No native UI or
live activation claim. Further ticket lifecycle, native gameplay and more
original areas/rewards remain pending; goal ACTIVE.

## Historical continuation: advancement fee projection and ticket caller evidence (2026-10-16)

Previous checkpoint b7e71e2 restored persistent dorm expansion/capacity gates.
This checkpoint adds optional historical effective advancement fee projection
and closes more of the genuine quick-advancement caller. Goal ACTIVE. No live
profile/save/device/client/APK/original asset/Docker/Collector/inference changes.
Device input hold persists. Edit only Server/Instrumented; DataDump read-only.

BLUSTONE_ADVANCEMENT_GOLD_PROFILE=screenshot-effective-quote-projection selects
level[100],rank[1000,1000,4000,15000], shared by native GetCardEnhancePrice and
server rankUpPrice settlement. Default legacy remains level[100]/rank[1000].
Unknown rank1/2 and level training remain existing fixtures. Runtime pins and
derives rank3/4 units from resources/reference/advancement-screen-quotes.json,
SHA25605778a93c35d63b2bfd02200e79c445c3c56850ed1e4f9c744f946fcfd40c424.
Nine exact rows/seven source files plus a source-count crop are preserved.

idx1995 (2017-08-12) selected3 real/noPASS plus total12000 → effective4000;
count is directly inspected mirrored z1995_mat.png, fee comes from same-index
manual TSV, not that fee-less crop. Undated idx1426/1535 show3PASS+1real and
total15000; medium1365 corroborates. Dated1818 four-material total60000 agrees.
These are SCREEN-EFFECTIVE fees projected into LOCAL raw inputs, not recovered
undiscounted original vectors. Historical Guild state is UNKNOWN. Later1440/
3840/43650 observations remain unresolved; no discount percentage inferred.
Source/count/total/crop provenance and unknowns are separated in
docs/advancement-image-quotes-2026-10-16.md and
docs/advancement-gold-projection-2026-10-16.md.

Existing native per-REAL-source rank/GuildTYPE3 adjustment stays intact; prior
credited placeholders are not billed again. Current configured Guild adjustment
on top of these projected inputs is explicit LOCAL composition. Rank3 total3
sources costs12000 in neutral local Guild state; rank4 one-real/three-credited
costs15000 and four-real costs60000. Native rank−1/clamp getters remain. Bulk
currently admits source1/2, so its prices and ordinary level training stay as
before. Partial transition/EXP/5percent bonus remain inferred/local; no new
ownership, stat, skill, currency, material or schema fields/grants introduced.
Profile selection is process-import-time, not an environment hot reload.

UseItem audit found genuine hardcoded SU1/SU2 in IAPQuickRankUp. Current target
rank3 selectsSU1; the other branch selectsSU2. Do NOT interpret the else as
permission for rank1/2/5. Direct button sends full64 selected owned ticket and
target IDs, qty1 to /world/UseItem. Success applies consumed_item_list quantity
DELTA and card.target_inst rank/rank_up_cnt/exp pairs. It has no AP/BP/gold/VIP
resource sync helper; global shop virtual resource refs are not consumables.
docs/quick-advancement-use-item-native-2026-10-16.md records exact addresses.
Target rank domain/max-level/award EXP and cached immediatly_rankup entitlement
lifecycle remain unresolved. UseItem remains guarded2001; no ticket references,
stock, purchase rights or awards are invented by this checkpoint.

All196 npm test programs, five resource-profile suites, build and independent
review PASS. Source/compiled projection state checks verify pinned anchors,
shared table, rank3 partial4000+8000/full12000, rank4 four*15000, real.tmp and
blocked-rename rollback before/after credit, shortage, protected ownership/book,
unchanged peer/skills/wallets and restart/schema1. Actual compiled child HTTP
proof uses ephemeral loopback/disposable actor and P384/HMAC/AES transport:
rank3 one-source4000→credit1 then two8000→rank4/credit0/EXP0, native pairs and
bare removed IDs, consumed retry refusal, same persisted key/OTP plus actual
inventory/book restart. No Android training pixels or original-base-fee claim.
npm run test:advancement-gold repeats built state+HTTP checks. Further ticket
gates, native validation and more original areas/rewards remain pending.

## Historical continuation: persistent dorm expansion and recruitment capacity (2026-10-16)

Previous checkpoint da24b85 reconstructed historical fuel/Fight Club refills.
This checkpoint restores optional paid dorm expansion and central capacity
admission for BOTH implemented Hunter producers. Goal ACTIVE; native dorm UI
PENDING. No live/private save, device input, client/APK, original asset, Docker,
Collector or inference changes. Input hold persists. DataDump remains read-only.

Eight exact rows/six sources are preserved in
resources/reference/dorm-expansion-screen-quotes.json, SHA256
5b463282280450b47dca1edc375a23fe8b68773b1cde99f89b37a1b9c2306104.
Undated offers show51→54 for12800gold/3Manda and60→63 for50000gold/3Manda.
Publisher v1.0.7.0 screenshot reports maximum57→72. NO price at100, universal
Manda price, initial/final cap, original item ID or fee formula is inferred.
docs/dorm-expansion-image-quotes-2026-10-16.md retains raw provenance;
docs/dorm-expansion-native-2026-10-16.md owns native evidence/setup/limitations.

CreateCardInvenExtendGb8dd04 selects use_type9 atGb8dd22/24; preview reads
PlayData.card_inven_max+158 and adds atoi(item.effect) atGb8dfca..dfe4.
Native Manda1 and gold2 purchases use selected reference/instance0/qty1 through
/shop/BuyGlobalItem. Shared callbackGf8b940..9d6 applies user.card_inven_max.cur.
No separate endpoint or coupon path invented. LOCAL local_dorm_expansion use9/
effect3/globaltype2 publishes explicit combined lifetime tiers. Normal1/1 receipt,
iap scalars or gold pair, per-payment target_inst counter and no consumed stock.
GetCardInvenCntGaebbe2 loads FULL owned map size+7c; training/resource cards
also reach full map insertionGae9470→Gaedc1c. All owned Hunters consume slots.

BLUSTONE_DORM_EXPANSION_MODE=local-priced requires explicit
BLUSTONE_DORM_EXPANSION_PRICES_JSON array,1..100 contiguous tiers beginning100
and stepping3, positive signed gold/Manda prices. No default price. Examples
100:{gold50000,manda3},103:{gold60000,manda4} are LOCAL authored test prices,
NOT historical100-slot quotes. Existing default100 slots remain; no startup
stock, Hunter or capacity grant. Original final economy/maximum remain unknown.

First paid expansion stores game.dorm_expansion={capacity,manda,gold} with
capacity100+3*(manda+gold), lifetime/no-reset LOCAL policy. Lobby, expansion
and both recruitment paths share this capacity. Paid slots survive disabled
mode or shortened policy. Overfull old rosters remain owned without hidden cap
increase; new recruits require room for the whole batch. Guided trace exchange
uses the same admission; Search itself drops traces. Future direct Hunter
rewards must use the same capacity gate. No card deletion/stat/party retuning.

Captured history promotes state to10 and requires quest/dispatch arrays.
Schemas1..9 carrying dorm_expansion refuse before normalization;10 requires
actual history. Resource9/Rupee8/profile7/bait6/comments5/linear4 remain accepted;
actual resource+Rupee+profile9→10 restart is tested. No-history accounts retain
their prior schema. Capacity/wallet commit in one write, exact scalar/counter
reference/field-absence rollback on real.tmp and blocked-rename failures.

Premium recruitment lacked trace's prior100-slot gate. It now checks whole
single/bundle capacity before payment/ID allocation and uses captured paid slots.
Failed persist also restores both Manda pools/allocator/card tail/exact book
reference. Existing lazy energy recovery is a separate preceding boundary.
Gacha full-dorm reply retains LOCAL cnt0/cardnull/no-charge grammar; specific
native10027 popup behavior is unproved. Trace keeps its existing10027 refusal.

All195 npm test programs, five resource-profile suites, build and independent
review PASS. Focused source/compiled checks cover type9/type2, explicit prices,
combined vs per-payment counters, both currencies, schema10/old-reader guards,
first/subsequent actual write+rename rollback, mode-off retained slots, full
bundle refusal, trace+gacha recruitment beyond100, preserved overflow and peer.
Compiled HTTP proof uses its OWN ephemeral-loopback child/disposable prices/
state, signed P384/HMAC/AES purchases100→103→106, lobby/counter/wallet schema10
and same persisted key/OTP restart. No Android/live deployment claim.
npm run test:dorm-expansion repeats built state+HTTP checks. Next native dorm
UI validation and further original areas/rewards remain pending; goal ACTIVE.

## Historical continuation: fuel and Fight Club refill reconstruction (2026-10-16)

Previous checkpoint c0d5302 restored optional historical Rupee exchange.
This checkpoint adds optional archive-2018-base-only resource shops: AP60/BP2
for5 Manda,5000 Rupees or one owned LOCAL coupon. Goal ACTIVE. No live/private
save, Android, APK, Docker, Collector or inference changes. Device input hold
persists; no battle started. Work only Server/Instrumented; DataDump read-only.

14 exact extracted image rows/14 source files preserved in
resources/reference/resource-shop-screen-quotes.json SHA256
5c82b482ace33c9333e3aa4b970bf1e09836f33a48812c5c9b28ab2b7ae1a94b.
Complete2018 fuel idx2840 and invitations idx2478 support these base quotes;
conflicting2017/undated prices and jackpot outcomes remain separate evidence.
Original IDs/coupon producers, VIP law/caps/reset timezone and RNG unrecovered.
docs/resource-shop-image-quotes-2026-10-16.md and
docs/resource-shop-native-2026-10-16.md retain provenance/native addresses/setup.

BLUSTONE_RESOURCE_SHOP_MODE=archive-2018-base-only requires BOTH explicit
BLUSTONE_RESOURCE_AP_DAILY_LIMIT and BLUSTONE_RESOURCE_BP_DAILY_LIMIT1..1000.
Caps, UTC reset, free-first and deterministic base-only payout are LOCAL policy;
neutral VIP benefits enforced. Stable local_ap/local_bp replace matching rows,
never duplicate native use_type1/2 selectors; historical effect60/2*provide1.
Default AP10/BP5 and5Manda/100gold remain. No coupon issuance/startup grants.

Native BOTH shops add purchase counts1/2/4 against a resource's allowance.
Existing fuel_shop/bp_shop manda/gold histories remain canonical when enabling,
disabling or changing prices/caps. Real coupon purchase adds optional coupon
history, retained at0 after day reset; disabled mode still counts it. Inventory
publishes all1/2/4 rows. First actual coupon payment writes schema9 with required
quest/dispatch arrays; schemas1..8 with resource coupon history refuse before
normalization. Rupee8/profile7/bait6/comments5/linear4 remain accepted under9;
no-coupon accounts retain prior versions. Actual Rupee/profile8→9 restart tested.

Native empty-ID/zero coupon requirement can pass affordability then dereference
missing stock: APGetItemInstGd4b160→VLDRGd4b168; BPGd484c6→VLDRGd484ce.
Default fixtures now also supply neutral local_ap_coupon/local_bp_coupon IDs
with positive need1. Their default coupon API still refuses; historical mode
supports one actual unlocked unambiguous full64 owned coupon. Local IDs have
no claimed original mapping; blank coupon thumbnails/unknown producer retained.

Pure resource purchase plan commits wallet/resource/counter/coupon together.
Real.tmp and blocked-rename failures restore exact fields/counter reference/
selected row/absence/file bytes in both modes, including FIRSTcoupon schema1→9
failure. Inventory reset persistence also rolls counters back. Existing lazy
resource regeneration remains a separate preceding boundary; no exactly-once
transport guarantee. Native changed-resource-only nested ap/bp_charge_time,
scalar iap/gold pairs, absolute numeric full64 target_item_inst.qty, empty
consumed_inst_list and target_inst per-payment counter pairs are preserved.
Normal jackpot1/1; no original probabilities or GC6 bonus invented.

All193 npm test programs, five profile suites, build and independent review
PASS. Focused source/compiled state tests cover mode carry/shared caps/all three
payments, exact IDs, lock/dup/short/overflow, UTC rollback/reset, schema guards,
peer isolation and real failure rollback. Compiled encrypted HTTP proof starts
its OWN ephemeral-loopback child/disposable state, authors two coupon stacks
IDs9007199254740993 and18446744073709551615, performs AP/BP Manda/gold/coupon
purchases and verifies receipt/stock/caps/schema9/peer/restart/key+OTP persistence.
No native UI or live deployment claim. npm run test:resource-shop repeats built
state+HTTP proof. Android refill UI, original rewards/other areas remain pending.

## Historical continuation: historical base-only Rupee shop (2026-10-16)

Previous checkpoint24f3f0c restoredconfiguredGC6gifts/refusedunbackedWebViews.
Thischeckpoint restores optionaltype11goldshop usingLOCALitem/couponIDs,
historicalquotes, BOTHpayments andpropernativecounter/receiptgrammar. Goal
ACTIVE/nativeAndroidRupeeUI PENDING; inputhold persists. No live/private/client/
APK/originalasset/Docker/Collector/inference changes. Allstatetestsdisposable.

NativeGold.InitGd4cd38 selects GetItemRefID(use_type11)Gd4cde4/e6, getter
Gaf1374 returnsINFO.idstring(node+30Gaf13be), nothardcodedRP1. Globalrow
suppliescouponrefGaf1518/needGaf1540. ORIGINALIDstringsunrecovered. New
LOCALlocal_rupee_pack(use11,effect5000)/local_rupee_coupon(type0) +provide1
areexplicitreconstruction; noRP1aliasclaim. GoldiconIT_CO LOCALdisplaybinding.
POSITIVEcouponneed1 avoidsnullGetItemInstdereference afterzeroaffordability.
Exactlyoneuse11record; fishimports0/17 cannotcollide/reservedLOCALIDs.

BLUSTONE_RUPEE_SHOP_MODE archive-2017-base-only picks10Manda (repeated2017),
archive-2021-base-only picks5 (singlehighconfidence2021idx3388), each5000gold.
Requires explicit BLUSTONE_RUPEE_SHOP_DAILY_LIMIT1..1000. Old7Mandamedium
observationretainednotreconciled. VIP/era/tierlawunknown; constantpriceacross
localtiers, UTCreset/freefirst/noRNG/neutralmetadata LOCAL. 11rawrows/8sources
pinned resources/reference/rupee-shop-screen-quotes.json SHA
2b87d9a7576ff81d1b52bdbed7f6c2169c738c8180e61a88d1d46c29c3968bf5.
No coupons/grantsatstartup, originalproducer/odds/GC6jackpotnotinvented.

GoldUIUpdateTextGd4d290..384 subtractscounters1+2+4 frombuy_limit+VIPtype5
UPGRADE_NUMBER_GOLD_EXCHANGE benefit, storesremaining+ec; BOTHbuttonscheckit.
SHAREDcap mandatory, notManda-only/unlimitedcoupon. Emitinventoryglobalrows
1/2zero/4 inclzeroresets. Currentneutralvip/vip_group enforcedatstartup;
futurepositiveVIPbenefits needcoherentcapimplementation first. Manda'sprice
indexstillMandaOwnCount+1, independentofcouponcount.

MandapacketGd4ee06..18 price_type1/inst0/qty1; couponGd4df94..fb0 type4/
realownedfull64couponinst/qty1; samechosenofferID/NOPRICEparam. Successgold
user.gold.cur absolute; truthfulprev/curpair emitted. Couponreceipt
 target_item_inst:{inst_id:exactnumericU64,qty:ABSremaining}
→SetItemQuantityGaec4bc viaGf8bfa6/ac. NOTqty pair orremovaldelta; consumed_
inst_list[] preventsdoubledebit. target_instseparateper-typebuycntpairs.
NativePopupShopResultGd50ee4 level1→Gd50fd8 NORMAL_LOGO; local1/1basepayout
fitsnormalpresentation. ThisdoesNOTrecoverRNG; nohigherbonus/itemawards.

Pureplan+directloadedstate commitgold/Manda ORselectedcouponqty +account
counter inONEpersist. Failuresrestoreexactscalars/couponcontents/counterref/
absence; noAPBP/clock/party/allocator/otheraccountchange. Couponrefmultiple
stacks(includingzero) refusefornativefirststackcoherence; locks/shortage/
duplicateIDs/forgery/goldINT32cap/U32stockrefuse. Full64scalarwire viaRawJSON.
No nonce; fundedrepeatsareadditionalpurchases, absRefresh repairscouponqty.

FirstcapturedAccount.rupeeShopCounter promotesSCHEMA8. 8requirescounter+
quest/dispatcharrays; earlier1..7withcounterreject. Profile7/bait6/comments5/
linear4 preserveundertheirguards. No-shopaccounts retainpriorversions;
disabledkeepshistory/stock. Actualstate test mission/Entrust/linear/Arena/
bait/statuscohort7→8 andlaterunrelatedwrite/restartallpreserved.

All191programs/build/independentreviewPASS. Newpure+state sourceANDcompiled
checks bothquotes/oneuse11/couponpositive guard/actualManda+coupon/sharedcap/
allcounterrows/dayroll/clockback, real.tmp+renamefailures(firstManda+first
coupon+aftercounterexists), exactrefs/bytes/auth/foreign/short/overflow/noalloc.
Compiled --fixture --exercise-rupee-shop PASS freshfirstattempt, guardedfixture
ONLY: stopownedchild→importnewactorcoupon2(ID4294967331)/allocator→restart
→encryptedManda/coupon/Manda gold+15000 +coupon1, targetabsoluteqty/noManda
oncoupon, fourthcouponfundedbutcap3refusesexactbytes, absRefresh/inven1=2/
2=0/4=1, finalschema8/keysrestart. Oldfixture1EXACTunchanged. Report3rupee/
importflagsTRUE, original_rupee_identity_verifiedFALSE. Nooriginalcoupon
producer/nativeUIclaim. Docsrupee-shop-native/image-quotes/workflow ownlimits.
NoAPKrebuild/releaseowed. Fullrevivalremainsincomplete; continuegoal.

## Latest continuation: explicit GC6 gifts and honest WebView refusals (2026-10-16)

Previous checkpointe323ae6 restoredMyInfo editor. This checkpoint restores
optionalownedGC6 gifting andstopsfalseclaimresponses for9unreconstructed
WebViewoperations. GoalACTIVE; BlueStacksinputhold persists. No live/private/
client/APK/Docker/Collector/inference actions. ActualnativegiftUI PENDING.

PositiveoriginalitemidentityGC6: UserInfoGiftbutton Gd96928 inventorycheck
Gd9695c..96a; confirmGd982c6/c8 loadsGC6→GetItemInstGaec894 atGd982d4;
ownedfull64inst atGd98372, targetPVIDfromdisplayeduser atGd9836e, qty1Gd98384.
ReqUseVIPTicketGf6a090 auth5+inst_idU64/target_pvidU64/qtyU32→world/UseVIPTicket.
CallbackGf6a7f8 guardsresult1, optionalachievement, consumed_item_list
[{inst_idU64,qtyU32}]→RemoveItemGaec5f4 viaGf6aa66. REMOVALDELTA, notremain,
notconsumed_inst_list. It doesNOTaward senderVIPexp. VIP1display!=GC6ticket.

Originalrecipientbenefitamount/delivery UNKNOWN. Optional
BLUSTONE_VETERAN_GIFT_MODE=local-points REQUIRESEXPLICIT positiveU32
BLUSTONE_VETERAN_POINTS_PER_TICKET. LOCALmodel debitsownedunlockedGC6 and
creditsconfiguredVIPexp torealotherloadedaccount, sameserver+mutualblocks.
NativeUIprovesqty1; largerfundedquantity isLOCALbatchpolicy. No senderreward,
recipienttickettransfer, mail, nonce or ticketproducer/grant. GC6metadata
neutralLOCAL andmodeonly; reserveidentityagainstunrelatedfishimports.

Pureplanner exactcanonicalU64 supportsstrings>MAXSAFE andnumericwireRawJSON,
rejectsduplicate/aliasIDs, locks/wrongref/stock andcheckedBigIntU32overflow.
Rootusesdirectloadedmaps; ONEpersist senderqty+recipientVIPexp, failure restores
exact existingobjects/scalars. Wholeothergame/wallet/clocks/party/allocator
preserved. SharedinstanceIDs acrossaccounts stayisolated. Depletedrowqty0
retained. No newstatefields/schema; olderexistingmetadata staysunderown guards.
Anotherfundedrequest isanothergift, notfree replay; RefreshInven canrepairqty.

9webviewEvidenceRoutes hadacceptedtrue/claimedtrue/emptycataloguesuccess with
no actualperiod/reward/catalogue/camp/recommendation settlement. AllnowHTTP200
result2001/successfalse, ret_data+data{accepted:false,claimed:false,items:[]}.
CodeprovisionalLOCAL/notoriginalerror. No authlookup/gamecreation/writes/
grants; redactedrequest_keysonly. ExistingworkingMyInfoGET/POSTuntouched.
Smokeassertionscorrected; newall9 JSON/form/authed/anonymous/malformedstate
andthrowingsentinel tests prove no hiddenmutation orsecretreflection.

All189programs/build/independentreviewPASS. Newgiftpure+state tests cover
nativefull64delta, source/targetsameIDdifferentowner, qty+recipient-onlypoints,
forgedamountignored, blocks/self/other-server/presentationID/authspoof, missing
bothsnapshots/noallocation, actual.tmp+renamefailures/exactrefs/bytes/clocks,
retries/depletion/restart/disabledpreservation. No originalbenefitclaim.
Compiled --fixture --exercise-veteran-gift TWOconsecutivefinalrunsPASS:
stopownedchild→authoredGC6import ONLYnewactor→actualencryptedqty1+qty2 gifts,
source3→2→0, target+25→+75, absinvenrepair/peerDetail+Lobby(nopeerstocktransfer),
refusals/restart/cryptoaccountcontinuity/fixture1exact. Reportthreegift/import
flagsTRUE, veteran_gift_original_benefit_verifiedFALSE. Initialprior-build
RegisterGuest500 wasunexplained/unreproducedafterfreshbuild; nofixclaimed.
PeerLobbyfullclocks mustbe flushed/restarted beforedisk-onlytransactionaudit;
verifierdoesownedrestart, neverweakensauditmask forpendingclockwrites.

Remaining: actualrecipientbenefit/originalissuance, nativeUI, random-box and
roulettecatalogue/weights/quotas. Newphotos show960fuel or80000rupees+3tickets
with1600%banner, NOTlicensetodeterministicjackpot. Rupee5000/5Manda quote
idx3388 iscandidateonly: exactshop/couponID producer stillneedsnativeclosure.
Docs veteran-gift-native-2026-10-16.md/veteran-gift-workflow-2026-10-16.md and
webview-event-refusals-2026-10-16.md owncontracts/setup/limits. NoAPKreleaseowed.

## Latest continuation: reconstructed My Info profile editor (2026-10-16)

Previous checkpointb445cc1 restoredoptionalhistoricalbait purchases. This
checkpoint restoresoptionalnative my_info WebView wiring and persistent
nickname/status editing. Goal ACTIVE; no live/private/client/APK changes.
BlueStacks input hold persists; actualAndroidentry/close remainsPENDING.

BLUSTONE_PROFILE_MODE=archive-profile-projection enableslocalHTMLpage and
advertisesmy_info launcher+login URLs. OriginalOpenMyinfoViewGd2128c formats
address+param_format with EXACT3 strings:webtoken,availableSNSlist,lowercase
language ko/en/ja/zh/zh-hant. Rootlocaladdress/webview/my-info and querynames
web_token/sns/lang are replacements, notclaimedoriginalserverendpoints.
OriginalRequestWebLoginTokenG7c20a8→/pv_account/get_token readsret_data.token;
oldserverputtokenonlytop-level. Nowactualaccount.webToken returnedinside;
legacytopvs-tokenaliases remainseparate. No tokenrotation/resource/gamewrites.

OriginalJavaRMWebView interfaceVSWebViewBridge.SetData(rawJSON),CloseView().
PageexplicitClose sendsresult_code1/action_type0/ret_data{}, thencallsCloseView.
ARMG7c525c action0→PVMyInfoViewCloseGd2221c→UserPool.Update(self)Gd2232a.
ItsGd2348c callbackcopies briefnickname/profile_url/profile_status/country
intoCPVDataMgr+60/+78/+84/+90 andredrawspopup, soeditclosecanrefreshnative
nameANDstatus. NativeJava exportlocalDataDumparchiveSHA/documented; unmodified.
No inventedprofileRPC/action10, accountbinding, country/avatar controls.

Neworiginalhelpercorrection: G728b08 convertsnumbers→decimalstrings aswell
ascopyingstrings; canonicalwirestrings remaincorrect. LoginParseG7e2e5a..7e
storesprofile_statusSTRING toDataMgr+84; priornumeric0 became message'0',
NOTstatusenum. Login/brief/friend/discovery nowpublishsavedactualstatusstring,
emptydefault. DetailedpartyDTO andArena win/lose messages remainseparate.

Undatedimagebatch12line44idx593 saysfirstnicknamechangeFREE then100Manda,
statuslimit50; nofinalversion/uniqueness/nicknamelength claim. Optionalprofile
modeprojects fee; LOCALfree-first, exactnamecomparison,50Unicodecodepoint
status and128nonblanklosslessUTF8/noC0nickname admission. Case/outerspaces
preserved; emptyinfo clears. No-op/equalname skipswrite/fee. Newstatusdoesn't
consume firstfree rename. NativeConfirmNickname nowvalidates/rollsback,
returns{nick_name} withoutgameFor; rejects changednameonceprofilehistory
exists, avoidingfee bypass. Legacy nicknameinputalias retainedLOCAL.

Account.profileSettings{info_message,rename_count} persists with nickname+
Manda inONEatomicwrite; failure restores exact prior settingsref/absence and
wallet/name. Firstactualedit SCHEMA7; mandatoryquest+dispatcharrays, comments5,
bait6 andlinear4 coexist. Earlier1..6 withprofilemetadata reject;7withoutrecord
reject. No-editorhistory retainspriorversions; disablingpreservesowneddata.
Uniqueexistingwebtoken authorizesONLYitsowner; no pvidselector/gameallocation/
APBP recovery. LocalPOST /webview/my-info/update is replacementbackendAPI.

All186gameplayprograms/build/independentreviewPASS. Pure+state tests exercise
Unicode/legacyrepair/HTMLescape/VMbridge, real.tmp+renamefailures, free/paid
100renames, noops/funds/fee-bypass, self/peer/friend/discovery/loginpropagation,
all1..7schemas, actualcaptured4linear→5comments→6bait→7profile anddispatchhistory.
Compiled --fixture --exercise-profile P384/HMAC/AESnative token/URL→plainHTML/
JSONedit/free+paid100+ownerisolation→nativebrief/Login→restartPASS; report
 encrypted_profile_edit_fixture/profile_edit_restart_fixture/
 compiled_my_info_url_advertised TRUE. DisabledbaselineflagFALSE andoldfixture
unchanged. No AndroidnativeUIclaim ornewAPKreleaseowed.

ActualIABbrowserdummyaccount savedAuroraCaptain/status, displayedChangesSaved,
firstrenamefree andnextprice100; screenshotlocal/profile-ui-saved.jpg. Its
helperprocess35240/session14500 STOPPEDverified. Automaticapprovalreview
blockedcombinedtempfoldercleanup; test-onlyfolder retained underTemp (pathin
ignoredlocal/profile-ui-qa-session.json). No unrelatedprocess touched.
Docs profile-native-contract-2026-10-16.md, profile-webview-bridge-2026-10-16.md
and profile-editor-workflow-2026-10-16.md ownlocators/setup/limits. Country,
avatar/SNS/originalpage andnativeAndroidvalidation stillincomplete.

## Latest continuation: historical High-quality Bait purchases (2026-10-16)

Previous checkpoint2455e38 restored11libraryrequirements+atomicrecruitment.
This checkpoint restores actual optional LU003 stock purchases, independently
of missing fishcatch data. Goal ACTIVE; BlueStacks input hold persists. No
live profile/client/private-save changes, APK rebuild/install, originalasset
modifications, Collector/Docker/inference operations. Allstateproof disposable.

BLUSTONE_BAIT_SHOP_MODE=archive-2018-projection requires explicit
BLUSTONE_BAIT_SHOP_DAILY_LIMIT integer1..1000. Defaultdisabled. Historical
batch56line46idx2795 showsHigh-qualityBait x10/Manda6, filename2018-07-02;
medium-hightranscription, finalversionapplicabilityunproven. Daily12/12OCR is
NOTusedasoriginalcap. CurrentAmount9 NOTinitialgrant. Price6acrosstiers,
cap/UTCreset/rollbackclock/free-first/neutralmetadata are explicitLOCALpolicy.
Source+rawrowhashes resources/reference/fishing-bait-offer-2018.json pin
73e5c4a9b03d93edafbd8eb2e5fa794f042a4aef25508f50d8eef705f8a81682
(runtime verifies this pin; no sibling dependency).

Nativepopup GetBait(1)=LU003; actualMandaGcff020..06c andgoldGcfe1a4..1e6
send qty1/item_inst_id0, payment1/2; NOpriceparam. provide_qtyGaf09ee/09f4
storedglobalnode+24/GLOBAL_ITEM+8 thenpopupGcfd09a: x10pack, notrequestqty10.
OnlyMandamodeimplemented. Nativecallbackitem[].added drivesAddItemGf8bc5c..64;
target_inst separatelyupdatesbuy_cnt. Successitemqty10 is LOCALnominalgoods,
NOTabsoluteinventory. BothbaitcontinuationsignoreGOODS_INFO thenSetLure
refreshes actualstock andpack. Trueoriginalbackendqtysemanticsunknown.

NativeGetInstItemCnt FIRSTmatchingLUref, notsum: Gaeced2..cf14/Gaecf42..44.
Refuse ambiguousmultipleLU003rows (evenzero), lockedstock, overflow/invalid
packet/insufficientfunds/cap. ReuseonecanonicalstackorallocatesafefreshlocalID.
Neutraluse_type0/effectempty/thumbempty/rank1/sell0 metadata LOCAL; native
popupreadsname/desc/thumb only andAddItemdoesn'tchecktype. Notoriginalrowclaim.
Planbeforemutation; items/allocator/Manda/accountcounter persisttogether;
write/renamefailure restores exact priorarrays/scalars/counterref/absence.
Loadedgameonly, noAPBP/clockregeneration inpurchasepath. No newfishorcatch.

Firstcaptured Account.baitShopCounter promotesstateSCHEMA6. Older1..5with
counterreject,6withoutcounter/missingquestdispatcharraysreject. Comments5->6
andlinear4/5/6 coexist; no-baitaccounts retainprior1..5. Disabledmodepreserves
capturedstock+metadata, noforcedreset. Oldreadersreject6 insteadofdroppingcap.
No native nonce: eachfundedrequest buysanotherpack; absolute RefreshInven
LU003 repairsinventoryafterlostreceipt, notanexactly-onceclaim.

Pure/state/build/independentreviewPASS. Newstate test authenticatesbuy/ref/inven,
actual.tmp+renamefailures, exactwallet/stock/metadata rollback, dayroll/clockback,
schema6restart/oldschemas/corruption, actuallinearquestenrollment+dispatchhistory
and Arena messages surviving subsequentnonbaitwrite. All184programsPASS.
Compiled --fixture --exercise-bait-shop P384/HMAC/AES+processrestartPASS:
newstack10→sameinst20, free-firstcost6, cap2, pre-capforgeryrefusal, exactbytes
oncap, absoluteRefresh20, peer/originalfixtureunchanged; bothreportflagsTRUE.
Docs fishing-bait-purchase-native-2026-10-16.md and fishing-bait-shop-workflow-
2026-10-16.md ownsource/operation/limitations. NativeUIstillPENDING.

FishingBegin/EndWithSell actualfishIDs/art/pools/selection/grade/length and
baitconsumption remainmissing. Newimagefishnames/salequotes doNOTestablish
internalIDs orgradepricejoins; noFS001/FISH_01 artworkalias orcatchgrantadded.

## Latest continuation: corroborated library traces and atomic recruitment (2026-10-16)

Previous checkpoint834cd5a added optional historical005/006 requirements.
This checkpoint extends that profile to11 exact named base identities AND
repairs ordinary/guided recruitment persistence failures. Goal ACTIVE;
BlueStacks input hold persists. No live profile/client/private-save change,
APK rebuild/install, original-asset modification or Docker/Collector operation.

Historical quantities are002Mowgli40,003Nene80,004Tyltyl20,005Gerard40,
006Sylvester20,009Captain20,012KarlSteiner80,013Denali40,017Lapis20,
036Bear80,040Bibi80. Exact current bootstrap IDs/names were inspected; never
join from recalled numeric order. Nine additional quantities affect ONLY
existing material-profile library navigation collect_qty. No new exchange
whitelist members, acquisition links, ownership, stats, birth ranks or grants.
Default fixture/navigation unchanged; Guide payout stillLOCAL10.

resources/reference/hunter-trace-image-thresholds-2017-2018.json pins17 raw
TSV rows/nine source hashes, eleven joins, three exclusions. Runtime integrity
SHA2565c1b38f5dcddc4997f2f002a910ba70004efb472e736a620b25591c0e6afe402
is checked by src/trace-threshold-evidence.ts; exposed audit data is detached.
Lantern001 conflicting80vs20 and Vincent010 conflicting80vs160 are HELD;
Bright049 onlyone medium19/80 observation is HELD. Their navigation1 remains
LOCALfallback, never a recoveredprice. Raw conflicting pixels were not found
inside DataDump; Desktop originals NOTaccessed. Tyltyl004 usesWorld'sBestCook
observations, notInWonderland. Captain renamedplayernames stilltitle009.
Evidence describes historical image transcriptions, not finalversionauthority.

Reproduced real persist-throw bugs in PieceExchange AND guided37/1: traces
10->0, newcard/allocator+1 and guidedACK remained after failed save. Shared
exchange now prepares book before mutation; catch restores exact prior qty,
recruited tail/array, book ref and allocator. Guided caller supplies one real
persist callback for both recruitment+ACK; outer catch restores exact prior
tutorial ref. Native ordinaryconsumed_inst_list versus guidedconsume_result.item
unchanged. Funded ordinary repeats remain new paid exchanges; guided cleared
repeat is no-write/no-grant. No invented transaction nonce or backfill.

Focused tests/build/independent source and code reviews PASS. New tests use
isolated local/history imports, actual ID/name checks, all11values/3holds,
unchanged other profiles/ownership/acquisition/shop, and real .tmp/rename
failures after actually earned guide traces with exact all-account/game/nested
refs/bytes, one-write retries and restart. All182 gameplay programs PASS.
Compiled --fixture --profile current-e6-materials with historical flag PASS:
P384/HMAC/AES GetItem exact11+fallback,14references,139packages and process
restart; report compiled_historical_trace_requirements TRUE. No native UI
claim. See docs/trace-exchange-atomic-2026-10-16.md and updated historical
trace projection evidence. Native library/recruitment validation still pending.

## Latest continuation: image-backed historical trace requirements (2026-10-16)

Previous checkpoint b3b3c1c repaired Arena save-failure recovery. This
checkpoint consumes exact new DataDump manual image extractions to add an
opt-in historical Hunter trace threshold projection. Goal ACTIVE; no live
profile/client/private-save changes, original asset modifications or APK operations.
BlueStacks input hold and Server/Instrumented write boundaries persist.

BLUSTONE_TRACE_THRESHOLD_PROFILE unset/local-fixture retains Sylvester006=10,
Gerard005=20. archive-images-2017-2018 uses historical20/40. Unsupported or
empty settings refuse at import; restart to change it. Frozen array AND rows
keep GetItem, PieceExchange and existing guided37/1 on one selected policy.
Item identities, acquisition/drops and generated ownership remain LOCAL.
No rank-wide inference, final-version threshold claim or active activation.

Pinned DataDump batches04/28/55 corroborate Sylvester46/20+39/20 and
Gerard55/40+21/40+7/40. Filename-derived dates2017-06-30/2018-05-21 are not
verified capture metadata; original transcriptions were used, no new visual
reread. Native type3/exacteffect PostProcessG87d348/G87d3c8/3ca supplies
collect_qty; floor/count arithmeticGce1252/56/5c uses that threshold. Full
source paths, exact lines and SHA256s live in
docs/trace-threshold-image-projection-2026-10-16.md. Root rechecked all three
file hashes and selected source rows; independent source/code review passed.

Critical compatibility boundary: Search GUIDE_TRACE_QTY is now explicit
existingLOCAL10, no longer derived from recruitment threshold. New guide
awards and retained1/10 receipts remain unchanged in both profiles, including
default-save reopened under historical. No schema change/backfill or grant
increase. Historical20 requires ten more earned traces after guide10; tutorial
Recruit refuses at10 rather than funding an unearned Hunter. Search replay
keeps reward preview10 but returns item:[] as before, avoiding duplicate grant.

Isolated-process tests cover default/explicit local/historical/invalid startup,
exact two-Hunter references+debits, shortages/locks, import snapshot and deep
immutability, actual disposable mission→guide Search10→restart/replay, default
save→historical read with exact bytes and tutorial eligibility. All180 gameplay
programs, focused tests, TypeScript build and independent review PASS.
OpenAPI/README/.env.example document the opt-in and original-vs-local boundary.

Next data opportunities: these same image rows also show named other-Hunter
trace denominators (e.g. Mowgli40/Nene80), but no additional binding or exchange
is implemented here. Validate identities/consumers before extending the
historical projection; never replace all missing navigation thresholds with a
rank-wide guess. Native rendered validation remains pending.

## Latest continuation: retryable Fight Club persistence failures (2026-10-16)

Previous checkpoint aff2d81 restored actual local friend standings. This
checkpoint reproduces and repairs real Arena mutation-before-save failures.
Disposable failed Enter retained deck count1->3; Start/completion likewise
had no rollback for BP/attempt/reward/counters/receipt. arenaRequest now
snapshots only fields its transitions own and restores original nested
references on write/rename exceptions. Existing formations survive; only
appended decks are removed. Failed completion retains the exact active
attempt and prior receipt so a successful retry settles normally once.
Native payloads and existing LOCAL economics/no-nonce limitations unchanged.

Boundary begins AFTER existing gameFor resource recovery/migration; that
separate behavior is not rolled back here. tests/arena-atomic-state.ts uses
fixed time, actual .tmp write and rename blockers, no4/5 vs existing4 entry,
Start without Enter, winning/losing failures, successful retries, no-write
receipt replay, exact nested object references, unrelated accounts and restart.
179 gameplay programs/build/independent review PASS; compiled encrypted multi-account Arena
rankings+actual earnings+restart proof PASS. See
docs/arena-atomic-transitions-2026-10-16.md. OpenAPI updates only the three
relevant Arena transition descriptions. Goal ACTIVE/native UI pending;
no private/live/APK/Docker/Collector/inference operations. Input hold persists.

## Latest continuation: real local Fight Club standings (2026-10-16)

Previous checkpoint9783a56 restored persistent Fight Club messages. This
checkpoint adds /arena/GetFriendRankList from actual saved local ratings and
replaces the own rank1 fixture across GetMyRank, Enter and SaveComment with
one shared local standing. Goal ACTIVE; native ranking UI remains PENDING.
No live client/private save, APK, Collector, Docker or inference operations.
BlueStacks input hold persists; all validation uses disposable server state.

RequestFriendRank Gf60ae4 sends auth5 only; route Gf60d18, callback Gf6109c
invokes ParseFriendRanking G94616c. ret_data.list replaces FC+22c; each row
pvid/rating_point/rank/win/lose is effective U32. PVID lowword G9462f0
stores with highword0 G946322. UI Gff4f76..8e chooses own row vs actual
UserPool profile; it does NOT append omitted self. Full evidence and limits:
docs/arena-rankings-native-2026-10-16.md.

LOCAL population: self always plus loaded same-server real accounts with
existing deck4/5, win/loss or active Arena attempt. No NPC, grant, backfill or
new enrollment journal. Sort rating DESC, exact PVID ASC ties, sequential
one-based ranks; original world/season/reset/tie law still unknown. Friend
visibility requires accepted relation and mutual block checks. Filtering
retains rank gaps; hidden participants keep positions. Visible wide PVIDs
refuse instead of aliasing native U32, while scalar own ranks remain valid.
Direct loaded maps: rank reads never gameFor, regenerate energy, create
games, initialize decks or persist. SaveComment full own profile now retains
actual shared rank instead of resetting the native cache to1. Enter keeps
its existing independent deck/clock behavior. No battle receipt scalar rank
added: BattleComplete still uses the original prev/cur counter grammar.

Global ranking success remains UNRECONSTRUCTED: authenticated explicit2001.
Native RequestWorldRank Gf60294 sends U32 page/page_scale; UI page1/scale10.
ParseWorldRanking G945e9c requires season_no plus full ParseDefender perrow,
not compact friend rows. Complete source-compatible opponent projection and
original global placement remain missing; no invented empty-deck success.

Pure/state tests use actual Enter/Start/Complete ratings, PVID ties, rank gaps,
self without Enter, fresh friends, both blocks/unfriend/cross-server, U32
corruption/refusal, elapsed-clock and missing-game immutability, shared rank
through full profile updates and schema5 restart with quest/dispatch history.
Independent review found no actionable issues. No APK rebuild/release owed.
178 gameplay test programs, TypeScript build and independent review PASS.
Compiled --fixture --exercise-arena-ranks PASS: separate P384/HMAC/AES
owner/friend/nonfriend connections earn10/30/20 through accepted server
battles; owner rank3 shared across own profiles, friend ranks1/self3 with
nonfriend gap2, global2001. Actual process restart preserves ranks/messages;
read/no-op receipts preserve exact save bytes and friend credentials retain
its own rank1. Report flags encrypted_arena_ranking_fixture and
arena_ranking_restart_readonly_fixture TRUE. Fixture-only/exclusive flag
guards refuse unsafe combinations before runtime/state access.
OpenAPI regenerated; only four Arena path contracts changed semantically.

## Latest continuation: persistent Fight Club messages (2026-10-16)

Previous turn was progress:fc8e234 ownedleader+atomicparty saves. This turn
restores /arena/SaveComment, persistssettings andreturnsEXACTfullnativeown
battleprofile. Goal ACTIVE/nativeUIeditingPENDING. No directlive/private/
profile/client operations performed; allstate verification disposable.

NativeCSRSyncFC.RequestUpdateMeGf6193c takes3nullableCstrings: start_message,
win_message,lose_message (nullptrOMITSkey), JSONdumpGf61c2c→comment_info
FORMSTRINGGf61c36, auth5, /arena/SaveCommentGf61d5a. No numericmessage-type
wirefield. UIpopup0start/1win/2lose isLOCALswitch, passesALL3cachedstrings.
ReqUpdateMeCBGf62154 guardstransport0+signedbodyresult1 thenParseMeGf62212..26;
ParseMeG946994 readsret_data.user.battle→ParseUserG9430f8→REPLACESowncache+118.
Thusret_data:{user:{battle:COMPLETEprofile}} mandatory; 3stringsalone/{}unsafe.
No GenericSyncUser/wallet/itemparse inthiscallback.

src/arena-comments.ts partialknown3keys, completevalidatedstorage, current
localdefaults unchanged. LOCAL128Unicodecodepoints/losslessUTF8/nonempty/
noC0controls; originalserverlength/clearinglawunknown, UIemptyinputreject
observed. No trim/casefold/profanityrulederivedfromGuild. {}noopnotcreate
prefs; firstexplicitpatch capturesfull3defaultsEVENsameasdefault; equal
existingupdatesackwithoutwrite. Server-owned Account.arenaComments, NOT
clientextra_data. ArenaEnter.user.battle all3actualmessages andrealuserdetail
win/losepropagate; notice/NPCfixturedefaultsunchanged.

Settings-bearingstate nowVERSION5: Accountpreferencesstrictlyvalidated;
mandatorydispatches/questsarraysevenempty; existinglinearjournalsallowed4OR5.
Older1..4withprefsreject;5withoutprefs/malformedfields/missingarraysreject.
Oldwriters' explicitversionguards refuse5 ratherthansilentlydropmetadata.
Comments-freeaccounts retainversions1..4. Registrationextra_data remains
opaque/unchanged andcannotseedserver-ownedsettings. No directprivate-schema
promotion. Futureoldrelease rollback must respectversion5onceprefsareused.

arenaCommentAction auth+directloadedgameMap (no gameFor/regen/alloc), plans
text/fullArenaProfile andvalidatesnativeU32counters beforeanymutation. Full
receiptpreservesactualpvid/league/rating/win/lose plus existinglocalrank/
season/refreshdefaults. Persistfailuredelete-vs-restoreexactoldprefsreference;
no partialsuccess/ownership/wallet/ranking/attempt/clock changes. Empty/equal
requestcachebodyfullcorrectwithoutwrite.

176 gameplayprograms/build/independentreviewPASS. Unicode/patch/noop,
actualArenaEnter+realprofilepropagation/auth/peerisolation/metadata injection,
.tmp+renameexactrollback, old1..4stability/v5restart/downgrade/corruption and
nonemptyquest/dispatchhistory preservation covered. Compiled--fixture
--exercise-arena-comments ECDH/HMAC/AES fullprofile/preference-onlychange/
no-write repeat/details/schema5processrestartPASS; flagTRUE. Baselineflushes
priorlazyresource reads beforeexactSaveCommentgamecomparison. OpenAPI
regenerated; docs/arena-comments-native-2026-10-16.md ownsprovenance/limits.

No APK rebuild/install/release owed. BlueStacksinputhold persists; workonly
Server/Instrumented; DataDump/retainedworkspace read-only; Collector/Docker/
inference untouched. BroaderFightClubranking/refresh/originaleconomy and
othergameareas remainincomplete; nofullgameparityclaim.

## Latest continuation: owned leader selection and atomic formations (2026-10-16)

Previous turn was progress:c6266e5 real5-slotdetailedprofiles. This turn adds
REAL /card_handler/SetLeader and repairsreproducedSetDeckwriterollbackbug.
Goal ACTIVE; no directliveclient/profile/private-save operations performed.

NativepopupSetLeaderGdd0bf8 onlydrawsUIbool; actualrequestsiteGdd53dc..3e6
passesselectedcardIDFULL64→CSRSyncGlobal.RequestCardLeaderGf65fa8.
Builderauth4 app_code/app_ver/pvid/otp (NOmarket), target_inst_id Gf660e0,
literalcard_handler/SetLeader withoutleadingslashGf661dc. Routercanonical
/world path isNOTused; /card_handler/SetLeader nowrealhandler. Callback
Gf66560 guardstransport0/result1 beforebodyret_dataSCALARFULL64Gf66658,
theninventoryleaderwritesGf66798/7c4. Noobject/prevcur/cardgrant reply.

planLeaderSelection exactcanonicalpositiveU64 str/safeNumber→actualowned
SAFE-IDsubset, selectedpublishedref, ambiguousIDsrefuse. No guessedrole/
rank/lockrule; LOCKEDownedtargeteligible. Changedselectionduringordinary/
Search/ArenaactiveLOCALrefusal; sameleadernoopallowed. LOCALfree,no stats/
items/deckreordering. LoadedgameMaponly/no gameFor/energy/ownershipcreation.
Persistnewleaderwordatomically; write/renamefailure restorespreviousword.
Identicalrequestackwithoutwrite. Lobby/details reflectactualsavedleader.

RealSetDeckfailure reproducedBEFOREfix: .tmpdirectory→persistthrows,disk
unchanged,BUTmemoryformationchanged/originalarraylost. RegressiontestRED
thenGREENaftermethodrollback. Validwholebatchplannedbeforemutation; exact
originalarrayrestoredonwriteORrenamefault. Same-normalized type+5ordered
slots noopack (requesttypeorder/trailingzerosirrelevant) withoutpreset
reordering/writer/regen. Invalid/missinggame/elapsedclock operationspreserve
snapshots. ExistingSearch/Arenaformationguardsretained. OrdinaryEXP false
hypothesisDISPROVED: Startsnapshot2Hunters→changefutureformation→Complete
stillawardsBOTHoriginalIDs10EXP; no EXPmodel/newordinarypartyguardchanged.

174 gameplayprograms/build/independentreviewPASS. Productiontests native
no-market/scalar/lockedtarget, invalidU64/unknownref/auth/activeguards,
fullgame/account/nestedrefs/file exactfaultrollback/retry/noop/elapsedAPBP,
restart andprofileleaderreflection. Compiled--fixture--exercise-leader
ECDH/HMAC/AES actualownedselection/scalar/soleleaderworddiff/no-write retry/
lobby+detailafterrestartPASS, encrypted_leader_selection_fixture:true.
BaselineflushespriorGetCardInvenlazyclockupdateswith2reversiblelocktoggles;
exactleader-onlyassertionretained. Fixtureguardrefusesprivate/preservedand
otherexercisecombinations. NativeUIleaderbutton/label/pixelsUNVERIFIED.
OpenAPI regenerated. Docs/leader-selection-native-2026-10-16.md and
 docs/owned-leader-and-formation-transactions-2026-10-16.md.

No APK rebuild/install/release owed. BlueStacksinputhold persists; workonly
Server/Instrumented; DataDump/retainedworkspace read-only; Collector/Docker/
inference untouched. Broadercontent/economy/combat revivalstillincomplete;
FriendlyBattleInfo remainsguardedpendingidentity/nativeflow validation.

## Latest continuation: real detailed player profiles (2026-10-16)

Previous turn was progress:01843d4 completedall3inventorysyncmodes. This turn
/world/GetUserDetail nowserves actualsavedself/eligiblepeerparty details;
no new borrowedownedcards or battleadmission. Goal ACTIVE/nativeUIPENDING.

NativeAsyncRequestUserDetailGf66944 sendsauth5+list(JSONnumericU64vector),
nooriginalthree-profilecap. CallbackReqUserDetailCBGf671c0 requiresresult1
thenParseUserDatailInfoGf6e240 consumesBAREret_dataarray. CRITICALresponse
pvid narrowsU32 (Gf6e388/3b0/3b8) despiteU64requestIDs; alias-wideIDsREFUSE.
CardinstIDleaderANDnumbered FULL64; loopSLOTS1..5 PLUSleader. ZeroIDskips
allocation/strictfieldreads (Gf6ecd6..da), NEVERleaderfallback. Nonzero rows
needstrictref_id/skin_ref_id, U32rank/rank_up/awake/overcome/EXP/5skills.
Rootgroup_exp/vip_exp/league/rating/awake/prev_rank U32; stage_id andwin/lose
messagesstrictstrings. NOequipment/Gemdetailfields inthisparser.

src/user-details.ts exacttargettokens→U32bound, LOCAL50INPUTcap andfirst
orderdedup. Pure[]decoderallowed; stateROUTEretainsLOCAL1minimum. Actual
leader+ordinarydeck1 validated, all5positions emitted; zero ONLYinst_id_N0,
no syntheticclone orfallback001. Actualgroup/VIP EXP, skills/ranks/skins,
Arena league/rating projected. This DETAILroute fixespriorVIP0/empty-slot
leaderclones/fifthslotmissing; oldflatlobbycompatibilityhelperunchanged.
StoredcardIDs remainpositiveSAFEsubsetofnativeU64. Stage displayLOCALlast
actuallyearnedpublishednormalstage orfirstknownstageforfreshowner(NOclear).
awake0/prev_rank0/emptymessages LOCALneutral/notinventedoriginalhistory.

StateuserDetails auth+self oractualmutuallynonblocked SAME-serverpeer,
includingdiscoverycandidates(noinventedfriendrequirement). Actualaccount
lookupPRECEDESnotice/Arena fixture branches, preventingidentitycollision
privacybypass. Unknown/unready/blocked/other-server/missinggame/malformed
mixedbatch failsWHOLEresponse. DirectgameByPvid, no partyProfileSnapshot/
gameFor/energyregen/ownershipallocation/persist. BareprimitiveDTOs detached.
Knownnotice/Arena presentationfixtures preserved, noactualownershipclaim.

171 gameplayprograms/build/independentreviewPASS. Productiontestactual
Supplyvisit→LoginBonusReward VIP20, SkillUp,missionwinEXP,Gachaownedrecruit,
SetDeckreorder/zeros/fifthslot thenreaddetails. Auth/U32/mixed/blocks/server/
missinggame/ref/leader/numericfailure,exactnestedrefs/file/elapsedAPBP and
restart covered. Compiled--fixture--exercise-social verifiesrealcandidate
BEFOREfriendship overECDH/HMAC/AES, actualsavedleader/VIP/5slots/zeros and
byte-preservingread, identicalprofileafterprocessrestart. Nativeprofile
pixelsremainunverified. OpenAPI regenerated; docs/user-detail-native-2026-10-16.md.

No private/liveprofile/save/client/APK/UI change orreleaseowed. BlueStacks
inputhold persists. WorkonlyServer/Instrumented; DataDump/retainedworkspace
read-only; Collector/Docker/inference untouched. Originalbackendparty/stage/
historyselectionandfullgameparityremainincomplete; FriendlyBattleInfo stays
2001pendingidentity/preparationstrategy/nativevalidation.

## Latest continuation: all three inventory sync modes (2026-10-16)

Previous turn was progress:51280c6 targetedcard-onlysync+guardedworldrefusals.
This turn closes distinct ITEM/COMBINEDnativeconsumers and implements both.
Goal ACTIVE. No live/private/client/profile/UI/APK change or release owed.

ReqSyncItemInstance::$_2 E0: RTTI/vtableG218cea4→invokeGf716e8, result1guard
Gf7170a, ret_data.itemGf71714/71e→SetItemGf71964. Combined::$_3E0: builder
Gf6d9b8..9be explicitlyinstallsvtableVA217cf24 (file217bf24), invokeGf721b4;
result1guardGf721d6..dc, itemFIRSTGf721e0..→SetItemGf72432; cardTHEN
Gf72524..→ParseCardInst/RemoveCard/AddCard. Exactitemfieldsinst_idU64,
ref_idSTRICTSTRING,qtyU32, OPTIONALbuy_cnt_gold/manda U32default0.
SetItemGaec33c erases/replacesSAMEFULL64INSTANCE evenqty0; notAddItemdelta,
notref-widedelete/aggregate orwholeinventoryclear. Multipleownedstacks/ref
arevalid. Unlistedstacks remain; no Gemselector or lock parse is recovered.

ServerState.refreshInventory nowadmits card_inst_list, item_ref_list, orboth.
Atleastone selector required; absentchild notreturned; combineditemthencard.
Bothprojectionsvalidatedbeforeresponse→invalidmixedrequestNOPARTIALsuccess.
src/inventory-item-sync.ts exactlosslessstringrefs, LOCAL1024cap/requestorder
dedup; allmatchingownedstacksinclzero, absolutecounters/extra data detached.
RETURNEDrefsmusthavepublishedGetItemmetadata; unrequestedunknownmetadata
retained. Never-ownedrefs→noitems(upsertNOPATCH), no inventedzeroID orclaim
ofcacheddeletion. Optionalcounterskeptomitted→native0default; no manufactured
originalcounterhistory. ExactpositiveU64 IDs inclcanonicalstringstorage;
number/stringaliasesduplicate-refused, unsafealreadyroundedNumbersrefuse.
Wire unsafeIDs areNUMERICJSON.rawJSON, not strtod-roundedstrings. StoredIDs/
qty/countersareunchanged. This read's full64 support doesNOTdeclareallother
itemmutators readyforwide-importedIDs. CardIDs remainexistingSAFEsubset.

DirectgameByPvid only; no gameFor/energyregen/persist/alloc. UseItem and
FriendlyBattleInfo remainauth2001, not restored successfulmutations/combat.
Previouscard-only refusal statements below/docs areHISTORICAL/superseded.
Docs/world-item-combined-sync-native-2026-10-16.md exactowners+currentlimits.
OpenAPI source/JSON/YAML updatedforall3modes/nativeUIPENDING.

169 gameplay programs/build/independentreviewPASS. State test executesreal
SkillUpwithdeclaredLOCALmaterialrecipe→zero tombstone, actualcardlockchange,
thenitem/combined/fullDTOsync. Multiple/zero/lockedstacks, purchasecounters,
U64numericwire+storedstring/restart, auth/foreign/invalidmixed/publishedmeta/
noGameAllocation/elapsedAPBP andexactnestedrefs+savedbytes covered. Compiled
--fixture --exercise-inventory-sync seedsTWOexplicitAIRSHIP_TICKET teststacks
above32bits (onezero,counters3/4), verifiesECDH/HMAC/AES all3modes+restart/
bytepreservation without stockchange. Flag refusesprivate/preservedtargets
andotherexercisecombinations; no acquisition/balance inferredfromfixture.

BlueStacksinputhold persists; workonlyServer/Instrumented; DataDump/retained
workspace read-only; Collector/Docker/inference untouched. Nextpursuereal
progression/itemeffectlaws orfriendlyidentity/preparation+nativevalidation;
don'tequatecorrectinventoryhydrationwithfullgameparity.

## Latest continuation: targeted card inventory sync (2026-10-16)

Previous turn was progress:9240d50 real friend campaign records. This turn
replaces /world/RefreshInven's genericmock for CARD-ONLY requests with real
absolute owned DTOs; /world/UseItem and /world/GetFriendlyBattleInfo now
explicitly refuse unsupported success paths. Goal remains ACTIVE.

Native ReqSyncCardInstanceGf6b8bc sendsauth5+card_inst_list numericU64JSON.
RTTIvtable G218ce24→invokeGf70ccc provesmatchingcard-onlysecondcallback;
result1guardGf70cee..cf4, ret_data.cardGf70cf8/d02, eachrow ParseCardInst
Gf70dc0→RemoveCardGf70dee→AddCardGf70e60. This is absoluteper-cardreplace,
notEXPdelta/fullrosterclear. ReqSyncItemInstanceGf6c604 sendsitem_ref_list;
combinedGf6d354 sendsboth; their specificconsumers remainUNPROVED.

src/inventory-card-sync.ts decodesnumericU64tokens EXACTLY beforerounding.
ExistingownedcardIDs arepositivesafeNumber subset. LOCALinputquota1024,
requestorderdedup, wholebatchrefusalunknownIDs. Emptycardlist→{card:[]}.
No tombstones/ghostdeletion/grants invented. Anyitem_ref_list presence,
including[]/null, refusesitem/combinedmode. Stateauth+gameByPviddirect+
ownedcompatibilityguard; no gameFor/energyregen/alloc/persist. ClonedFULL
ownedDTO preservesrank/EXP/skills/equipment/lock/carry. Othercallersupplied
objects cannotenlargeownership orwrite inventory.

UseItemGf6ab8c sendsauth5+inst_idU64,target_idU64,qtyU32; successcallback
Gf6b2f4 wouldparseachievement/consumed_item_list DELTARemoveItem andtarget
rank/rank_up_cnt/EXP.cur. Effects/eligibility missing; now2001beforecachewrite.
FriendlyrequestGf67368 sendsauth5+target_pvidU64; matchedcallbackGf67a34
requiresresult1 thenret_data.rival→ParseFreindlyBattleRivalG944790→exact
ParseDefenderG943958. Dense deck.inst_NOBJECT, fullcardDTO, gemcollection,
chain/book structs/profile/battle metadata required. refresh_datetime is
numericFULL64 (earlierstrictstringhypothesis corrected, noArena fixturefix).
Attackerusesdeck4; targetdeck5 isNOTrecoveredlaw. Same-local-account-ID
reuse is unsafe toassumesafe: cardIDs feedactorserial+880/884 andglobal
FindActorDataG9dd49c comparesONLYserial, no camp. Ambiguitysourceproved;
noactualnativecrash/misrouteobserved andotherremapnotuniversallyexcluded.
No savedIDrenumbering/aliases introduced; friendlynowauth2001, notmockrival.

167 gameplay programs, build and independentreviewPASS. Actualproduction
namespace locktoggle/SkillUp thenabsoluteDTOsync tested; malformed/full64/
foreign/mixed/unsupportedmodes/auth/detachment/elapsedAPBP/missinggame/
exactgamereferences+savedbytes/restart testsPASS. CompiledECDH/HMAC/AES
exactownedcardDTO+emptybatch+unsupported2001+readbytepreservation+process
restart passedagainstDISPOSABLEstate. OpenAPI source/JSON/YAML updated.
Docs/world-use-item-and-inventory-sync-native-2026-10-16.md and
 docs/friendly-battle-preparation-native-2026-10-16.md holdexactowners.

No private/liveprofile/save/client/APK/UI changed; no releaserequired.
BlueStacksinputhold persists. Work only Server/Instrumented; DataDump and
retainedworkspace read-only; Collector/Docker/inference untouched. Nextclose
specificitem/combinedsynccontinuations or friendlyidentity/preparationflow;
nevercopyneighbor inventory schemas or presentparse-onlyfixtures ascombat.

## Latest continuation: real friend campaign records (2026-10-16)

Previous turn was progress:52dce74 original Gem anvil and historicalMirage
observations. This continuation replaces /world/GetFriendMissionRecord's
malformedgenericmock with a real authenticated read-only social/campaign
projection. Goal ACTIVE; native map-marker pixels stillunverified.

Native CSRSyncMStage.GetFriendMissionRecordGb46468 sendsAUTH5ONLY. Exact
second-chaincallbackGb4b300 requiresresult1, selectsret_dataGb4b328..32,
thenSetFriendMissionRecordListGb7172c clearsentiremap+270 beforeparse.
Successret_data is BAREARRAY of{pvid:U64,profile_url:STRICTSTRING,stage:STRICTSTRING}.
No stars/count/nickname/stage_id field belongs here. Duplicatepvidfirstwins
natively; localproducer emitsoneunique row. GetStage...Gb71580 matchesstage
exactlength/bytes. Original backendplacementlaw not recovered.

LOCALplacement policy now chooses lastactuallyearned ordinarypublishedstage
in currentarea/link order. Uses earnedStageOrders: explicit[] overridesold
counts, noncontiguous flags preserved; historicalstage_stars/clearIDs fallback
onlywhennoflags. No unlocked/selected/active/loss/unknownstage/diagnosticseed
stars canmanufactureprogress. Onlyacceptedactualsame-serverfriends with
bothdirectionblockvisibility via localSocialProfile. Fresh/no-loaded/zeroearned
peer omitted; original100x100 portrait remainsLOCALfallback. No arbitrary
requesttarget/stage/list/profile_url selector is honored. PVIDs useexisting
positive safe local IDs within nativeU64. Direct gameByPvid.get only;
NEVER gameFor/regen/alloc/persist for this read. No state-schema migration.

165 gameplay programs and buildPASS. Productionnamespace test coversactual
request→accept andmissionStart→Complete[0,2], pending/active/loss/unfriend/
blocks/cross-server/auth/forgedselectors/missinggame and exactsavedbytes,
gamereferences/energyanchors acrossread/restart. Pureprojection fallback/
ordering/unknownstage/detachment testsPASS. Compiled independent verifier
--fixture --exercise-social passedECDH/HMAC/AES bareemptyarray+bytepreserving
read andprocessrestart; earnedrowproducer coveredby state test, not that
cryptedfixture. OpenAPI source/JSON/YAML regenerated with exactschema and
local/nativeverification limits. Docs/friend-mission-record-native-2026-10-16.md.

No private live save/profile/client/APK or UI touched. BlueStacksinputhold
persists; Collector/Docker/inference offline. Work only Server/Instrumented;
DataDump/retainedworkspace read-only. Next continue actual supportedgame
systems/content; don'tinfer Mirage or Gem settlement fromdisplay metadata.

## Latest continuation: original Gem anvil display and Mirage observations (2026-10-16)

Previous turn was progress: f0b03e9 closed original Mirage layer resources.
This continuation decoded LEVELING21RWresources/exactEOF18524: no Mirage
floor/enemy/reward/rotation catalogue there. See original inventory doc;
LEVELING_M name alone is NOT a proved Mirage selector. Goal stays ACTIVE.

New original ANVILHEATED in LEVELING.jet:14destinationlevels2..15, exact
pack/header/bounded-inflate/RW pins. Native LoadAnvilStatus storesbaseF32
and converts thirdCSVfloat32→U32→BYTE. E.g6.4→6 and0.6→0; rawdecimals are
not backend compensation. Actualconsumer CSRPopUpGemLevelUp.Anvilheated:
CreateView copiesGem.level+1c→popup+6b0 andGem.level_up_failed+28→popup+6b8;
then destinationcurrent+1 uses signedlookup. Missingrow is0/0/255 sentinel,
not safezeroodds. MULwrap32→S32→F32product thenF32baseaddition. U32failure
words preserved (highbit/negativewrappedproduct tested). Result feeds an
UNCLAMPED percentbadge; a separate formatting/parsing path precedes heat.
Heatstage isF32 min(F32(F32(percent*255)/100),255)/255; upperclampONLY.
Pure src/gem-anvil.ts exposes source rows/preformatpercentage/separateheat,
not exacttextformat or RNG. No GetGemLevelUpPrice possibility/compensation,
fees, wallet, growth or successful/failed settlement law changed or inferred.
Source: docs/gem-anvil-native-2026-10-16.md. Independentnative review passed.

New DataDump manual lane observations documented with6TSVhashpins in
 docs/mirage-historical-image-observations-2026-10-16.md. HistoricalFloor13
shows3completedstairs;83/121showStage9;122showsLastStageabove8/7/6.
2018currentboostcohort001/003/002/004 andnext008/005/021/006 observed with
2Daysremaining, NOT a currentcalendar/epoch/multiplier. Current/highest/
percentile separate. No originalRuinsenemies/perstairpayouts/registrationrule
recovered. ForestofMirageevent rewards and playerchat anecdote stayseparate.
Older Mirage cache doc corrected for current namedresources/ENVselection.

163 gameplay test programs and build PASS; finalfocused Gem anvil test also
covers separateintermediateF32rounding case3355445failures→33554548, not
singlefinalround33554552. No client/APK/profile/private-save/UI changes;
BlueStacksinputhold persists. Work only Server/Instrumented; DataDump and
retainedworkspace read-only. Collector/Docker/inference untouched.
Next continue original area/settlement/data recovery; none of these proofs
makes Mirage playable or establishes full Gem upgrade production parity.

## Latest continuation: original Mirage background dependency closure (2026-10-16)

Previous goal turn was progress:0b1bf58/ca453ca committed original JET names
and corrected environment selection. This continuation closes three more
resource gaps. Goal ACTIVE; no live input/state/profile/APK change. Preserve
BlueStacks input hold, DataDump read-only and Server/Instrumented edit scope.

Original LEVELING.jet COMMON, not COMMON_DESC, supplies layer suffixes:
longlongD/longC/shortB/shortshortA/windowE. Exact pack/header/bounded zlib/RW
length/BOM/JSON pins now guarded in src/mirage-backgrounds.ts. ENVkeys2/15
both require STI002_D1x2,C1x2,B1x2,A1x3,E1x2. Decimal111 repeats variant1.
Separate originalMirageLayerDependencies pins ST002+index then proves all5
AT→S2→I2 asset chains. D/E share I2 M7UX9J; do not invent distinct textures.
No automatic environment-ready publication, original floor assignment or
live rendering claim follows from these dependency proofs.

Native CRMAnim2.Load ATconsumer closed: type2+transform40+opaqueByte1+
countU32, eachframe full64SpriteKey+durationF32+tagLenU16+opaqueTagBytes.
Opaque byte is NOTboolean (original values include255/224/112/34). Native
RM10to38→LoadSprite2 is explicit. Tool now supports bounded exactEOF AT,
keeps invalid shapes unsupported and refuses invalid supported references.
S2 now supports bounded1..1024 image lists/zeroaux, full64 keys/signedpoints,
order/repetition preserved. ST_SHA82byte two-image form closed; all8 ST002
ATs now have supported S2→I2 chains. Singularfields retained onlycount1.
Generated MIRAGE/ST002 indexes and Nodepins updated reproducibly.

Native LoadJETBlockG110aff8 compression branch nowclosed: compares header
word1 decoded and word2 stored; equal rawread, otherwise RMDecompress via
inflateInit_/inflateZ_FINISH/inflateEnd. Word0 universal assembled-length
meaning and general multipart constructor behavior remain unclosed. Strict
offline exactEOF/bounds/unique names/part order are additional LOCAL policy.

162 gameplay test programs passed; finalmultiimage/indexchanges rechecked
with both focused resource/background programs, nine Pythoncases and build.
Docs: jet-at-animation-consumer-2026-10-16.md,
jet-native-compression-consumer-2026-10-16.md and
mirage-original-common-background-prefixes-2026-10-16.md under docs/.
Original Mirage floor/grade/balance/enemy/rotation/reward/registration data
remain missing. No nonempty GetInfo run or playable-Mirage claim. Next use
these decoded resources with original run evidence, or apply decoder to
other unreconstructed game area dependencies; no guessed stat/loot grants.

## Latest continuation: original Mirage resource bindings (2026-10-16)

Goal ACTIVE. Work only Server/Instrumented; DataDump and retained workspace
read-only. BlueStacks input hold persists; no live input, profile activation,
private state change, APK rebuild/install or release in this milestone.

Original JET names now closed through CRMResMap.ExtractJETInfo/GetResListinJET
and RM10to38: uint64 header+12, base38 alphabet0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ._.
Do not use CRC guesses or Number for full64 name keys. Bounded Python indexer
scripts/resources/jet-index.py reproduces MIRAGE71chunks/60resources (30I2,
30S2) and ST00224chunks/24resources. All30 Mirage66-byte one-image S2 sprites
resolve exact full64 I2 references, transform40bytes and signed point offsets.
MRG002 nine-sprite owner matches original KO/MIRAGE/MIRAGE_STAIR BG_STAGE.
Node mirage-resources.ts pins BOTH original pack and generated index before
returning detached maps; tests regenerate full reports independently. Generic
native compression semantics remain unclosed: nextowner LoadJETBlockG110aff8.
Equal-size/raw-versus-zlib is validated strict pack profile, not universal JET.

Mirage battle selection is separate: stage.res_prefix override else selected
postfix -> first exact digit text in ENV.PreFix -> ALL matching ENVmapkeys ->
random selection. CSVcolumn0 is exact stringkey. Original selector002 matches
STI002 ENVkeys2 AND15. requireMirageCombatCache now requires complete supplied
environment coverage; it no longer demands literal002 sprite. base.bg_res
presence remains additional LOCALUIpolicy, not battle environment provenance.
BG_M_INGAME is hidden shade decoration, not parallax selection. MIRAGE package
presence on disk does not establish active current-e6 client deployment.

All161 gameplay test programs, six Python indexer cases and TypeScript build
PASS. See docs/mirage-native-jet-name-index-2026-10-16.md and
 docs/mirage-original-ui-resource-names-2026-10-16.md. Original floor/grade/
balance/enemy/rotation/reward and registration producer remain unknown; no
nonempty GetInfo run publication or playable-Mirage claim. Next close layer
construction and remaining original run data without guessed assignments.

## Latest continuation: local linear quest sequences and preview wire correction (2026-10-16)

Existing local-fixed quest policy optionally includes linear:{references,rules}.
Explicit type3 local_ rows/gold-only, positivestrictlyascending configuredserials,
one rule perrow, disjointdailyIDs, combineddaily+lineartargetsum≤10000. Fresh
explicitowners enrollcapturedladder index0/cur0; refs/rules/ordering/rewards
freeze inownerjournal. Existingdaily-onlyjournals NOT silently backfilled.
OnlyCURRENTlinear row progresses onmatchingstrictordinarynativewin; daily
canprogressinparallel. Fulltargetdoesnotadvancebeforeclaim. Exactid/serial/
target+earnedcount/minstage required; gold/index/cur0 advanceatomically.
Oldcompletedprefix claimrebasesCURRENTtask/terminal/currentgold, noaward/write/
rewind. Indexdefinesclaimedprefix; restorevalidatesseenminimum/cur/serialdomain.

CRITICAL nativewirecorrection: GetRefList previews AND linear rows require
reward JSON STRING (strictstringthenJSON::parse), NOT internalobject. Earlier
dailyobjectwirewaswrong, nowprojectedonce; internalconfig/journalobjects remain.
Successfulclaim ret_data.reward remains OBJECT specializedgold.cur. Source
docs/quest-reward-string-wire-correction-2026-10-16.md; no APK patch needed.
Nativeone-slotlinearcache receivesonecurrentfullrow. Finalclearing MUSTsend
fullEMPTY-ID tombstone withstringfields/zeroUINTcounters/rewardzeroJSONstring;
[]/null/{}cannotclear safely. AllComplete/lobby/claim overlays staycurrent.

Linearjournalsrequireschema4; older1/2/3writers refuse. Newreader rejects
linearfieldinschema3 andemptylinearlessschema4; dailysnapshotsremain3. Offmode
preservesreadhydration/sequences andrefusesclaims. Policyeditscan'tresetor
repricecapturedhistory. Mission/claim/enrollmentwrite+renamefailures preserve
exactgame/journalrefs/bytes, legitimate retrythenworks. No nonce/anti-cheat claim.

Full160 testprograms/build pass; pure/state/realP384-AESHTTPcovercurrentonly,
wrong/future/duplicateclaims,finaltombstone,replaylaterwallet/progress,overflow,
actualIOfailure,schema/corruption,legacy/offrestart/peerpreservation. Same TWO
agents reused. docs/local-linear-quests-2026-10-16.md. Allrecords/events/rewards
LOCALconfigured, originalcatalogue/calendar/otherrewards stillmissing. NativeUI
pending. No liveprofile/flags/privateprogress/APK/input/DataDump changes.
Goal ACTIVE; Escapeinputhold/offlinecollector/original-privatepreservation stay.

## Historical continuation: atomic configured skill materials (2026-10-16)

BLUSTONE_SKILL_MATERIAL_PRICES_JSON optional sparse(role,destinationlevel) native
four-slot recipes now sharedGetLevel+single/batch settlement. Defaultemptyrows
unchanged; originalrecipes/IDs remainunknown. Fullslotpairs/refUTF8/uint32/dense
plainarrays/duplicatekeyguards. Statectorvalidates EACHquote against capsule+
actuallypublished HUNTER_TRACE_ITEMS before private restore/write; NOT blanket
GetItem. Display/fuel/fish/navigation IDs excluded. No metadata/recipegrants.

Source positiveUseItem closure: JSON inst_id FULL64 +qty U32 callsUseItem,
subtracts unchecked, no lock/ref check and NOerase atzero. MULTI is DIFFERENT:
SetItemQuantity consumes inst_idFULL64 +remainABSOLUTEU32, no missinginsert.
See docs/skill-material-useitem-contract-2026-10-16.md. Neverinterchangereceipts.

Planner aggregates duplicate refs/slots/everyintermediatebatchlevel, checksuint
demands/stocksum, globalpositiveSAFEuniqueIDs andselectedqty/locks. LOCAL lowest-ID
unlockedallocation splitstacks, preserveslocked/unrelatedfields/zerorows and
allocator. Entiregold/skills/items planbeforemutations; onrealwrite/renamefail
restoreexactitemsarray/rowrefs,skillpresence/value,gold anddurablebytes. Default
goldonly retainsitemarray. No nonce: fundedrepeats arenewupgrades; reconcile
skills/wallet/absoluteiteminventoryafterlostreply, no automaticrecoveryclaim.

Full157 testprograms/build pass; pure/state/actualP384-AES-HMACHTTPcoverwideIDs,
aggregateshortage,allroutes,wrongshapes,lock/split/zerostock,sharedrefs,realIOfail,
restart/peer/otherhistory. SameTWO agents reused forsource/review/tests.
No liveflags/privateprogress/APK/UIinput changes. Originalmaterialmapping and
nativepopupvalidation pending. docs/configured-skill-materials-2026-10-16.md.
GoalACTIVE; existing Escapeinputhold/offlinecollector/DataDumpread-only and
original/privatepreservation stay. Recipeprofilechangesrequireclientcurrent
referencefetch; no transparentquote-version/cachemigration claimed.

## Historical continuation: DataDump image lane and skill gold (2026-10-16)

Verified GitHub latest DataDump release2026-10-14, checkout0aff320. New3626-image/
73batch transcription lane has119 stat hits/22full triples plus useful economy
screens classifiedNO only because notstatpanels. Normalized stats/estimate
tables unchangedfrom10-11.2; no tierpromotions/bulkbase rescale justified.
DataDump read-only; existing untracked otherchatwork untouched.

Optional BLUSTONE_SKILL_GOLD_PROFILE=screenshot-2018-gold-projection implemented.
DefaultLEGACY unchanged. Five pinned rawTSV observations previous→destination/
displayedfee:1→2/100,5→6/200,20→21/500,33→34/700,40→41/900. Fifthanchoridx1387
Lv40/50 replacesambiguouscap40/40idx2505. Portable copiedsourceJSON carries
fullsourcehash/line/rawrecord; runtimepin957aed737408514c3c7ded38c97580a8a19c2516ca3fbb39f040b5221ee3ee78.
100*ceil(destination/5) matchesanchors; otherlevels androle-wideapplication
are explicitly LOCALinterpolation, not originalfinaleconomy. No oldstat estimates
or113hero/565skillrows blindly imported; rawskilltableincludesfixtureclasses.

GetLevel andsingle/batch setters shareselected200rows. Batchsumseveryintermediate
levelacrossbrackets. Existingcaps/rank/unlock andmaterial-free fixturepreserved;
materialcounts5030/4 etc ARENOT itemIDs. Nonempty/nonzero materialprice slots now
REFUSE bothsetters untilpropermappedatomicconsumption, notsilentlyignorecosts.
Single/batch savefailures restoreexacttargetfieldvalues/presence,gold,objectrefs
anddurablebytes; importednumericstrings/missingfields covered. No nonceclaim.

Full154 testprograms/build pass, independentboundedreview clear. Newprofiletest
isolatedenvbeforedynamicimports coversfiveanchors,sharedreference,bracketcosts,
realwrite/renamefailure,rankcap/materialrefusal,restart/peer/items preservation.
No liveprofile/ownedstate/flags/APK changed. Nativepopupvalidationpending.
See docs/screenshot-skill-gold-projection-2026-10-16.md and
docs/datadump-manual-lane-actionable-evidence-2026-10-16.md. Fishingimage2706
hasnamedtierprices butoriginalIDsunknown; Ruinsfloor122idx2896 isNOTMirageForest
event; Shop2595Joy/Gullveig conflict unresolved. Don't fabricate thosejoins.
Goal ACTIVE. Escapeinputhold/offlinecollector/private-originalpreservation/
DataDumpread-only remain. Continue evidence-backedgameareas, no stats hunts or
source fixturepromotions without context/evidence; no APK release owed here.

## Historical continuation: Mirage registration and reward transition contracts (2026-10-14)

Source RegisterDeck exact auth5 +inst_list JSONSTRING numericUINT64; zero IDs
skipped bybuilder. Success callback admits1 OR10189, then ParseDeckInfo DIRECT
ret_data bare IDarray. No entryHP/state/floor/stair/wallet/quest initialization.
UI5slots/living/nonempty gates recovered. CRITICAL samecharacter restriction
compares exact base.name STRING (CardInfo+30), NOT ref_id/char_id. Readiness
now requires explicit lossless nonempty native names and exact-name uniqueness;
prior distinctref check remains additional LOCAL policy. No casefold/Unicode
normalization. Unknown name cannot be substituted from filename/charalias.

src/mirage-register.ts exactJSONstring/full64 codec, bare numericresponse and
pure existing-cache party planner implemented. Numeric token provenance branded
before Number rounding; quotedIDstrings/float/exponent/negativezero reject.
Planner changes ONLY selecteddeck, then validates current cached combat subset;
no HP/floor/state/enemies/references/context mutations or enrollment/newrun.
Runtime RegisterDeck remains unsupported; no nonempty GetInfo publication.

Source Reward posts signedfloor/stair; matchedcallbackguardsresult1+data.
ParseRewardInfo optionally updates cur_stair/state S32 +enemyclone replacement,
specializeduser currencyPAIRS/APBP32clocks/full64itemdeltas, not genericSyncUser.
Rewardpopupclose RefreshList picksnewpostfix; terminal Completepopup also
RefreshList. Don't invent universalReward→GetInfo. Persistent advancement must
publish coherent inlinecache and prevent laterreplay rewind/doubleitemawards.
No original numericrewards/floor+1/reset/firstaid policy recovered.

Bounded originalMIRAGEpack/header/36literal CRCprobes did NOT establish resource
names; standardCRCprobes heuristic, actualmappingunclosed. Don't promote opaque
words or packpresence to names/registry. No guessed bindings published. Next
resource proof requires actual storage/loader mapping or originalcache/source;
complete persistence/End/Reward laws stillneeded, notanotheremptylobby milestone.

Full153 programs/build pass; reused TWO agents for exactsource/review/test.
See docs/mirage-existing-party-planner-2026-10-14.md and linkedRegister/Reward
source notes. Goal ACTIVE; original/private/DataDump preservation, Escapeinput
hold, offlinecollector/Docker/inference unchanged. No live/profile/APK changes.

## Historical continuation: Mirage cache schema/HP and End refusal (2026-10-14)

Complete pure decoder src/mirage-cache.ts covers all5supplied components,
signed Base/Hero/Stair, byte new_record, effective32entryID/canonical signedHP,
full64deck exactJSON capture+numericwire, enemy unsigned progression/5skills.
CRITICAL older enemy vocabulary WRONG: actual parser requires signed hp_percent,
does NOT read n. Extra n/owned enemy IDs or guessedstat fields refuse.
CRITICAL native full carriedHP=10000 (both sourcefloat literals0x461c4000),
not1000. Game/bootstrap1000 remains historical LOCALplaceholder, NOT nativefull
or entry-membership proof. No automatic heal/migration/private save changes.
Source math helper signedfloat32/10000; stairsignedbalance multiplyword38d1b717.

Separate LOCAL currentcombat readiness requires complete independently
established commitments/ownership, livingdistinctref sortie, positivefloor/
selectedone-basedstair/state1, grade0..3 andpositive selectedbalance, known
resources/dialogues/hero references/actualnativeclock, supportedlivingenemy
projection. HP0..10000bounds/collectionlimits local, not nativeclamp/catalogue.
Predicate receives frozen detachedenemy; no mutablevalidated-row escape.
NO GetInfo nonempty publication, actors/floors/grants or live Mirage battle.
Pure component/readiness does not prove allfutureUI/rewardart/rotation safety.

End CALLBACK CORRECTION: non1/retry still reaches KEYEXISTS ret_data branch
and appliescapturedenemyHP/Parse_End/questparse. Genericfailure'serrorobject
could write state0/throwheader assertion. End now returns non1body with
NEITHER ret_data NOR data (notnull), includingaccount andglobalNativeAuthError
path. Caller checks actualresultcode independently, notjustcallbackbyte1,
and takeserrorUI. Sourcecache-write avoidance proved; nativeUInottested.
Endrequest signedfloor/stair +JSONSTRING deckinst_id64/hp_percentU32 and
enemyHPvectorU32. ReplystateU32/deckinst_id64/remain_hp_percentS32 +mandatory
questheader. Parse_End DOESNOT advancefloor/stair or replace registereddeck.
Rounded allzeroHP cannotuniquely inferoriginalwin; no runsettlement invented.

Full152 programs/build pass; both reusedagents reviewed, independent P384/AES
End tests +labelledglobalerrorfaultproveomission/preservedprivatefixturebytes.
No inboundHMACverification/boundOTP-rejection hardening claim. Original MIRAGE
pack30imagesexists; boundedlistingopaque, no inferredpostfix/resource names.
See docs/mirage-cache-decoder-and-refusal-2026-10-14.md and linkedsourceproofs.
Goal ACTIVE. DefaultMirage read-onlyguard stays; no profile/input/APK changes.
Escape input hold, private/original preservation, DataDumpread-only and offline
collector/Docker/inference remain. Next actualrun/catalogue/resource admission,
registeredparty/HP +atomicEnd/advance/reward/revive/retry laws, no guessedBegin.

## Historical continuation: persistent fixed local daily quests (2026-10-14)

BLUSTONE_QUEST_MODE=local-fixed defaults OFF, requires explicit policy:
local_ type2 references/gold-only rewards, fixed period/minimum published stage,
mission-win event/stage rules and complete per-owner instances. All catalogue,
event mapping, numerical rewards, bounds and fixed/no-reset period are LOCAL.
No original quest data/calendar/TODAY aggregate/shortcuts inferred. Missing
owner retains empty reads/refused claims. First initialization captures immutable
refs/rules/period/progress without reward; no config rewrite of old journals.

Only STRICT explicit clear1 of matching active ordinary attempt increments;
legacy malformed-clear wins do NOT. New winning stage replays count, duplicates/
wrong-stage/foreign-ID/defeat do not. Captured server battle ID, not requesttarget.
Native no-battle-ID late same-stage completion ambiguity remains documented.
With mode active, ALL mission mutations use detached game clone; progress plus
game settle in one persistence transaction. Real write/rename failures restore
old game nestedrefs, active battle, journal, wallets/items/mail and durable bytes.

Gold claim checks min-stage earned stars, id/target/earned count, uint32wallet;
claimed flag and gold persist atomically. Repeat sends CURRENT absolute gold/
progress with no grant/rewind/write. Correct specialized ret_data progress and
reward.gold.cur, no genericuser/Manda/EXP/item/Hunter/achievement writes.
Schema3 requires quests+dispatches arrays; prior1/2 writers refuse rather than
drop earned/claimed progress. Off mode preserves journal/read hydration.

IMPORTANT SOURCE CORRECTION: ParseAchievementsElement G8481c4 is an actual
achievement collection parser, NOT GetInstList request builder. RequestDailyQuest
is G848410, called by CSRTabAchieve.OnInit; direct quest scene uses cache only.
Native ReqCompleteCB Gb43d14 UNCONDITIONALLY ParseLobbyEnter(ret_data), so
Complete now publishes inline daily overlay/minstage string (neutral whennone),
including refusals. No guessed achievement refresh signal. Canonical old comments/
OpenAPI/legacyREADME corrected; historical earlier builder claims are WRONG.
See docs/quest-native-refresh-paths-2026-10-14.md and
docs/local-fixed-daily-quests-2026-10-14.md. Daily upserts preserve linear cache.

Full150 test programs/build and independent review pass. Real P384/AES/HMAC
HTTP tests cover lifecycle/inlineoverlay/claims/replay/restart. Same TWO agents
reused; no live policy/state/input/APK changed. Native quest UI/thumb/shortcut
validation and original data remain pending; linear/calendar/other rewards absent.
Goal ACTIVE. Escape input hold, original/private preservation, DataDump read-only,
collector/Docker/inference offline unchanged. Next continue genuine Mirage run
catalogue/cache hydration or other source-backed areas; no empty-lobby milestone.

## Historical continuation: explicit owned fishing sales (2026-10-14)

Normal /fishing/SellFish is now opt-in local-bound. Default disabled; requires
explicit type17 fish metadata, catalogue prices and per-owner fish/grade/owned
ordinary-stack bindings. Never creates fish, catches, bait or stacks. Selected
fish's every positive ordinary stack must be bound; grade sums must exactly
match independently imported owned_fish b/s/g counts. Locked/missing/unrelated
stacks, malformed IDs/counts, missing prices and overflow refuse before writes.
Local lowest-ID allocation returns source-backed full64 inst_id/qty REMOVAL
deltas + absolute sell_result counts and user.gold pairs. Gold plus both item/
fish ownership namespaces persist atomically with real write/rename rollback.
Funded repeats are additional sales: request has no nonce. Zero ordinary stack
rows remain local repair tombstones. After lost reply inspect authoritative
inventories/gold before retry; GetItemInven upserts quantities but GetInven
only inserts missing fish keys, so existing native fish caches need a separately
proved refresh/fresh-model hydration. No automatic/native recovery claim.

Full148 test programs/build passed, including real P384/AES/HMAC encrypted
sale, >uint32 stack ID, repeat/refusal, restart and peer/other-field preservation.
Same two agents reused for independent source/review. No live flags/state/APK
changed, no catch/original price/grade mapping/native UI milestone claimed.
See docs/local-bound-fishing-sale-2026-10-14.md. Goal ACTIVE; Escape input hold,
DataDump read-only, original/private preservation and offline collector remain.

Mirage source now proves BT_NEXT checks cached full64 deck/owned HP!=0 then
pushes scene0x81; it does NOT call guessed /mirage/Begin. Actual scene consumes
cached resource/base/enemies/stair. Next seam is coherent catalogue/run cache,
not another empty lobby. See docs/mirage-cached-combat-entry-native-2026-10-14.md.

Quest source closes modern daily/linear claim: successful ret_data must include
min-stage STRING and progress before specialized reward; currencies optional
absolute cur (not generic user). Quest item IDs narrow to uint32, unlike normal
Entrust End/SellFish. Daily cache upserts; linear is one slot replaced by first
type3 match, cleared only by a complete empty-ID row (not []). Original event
predicates/calendar/catalogue/reward magnitudes still missing. See
docs/quest-progress-claim-cache-native-2026-10-14.md. Next work should implement
an explicit persistent earned-progress workflow with correct receipt/cache,
not fabricate original quest records or treat native UI counters as authority.

## Historical continuation: configured dispatch capsule awards (2026-10-14)

Optional items_per_run admits only AIRSHIP_TICKET capsules (1..256/run);
default omission/[] still grants none. Original dispatch drops are unknown:
supplied rates, bounded registry, stack selection and allocator are LOCAL.
Start/Refresh use JSON strings of repeated ref IDs, End emits actual full64
inst/ref/added deltas. Captured award metadata survives restart/config changes.
Collection joins lowest-ID unlocked matching stack, preserves locked stacks,
requires new IDs above all existing IDs and refuses overflow/collision/invalid
inventory before committing the cloned game and journal atomically.

End replay emits NO item delta. Lost item reply requires separate absolute
/lobby/GetItemInven read; native SetItem upserts rows, never clears unlisted IDs.
No automatic End→inventory refresh is proved, no generic user.item repair.
Original read/add source is documented in
docs/expedition-item-award-replay-boundary-native-2026-10-14.md.
Tests cover encrypted HTTP receipt→replay→absolute refresh, persistence failures,
restart/immutable awards, lock/allocator/overflow and policy getter refusal.
Same two agents reviewed; live policy/state/APK untouched. Native pixels pending.
Full146 test programs and TypeScript build passed; independent focused reviews
passed. Local code only, no push/release or live mode activation this checkpoint.
Goal ACTIVE; Escape input hold and all preservation/scope constraints continue.

## Historical continuation: persistent local Expedition dispatch (2026-10-14)

Same two agents reused for source, independent review and regression probes.
Full145 test programs/build and both final reviews passed. Real encrypted HTTP
test covers P384/HMAC/AES login→Start→mission hydration→Refresh→elapsed End→
replay/restart, with success required encrypted. No native UI claim or activation.

BLUSTONE_DISPATCH_MODE=local-timed defaults OFF and requires explicit
BLUSTONE_DISPATCH_POLICY_JSON awards/limits/quote + per-owner pass snapshots.
No guessed pass rights or original numerical rewards. Source-backed any-star
gates selected stage + n_01_05 (TU19 is hardcoded stage, NOT tutorial flag),
owned deck2 and150seconds/run/Guild intrust duration. Current VIP groups empty;
native missing UNLOCK_ENTRUST group returns−1, not deny. Run limit1..100,
one pending ordinary job, idle admission/noitems/HTTP mutation+combat freeze
are declared LOCAL policy. Paid Skip/IAP remain safely refused.

AP-funded full64 jobs persist captured deck/pass/rates/time rows. Start retries
reuse current job without another debit; Refresh is owned preview only. End
uses actual scheduled end, NEVER native quirky ClearCount. Configured gold/
userEXP and current HunterEXP growth settle atomically; cap only new growth,
never lower existing over-cap EXP. Correct nested AP receipts, user:null/Manda
preservation, no fake stars/ranks/skills/achievements/items/pass purchases.
Captured IDs protect direct inventory-consumption planners as well as HTTP
freeze; imported job outside current decks cannot be sold. Actor/peer isolated.

Lost End replay retains last_id/last_deck and repairs CURRENT remaining owned
participant EXP + wallet/AP with zero deltas, without award duplication or
rewinding later activity. A newer pending job blocks old-ID replay. Lazy energy
recovery may persist on delayed retries. Actual temp-write/rename failures
rollback whole game/journal plus original references/durable bytes. Restore
validates schedules/pass/ownership and refuses corruption without rewrite.

Journal-bearing state is schema2 so old schema1 writers refuse rather than
drop commitments; ordinary no-journal saves remain1. Disabling mode preserves
journals/protection/hydration. MissionInst ret_data.entrust publishes complete
Start fields + explicit pass; no wrong user wrapper or null pass. No main flags,
profile/state/APK changed. See docs/local-timed-dispatch-workflow-2026-10-14.md.

Escape input hold, DataDump read-only, private/original preservation and
collector/Docker/inference hold persist. Goal ACTIVE. Native dispatch widgets/
timer/collection validation, original reward/pass data and paid flows remain
pending; continue other game areas while native inputs remain held.

## Latest continuation: exact End receipt and clock/hydration semantics (2026-10-13)

Same two agents reused for original source and independent code reviews.
Full143 test programs/build and both reviews passed. No live mutations.

CRITICAL End AP parent correction: result.user_exp.max_ap{prev,cur} and
result.user_exp.ap{cur,ap_charge_time}, NOT root result.ap/chargeTime. End
chargeTime EFFECTIVEuint32 despite SyncAP64; Start differs. Complete offline
Endresult decoder now preserves absolutegold/userEXP pairs, nestedAP, full64
Hunter/itemidentities and actualitemadded deltas. RawunsignedHunterEXP retained
but nativeSetCardExp isSIGNED32—futureproducerneeds separate safeadmission.
Genericret_data.user/achievement remain separate contracts; noaward/collection.

Nativeclock helpers now close PREFIXnonzeroend low32 +remaining VECTORlength
times complete_second withwordwrap; empty/allzero useorigin0, NOTnow. Countdown
id0→−1; low32 due-now wraps thenSIGNEDnegativeclamp. GetClearCount scansALL
rows, signed64end versus zeroextendedserverword, equalitycounts; ifcount0 it
returns FULLvectorlength includingfuture/zero rows. NEVERuseforrewardeligibility.
Tests coverbitwrap, lowwordvsfull64, signed64−1, futurefallback/prefix/empty and
exactEndparents/full64capture/detachment. Source and earlier APwording corrected.

Hydration source closes separate /lobby/GetMissionInst URI1 callback/parser,
not guessedlobby.user.entrust. Inparserargument absententrust skips/preserves
caches; presententrust callsStart thenUNCONDITIONALLY parsesentrust.pass.
PasshasNOnullguard: mandatoryend_datetimeSTRING, optionalnonnullSIGNED32 UTC
override. DoNOTpublishmissing/null/guessedpass alongjob. Genericwrapperbody
extraction notclosedhere; no newenvelope alias. Originalpassrights/slots/reward
producer remainsmissing. See docs/expedition-entrust-end-clock-workflow-
2026-10-13.md. Newhelpers not importedbyServerState/routes; timedproducerpending.

Escape input hold, DataDump read-only, private/original preservation and
collector/Docker/inference hold persist. No flags/profile/save/APK changes.
GoalACTIVE. Continue full persistentdispatcher with explicit commitments/pass/
award/atomicledger policy or independently recovered authoritative data.

## Latest continuation: Entrust snapshots and route-specific Skip refusal (2026-10-13)

Same two agents reused. Full142 test programs/build and both reviews passed;
native item-group byte ordering correction independently rerun/confirmed.

CRITICAL Skip callback DOES NOT preguard result1: nonnull failuredata still
reaches ParseSkip and may overwrite cached quotes/Manda. /mission/SkipEntrust
now authenticates and returns ret_data:null/data:null on both valid refusal
and NativeAuthError, reaching the positively closed no-mutation branch. Other
/mission/Entrust/RefreshEntrust/EndEntrust/EntrustByIAP callbacks DO preguard1;
they authenticate and return2001 rather than generic incomplete success.
Real HTTP tests cover allroutes, missing/wrongOTP, spoofedjob/wallet fields,
invalid encryptedbody/unknowntransport, and exact savedstate/clocks bytes.

src/expedition-entrust-snapshot.ts now decodes complete OFFLINE Start/Refresh
job components, full64id/timestamps before JSrounding, original signedStart vs
unsignedRefresh EXP/gold domains, strict itemJSONSTRING→STRING occurrences.
Grouped items use lexical UTF8byte order, not first occurrence/locale sorting.
Raw wirestrings/row order remain intact; no inventory/EXP/wallet grants.
Native Start ignoresnull and allincoming data whilecachedid nonzero. Refresh
serial is ARRAYINDEX (not cardID or matching stored serial); noappend, omitted/
empty rows retained, duplicate indices lastoverwrite. Reducers are detached,
requirecomplete supplied component fields and do not emulate missingquotes0.
Canonical nonnegative64 model storage is local subset, not wirestring coercion.

Full64 timestamp storage + derivedLOW32 end/time countdown source closed; no
clock/job producer enabled. Pass is lobbyexpiryreader, IAP is compoundStart/
Skip/End outcome. Clear leaves some cached quote/derived words; missingjobID
must not be treated as establishedjob. Ordinary End reward/commitment/replay
production remainsunreconstructed. See docs/expedition-entrust-snapshot-workflow-
2026-10-13.md and its source links. Helpers not imported by ServerState.

No live inputs/flags/profile/save/APK changes. Escape hold, DataDump read-only,
private/original preservation and collector/Docker/inference hold persist.
Goal ACTIVE; next coherent timedjob lifecycle/model or other original producer.

## Latest continuation: Entrust unit split and unsafe dispatch mock removed (2026-10-13)

Same two agents reused for independent native/protocol audits and code reviews.
Full141 test programs/build and both reviews passed. DataDump remote Latest
rechecked via GitHub: still2026-10-11.2, consistent with local a1c9049; no new
data provider/release was assumed. DataDump read-only unchanged.

CRITICAL: TYPE4 intrust literal150 is EXPEDITION SECONDS/RUN, NOT gold or
Search cost. SetCharList applies multiplier once after deck loop; Calculate
multiplies adjustedtime bycnt and separately selectedstagefuel bycnt. HMS
formatter proves seconds; PlayAuto compares fuel/AP. src/expedition-entrust.ts
now provides pure original150second quote with correct per-run truncation and
independent supplied stage fuel, local nooverflow admission, no signedHMS
formatting/elapsed/job/fee settlement inference. Request decoder is distinct
/mission/Entrust auth5+stage_idSTRING/deck_typeINT/cntUINT/is_tuto0or1. Normal
UI uses deck2/tuto0; dynamic VIP/fuel count limits not invented.

/mission/Entrust previously fell to generic result1 mock without timed job.
Now AUTHENTICATED2001: ReqAutoCombatCB positively guards result1 BEFORE
ParseAutoCombatStart/AP parsing. Real HTTP tests verify valid/unauth/spoofed
requests refuse, no fabricated job/mock, all savedstate/clocks byte identical.
Successful producer remains gated: entrust_id/stage_id/cnt/complete_second/
skip_price/entrust_second_per_cost/list + complete timedjob/reward lifecycle
still needed. Actual callback has specialized absolute user.ap/chargeTime,
NOT generic gold/SyncUser pairs. No150gold debit or auto-victory added.

SEARCH /explore/Entrust separately sends owner64/type/ref_id/inst_id64 and
success parses sibling begin thenend objects, not a timedslot. Reward uses
account My instance, erases ownercache then ITEMONLYParseReward; effective item
inst_id narrows32 (AddItem's highword forced0). Ownership/quantities/replay law
remain missing; no successempty Reward/Entrust or grants added.
See docs/expedition-entrust-workflow-2026-10-13.md and linkedsource notes.

No live inputs/flags/profile/save/APK changes. Escape hold, private/original
preservation and collector/Docker/inference hold persist. Goal ACTIVE; next
complete Expedition timedjob/start/refresh/skip/end or Search ownedinstance
producer/receipt, without mixing these two Entrust features.

## Latest continuation: donation-driven Hunter training and rank fees (2026-10-13)

Same two agents reused. Full139 test programs/build and both reviews passed;
each reviewer also ran Guildtraining, existing training and existing rank-up.

Native source closes TYPE3 traning in BOTH Hunter Raise and Hunter rank-up:
source.rank raw quote -> CalcBonusSaleValue -> accumulate EACH source fee.
Do not discount an aggregated raw total; per-source float32/truncation differs.
Source rank0 selects first price row; larger ranks clamp last. Shared fee now
integrated in state.ts with current personal GuildID/current INFO aggregate and
configured level table. Pending nonzero ID has no invented exclusion. Missing
affiliated tables/INFO refuse; selected missing benefit/null or unaffiliated
uses raw quote. No EXP benefit, equipment-rank discount or synthetic rank source
admission added. Original quote/curve/benefit magnitudes remain fixtures.

Actual disposable donor->Guildaggregate100->peerMEMBER0 Raise/rank verified:
authored101/1001 at333/1000 charge66/666 (not aggregate67/667). Productionowned
IDs, original-source grammar, correct removals/target changes/restart tested.
Both Hunter consumption methods now rollback failed persistence across target
EXP/rank/counter, gold, original roster/decks and rank book. Book validation is
precomputed before mutation; malformedhistory refusal and real temp-write errors
preserve in-memory/durable state. Guild/donor/other starter records unchanged.
See docs/guild-hunter-training-workflow-2026-10-13.md and original source note.

Explore audit found no new original numerical provider: /explore is already the
Missing Hunter Aircraft Search implementation, not a new independent area. UI
identity017 does not prove its currently local target/stage/cost/period tuple.
docs/hunter-explore-original-provider-boundary-2026-10-13.md records scope.

No live inputs/flags/profile/save/APK changes. Escape hold, DataDump read-only,
private/original preservation and collector/Docker/inference hold persist.
Native Hunter fee UI/original numeric refs remain pending. Goal ACTIVE.

## Latest continuation: opt-in atomic Guild gold donations (2026-10-13)

Same two agents reused for source/transaction audits and independent reviews.
Full138 test programs, TypeScript build and both reviews passed. No live inputs,
flags/profile/save/APK changes; this checkpoint uses disposable test accounts.

BLUSTONE_GUILD_DONATION_MODE=local-gold (default disabled) restores /guild/Donate
as a declared LOCAL gold-only transaction. Requires selected original Guild
resource profile/pinned emblems, established idle gameplay, one joined same-server
Guild; pending/unjoined and active battle/arena/search refuse. All joined roles
including newcomer4 eligible under local policy. Native positive1000 steps up
to100000/floor(amount/10) preview matched. Each request debits gold and increments
INFO aggregate + MEMBER contribution equally as LOCAL policy, not original
counter equality. Existing personal projection retained; no user-extra counter,
CP, rank, GvG, membership/claims or reward grant changed.

Both counters checked against existing model INT32max before mutation; no wrap.
All complete Guild/personal/wallet receipts validated BEFORE commit. Generic
SyncUser gets gold prev/cur plus unchanged Manda pairs and both quantity scalars.
Commit Guildarray+gold through one persistence snapshot; real temp-write and
rename failures verify rollback plus original durable bytes. Histories, other
Guilds/peer games/clocks/roster preserved. Repeat accepted amount is another
donation: native auth+amount has no proven nonce/dedup law. Restart hydrates totals.
ReceiveContributionReward remains2001; original claim ledger/rewards unavailable.
Backend tests pass; native donation UI/complete reference safety remain unproved.
See docs/guild-local-donation-workflow-2026-10-13.md.

Escape input hold, DataDump read-only, private/original preservation and
collector/Docker/inference hold persist. Goal ACTIVE; next original game
producers/data or native UI verification when control hold is lifted.

## Latest continuation: exact GvG instance snapshots and reward selection (2026-10-13)

Same two agents reused for native research and independent reviews. Full137
test programs passed; outer-envelope review correction was then rechecked by
both agents with targeted tests and TypeScript build. No remaining review issue.

src/gvg-instance.ts now validates complete supplied GetInst envelopes. Capture
text preserves full64 commander before JS rounding; detached model uses decimal
identity storage, not native wire string emulation. CARD uses ref_id rather than
owned inst_id, fifteen flat stat STRINGS, encoded skill_level ARRAY STRING,
signed level/overcome/CP and unsigned rank/awakening. Optional camp/HP absence
is preserved; native constructor HP10000 is not fabricated into a wire row.
Deployment camp/order/all4 slots are STRINGS. Wire order is retained, unlike
native cache pushfront reversal. Bytes are admitted0..255, not assumed boolean.
Missing snapshot sections refuse; explicit empties remain offline-only.
Outer/nested descriptors reject inherited/accessor fields before executing them.

src/gvg-reward.ts matches native FIRST wire row with SIGNED min<=CP<max.
No max=-1 sentinel, fallback, sorting, CP calculation or grants. It requires a
complete supplied GetRef and returns detached preview or undefined.

GetRef success guard is positively closed: 2001 skips reference parse, unlike
GetInst's fresh-cache replacement. Native future next_gvg cache may skip HTTP.
Entire GvG scene minimum requirements and original populated snapshots remain
unknown; neither helper is imported by ServerState or activated on routes.
See docs/gvg-snapshot-workflow-2026-10-13.md and its original-source links.

No live flags/profile/input/APK changes; Escape hold, DataDump read-only,
private/original preservation and collector/Docker/inference hold persist.
Goal ACTIVE. Next: independently established GvG data/scene consumers or another
game-system producer, without deriving registration from ordinary membership.

## Latest continuation: HTTP-to-Chat integration and announcement/fuel boundaries (2026-10-13)

Same two agents reused for bounded source work and independent test reviews.
Full135 test programs and TypeScript build passed. New chat-http-transport test
uses actual createApp HTTP launcher URL discovery, signed P384 key exchange,
encrypted registration/lobby, then a real encrypted WebSocket. No direct seed
of account/key bindings. Unbound exchange key, OTP-as-Chat-token and HTTP-only
header are rejected; authenticated Unicode echo passes. Reconnected sockets
must enter their own channel. Disposable saved gameplay remains byte identical.
This is backend integration proof; native Chat UI remains unverified.

Whole TYPE2 positively binds the SAME OnSocialMessage receiver. Fishing uses
TYPE2/inner10021 announcements with JSON user/item or user/fish data, plus a
separate Guild producer. This does not establish whole/public fanout or permit
unvalidated catch/reward events. chat_whole stays disabled. See
docs/native-whole-chat-receiver-boundary-2026-10-13.md.

Fuel11011 updates matched cached supports; requester UI refreshes regdate/timer.
Donor '+' display positively uses ContributionByAction(4), not stored fuel12.
No AP receipt/application appears in inspected complete continuations; this is
a bounded finding, not a global absence claim. Grants remain gated. See
docs/guild-fuel-recipient-ap-boundary-native-2026-10-13.md.

No live flags/profile/input/APK changes. Escape input hold, DataDump read-only,
private/original preservation and collector/Docker/inference hold persist.
Goal ACTIVE; continue original game systems and missing authoritative data.

## Latest continuation: public channel entry and encrypted text service (2026-10-13)

Same two agents reused. Full134 test programs/build and both reviews passed.
SOURCECORRECTION typedpublicreceive is10010, NOT10003
(offset8afterSUB10002); plain10002 uses3fieldswho/nickname/message. PublicUI
outgoingTYPE0outer10010/inner10002; bootstrap1 ignorespayload andtriesonlyan
existingrecentpref. No random/fixeddefaultchannel ininspectedbranches.

BLUSTONE_PUBLIC_CHAT_MODE=local-memory independentGuildflag; bothdefaultoff.
Stateadvertisesnew_chat onlypublicenabled; no chat_whole. src/chat-service.ts
unifiesupgrade dispatcher (idempotentWeakMap), guild-chat.ts compatibility
wrapper. Publicrequirespreboundkey/owner/server/nick, noGuildcondition. Boot1
null thenUNSUBSCRIBED until20000/channel1..9999; ACKsamecommand/channel.
Virtualchannel allocation isLOCALclient-selector-compatiblepolicy, notoriginal
topology. InvalidEntrykeepsoldchannel. Publicordinarypackets->declaredLOCAL
plain10002 response/authwho+nicks+message/ownEcho. Kind+server+channel isolate
fromGuild/otherrealms/rooms; staleRealm closesoldsocket. No default/persistence/
rewards/whole-service/nonce law added. Source old10003claim superseded.

Real4actor/twochannel/twoserver encryptedfixtures pass; no-entry/spoof/refusal/
switch/oldrealm/nosave proof. MixedGuild/Public sameaccount sockets haveNO
crosskind delivery; wrapper/canonical entrypoints shareONEhandler. Backendonly,
nativepixelsstillpending. docs/public-chat-local-workflow-2026-10-13.md hassetup.
No liveflags/profiles/inputs/APKchanged; Escapehold/DataDumpreadonly/private
original/collectorDockerInferenceoff persist. GoalACTIVE.

## Latest continuation: opt-in encrypted Guild text WebSocket service (2026-10-13)

Same two agents reused. Full133 test programs/build and both reviews passed.
OrdinaryGuildsource UI TYPE1inner11000 +outer11000;
receivedwho64/nickname/message/type11000, nooptimisticAddChatLog soownecho
compatible. EmptyresponseaccessToken LOCALparser-compatible/no keyrotation.
src/guild-chat.ts actualWS service onexistingHTTPport/chat/guild whenmode
BLUSTONE_GUILD_CHAT_MODE=local-memory; defaultdisabled. Launcher/account URI
guild_chat onlyadvertisedwhenenabled. No realenv/profile/input changed.

UpgradeexistingboundXexchangeheader +currentjoined3/nonzeroGuild, validstored
nickUTF8. Every sender/recipient account/server/Guild recheckedbeforeper-peer
encryption; oldsubscriptions closeafterLeave/Banish/revocation. Authsenderwho/
nickname only; spoofedfields/fuel/control/publicrequests refuse. Source-owned
emptyarchiveGetChattingLog bare[] onlylocalmode, separatearchivedcacheclear.
Incoming/queuedcap65536 LOCAL; no archive/rewards/dedup/replay law invented.
SIGshutdown terminatesWSbeforeHTTPdrain. ws8.22.0 runtime locked;
@types/ws8.18.2 is development-only.

Realephemeralloopback fixture tests own/member echo, differentGuild isolation,
pendingrefusal/newcomeradmission, UTF8/exact64request→low32reply policy,
spoof/fuel/plaintext/corrupt refusals, leave/revocation, optinURIs/archive and
bytepreserved complete saves/restart. Backendproof, NOTnativepixels. Source
native-guild-chat-ordinary-text-2026-10-13.md +guild-chat-history-empty-native-
2026-10-13.md; operator docs/guild-chat-local-workflow-2026-10-13.md.

LiveUIpending/Escapehold; DataDumpreadonly/ServerInstrumentedwritable/private
originalpreserved/collectorDockerInferenceoff. No APKpatch/release owed.
GoalACTIVE; fuelAPsettlement/publicChat/persistence stillincomplete.

## Latest continuation: Chat bound account/key bridge and native JSON bodies (2026-10-13)

Same two agents reused. Full132 test programs/build passed. Afterreviewarray
fix, focusedregressions/build/independentre-review passed; no remainingblocker.
NativeConnect upgrade X-PV-AccessToken isHTTPexchange
token. URLs new_chatTYPE0/guild_chatTYPE1joined3nonzero/chat_wholeTYPE2, not
one genericGuildURL. Guildreadycallback onlylocalwelcome/state3; NOenterpacket.
PublicEnterChannel TYPE0/command20000 payloadchannel1..9999. Actualresponse
strictaccessToken/command/tag32/payload/error.code+message; Chaterror0success,
notHTTPresult1. Guildreceivedpayloadwho64/nickname/message/type.

State.chatCryptoFor readonlyLOCALadmission requirespreboundexistingkey/account,
returnsfrozenowner/server/crypto callbacks; recheckskey/binding/accountserver
peroperation. No OTP/PVIDfallback/roominference/accountcreation/persist. Context
cannotretargetviaheadersmutation; peerkeys/revokedaccounts/restartkeys refuse.
Actualnativeordering stillunverified; noSocketURL/listener advertisement.

src/chat-message.ts purebodydecoder/encoder preservesexact64integer IDs,
UTCdoubletoken, canonicalresponse32 (LOCALwidealiasrefusal), strictUTF8 and
detachedJSON inclrawnumeric/finitefloattokens. No tag/replay/tokenallocation,
room/readiness/messageproducer inferred. RawJSONstring/nonfinitebypass fixed;
arrayprototype/inherited-data issue audited andregressionchecked beforecommit.
Workflow docs/chat-session-json-workflow-2026-10-13.md; sourceconnection/response
notes retained. No realmessage/contactsent, onlydisposable fixturepackets.

No liveinputs/listener/profile/APK activation. Escapehold/DataDumpreadonly/
original-private preservation/collectorDockerInferenceoff unchanged. GoalACTIVE.

## Latest continuation: exact encrypted Chat framing and GvG reference decoder (2026-10-13)

Same two agents reused. Full130 test programs/build and both reviews passed.
Chat cipher owner POSITIVE sameCPVHTTPSharedSecret,
keyfirst32/IVderivedlast16 (no frameIVprefix). Nativeframe bytes50 56 13 00 +
rawAEScipher +rawSHA256(PLAINTEXT UTF8)32. Receiver mincipher16/multiple16,
decryptthenexactdigestchecks. src/chat-frame.ts nowpureencode/decode withcaller
boundcrypto; no socketlistener/authregistry orJSONbodygenerator invented.
DisposableECDHP384/SHA384exchange+existingHTTPAES andindependentclientAES
proveframe52 forplaintext{} andknownSHAtrailer/UTF8/tamper/length/keyfailure/
detachment. Source docs/native-chat-encrypted-frame-2026-10-13.md.

Guildrequester ChatTYPE1 inner11010 sendsEMPTYmessage; supporterHTTPsuccess
factory11011 sendsJSONfuelmessage. Outercommand11000, logicalpayload{message,
type}; factorytype isCOMMANDnotFUEL_INFO.type andomitsserverresult_code. Base
ChatJSONcommand/tag/version/utc, derivedpayload sibling; no account/keyID in
frame. Socketmustbindexistingauthenticatedsession. ParseFuelMsg/handlers only
cache/UI, no provedrecipientAPcredit. docs/guild-fuel-chat-producer-native-
2026-10-13.md; Request/Supportmutations stillgated/no12APinference.

GvGGetRef sourceCORRECTION: reward/inf_reward/point/camp areSIBLINGS ofgvg under
ret_data, notinsidegvg. SRREWARD lists areJSONSTRINGarrays[{id,qty}], notdump
directarrays/ref_id; CAMP.link_camp JSONSTRINGofIDs/nameoptionalplainSTRING.
src/gvg-reference.ts purestrict supplieddecoder: knownrewardrefs, complete
numeric/listfields, explicitrawstrings, CPsignedbounds, max2infinitepreviews,
detachedgraph/coherentlinks. No defaults/season/rewards/referenceactivation;
scene-safety/participation metadata andactualnumericcorpus remainmissing.
Source docs/gvg-reference-wire-shapes-native-2026-10-13.md; authoredtests only.

No liveinputs/listener/Serverprofile/APKchanges. Escapehold, DataDumpreadonly,
private/originalpreservation andcollector/Docker/inferenceoff persist. GoalACTIVE.

## Latest continuation: GvG native phase arithmetic and Guild fuel defaults (2026-10-13)

Same two agents reused. Full128 test programs/build passed; source independently
reviewed. GetCurGVGPhase Gaab938 nowclosed: numeric schedule low32words
interpretedSIGNED, comparespositive markers strictlypast
inDESCpriority9..1, else0. Exact equality stayspriorphase. Native clockreturns
low32serverseconds; AddTimeJump signeddebuglong, reset0, wrappingADD/SUB;
not timezone. Pair secondword is ABSOLUTE nextphase timestamp−jump, notcountdown;
phase0/9 second0. src/gvg-phase.ts implements offline schedule extraction/
phase+timing; no route/state/referenceactivation. No dates/seasons/camps/rewards
invented. Boundary/wrap/nonchronopriority/disabled/equality tests pass.
Source docs/gvg-phase-clock-native-2026-10-13.md. GetRef ID/card/camp/reward/
schedule/UIadmission stillseparate; don't callthis completeGvG revival.

Guildconstructor Ga93dec POSITIVEb0=5 supports/b4=12fuel count default;
source docs/guild-fuel-constructor-defaults-native-2026-10-13.md. No bound
override inboundedwrite/SetExtra audit; not exhaustiveinlinewriterproof andNOT
recipientAPcredit law. No invented GetExtra fuel_max/support_qty keys.
Nextmissingchain requesterCreateFuelJson/Chat producer andrecipientsettlement;
supportmutations stay2001/noAPgrants. Priorunknowninitialcount premise superseded.

No liveinputs/APK/profileactivation. Escapehold/DataDumpreadonly/privateoriginal
preservation/collectorDockerInferenceoff unchanged. GoalACTIVE.

## Latest continuation: Guild fuel request read and GvG entry recovery (2026-10-13)

Same two agents reused. Full127 test programs/build passed; fuel and wire-string
reviews clean. Source Ga7bcdc auth5 /guild/GetFuelRequests→actualinnerGa90d90
namedret_data.fuel_requests numericrowarray; UpdateFuel upserts
FULL64ownerkey, noclear. Servernowauthenticates andreturns{fuel_requests:[]}
because localrequestproducer/records absent. Empty isNOTcacheclear; no AP,
request/expiry/supportlimit/reward values invented. SupportFuel remains2001.
Focusedauth/detachment/no-grant/fullsave/restart checks pass; workflow/native
docs/guild-fuel-request-list-native-2026-10-13.md. No requestmodel fabricated.

ImportedGuildINFO name/desc/region/emblem nowrequirelosslessUTF8, preventing
malformed surrogate JSON fromreachingnative. ValidKO/JP/emoji retained exactly;
no ASCIIfilter/normalization applied to importedmetadata. Malformedsave startup
refuses withoutoverwrite, knownhistory/identity admission unchanged.

GvG /gvg/GetInst actualcallback freshzeroPLAY_DATA parse/replacespersonalcache;
ordinaryGuildID != GvGuserGuildID, no enrollmentinference. Noresult1gate before
innercache replacement found. GetRef requiresstrictgvg.id +fullschedule/camp/
reward rows, success{} unsafe. Newdocs/gvg-entry-instance-cache-native-
2026-10-13.md recordsexactbindings andmissingdata. No GvGroute/gameplay activated.
Nextread requirescompleteadmittedpersonal snapshot plusreference/state-selector
proof; don't substituteemptyreference or inventepochs/camps/enrollment.

No liveinputs/APK/profileactivation; Escapehold persists. DataDumpreadonly,
Server/Instrumentedonly writable, collector/Docker/inferenceoffline, originals/
private preserved. GoalACTIVE.

## Latest continuation: original fish classification type17 (2026-10-13)

Same two agents reused; stronger originalpositivechain supersedes unknownfish
type premise. Full126 tests/build passed; classification review clean.
GetItem.SetItem use_type→rawINFO+4(copyunchanged)→GetItemData.
AddInven Gb2e77c/780/784 acceptsEXACT17. ShopSell G1047032 generalitemlist→
positiveqty/metadatause_type17 G10471bc→PushFish G104726c. PushFish uses
separate Fishing.INVEN gradecounts, not generalqty, as sell availability.
Popup copiedgradequote×selectedqty rawMUL32 Gd53caa, sendsfish_id/grade/qty.

Configuredfish metadata nowadmitsproven use_type17 andpreserves allsupplied
effect/collect_qtyfields. Legacyneutral0 stillLOCALread-only/emptyEffect/collect0;
types1/3 unrelatedfuel/trace rejected. No defaultfishIDs/art/price/stock invented.
Positive17 GetItem/detachedmetadata/noownership/nosale/save+importedcounts
restart tests pass. This closesclassification, not fish-acquisitionproducer.

NativeShopfishlist DOESrequirepositiveordinaryitemseed; originalrelation with
aggregategradecounts stillunknown(no proved sum-equality/stackdebit/retrylaw).
ParseSell emptyitembranch legal but doesnot proveproduceralwaysomitsremovals.
No aggregate-only shortcut claimed completeoriginalUI; sale/catches stillgated.
docs/fishing-sale-owned-count-price-chain-native-2026-10-13.md holds chain.
No liveinputs/APK/profileactivation, Escapehold/DataDumpreadonly/privateoriginal
preservation unchanged. GoalACTIVE.

## Latest continuation: explicit owned fish persistence and reads (2026-10-13)

Same two agents reused for scalarSellFish and inventory/HTTPproducer evidence.
Full126 test programs/build passed; both reviews completed. Extra imported
row fields now refuse beforeprojection; focused byte-preservation regression
and build passed afterfix. No silent loss of unsupported imported metadata.
Optional LocalGameState.owned_fish now preserves explicitly imported rows
{fish_id,b_cnt,s_cnt,g_cnt}; no defaults/catalogue/pool→ownership conversion.
StrictlosslessUTF8/uniqueIDs/nonnegativeb/s INTMAX,g UINTMAX LOCALschema;
malformedrestore refuseswithoutoverwrite. GetInven authenticates/existinggame
only, joins eachstoredfish to separatelysuppliedfishmetadata, otherwise2001;
detachedbarearray, no implicitgamecreation/persist. Peers/restart/fullsave
preserved. Zero-countrows retained. GetRecord still[]/no derivedcatchhistory.

NativeParseInven Gb2d038 insertsONLYabsentkeys/no clear/noexistingreplacement;
do not claim cache-refresh through these reads. Sale's ONEOBJECTsell_result
instead replacesremainingcounts. Normalbody2001 refusalSAFE: legacyEnqueue
preprocess parsesresult_code→SetPVCode(+4), then GetResultCode returns2001
beforeReqSellCBouterguard; earlier transport-only hypothesis disproven. Do not
add guessed neutralreceipts or HTTPerrors. Special1001..1004 codes remap1;
not used here. Scalarrequestfish_id/grade/qty recovered, no inventedall-sale.

Original fishcount↔ordinaryiteminst ownership/removal and retryproducer remain
unproved; SellFish/EndWithSell/Begin stillgated. No catch/grant/wallet mutation,
no liveinputs/profile/APKchanges. Workflow docs/fishing-owned-inventory-workflow-
2026-10-13.md; native source notes retained. DataDumpreadonly, Escapehold,
collector/Docker/inferenceoffline, originals/private preserved. GoalACTIVE.

## Latest continuation: preserve carried Mirage evidence on lobby reads (2026-10-13)

Same two agents reused, no additional delegation. Full125 test programs/build
and both independent guard reviews passed. Original Parse_Entry G933aec
on ANYarray first ResetCardMirageRemainHP G933b2e→Gaea4c4 resets ALLnative
Hunters to raw-1; entry[] thus not inertmissingdata. inst_base.deck[] also
replaces Mirageparty. Neither HP1000 nor ordinaryparty proves entrymembership.
Source: docs/mirage-entry-cache-preservation-native-2026-10-13.md.

GetInfo nowrefuses2001/noentry/inst_base when already-established servergame
contains presentnondefaultHP!=1000 on starterORrecruitedHunter. Matches existing
conservative mutationguard; absent/1000 isLOCAL no-carried convention, not
originalproducerproof. gameByPvid read only/noimplicitgamecreation orpersist.
Resetguard retained/allsectionflags guarded; peer/FriendInfo unaffected.
Authoredhistorical0/425/999/-1/flags/restart/exactsave/auth/defaultlobby tests
pass. No entry/deck/run/enemy/reward/HPgenerator invented; nativeUIpending.
No liveinputs/APK/profileactivation; Escapehold persists. GoalACTIVE.

## Latest continuation: explicit fishing catalogue reads (2026-10-13)

Same two agents reused for fishing and Mirage targeted source investigation.
Full124 test programs/build and independent fishing review passed.
Fishing pure helpers now integrated: immutable fishingItems/fishingCatalogue
options or BLUSTONE_FISHING_ITEMS_JSON/BLUSTONE_FISHING_CATALOGUE_JSON. Explicit
fish-only item-ID admission; base item/bait/Hunter collisions refuse. Neutral
use_type0/effectempty/collect_qty0 is LOCAL read-only metadata policy to avoid
known AP/trace postprocessing effects, not recovered original fish metadata.

GetItem preserves existing item/trace/global_item rows and appends SAMEfish
definitions. Authenticated GetFishingPool returns entire ordered pool, no
invented requestfilter. GetPriceRef takes scalarfish_id→matchingbarearray;
unknownprice[], explicitzero preserved; absentcatalogue still2001. Configs and
responses detached; exact complete save/peer/restart preservation tested.
No fishinventory/records/bait/catches/RNG/Begin/sale/settlement enabled.
Source and workflow: docs/fishing-read-integration-boundary-2026-10-13.md.

Originalcatalogue still missing in locally inspected DataDump a1c9049;
GitHubLatest2026-10-11.2 verified2026-10-13; no exhaustiveabsenceclaim.
No liveinputs/profileactivation/APK.
Escapehold persists, DataDumpread-only, Server/Instrumentedonly writable;
collector/Docker/inferenceoffline, private/originals preserved. GoalACTIVE.

## Latest continuation: Gem polishing outcome contract (2026-10-13)

Same two agents reused for independent callback and failure/ability recovery.
Full123 test programs, build and both independent reviews passed.
New source notes: docs/gem-polish-outcome-callback-native-2026-10-13.md and
docs/gem-polish-failure-ability-boundary-native-2026-10-13.md. Exact inner
callback Ga63294 parses only result1 and returns pair(resultcode,actualtries).
UpgradeCB Gbd2368 queues prior failures and final success iff refreshed Gem
level_up_failed+28 is zero. Accepted result1 can therefore be failed polishing.
Full Gem main/sub values are supplied by receipt, not generated by client.

src/gem-polish-outcome.ts adds pure offline outcome decoding: full known owned
Gem, exact64 identity, bounded positive actual tries and compact animation
descriptor. Identity/ref/rank/target/position stability and request bounds are
explicit local safeguards. No wallet/item/achievement/settlement validation,
RNG or growth generator. Not imported into live routes/state. Authored tests
cover failed/successful batch animation, supplied stat changes, maximumuint64,
malformed/partial responses and alias isolation. /gem/LevelUp remains2001.

Original chance units, compensation law, failure transitions, stat growth,
substat selection, batch stop/debit and replay rules remain missing in bounded
exports. Never infer a refund from failed_compensation or guarantee success
from possibility1. No live inputs/profileactivation/APKchanges. Escapehold
persists; Server/Instrumented only writable; DataDump read-only; originals and
private evidence preserved; collector/Docker/inference offline. Goal ACTIVE.

## Latest continuation: affiliation-independent Gem mounts, removal and sales (2026-10-13)

Previous turn progressed rawGuildgearRank/INFOhydration (5cb1c27). Same two
agents reused for independent Gemremoval andsale source/review. Full122checks/
build, focusjoined/pendingzero-polish/unsafe64/rollback/replay/restart tests and
compiled encrypted --fixture --profile current-e6-gems --exercise-guild-gems
proof passed. Bothreviews clean; no source-Hunter/type4/GDP scope expansion.

Removalfee positivechain: SetGemInfo Gbc8baa initializesgoldcache0; changedOLD
levelGbc9076→FindDisassembleTYPE2Gbc9084 rawcopyGa54f8e..94→ADD/STRGbc9090/92.
Goldbutton SAMEcached+9c Gbc8606→walletcompareGbc8612/16→callbackSAMEamount
Gbc86b0/type2Gbc86c8. Emptybefore addsnothing; swaps chargebothOLDcells.
No Guildmodifier onthisfee. TYPE2Guild Gem benefit isPOLISH, notdisassembly.

Sale singleGce755a..758c readsrawrank/level/type2quote; batchGce7eee..7f00
sumsrawquoteprices andformatsGce7f7a/7c. FindSellPrice exactmatch/raw16bytecopy,
no Guildscope/modifier. NativeParseSell directgoldcur andcapturedIDs deletion;
no GDP/benefitlookup. RemovedONLYblanketGuildquery/refusal in sellGems/equipGems;
existingrawplanners/auth/reference/ownership/slotunlock/active/Mirage/same-target/
unmounted/mounted-sale/overflow/currency/atomic/replay protections unchanged.

Joined/noGuildbenefit data andpending/explicitpolish0 bothnow supported.
Focusrawintegerunsafe64 IDs9007199254740993/maxuint64: emptypositionsfree,
swap13+13=26,clear26,sale26; gold100 ends74. No zero-polish multiplier applied.
Writefailures restoreGemarray+gold; no-op removal fullinventoryrepair/no-write;
soldreplay refusescredit. Allotherwallets/legacygem12/Hunters/Guild/pending/peer
states preserved throughrestart. Originalfee numericrows/grants remainmissing.

CompiledoneGemproof freeempty→raw13remove→raw13sale restoresoriginalgold,
emptyinventory/safeNoop+soldreplay/INFO/Guildunchanged/restart; original7Gem
packagehashes/ranges/146groups1634687 verified. This isGEMresource/backendproof,
notcombinedGuildmenu ornativepixels. Twoauthoredgames preserved exceptownedGem
consumption andnormalregistration/lobby APBPanchors. Verifierpost-sale empty
inventory/rawIDcheck expectations corrected; actualbackendproof fullypassed.

Old removal/sale noGuildonly documentation updated. CrossHunter/type4/GDP/
polishing outcomes originalprices andnativeUI remainincomplete. No liveinputs/
profileactivation/APKchanges. Escapehold persists; DataDumpreadonly; originals/
privatepreserved; collector/Docker/inferenceoff. Server/Instrumentedonlywritable.

## Latest continuation: raw Guild equipment rank fees and native INFO hydration (2026-10-13)

Previous turn progressed explicit progression/level benefit references (18853b5).
Same two agents reused for rank/hydration and counter-semantic recovery plus
independent implementation review. Full121 checks/build, focusjoined/pending
rawfee/INFO/rollback/restart tests and compiled encrypted GuildGym full loop
level9->10 fee15, rank1->2 RAW23, level10->11 fee26, gold100->36/material3
consumed and exactGuild/peer/restart proof passed. No nativeUI/pixel claim.

UpdateEnhancePrice Gbd65a8 branches rank*10==level; rank finds nextRank/attrib
quote Gbd6736..748 and copies RAWprice into popup+66c Gbd6754/758. Funds check
Gbd7c6e..80 uses thatrawvalue; no Guilddiscount or leveltable selection onrank.
LEVEL alone TYPE1 at Gbd694c..960. Ordinary affiliatedrank nowrawgold2 quote,
independentmissing/zero-valued levelbenefits. Source-Hunter workflows stillgated.
NoGuildoldfees unchanged; level selectedbenefits stillrequirevalid explicitrefs.

Critical hydration correction: actual RequestMyInfo $_12 callback Ga86408
parses my_guild Ga864bc AND optionalguilds→ParseGuilds Ga8653a. Equipmentpopup
hasno direct Info/MyInfo request; Village/ApplyScene MyInfo producer canhydrate.
/lobby/GetGuildInfo nowpublishes flatpersonal PLUSfullmatching same-serverINFO
onlyfornonzeroGuildid, includingpendingtarget. NoGuildresponse unchanged.
Otherwise nativeFindBonus wouldmissing-cache/basefee while serverdiscounted.
Fullhistory/members/counters preserved, detachedread/no savewrite/foreigndata.

Countersemantic audit distinguishes PLAY_DATA.contribution(+c), MEMBER field,
user-extra guild_contribution(+5c), and INFO AGGREGATE(+8). Mileage text andboth
SetMileageView arguments useaggregate moduloMAX; noearned/claimedpair proved.
Donation TX_MY_CO displaysGOLD, notpersonalcontribution. CurrentMEMBER→personal
contribution remains explicitlyLOCAL projection; do notinferoriginalequality,
cumulative donatedpoints orclaimmarker, no automaticmigration/ledger/reset.
Donate/ReceiveContributionReward stay2001 untilproducerpolicy established.

Source/currentdocs updated; prior progression rankgate isnowhistorical. Earlier
latebenefitdoc NoGuild-empty versusaffiliation-refusal clarification preserved
andcommitted. Explicitrawranktests provejoined(noGuildlevelrefs) andpending
(zero-valued levelbenefit) bothpay23, keepgearlvl10, consumeonecapsule, rollback
bothfields andhydratecompleteINFO throughrestart. Unrelatedgames/Guild/pending
records unchanged; actualproof onlytargetgear/gold/material plusnormalAPBP
registration/lobby anchors. No liveinputs/profileactivation/APKchanges.
Escapehold persists; DataDumpread-only; originals/privatepreserved; collector/
Docker/inferenceoff. Server/Instrumentedonlywritable. Revivalgoal broaderactive.

## Latest continuation: Guild progression references and affiliated Gym level fees (2026-10-13)

Previous turn progressed invitations/mail/profilebatch5 (06b5a89). Same two
agents reused for benefits/consumers and contribution/reward source plus review.
Full120 checks/build, focusedschema/state/selectorreview and compiled encrypted
--fixture --profile current-e6-guild --exercise-guild-equipment reference4/
level9->10/gold100->85/material1/rankclaimrefusal/restart proof passed.

Fourrefs nowexactlytyped/authenticated, bypass genericmetadata: LevelBenefits
bare{level,contribution,optional equipment_level_up/gem_level_up/traning/intrust/
ap}; BenefitsStr objectoptionalstrings; ContributionPoints objectdecimalkeys
1..4 signed32; ContributionReward bare{contribution,reward:{ap?,gold?,item_list
[{id,qty}]}} directJSON notstring. Explicitconstructor/env snapshots only,
detachedresponses, no originalnumericrows recovered in bounded13clienttables/
datasets. Unknown/duplicate/rounded/malformed data refuses; numericmileage
needspositiveMAX, knownitemIDs; no actionpoints/defaultrewards guessed.

Numericparser PUSH_FRONT reverseswireorder. Strictconfiguredascendinglevel/
threshold and explicitbase0/threshold0 required asLOCALsupported admission.
CalcLevel zeroC->0, positiveC intervals/caphighest. GetGuildLevelRef emptycache
DEREFERENCES sentinel BEFOREcountguard: neverinferjoined+[] safe/fullprice.
Mileage UI modulo/divides cachedMAX: emptyrewardcache also not safeproof.
Unconfigured UNAFFILIATED bootstrap keepscanonicalnumeric[]/text&points{}
successwithoutmockrows; NONZEROaffiliation/pendingID refuses unavailabledata
beforecacheclear. This doesNOT proveemptyrefs safeforGuildUI; configurevalid
suppliedrefs before nativeprogressionpanel validation. Explicitemptytables reject.

FindBonusBenefit testsONLY personalGuildID!=0, no status/newbie/role gate;
loads cachedGuild INFO AGGREGATE contribution (notpersonalpoints), selectedlevel
benefit map. Missingbenefit in VALIDtable isnull/baseprice; present0 meanszero
multiplier. FeeTYPE1..4 mode1 per-thousandbinary32multiply/truncate/saturate,
APTYPE5mode0add. Callerclosed equipmentLEVEL TYPE1, Gem2, training+trainingrank3,
Entrust4 literalbase150 (paymentproducerunproved). EquipmentRANK nottrainingrank:
no affRankbonus applied/claimed; stillrefuses. Pending canqualify ifmatchingINFO.

Configured affiliated equipmentLEVEL nowsettles exactselectedfee, original
ordinaryprice/material/target guards and atomicrollback unchanged. TestGuild
aggregate100/personal0 selects900/1000; price17 fee15 gold100->85. Nullbenefit
fromvalidbase table remainsfullfee. No data=>affiliatedfee gate; noGuildunchanged.
Nativequoteparity requirescurrentclientINFO/refcaches; no renderedUIproof. Other
Gem/training/Entrust/APperk settlements remainincomplete, publicationnotgrant.

Donation amountuint32/auth5, source goldslider0/step1000/maxmin(roundedgold,
100000), exactgold->contributionfloor(amount/10) PREVIEW. Rewardclaim auth-only;
actualcallback SyncUser/item/card/special/achievements, walletscalars needed.
Cyclicalmaxthreshold/mileage doesNOT proveclaimledger/reset/eligibility/replay;
Donate/ReceiveContributionReward remain2001, no inventedgrant orcontribution.

Proofsource quantities/thresholds/descriptions authored, not originaleconomy.
Guild/leader/othergameplay preserved; onlytargetfee/material/level changed plus
normalregistration/lobby APBPanchors. No livegameinputs/profileactivation/APK
changes. NativeprogressionUI pending underEscapehold; DataDumpread-only,
original/private preserved; collector/Docker/inferenceoff; Server/Instrumented
only writable. Goal remains broader than this milestone.

## Latest continuation: invitations, native Guild Mail and profile batches (2026-10-13)

Previous turn progressed roles/successor/bans (b7c0bb7). Same two agents reused
for invitation/notification rendering, native batch recovery and independent
implementation review. Full118 checks/build, compiled encrypted --fixture
--profile current-e6-guild --exercise-guild-invitations decline/reinvite/pending
cancel/privateaccept/read/delete/replay/restart proof passed. Both reviews clean.
Old records test treating invited_guests[] as unknown was corrected: object
history now source-backed, scalar history stillrefuses; byte preservation proved.

Invite target_pvid scalaruint64; Confirm guild_id scalar/agreed0or1. Actual
callbacks my_guild/guilds/user/achievement, no automaticjoin or personalclear.
INFO.invited_guests WIRE[{pvid}] objects, unlike scalarbanished; nonnull replaces
wholelist, missing/null preservescache. Classifier2 is TARGETuser invitation
relationship, NOT personalstatus2. No personalstatus2 invented by invitations.
Knowncomplete invitation/ban histories required; omittedlegacy remainsunknown;
FreshFound genesis establishes both[], neverretrofits legacy unknown histories.

MSG.message2 positivelyinvitation. MSG→Mail DATA ctor tags71/G and copiesfields;
Mailbox marker builds target_pvid(sender)/guild_id/Noti_type/RecvMsg/ReadIndex/
RecvTime internally, no invented supplementJSON. Bothsummary AND fullbody
format originallocalizedtemplate+real sendernickname+Guildname. Fullbody
Gd188c8→CMFormatGd18920→SetTextGd18a24 doesNOTuse RecvMsg. Emptyopaque
supplement remains localproducerchoice, not original capture or blankbodycause.
YES/NO controls iffkind2; joined3 blocksboth; pending1 YES cancelsfirst. Result1
shows success/removesmail via separateRequestRemove: refuse staleacceptances.

New defaultdisabled invitationMode local-invitations requires enabledcomplete
membershipmode/policy andpinnedGuildprofile. Manager1/2 ownunjoined sameServer
unblockedrecipient gets activeoffer+MSG2+guesthistory+monotonicuint32allocator
atomically. ExplicitLOCAL epochseconds/blankopaque/indefiniteoffer/initialrole/
FC-capacity/baneligibility, original producerdefaults/expiry unproved. Owned
Invite exactretry no allocation/write. Accept requiresownedoffer,noGuild,
pendingcancelled,currentFC/idle/capacity/ban gates; decline onlyownedoffer.
Acceptedretry requiresactualsametargetmembership; contradictions/absentrevoked
acceptance refuse false native success. OtherGuild offers remainowned; only
sameGuild offers fulfilled bypublicApply/approval reconcileatomically.

Read/Delete notification_id JSON-arrayformSTRING. Exact callbacks Ga92944/
Ga931c8 selectnamedguild_notifications→ParseNoties, no genericwalletSyncUser.
Recipient-only completevisible MSG2 rows, blocked/unavailable senders omitted;
private recipient/deleted flags notpublished. Batchownership checkedbeforeflags;
read/delete persistedrollback, tombstones preserveownership+IDnonreuse and
safe no-write retries. Inboxdeletion doesNOTaccept/revoke offer. Invite/accept
rollbackallGuild/offer/message/allocator arrays; unknown imports refusewithout
saveoverwrite. EveryHunter/wallet/progress/Arena/clocks/otherGuild preserved.

NativeUserPool batches FIVE (G10a2eb4/ed0/f0a), generalrelation codec serializes
wholevector and parsesallrows, no source3cap. RemovedhistoricalArena-specific
briefprofilecount3 guard; everyknown/sameServer/privacy/presentationID check
retained. Five-user roundtrip proved; no artificial inboxcap hidingprofilebug.

Proof preservesfiveauthoredgames exceptnormalregistration/lobby APBPanchors.
NativeUI/pixels/fullscene validation remainsUNVERIFIED; broadernotifications/
expiry/invitation exceptions/GvG stillincomplete. No livegameinput/profile
activation or APK changes. Escape hold persists, DataDumpread-only, originals/
privatepreserved; collector/Docker/inferenceoff. Server/Instrumented writable.

## Latest continuation: local Guild roles, successor transfer and lasting bans (2026-10-13)

Previous turn progressed complete opt-in membership lifecycle (aa4bed9).
Same two agents reused for Appoint/hierarchy and Banish/history recovery plus
independent implementation review. One source lane hit temporary modelcapacity;
reused sameagent retry completed durable doc, nolostwork. Full117checks/build,
compiled encrypted --fixture --profile current-e6-guild --exercise-guild-management
membership/approval/supervisor/ban/transfer/replay/formerleaderLeave/restart
proof passed. Focused rollback/identity/history tests and independent review clean.

Appoint RequestNominate target_pvid scalaruint64 +roledecimal; realpicker1/2/3,
not4. Actual callback my_guild/guilds/user/achievement, no capturedrole fallback.
Native member-management XML menus prove leader-onlyAppoint; supervisors Banish
subordinate3/4, noleader/selfremoval. Member.parse low32/high0 AND rolepicker
lowword/high0: Guildmember and supportedban identities now REFUSE >uint32,
nevertruncate account IDs. Original supervisorcap/formerleaderdemotion unknown.

New defaultdisabled managementMode local-management requires selected/pinned
GUILD and REQUIREDrolepolicy formerLeaderRole2or3/maxSupervisors0..39. Leader
mutations only; role1 atomically transfers to ownedtarget and demotesprevious
leader with configuredchoice, oneleaderretained. Preserve newbie/counters;
refuse native-incoherent transitions. Configuredsupervisor cap limitsincreases,
allowsrepair reductions/neutralcounts. Alreadytrue role echo sameGuild no-write
repairs formerleaderretry afterlostauthority; grants no mutationprivilege.

Banish scalarID history positively recovered: INFO.banished is scalaruint64
list, NOT rows. Missing/null preservesnativecache; nonnull replacesENTIRElist.
CheckUserStatus OWN Guild targetPVID returns5 forbanished, not targetGuildApply
backendproof. Optionalexplicitknownscalar banished nowvalidated same-server/
knownuint32/unique/nojoined-or-pending overlap; otherhistories stillrefused.
Legacyomitted history staysomitted and Banish REFUSES replacement. Freshlocal
Found genesis truthfullyestablishes[], neverretrofits legacy records.

Banish onlyeligibleownednonleader with manager1/2 hierarchy, idleactors/targets;
atomic removal+preservedpriorban append. Alreadybanned replay no-write.
ExplicitLOCAL indefinite bans blockfuture Apply/approval; original expiry/
unban/rejoinexceptions unknown. Full actorpersonal/affectedINFO/user:null
receipts required; no forcedactorreset in callback, no fabricatedtarget reset
or eventdelivery. Bothmutationwritefailures restoreoriginalGuildarray;
Hunters/wallets/progress/Arena/clocks/rank/totals/GvG/otherGuilds unchanged.
Formerleader mayLeave onlyafter successorpersisted; encryptedproof closesloop.

Native menus/realtime target synchronization UNVERIFIED; invitations/expiry/
newcomer lifecycle/trueproductiondefaults remain incomplete. Proof usesauthored
records/rolechoices, fourfixturegames preserved exceptnormalregistration/lobby
APBP clockanchors. No live source/profile/save/client/input/APK changes.
Escape hold persists; DataDump read-only; originals/private preserved;
collector/Docker/inference off. Server/Instrumented only writable.

## Latest continuation: explicit local Guild membership lifecycle (2026-10-13)

Previous turn progressed notification correction/membership contracts (452ef6a).
Same two agents reused: applicant/approval grammar and independent limits/
implementation review. Full116 checks/build, added explicit low32-identity
negative checks and compiled encrypted --fixture --profile current-e6-guild
--exercise-guild-membership publicjoin/departure/apply/cancel/reject/reapply/
approve/replay/restart proof passed. No live profile/client input or APK change.

Recovered GetApplicants auth-only, direct joined3/role1or2 dispatch guard;
ret_data.applicants rows pvid/desc/fc_point/applied. PVID narrows low32 and high
word0: uint64 account publication REFUSES aliases. fc/applied uint32; original
applied clockunit unproved. Confirm sends target_pvid JSON-array form STRING
and granted0/1; exact callback parses my_guild/guilds/applicants/user then
removes captured requested IDs. Full collections and current INFO now supplied.

Native UI DISPLAY cap40 AND approval joined-list+selected projected<=40 proved.
Native nonleader newbie1 forces effective role4: refuse role3/newbie1 policy
and imported newbie supervisors/members with role2/3 instead of granting server
permissions inconsistent with native presentation. No silent import rewriting.

New defaultdisabled membershipMode local-public-approval requires selected/
pinned GUILD art and REQUIRED explicit policy maxMembers1..40/memberRole3or4/
newbie0or1 (newbie1 mustrole4). Public immediatejoin/permissionpending, initial
contribution0, wallet-neutral operations and pending epochseconds LOCAL policy,
not original backenddefaults. Durable guildPending separate from joinedmembers;
knownunique unjoined same-server uint32 actors/target/UTF8/scalar ownership
validated, unknown historyrefused withoutoverwrite. Personalpendingstatus1/
joinedstatus3, manager-only applicants projection; no membership invented byread.

Apply freshFCthreshold/idle/sameserver/capacity; exactretry no duplicate/write.
Approval validates completebatch/ownmanager/currentFC/idle/capacity thenatomic
join/remove; rejection onlypendingremove. Current fullINFO/personal/remaining
rows repaircache, accepted/rejected compatible no-op retries. Canceljoined
REFUSE evenabsentpending (nativeforcesclear); Leavepending REFUSE; nonleader
Leave only, leadersuccession/dissolution unknown. Absentneutral retries safe.
Allsuccess user:null avoids genericwalletreset; persistbotharrays beforeack,
rollbackboth onfailure. Hunters/progress/wallets/rank/GvG/totals/otherGuilds
unchanged. Found rejects pendingactor. Existingowned applications may be
processed aftertypeUpdate as explicit localgrandfatherpolicy, not newinvites.

Native UI remains UNVERIFIED; original defaults/expiry/cooldowns/history/
privateinvite/notification producers/leader policies incomplete. Registration/
lobby proof masks onlynormalAPBPclockanchors, everyothergameplayfield exact.
Escape hold persists; DataDump read-only; original/private preserved;
collector/Docker/inference off. Server/Instrumented only writable.

## Latest continuation: Guild notification correction and membership contracts (2026-10-13)

Previous turn progressed stock word matching/Episode wallet fix (02b6cf9).
Same two agents reused for membership contract recovery and independent review.
Full 115 checks, build, regenerated OpenAPI and compiled encrypted original
Guild-profile read/restart proof passed; notification code/source review clean.

CORRECTION: GetNotifications $_32 callback Ga91fdc selects ret_data then
GUILD_NOTIFICATIONS named child Ga921d6 -> ParseNoties Ga921e4. Its wire key
is lowercase guild_notifications. Old bare[] skipped cache replacement; now
ret_data:{guild_notifications:[]} reaches the native list-clear path. Optional
my_guild/guilds are independent branches; no invented notification producer,
wallet or membership mutation. Exact MSG field lineage documented separately.

Apply sends single uint64 decimal-string guild_id + plain desc, not ID-list
or client desired membership. Status1+matchingGuild positively means applied/
pending; status3 routes to joined member scene. FC score+134 must meet Guild
threshold in the Apply UI, not a founder-minimum rule. Public/permission labels
do not prove backend transition/defaultrole/newbie/capacity/approval producer.
CancelApplication and Leave send auth5 only, implicitly target actor state.
Success directly zeroes personal PLAY_DATA; Leave also clears caches/chat.
They do not parse replacement my_guild/guilds. Wallet-neutral success must omit
user/use null; nonnull generic SyncUser requires paid/free authoritative scalars.
Only recovered direct Leavecaller occurs in donation-error/stale-affiliation
cleanup; ordinary leader departure/succession/dissolution/cooldown unproved.
No membership mutation enabled; pending applications need a distinct owned
model and complete approval lifecycle, not invented joined records/history.

No live source/profile/save/client/input or APK changes. Escape hold persists;
DataDump read-only, original/private preserved; collector/Docker/inference off.
Server/Instrumented only writable; fresh native notification UI remains pending.

## Latest continuation: stock Guild word filter and Episode wallet preservation (2026-10-13)

Previous continuation: local Guild updates, 113 checks. Same two agents reused
for original-source recovery and independent review. Full 115 checks/build,
compiled encrypted Episode reward/replay/restart fixture and Guild Found/Update
fixture proofs passed. Independent source/implementation reviews found no defects.

BADWORD_RO recovered and hash-pinned: EN502/JA31/KO4159/SC4082/TC85, 8859 entries.
Stock loader merges ALL five locales KO/EN/JA/SC/TC and skips empty entries.
HasBadWord scans raw case-sensitive UTF8 byte substrings; no lowercasing,
boundaries, whitespace or Unicode normalization. ChangeBadWord is separate.
Snapshot matcher loads only for opt-in Guild creation/update; Found name/desc
and changed Update name/desc refuse before fees/writes. Unchanged legacy text
and no-op retries preserved. Font/region/minlevel/pending policy remains unknown.
Authored benign test descriptions were changed after the original filter
rejected them; no original words copied into fixtures, printed or whitelisted.

Episode RequestReward -> ParseReward -> generic SyncUser reads mandatory
user.iap_qty/free_iap_qty unconditionally. Positive gold/free-Manda receipts
now contain coherent authoritative scalars alongside existing prev/cur pairs,
prepared and uint32-validated before wallet/claim mutation. Original amounts,
clear gates and item mappings unchanged. Missing/null user safely skips SyncUser;
settled replay and item-only user:null kept. Oversized wallets refuse unchanged.
Disposable encrypted fixture proved E02 free20->50/paid55 preserved and E18
gold100->100100, exact replay/no-write and restart persistence. Fixture clear
flags are authored admission data, not native battle evidence.

No live source/profile/save/client/input/APK changes; Guild modes default off.
Native Guild UI and fresh Episode receipt UI remain unverified. Escape input
hold persists; DataDump read-only, original/private preserved, collector/Docker/
inference offline. Server and Instrumented remain the only writable projects.

## Latest continuation: local Guild updates and scalar-wallet fix (2026-10-13)

Previous turn was progress: local Found109 checks. Same2 agents reused;
full113 checks/build and encrypted --fixture --profile current-e6-guild
--exercise-guild-local-update create/update/retry/restart proof pass.
CRITICAL correction: genericSyncUser paid/free scalars are UNCONDITIONAL;
missing iap_qty/free_iap_qty resets native wallets0! Found now renders strict
precommit guildWalletReceipt currency pairs PLUS coherent authoritative scalars.
Oversized wallet refuses BEFORE Guild/gold commit. Prior cur-only Found gold
fix alone was insufficient; no live mode was activated, no live wallet affected.

Update defaultdisabled; explicit guildUpdateMode/BLUSTONE_GUILD_UPDATE_MODE=
local-manda-free-first requires selected/pinned art. Same6 setting fields,
implicit actor-owned Guild target, role1/2 management UI access proved and
adopted as LOCAL server policy. Name2/region3 changed quotesManda1 required;
native missing-price0 display notfree proof. Other metadata fee0/no-op paths,
local ASCII/text/slider/stock-change/nonempty region bounds, declared free-first
debit, signed32 delta bound, atomic metadata/paid/free rollback. Members/rank/
contribution/GvG/allocator/other wallets preserved. Exactretry nofee/write/full
updatedINFO/user pairs+scalars repairs lostreply. Modify callback populates
first INFO (Found's examined callbackdefault quirk is separate).
Original debitpriority/region/font/pending and complete admission unproved.
BADWORD_RO data ACTUALLY EXISTS EN502/JA31/KO4159/SC4082/TC85; matching/locale
semantics stillunknown, not promoted as original policy. No invented minlevel.

Compiled authored17gold100->83 Found,23+31Manda50paid/5free->1paid/0free Update,
replay nocharge/write/newname/cache/restart verified. Two independent reviews
passed plus Found precommit-width correction. No live source/profile/save/
client/input/APK changes, bothmodesdefaultdisabled. Escape hold persists;
DataDump read-only, original/private preserved; collector/Docker/inference off.

## Latest continuation: explicit LOCAL Guild creation backend (2026-10-13)

Previous goal turn was progress: discovery/ranking105 checks. Reused same2
agents. Full109 checks/build plus extra expanded Found state checks and compiled
encrypted --fixture --profile current-e6-guild --exercise-guild-local-found pass.
Two independent reviews no defects. Default remains DISABLED; explicit mode
guildCreationMode/BLUSTONE_GUILD_CREATION_MODE=local-gold requires selected/
hash-pinned original GUILD art and supplied action1gold2 quote. Found exact6
fields; no client fee/ID control. Native nameASCII14/Unicode8, desc80/40,
losslessUTF8 and FCslider0..4000/500 recovered; original badword/font/region/
minimum founderlevel/FC/pending/cooldown/server policy unknown. Supported LOCAL
ASCII subset/nonempty region/stockpicker6, no joined Guild/activecombat.
Atomic gold/sole leader role1-newbie0 record/monotonic uint32 allocator with
exhaustion2^32 sentinel; defaults rank/contribution/GvG0 and localArena snapshot
declared local policies. Missingfees/funds, names/replay/invalid/import-counter
collisions/exhaustion refuse; failure restores original arrays/allocator/wallet.
Receipt flatmy_guild + fullguilds + user.gold BOTHprevcur: genericSyncUser ignores
cur-only! Callback cache updates proven but returned callbackINFO staysdefault
in bounded body; native creation UI remains UNVERIFIED, no playable claim.

Follow-up source audit preserves earlier cur-only receipts: equipment level
Gf5bc1c/f5bc6a, rank Gf5c6ae/f5c6fc and GemEquip Ga5cac2/a5cb12 direct setters;
no bounded direct genericSyncUser call. Do not generalize Found wallet grammar.
Compiled authored17gold100->83 createsID1/leader/cache, replay nocharge/write,
search/lobby/newrank0/restart,nextID2 and unrelated gameplay preserved(except
normal lobby clocks). State tests alsosecondfounderID2, rollback, malformed mode,
unselected art, active combat and exhausted allocator. No live mode/source/
profile/save/client/input or APK changes. Escape hold, DataDump read-only,
original/private preservation, collector/Docker/inference offline remain.

## Latest continuation: Guild discovery and preserved ranking reads (2026-10-13)

Previous goal turn was progress: association/action refs/Boutique audit and100
checks. Reused same2 agents. Full105 checks/build and compiled encrypted Guild
search/recommendation/ranking/records/restart proof pass; independent review
found no defects. /guild/Search sends plain keyword only; recommendations auth
only. Both exact RTTI-bound callbacks read ret_data.guilds, no pagination keys.
Local same-server/name-only lowercase substring/stable ID corpus policy is
explicit, not production recommendation scoring or join eligibility.
/guild/GetRanking callback instead reads bare ret_data INFO array. Native
page/size SIGNED32, starts0/10; explicit stored INFO.rank binds TX_GD_TX15
display. Keep sparse/tied supplied ranks unchanged; do not recompute from
member counts/contribution/list position. Rank0 omission/rank-ID order/known-
subset pagination local policies; BigInt product prevents huge offset rounding.
Auth/foreign filtering/full detached members/byte-preserving read/refusal/
restart verified; no personal my_guild/wallet/reward/membership mutation.

DataDump Latest freshly checked remains2026-10-11.2; no newer public release.
New source remains unactivated; no live source/profile/save/client/input or
APK changes. Escape hold persists. Server/Instrumented writable, DataDump
read-only, original/private preserved; collector/Docker/inference offline.
Native Guild menus, creation/join/fee/reward settlements remain pending.

## Latest continuation: Guild associations/prices and Boutique audit (2026-10-13)

Previous goal turn was progress: Guild detail reads/ID-width fix and96 checks.
Same2 agents reused. Full100 checks/build and compiled encrypted Guild profile
association/price/record/restart proof pass; independent state review no defects.
/guild/GetUserGuilds takes singleton target_pvid_list JSON-array FORMSTRING,
returns ret_data.user_guilds compact USER summary (NOT Hunter/private profile).
Known joined same-server targets only; unknown/unjoined/foreign =>[]. Native
callback picks firstrow, so batches refuse. Contribution copies explicit Guild
aggregate as local policy, original producer lineage unproved. No personal
my_guild or membership/gameplay writes, full read/restart byte preservation.
/reference/GetGuildPrices exact enum0x21/GOT callback binding now closed;
authenticated immutable guildPrices or BLUSTONE_GUILD_ACTION_PRICES_JSON array,
default empty. Action1 creation gold UI gate;2name/3country summed Manda gate.
Original numerical fees/debit priority/permissions unknown; Found/Update refuse.
Compiled proof uses ACTUAL registered /guild/Update, not guessed /guild/Modify.

Instrumented read-only Boutique placement audit now includes Thumb BLX aligned
PC and ARM BLX H bit previously omitted. Six host tests pass, including
independent Capstone target verification and existing actual Thumb/VFP Unicorn
equivalence/zero cases. Original retained image SHA unchanged; candidate still
unapproved for live execution, no native library patch/APK build/install/release.
No live source/profile/save/client/input changes performed. Escape input hold,
DataDump read-only, original/private preservation and no collector/Docker/
inference use remain. Native Guild/Boutique menus and action settlements pending.

## Latest continuation: native Guild detail reads (2026-10-13)

Previous goal turn was progress: established Guild persistence/polishing refs
and94 checks. Reused same2 agents. Full96 checks/build and compiled encrypted
current-e6-guild --exercise-guild-records --exercise-gem-level-reference proof
pass; independent query/record/state review found no further defects.
/guild/GetDetailInfo now authenticates singular guild_id JSON-array FORMSTRING
(even singleton/empty), preserves exact uint64 query IDs, returns ret_data.guilds
full established same-server INFO/member rows. Unknown/cross-server targets
absent; invalid/duplicate/zero/overflow queries refuse without writes. Does not
return personal my_guild, assign membership or infer creation/join/fees/rewards.
Actual RequestInfo callback RTTI binding and guilds selection closed; missing/
null members retains native cached members, []clears, so full rows are projected.
Important width fix: native INFO.id narrows32bits while request IDs are64bits;
Guild imports >uint32 now refuse before writes, no truncation aliases.
Source record/history preservation and auth/server ownership still enforced.

Fishing RequestPool accepts only5auth fields/no filters, returns full bare pool
table, success ready byte+45 prevents later HTTP requests. Added detached full
pool helper/tests and source doc. Nonempty publication still needs complete
actual item definitions + positive fish identity admission; current currency,
fuel, traces and capsules are NOT fish. No fishing endpoint/grant enabled.

No live source/profile/save/client/input changes performed; server remains
unactivated94/96 source locally, live selection lastseen139 and client+15.
Escape input hold persists; no APK build/install/release/collector/Docker/
inference. Server/Instrumented writable, DataDump read-only, original/private
preserved. Native Guild menus and user-detail/fee/action contracts still pending.

## Latest continuation: established Guilds, polishing and fishing contracts (2026-10-13)

Previous goal turn was progress: atomic Gem sales and90 checks. Reused same2
agents. Full94 checks/build and compiled encrypted current-e6-guild140/stamp
1634686 --exercise-guild-records --exercise-gem-level-reference proof pass.
Explicit local-save guilds records now preserve established joined membership
and feed authenticated flat Guild lobby with personal role/contribution.
Known same-server accounts/unique membership/one leader/pinned original emblem
required. Unsupported top-level/member history refuses before writes; review
caught nested history loss, fixed and independently reverified. Unrelated
persistence retains membership; existing equipment/Gem benefit gates now see
restored affiliation. No creation/join/fees/GvG/rewards or actual memberships
invented/imported live; full Guild INFO requests/menu proof remain pending.

Gem LevelUp price refs accept immutable gemLevelPrices or
BLUSTONE_GEM_LEVEL_PRICES_JSON: uint32 fields/raw float64 chance/compensation/
byte add_sub flag, default empty. Native lookup ignores currency and selects
level only, popup queries NEXTlevel. Older notes wrongly treated popup argument
asinstID/literal7asmaxtries; actual max_tries is an argument and7isform rowcount.
Upgrade needs authoritative full Gem result/tries/roll/cost laws, still REFUSE.
Fishing supplied-table pure helper closes scalar fish_id price request and
grade1/2/3 lookup. Item-reference membership dependency/empty defaults retained;
no original fish IDs/prices/catches/pools inferred and routes unchanged.

Compiled Guild fixture tests leader/member through separate transport bindings,
original Guild package SHA/ranges/restart and exact gameplay except legitimate
lobby AP/BP clocks. New source NOT hot-loaded; live139/client+15/save/inputs
unchanged. Escape input hold remains; no APK build/install/release, collector,
Docker or inference. Server/Instrumented writable, DataDump read-only, original
and private evidence preserved. Next native panels need resumed input control;
offline original Guild request/fee and fishing item catalogue evidence remains.

## Latest continuation: configured single/batch Gem sales (2026-10-13)

Previous goal turn was progress: configured removal/set tables changed source
and passed88 checks. Reused same2 agents for sale native evidence/review.
Full90 checks/build and compiled encrypted --fixture --profile current-e6-gems
--exercise-gem-sale pass. Explicit immutable gemSellPrices or
BLUSTONE_GEM_SELL_PRICES_JSON now publishes authenticated exact rank/level/
price_type/price rows; default empty. /gem/Sell supports native singleton
inst_id or JSONform inst_id_list, exact numeric uint64 tokens, gold2 quotes.
Native receipt ONLY user.gold.cur/item[]; callback deletes captured request
IDs, so do not fabricate a returned deletion list. Atomic whole-batch Gem
deletion/gold credit and rollback preserve original arrays/unrelated gameplay.
All owned/unmounted IDs and exact quotes required; missing/unknown/sold/mixed/
duplicate batches refuse. Replay never credits again, lost-first-response
reconciliation needs inventory refresh (no universal retry success claim).
Signed32 wallet cap follows native gold consumer. Mounted refusal remains
conservative local policy; rank-selection UI confirmed, no native lock flag.
Authored13-gold scalar+batch proof credited39, empty inventory/restart exact;
native sale UI/original prices still missing. Independent review no defects.

No live profile/source/save/client/input changes, no APK patch/build/release.
Inputs still held after Escape; DataDump read-only; original/private preserved,
collector/Docker/inference offline. Next substantive work remains original
economy recovery, Gem level/roll/acquisition and native validation when inputs
resume; do not turn missing tables into guessed grants or zero-price fallback.

## Latest continuation: configured Gem replacements and set tables (2026-10-13)

User requested continued revival with two reusable agents. Full88 checks/build
and encrypted compiled --fixture --profile current-e6-gems
--exercise-gem-replacement pass; independent review found no concrete defects.
Explicit immutable gemCombinations/BLUSTONE_GEM_COMBINATIONS_JSON now publishes
authenticated exact wire set rows; native mode1 applies normalization/effects.
Explicit gemDisassemblePrices/BLUSTONE_GEM_DISASSEMBLE_PRICES_JSON enables
gold2 same-Hunter removal/replacement/swaps by each changed OLD Gem level.
Missing quotes, overflow, cross-Hunter/payment4 and active/Mirage targets refuse.
Atomic gold/placement write rollback preserves original inventory array.
Full authoritative owned rows on no-write retries repair lost removal replies.
Default tables empty; no original prices/rolls/IDs inferred, no auto-grants.
Compiled authored13-gold removal/retry/free-remount/restart proof retains exact
uint64 IDs, full Gem data and unrelated gameplay; native UI/combat unverified.

DataDump Latest2026-10-11.2/sourcea1c9049 all5remote SHA digests match local;
eight normalized datasets unchanged, added estimates not promoted as originals.
Equipment entire original executable immediate-branch scan proves sole direct
empty-source/gold2 caller; nonempty Hunter-source rank-up remains refused.
Instrumented adds read-only reproducible caller audit, no APK patch/build.
New source NOT hot-loaded; live profile/save/client and inputs unchanged.
Inputs stay held after earlier Escape; no collector/Docker/inference use.
Server/Instrumented writable, DataDump read-only, retained original untouched.

## Release checkpoint: Server 1.1.0 (2026-10-11)

User authorized a new GitHub release; minor version1.1.0 selected for additive
social, bulk promotion and configured sale/equipment/Gem workflows. All85 checks,
build, five resource-profile checks,968-file SHA verification and independent
compiled encrypted protocol/restart proof passed. Existing bundle unchanged;
prepared profiles' originals included, default remains139/stamp1634683. Public
notes distinguish supplied data from missing original economy/native UI proof.
Published regular public Latest v1.1.0 at source6aae261 via release publisher.
All3 remote asset sizes/SHA256 match local release files; ZIP retains prior
8bee83d69c5105aedcfa834c789ff039009dc047aa0e139c5641548322df3ae1.
Instrumented remains+15 because no new APK was built.
Release does not resume held BlueStacks inputs or change live profile/save.

## Latest continuation: explicit Gem inventory and first mounting (2026-10-11)

Full85 checks/build and encrypted compiled --fixture --profile current-e6-gems
--exercise-gem-mount pass. Gem INFO/full owned ability/main/sub shape is
recovered; authentic supplied refs require selected hash-pinned original art.
Optional owned_gems persists explicit raw rows, never legacy scalar gem or
auto-grants. Unknown refs/owners/duplicate occupancy/malformed data refuse
preserving source files. Mounted Hunters protected from source consumption.

Original scene proves positions1..2, second slot per-equipment rank>=3, and
complete plural3x2 ID grids with zero placeholders. Free first installs into
empty cells and unchanged-grid no-write retries now persist; changed old
occupied cells, transfers/removal-fee/alternate-payment/gacha paths remain
gated. Rollback restores prior inventory array; all wallets, cards/equipment,
book/decks/legacy scalar unchanged. Replies echo all authoritative target Gems
even on retry to repair lost first responses. Native receipt gems is fullrows.

Important review correction: native Gem STRING IDs call strtod and round above
2^53-1. Unsafe IDs now use JSON.rawJSON exact INTEGER tokens; scoped state
import preserves original large integer tokens as decimal-string storage.
Current Node22 supports codec; unsupported encoders fail rather than round.
Tests and encrypted plaintext verify9007199254740993/maxuint64 behavior.

Seven original packs/394 records/75 ranked sprites pinned; prior80 count had
five selection markers. Inactive current-e6-gems146/stamp1634687 preflight,
fullSHA/inner-outerMD5/ranges and restart pass. Original catalogue IDs, rolls,
set magnitudes/prices remain missing; no native Gem pixels/combat proof.

Prior tested80 source activated after fresh read-only Village/no-battle guards:
live wrapper48628/listener49632/current-e6-materials139/stamp1634683, same
client27165/+15 APK. Authenticated empty equipment-price/Gem reads succeeded;
entire three-game private save bytes EXACT across reload/reads. New Gem source
NOT hot-loaded; no live Gem data/profile/roster changes. Inputs remain held
after Escape and original resumption request unanswered. Goal ACTIVE; edit
Server/Instrumented only, DataDump read-only, original/private preserved;
collector/Docker/inference offline and no APK build/install/release.

## Historical continuation: persisted equipment upgrades (2026-10-11)

Full80 configured checks/build pass. Twelve actual native fee-arithmetic cases
pass; no-Guild branch returns exact uint32 quote and both popup buttons use
price_type2 gold. Rank cap transition1/10 to2/10 preserves level. Final popup
empty Hunter vector serializes as source_inst_ids:null, now correctly decoded.
General requester JSON capture through success RemoveCard is closed, but
nonempty-source eligibility is still unsupported; card_qty0/no sources only.

Configured equipment references plus explicit immutable prices now support
authenticated level/rank upgrades for ordinary no-Guild accounts. Validate
current/destination stats, reachable bands, gold, combined unlocked materials
and active/Mirage target commitments before mutation. Absolute native receipts
use user.gold.cur, user.card and USER.ITEM[{inst_id,qty}], NOT sale top-level
item. Independent original-byte review caught that nesting error; corrected
planner/tests verify it. Snapshot failure restores original roster/item arrays
and wallet; all parts, book/decks/allocators/unrelated accounts preserved.

Encrypted compiled disposable --exercise-equipment-upgrade verifies9->10,
rank1->2 preserving10, then11; authored gold100->83->60->31 and known item
quantity3->2->1->0. Exact selected fields/fees and restart/source-art hashes
pass. Level identical successful bodies can advance again if quotes exist;
no recovered expected-level/intent and no universal retry-idempotence claim.
Original numerical equipment/price tables, joined-Guild qualification and
native popup/combat-impact validation remain missing/pending. No shipped
profile enables these fixture inputs and no live upgrade occurred.

New source remains NOT hot-loaded into wrapper24936/listener52540; live stays
current-e6-materials139/stamp1634683/client27165/same+15 APK. No live reload,
profile/save/roster/input changes; Escape resumption request still unanswered.
Goal ACTIVE; Server/Instrumented writable, DataDump read-only, original/private
preserved. Collector/Docker/inference offline; no APK build/install/release.

## Historical continuation: equipment name closure and quote contracts (2026-10-11)

Full77 configured checks/build and encrypted compiled equipment/quote/restart
proof pass. Equipment localization is NOW CLOSED: prior empty-initialization
interpretation was wrong. ELF6c7efc copies CSRCardInfo Hunter ID; getters append
optional Awake suffix and field, yielding001|WEAPON or004_1|WEAPON. Corrected
helper/source lookup/tests/docs; pinned original calls and five actual Thumb/VFP
copy cases pass. No APK/library patch. See equipment-localization native audit.

Authenticated equipment price reads publish detached native ret_data arrays
from explicit immutable constructor/env tables; missing tables return[].
No original price values invented. Unknown positive material IDs, malformed
options/rows and duplicate keys refuse startup preserving saves. Upgrade
endpoints now refuse2001 after auth, replacing generic mock success; no
owned equipment, roster, gold or item mutation. Native wire part1..3, target
uint64 and lossless decimal source vector are recovered. Absolute receipts,
next-level/next-rank pricing and Guild-benefit discount consumer identified;
source eligibility, source-capture link and Guild qualification still gate
full transactions. No paid-upgrade or native popup claim.

Compiled disposable authored17/23 quote arrays, reference/artwork hashes/ranges,
restart and exact save bytes around upgrade refusals pass. No shipped profile
sets profit, equipment rows or prices. Live wrapper24936/listener52540 stays
current-e6-materials139/stamp1634683/client27165/same+15 APK; new sale/equipment
source NOT hot-loaded. No live reload/profile/save/input changes this turn.
Escape resumption question still pending; keep game inputs held. Goal ACTIVE.
Server/Instrumented writable, DataDump read-only, retained original/private
preserved; collector/Docker/inference offline, no APK build/install/release.

## Historical continuation: guarded equipment references (2026-10-11)

Full75 configured checks/build and encrypted compiled --fixture
--exercise-equipment verification pass. Original equipment mode100 units and
CalcStatByEquip exact slot/rank growth are recovered;15 normalized fields,
ten-level bands and HP/ATK/DEF-only growth. Native TYPE field strings, locales
and owned Awake text selector are closed; final Hunter-prefix binding remains
unproved. Do not equate equipment id with CHAR_STR keys.

Original equipment material catalog pins150 owner Q packs/450 record names,
header offsets/lengths/flags, payload/source hashes and full EOF reproduction.
BLUSTONE_EQUIPMENT_REFERENCE_JSON optionally supplies explicit per-Hunter rows
through GetCard. Known ordinary identities/native row grammar and separately
selected deliverable hash-pinned owners are mandatory; default references
remain exact. No original numeric rows, prices or legal training limits have
been recovered. Authored fixtures are local policy, not original balance.

Configured/reference tests preserve all unrelated refs and whole progressed
save bytes. Compiled C001 authored weapon DTO, normalized growth projection,
C001_Q original50808-byte SHA/inner-outer MD5/ranges and restart pass. This
is host protocol/material proof; no native equipment popup/rendering claim.
No upgrade, owned rank/level, stat grant, source profile or live save change.

Live remains wrapper24936/listener52540/current-e6-materials139/stamp1634683,
client27165/same+15 APK. New sale/equipment source is NOT hot-loaded; explicit
profit/equipment rows are absent from every shipped launch profile. Inputs
remain held after Escape; existing resumption request unanswered. Goal ACTIVE.
Server/Instrumented writable, DataDump read-only, original/private preserved;
no APK build/install/release and collector/Docker/inference stay offline.

## Historical continuation: configured Hunter sale workflow (2026-10-11)

Full71 configured checks/build pass. Authenticated /shop/SellCard now persists
exact owned-source removal and native absolute gold/additive item receipts,
behind explicit immutable GetExtra.card_sell_profit rows. Constructor option
hunterSaleProfits or BLUSTONE_CARD_SELL_PROFIT_JSON supplies local policy/data;
no original prices and no default values invented. Default empty rows refuse.
Locks, leader/all decks, active campaign/arena/search, Mirage carry, reserved
IDs, unknown rewards, overflow and duplicate/replayed sources are guarded.
Whole-game rollback, exact book/history/allocator preservation and restart pass.
Compiled encrypted --fixture --exercise-sale verifies authored gold13 per source,
rank5 versus minimum-reference-rank1 selection, protected refusal, exact26gold
credit, replay refusal and exact unrelated fields after restart. No live sale.

Equipment native audit closes slots0/1/2, owned rank/level fields and original
thumbnail suffixes _WEP/_AMOR/_ACCRY;150 original packs/450 resource names.
Original equipment reference stats, level-growth and localized name joins
remain missing. See hunter-equipment-reference-audit-2026-10-11.md in Server.

New sale source is NOT hot-loaded into live wrapper24936/listener52540; live
remains current-e6-materials139/stamp1634683, neutral material stats, client27165
and same+15 APK. No live save/profile/price/roster change this turn. Game inputs
stay held after Escape; pending resumption question remains unanswered.
Goal ACTIVE; Server/Instrumented writable, DataDump read-only, original intact.
No APK build/install/release; collector/Docker/inference remain offline.

## Historical continuation: live Likes and optional material stats (2026-10-11)

69-check full suite, new Gem-focused check, build and encrypted compiled
historical-profile/restart verification pass (70 checks now registered). New BLUSTONE_MATERIAL_STAT_PROFILE defaults to neutral;
archive-2019-projection is an explicit opt-in for eight audited material refs.
Inactive current-e6-materials-archive has identical139 resources/stamp1634683.
Twelve historical fields retain unknown level/equipment state; no final-version
base/growth/skill claim. Six existing refs, skills, selectors, growth increments
and whole progressed-save bytes are preserved. See material-stat-projection doc.

Tested source is now ACTIVE under live current-e6-materials/neutral material
stats: wrapper24936/listener52540,139/stamp1634683, client27165/same+15 APK.
Fresh read-only Village frame/screenshot and all three no-active-battle saves
guarded reload. Authenticated live Like-count and reference reads pass; entire
private save bytes stayed EXACT across reload/reads. Likes/monster guard source
is active; no new monster selection, archive profile, Guild profile or roster
grant. No emulator input or restart; pending Escape resumption request unchanged.

Parallel native audits: Audrey encounter fixed-damage graph differs from text
2000/0 inference and includes variant-specific effects; no ordinary promotion.
Gem family IDs1..12, eight stat normalizations and repeated complete-set
aggregation are recovered in an inactive pure parser/calculator; focused check
and build pass. Original Gem catalog/balance/rolls/prices remain missing.
Journal ReadDialog is local owner-scoped persistence keyed by movie_res,
written on popup deactivation; no playback/stage-completion inference and no
HTTP read route. Original archive catalog/gate joins remain unknown.
Goal ACTIVE; edit Server/Instrumented only, DataDump read-only, original intact.
Collector/Docker/inference offline. No APK rebuild/install/release occurred.

## Historical continuation: release verification, Likes and Guild readiness (2026-10-11)

GitHub Latest DataDump is tag2026-10-11/source49a89bc; all five downloaded
assets match fresh GitHub SHA-256 and sizes. Normalized records and curated
tables report zero changes. Audit tagged findings, not the sibling's dirty
working tree; estimates remain distinct from original gameplay data.

68 configured server checks and build pass. Persistent directed local Likes
now have authenticated native count/toggle receipts, coherent profile/list
projections, distinct-actor ownership, restart and whole-graph rollback tests.
Repeated ToggleLike requests toggle again; no native intent/nonce exists.
Compiled encrypted disposable Like lifecycle and restart pass. Native UI
validation remains pending; the new Likes source has NOT been hot-loaded.

Release follow-up fixed the monster actor/package confusion:64 original actor
namespaces have22 exact owner-pack mappings; M022 belongs to M008.jet. Explicit
opt-ins require selected/deliverable pinned owner bytes, including the real
folded-tree prerequisites. Default M001, neutral stats, inventory and levels
stay unchanged. Focused/full68 checks/build and encrypted compiled M022 DTO,
owner bytes/hash/ranges/restart pass. Source only, no live activation or native
monster rendering claim.

Six original Guild picker IDs GD_IMG_1..6 and ten S2 sprite resources are pinned
against original UI/native/package evidence. Creation action1's client gold
gate is recovered; numeric fees and server settlement currency remain unknown.
Inactive current-e6-guild is140 packages/stamp1634686; original pin, encrypted
package/hash/ranges/restart and all five profile suites pass. No Guild creation,
membership or profile activation. Guild/GvG mutations still refuse.

Live discovery/Guild/Skin source was activated after a fresh read-only Village
guard: wrapper36052/listener46096, current-e6-materials139/stamp1634683,
client27165, same+15 APK. All three games, accounts, transport keys and session
bindings stayed EXACT across reload; authenticated discovery/Guild/Skin reads
also preserved entire save bytes. No game input, roster grant or progress edit.

Instrumented now has a separate24-byte UInt32-context Boutique guard proposal
at the bounded RX linker gap1d52928; eight combined host tests pass. Earlier
PLT gap is occupied by Gym/Search guards and rejected. No native-library write,
APK build/install/release or live Boutique validation. Game inputs stay held
after Escape; the existing resumption question remains unanswered. Goal ACTIVE;
Server/Instrumented writable, DataDump read-only, retained original untouched.

## Historical continuation: discovery and Boutique guard proposal (2026-10-11)

Source now supports real local friend suggestions/search and candidate public
briefs before friendship, with same-server/block/relationship exclusions.
Native request/receipt paging fields are proved; ordering, matching, limits
and candidate friend_id0 are explicitly local policy. Compiled encrypted
discovery/brief/search/request/accepted exclusion and prior cleanup pass.
63 configured checks/build pass; Guild flat boot data and Skin empty read
contracts also pass compiled encryption/refusal checks. New source is NOT
hot-loaded into listener41604; live remains54060/41604/current-e6-materials
139/stamp1634683/client27165 from the prior activation.

Four native Default_ skin IDs and seven original costume art pairs/22 hashes
are recovered; paid IDs/prices/bonuses remain unknown. Empty/null skin records
are coldboot-equivalent and native factories build defaults. Existing unknown
saved non-default styles refuse reads instead of being erased. Boutique UI
is not safe to claim: SetBonus computes0/0 atELF1041b50 when bonus/paid-skin
counts are zero. Instrumented has a PROPOSAL_ONLY conditional width guard,
4 host tests including actual Thumb/VFP execution (18 positive/8 signed-zero
cases), preserving registers/flags and original positive math. No cave has
been approved; no library/APK/install/release changed. Do not open Boutique
until placement/integration/native validation is resolved.

Guild my_guild is flat PLAY_DATA; no local affiliations, fees, participants
or reward data are invented. Native GUILD art is imported but not selected.
Guild/GvG mutations refuse; not a playable Guild/GvG claim.

An asynchronous request to resume BlueStacks inputs after the reported Escape
stop is pending; no approval has arrived. Continue independent code/evidence
work and hold game inputs. Native Library/social validation and E6S04 remain
pending. Goal ACTIVE; edit only Server/Instrumented, DataDump read-only,
original/private evidence preserved. Collector/Docker/inference remain offline.
A future rebuilt instrumented APK still requires a regular GitHub release.

## Latest continuation: server activation and friend cleanup (2026-10-11)

The tested functional server code is now active under the same
current-e6-materials profile: wrapper54060/listener41604,139 packages,
stamp1634683. Client27165 was not restarted or given game inputs. Read-only
fast input snapshot and fresh screenshot confirmed Village before activation.
All three gameStates, account records, transport keys and session bindings
were exactly preserved across reload. No live roster, reward or progress edit.

Local friendship now supports request, recipient acceptance, sender cancel,
recipient reject and either-party unfriend. Original deletion request key
is target_friend_id_list; receipt key is friend_id_list. Atomic ownership
batches, durable tombstones, stale retries and restart are tested. Bulk
acceptance remains unsupported; no list-accept grammar was recovered.

60 configured gameplay checks and build pass. Compiled encrypted disposable
cleanup/accept/re-request/stale-delete and bulk rank-up flows pass after
restart. Quest reference/instance reads now return authenticated empty native
collections; missing production daily/linear rewards refuse2001. Production
quest IDs/conditions/rewards remain absent, not fabricated from debug samples.
Equipment level/rank price grammar is recovered, but original prices/stat
curves are missing; no equipment enhancement is enabled. Public Korean fish
names are research leads only, with no item IDs or invented settlement.

Full Village UI graph reader refused a bound/cycle; fast --input --frame
worked (7 reads,0.200s) and screenshot remained Village. Do not treat graph
walking or native Library/social/rendering verification as completed.
Computer Use/game inputs remain stopped; server reload was not emulator
control. Native verification and prepared18-reference/E7 activation are
pending. Source API descriptions were regenerated after functional activation.

Goal remains ACTIVE. Edit only Server/Instrumented; DataDump read-only and
retained original untouched. Collector/Docker/inference remain offline.
No APK rebuild/install or release was required. Older runtime notes below
are historical; verify current PIDs before further work.

## Latest offline continuation 2026-10-11

Persistent local FriendRequest/recipientAccept/GetList wrapper/incoming scalar
count are implemented and tested. Actual relationship profile peers are admitted;
unknown/cross-server/blocked targets refuse. Wholegraph rollback and restart
pass; unknown social tick/receipt clocks remainneutral0. Cancel/reject/unfriend
and bulkaccept stillrefuse. Mirage friendfloors remain[] because actual friend
relationships do not establish earned highestfloors. Native socialUI pending.

57gameplaychecks/fourprofile suites/build pass. Compiled encrypted disposable
friendship and bulkrank lifecycles/restart pass, preserving unrelatedfixture
games and exact promotedfixturefields. Transaction exercises require --fixture;
private preserved saves are not mutationtargets. No live Hunters touched.

Original skill evidence12Hunters/60slots/48art hashes retained;11 have indexed
Episodegraphs, Dumble none. Ordinary vsEpisode Rage costs differ for several
Hunters; no automatic adapter/skillactivation/retune. Hunter selling uses
GetExtra.card_sell_profit byminimumreference rank, not GetLevel.sell_price.
Missingprofitrows nowreturn authenticated2001, preventing mocksuccess/client
rosterdeletion; isolated gatedsaleplanner remainsunconfigured. Equipment and
Overcome separateprice/stat references stillmissing.

Live runtime unchanged25012/39084/current-e6-materials139/stamp1634683; new
source features above are NOT hot-loaded. ComputerUse remainsstopped; no game
inputs or pendingbattle/helper. Priorstop/nativeverification boundaries below
stillapply. EditonlyServer/Instrumented; DataDumpreadonly/originaluntouched.
GoalACTIVE; noAPK rebuild/install/release owed.

## Current continuation 2026-10-11: offline expansion after stopped controls

Computer Use was stopped by the human Escape key; no subsequent game inputs
are authorized by the automatic continuation alone. Continue offline work.
Live listener39084 was verified as Server/dist/src/server.js; wrapper25012,
profilecurrent-e6-materials139/stamp1634683, client27165. Native14-map count
verified. Navigation fix activated after captured Library crash, but Library
UI verification remains pending. No active battle/helper; preserve all locked
Hunters, earned progress and private save. Read docs/card-library-navigation-2026-10-11.md
in Server for original empty-vector cause and explicit local trace-navigation policy.

Server candidate current-e6-materials18 is prepared/inactive150/stamp1634685,
with11 hash-pinned original packages,18 references and no ownership/pool changes.
Compiled encrypted fixture verification passed including all11 package bytes/ranges
and process restart. E7 independently passed strict encrypted fixture verification
including17 originals/156packages/stamp1634684. These checks used disposable
single-game fixtures, not current live save/native downloader. Direct compiled
listener verified; Windows launcher forwarding is not claimed by this verifier.

Current source includes later FC1/API-documentation changes that were not loaded
into listener39084; do not treat the rebuilt dist files as a hot reload.

FC1 display reference now uses original IT_BT fullsize150 art as explicit local
display choice, based nativeFC1button/IT_BT_S header crosswalk. Original GetItem
assignment/native reward pixels remain pending. New social blocking persistence
is tested; native UI/other social feature filtering remain incomplete. Fishing
LU001/LU003 identities and LU003 main label recovered; catches/prices stillmissing.
DataDump2026-10-11 audit confirms no new measured stats justify retuning.

Bulk /gym/RankUpBundle is now reconstructed in source: original scene99/100
select sourcegrades1/2, groups4/5 produce nextgrade, original quoteformula with
existing localpricefixtures. Protectedroster/productionnamespace/restart/
atomicrollback tests pass; liveUI and original prices/selection remainpending.
54gameplaychecks (53fullsuite plus focusednewbatchcheck), fourprofilesuites
and build pass. Compiled materials18 GetItem bindings/fourroles also verified;
native Library rendering remainsunverified. No live Hunters touched.

Goal ACTIVE. Edit only Server/Instrumented; DataDump read-only, retained original
untouched. Collector/Docker/inference remain offline. Older PID/minimized-window
requests below are historical. No APK rebuild/install/release owed.

# Repository working instructions

This repository is part of the three-repo Blustone revival split. The user authorized pushes and release publication on 2026-10-10. Publish only reviewed project content; retain the original workspace and ignored private archives. Preserve the original workspace and all originals/private captures.

- Server owns runnable API code, accepted runtime data/resources and launch configuration.
- Instrumented owns diagnostic client source, native patches, collector and observation/control tooling.
- DataDump owns provenance-preserving game datasets, original evidence, research findings and extraction tools.

local/ and var/ are private/large preservation storage and must stay ignored. Never publish account tokens, device cookies, saves, raw private telemetry or signing keys. Do not blindly git add the repository. Recovered proprietary and third-party data does not inherit the authored-code LICENSE automatically.

The user resumed the revival goal on 2026-10-11. Work only in Server and Instrumented; DataDump is read-only evidence and the retained original folder is not an edit target. E6 Story04 remains uncleared; E7 is prepared but inactive. Historical PIDs are not live evidence. Server runtime uses config/profiles/current-e6.json and private var/state.json with one writer only. Latest: docs/campaign-origin-fix-2026-10-11.md.

Native campaign replay awarded10EXP each; reloaded party levels6/6/7/12 and strength26243 verified. Full hidden origin now owns no stages/rewards, fixing duplicate n_01_01 binding; minimal legacy unchanged. Activated wrapper10020/listener55192/current139/stamp1634683; all48tests/build/encryptedcompiledownership/restart checks passed. Native corrected return still PENDING; minimized BlueStacks restore failed twice, so root holds further game inputs. No active battle/helper. Savegold13600/VIP80 includes documented old originbug500gold/twofixturetickets and incidental nativeDay7 reward. No rollback/grant/statretune/APK change.

E7 relocation readiness is now implemented: docs/e7-readiness-2026-10-11.md. Inactive current-e7.json is156packages/stamp1634684 with17 hash-pinned originals; all968 importedfiles verified. npm run test:profiles/build/external encrypted default-E6 restart passed. Resource preflight is profile-aware; E6 JSON bytes/default/live139 selection remain unchanged. Historical E7 PowerShell helpers only prepare named Server profile now, no environment EXTRA mutations. E7 was NOT activated and CERUM01 metadata/settlement remain unsupported. User BlueStacks restoration question remains pending; keep device inputs held while continuing independent server work.

Instrumented/docs/bench-heal-native-2026-10-11.md records verified C004 bench healing into front Nene (net548.316528HP amid combat), with no server/APK change. E6 still lost. The next ordinary replay and persisted level thresholds are now verified as above. Keep all10 locked hunters intact; owned tickets are not EXP consumables.

During battle, promptly repeat ordinary attacks after verifying the active HUD/stage; (695,900) is a verified attack point on1080x1920. Stop on results/stage changes; never spam menus or the exit door. Root exclusively owns ADB/UI. Keep Collector/Docker/inference offline. No host grants, forced clears, save rollback or undocumented stat retuning.

Original app/native files are immutable; diagnostic changes are side-by-side. Always select an explicit ADB serial. No casual reinstall or clear. A future rebuilt instrumented APK requires an explicitly authorized GitHub release under the standing project instructions; no rebuild/install/release was performed during this migration.

See the local migration report and preserved original workspace guidance for detailed history.

## Release policy

All releases are published regular releases, never drafts or prereleases. The newest release is explicitly Latest; historical releases remain regular public releases. Read docs/RELEASING.md for version, title, artifacts and validation requirements before publication.

The user also authorized normalizing existing Instrumented release titles and regular-release status while preserving all APK assets. DataDump uses dated stats/evidence snapshots; Server 1.0.0 introduces game features and recovered content; later versions describe actual changes from a previous public release. Publication does not authorize deleting the old folder or exposing local/private material.

Server release notes are public-facing. The initial 1.0.0 description must explain playable features, recovered content and remaining limitations, with no Improved/Fixed framing or Validation/test checklist. Keep internal checks in developer documentation.
