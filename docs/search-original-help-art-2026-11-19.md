# Hunter Search values in original guide artwork

The shipped GUIDE3 artwork supplies direct client evidence for values that
the text-only Search audit left open. The images illustrate specific screens
and accounts. Their displayed values can guide reconstruction within that
scope.

| GUIDE3 chunk index and offset | What the original image shows |
| --- | --- |
| 1 at 0x21596 | Wave 1/4 and Wave 4/4, with one reward box on the first panel and four on the last |
| 5 at 0x7f240 | English Dispatch button with Strength Needed 16950, beside Select Partner |
| 9 at 0xd09e1 | Korean Lantern trace screen, 34/80 traces, entry counter 1/3 and capsule price 15 |
| 10 at 0xde2a0 | English Lantern trace screen, 34/80 traces, Entrance Limit 3/3 and capsule price 15 |
| 11–13 | Japanese, Traditional Chinese and Simplified Chinese Lantern screens also show a denominator of three and a capsule price of 15 |

The original HELP_DATA articles identify the matching illustrations.
CONTENTS12_2 describes four fights of increasing difficulty and one reward
box for each completed fight, including boxes earned before a defeat.
CONTENTS12_5 says Dispatch is available after a clear and once the team meets
the strength requirement. Its result is immediate after capsule consumption.
16950 is one pictured requirement. The target, formula and applicability to
other searches remain open. CONTENTS12_6 describes daily per-Hunter fixed
limits, extra Manda plays tied to Veteran level, and one event clearance per
discovery. The pictured Lantern limit of three and the community table's
two entries for three-star Hunters disagree. The art does confirm Lantern's
pictured cost of 15 and trace requirement of 80. The example's date, account
entitlements and counter adjustments are unknown.
[Community item table](https://seore.org/raw/%EB%B8%94%EB%A3%A8%EC%8A%A4%ED%86%A4/%EC%95%84%EC%9D%B4%ED%85%9C)

For event Search, CONTENTS12_4 describes discovery by chance on fixed clears,
a one-hour participation window, up to ten friends, and one extra trace for
the discoverer per two participating friends. This narrows the deferred reward
model. The original drop odds, event rotation, participant eligibility and
claim expiry still need independent evidence.

## Reproduction

The original `resources/runtime/assets/GUIDE3.jet` has SHA-256
`f8d6c86406b786ee1abe43ec2d73ce5bf5280dca48671e869e36fdd6f4862412`.
The Instrumented `tools/extract-jet-chunk.py` walker reached EOF and
`tools/jet-viewer/jet_decoder.py` decoded the inflated I2 records as 541×367
PNGs. Key inflated record SHA-256 values are:

- Chunk 1 `4985ace9f8ebbf7bd9afea40e8f2ccd468f8c5f5d2e3fa0ed3be66ef2116bf40`
- Chunk 5 `82db541efd54d35ebf301236238ace548ea1ff1a0973246759043be2cbf1a5f6`
- Chunk 9 `215822d5c59c83c58baa429b7906bf9972d947b7d6bfe844a2abc92a8b962dde`
- Chunk 10 `8d8a60736689ae96aca2cd3dbd762b1d355e12aaf088363e8be5d23e92f5aa1e`

The shipped UI_CSV HELP_DATA body was independently extracted and matched SHA-256
`730070894cb69ccbfc85bbaa3d44de5ed8dbb8238081d91ab196a2716eb6b754`.
DataDump's `help-2_8-sweep-2026-10-05.md` and
`blitz-search-consumers-2026-10-05.md` preserve the text and native field
evidence. The decoded examples are in `local/search-guide-art/`.

The current Sylvester test stage, guide payout and local economy remain fixture
values. Implementing ordinary Search still needs a verified target/stage join,
reward-box inventory rules including partial defeats, and a source for reset
and Veteran tiers. This checkpoint changed documentation only.

## Native reward vector and Dispatch strength check

The original ARM ELF matches SHA-256
`c4646ac3817b0008b6ea387fde9c8279fd439343ccc272acdc5883fab9d00eec`.
ParseBegin G915d6c stores the numeric reward_cnt vector at selected
PLAY_DATA+0x30/+0x34. MakeStageInst G90610c sums that vector into the
battle state at +0x238. In its stage monster-group loop, G9070c8–G9070d6
bounds-checks and reads the vector at the zero-based group index. The
retained decompilation identifies the failure branch as vector
out-of-range and the consumer as the group battle data at +0x50. This
closes the vector's relationship to the stage groups independently of
the guide art.

Search Begin now emits one entry per configured wave, including when
resuming a saved active attempt. The two-wave fixture therefore sends
[1, 1]. The item award, stage waves and persistence format are separate
and retain their existing behavior. The Search battle regression checks
the vector on Begin and exact warm and cold replay, including the empty
replay capsule delta. The change still needs an Android run.

The same ELF's CSRSceneFindShardConfirm::IsEnabledEntrust at G e1dec8
reads the selected target stage's signed value at StageData+0x18, then
gets deck CASE1 and calls SRGetCardListToPower. The Thumb code at
G e1df44–e1df6e converts deck power from float to unsigned integer and
back to float, then compares it against 1.5 times the stage field.
That explains the form of the displayed strength requirement. The
preceding clear gate and the target in the 16950 screenshot still
need attribution. The finding does not authorize a successful
Entrust settlement.

## Android verification of the two-entry receipt

The +15 Android client ran against the rebuilt server with reward_cnt
[1, 1] and the combined artwork preview. An isolated copy of guest
1000009 started with one authored capsule and zero traces. The guided
battle showed a box count of zero during wave 1/2 and one after
transitioning to wave 2/2. The final sampled combat frame still showed
one before the transition into guide dialogue. No captured frame showed
a count of two. The final-wave box display therefore remains open.

The result screen showed Search Complete, level 2/2, and ten
Sylvester traces. The replica recorded one Begin and one End, both
HTTP 200, and persisted one consumed capsule, one completed log,
and one ten-trace award. All eight peer game records matched and
both the lab and recovered save checksums passed. The normal replica
served stamp 1634696 again after the run.

Full-size captures in Instrumented are `local/search-box-wave1.png`,
`local/search-box-transition.png`, and `local/search-box-result.png`.
The guided flow moved directly into dialogue after combat. An ordinary
Search remains a separate check for the final-wave box display.

## Ordinary Android victory and paid Retry

A separate disposable copy of guest 1000009 started with both Search
guide steps marked clear and one authored Helium Capsule. On the +15
client with the combined artwork preview, ordinary Search selected
Lantern, cleared both waves through manual attacks, and showed Search
Complete 2/2 with one Sylvester trace and progress 1/10. Across the 29
samples, the box HUD showed zero at the start, one on wave 2, and then
gave way to the victory and result screens. No sample showed two.

Returning to Collect Traces showed entrance limit 0/1 and One more
time. The native prompt quoted 10 Manda. Confirming displayed Purchase
Complete and restored the entrance limit to 1/1. The save recorded one
completed ordinary attempt, one consumed capsule, one awarded trace,
and one Retry entry with exactly 10 free Manda debited. Paid Manda,
campaign achievements, decks and roster matched. Begin, End and Retry
each returned HTTP 200 once. All eight peer game records and both source
save checksums matched. The normal replica again served stamp 1634696.

The native Retry prompt states that entrance availability increases with
Veteran status and resets daily at 00:00 GMT+9. This is explicit client
evidence for the displayed reset schedule of the paid entrance allowance.
The replica currently uses a local rolling period. The wording leaves
the ordinary free-entry meter and the service's exact Veteran tiers open.

Instrumented captures are `local/search-ordinary-result.png`,
`local/search-ordinary-retry-quote.png` and
`local/search-ordinary-retry-result.png`. The client was stopped after
capture. A second fight using the reopened entry, native loss, paid
Reset and deferred Reward remain open.

## Historical play captures separate entry counts, event clocks and reward slots

Rechecked the six original-game screenshots below directly from DataDump
`sources/community/raw/BLUSTONE Manual Scrapes`. The IDs are the existing
manual-scrape index, and the hash prefixes identify the source bytes.

| Index | SHA-256 prefix | Observed |
| --- | --- | --- |
| 586 | 78f1366afcdeaafa | Three-star Lantern shows 80/80 traces, entry 0/2, and One more time. The 00:59:45 timer sits on the separate lower-left event target tile behind the modal. |
| 3383 | a2811dc37ee05280 | Three-star Dino shows 0/80 traces, entry 1/1, and a 15-capsule price. The 00:52:41 timer is also on the lower-left event tile. The filename dates the capture to June 19, 2021. |
| 699 | 2971dfe3b2b3621c | Four-star Anemone shows 4/160 traces, entry 3/3, and a 40-capsule price. |
| 675 | 4ce6e2ccd4ab7401 | Mary's 4/4 result shows three separate blue crystal slots at ten each and one trace slot at one. |
| 3101 | 04468ee3b4c5a077 | Lily & Lyla's 4/4 result shows four separate matching trace slots at one each. The filename dates the capture to June 14, 2019. |
| 3006 | 7145305aa32173cb | A cropped April 23, 2019 4/4 result shows blue crystals at ten and three matching portrait slots at two, two and forty. The cropped view omits the trace progress panel. |

The Lantern capture establishes that the guide art's 3/3 and a live 0/2
both existed. The Dino capture adds a 1/1 example at the same displayed
grade and corroborates price 15 for that target. The timers on the event
tiles provide no measurement of the fixed target's entry refill. The
screenshots do not resolve which source fields, event state or account
benefits explain the different denominators. The native Retry dialog's
GMT+9 text applies to its separate Manda allowance as described above.

The result screenshots establish that the original UI can present repeated
identical rewards as distinct rows and can mix traces with other items.
That is consistent with ParseEnd's ordered `reward_item` display vector
and separate additive `item` inventory rows. The pictures cannot identify
wire item IDs, exact box order versus battle order, probabilities, or a
general award table. A future four-wave implementation needs to preserve
display multiplicity even when the inventory transaction combines equal
items into a single additive stack. The current Sylvester fixture's single
display row and award remain unchanged.

## Dispatch clear marker comes from GetInst

The original ARM ELF confirms the identity join behind the shipped
first-clear gate. ParseInst resolves the cleared_explore literal at
G915b64–G915b68, converts each entry to a strict string at G915c10,
and inserts it into the manager's map at +0x24 with byte value 1
at G915c14–G915c20. IsExploreCleared G90bf9a looks up the supplied
string in that same map and returns its byte, or zero for a miss.

CSRPopUpFindShardConfirm::SetData loads the selected PLAY_DATA's INFO
pointer at +0x68 and passes INFO+8 to IsExploreCleared at Gbe197a–Gbe197e.
INFO+8 is the Search reference ID, so the expected key is a Search
reference such as 017. The popup writes the result under the literal
is_cleared at Gbe1982–Gbe19ba. It also writes is_not_wanted based on
the selected type and instance identity at Gbe19be–Gbe1a12. At
Gbe1be0–Gbe1bfa it passes that JSON to CSRPlayData::SetMarker with the
literal enable_auto. The separate battle preparation and Entrust
strength checks call IsEnabledEntrust at Ge1b7d4 and Ge1f12a.

The server currently sends an empty cleared_explore array and keeps
only the last outcome plus period-scoped play logs. A prior win can
therefore become unrecoverable after a subsequent loss or period
rollover. An eventual clear ledger needs durable Search reference IDs.
A legacy save with a retained full victory can supply evidence for a
backfill. A play log alone has no win bit, and existing traces have
multiple possible sources. Publishing a clear changes the Dispatch
marker, so it should be qualified with a working Entrust path and
the recovered admission and settlement contracts. No runtime behavior
or save schema changed in this audit.

## Durable Search clears

A Search victory now records the cleared reference alongside the existing
atomic inventory and attempt settlement. The record survives a later loss,
repeat-period rollover, and restart. Legacy normalization infers it only
from a retained, validated full victory for Search 017. Period history and
trace inventory alone cannot establish the clear. Legacy states with no
such victory need no new field.

The ledger is currently internal. GetInst continues to send an empty clear
list so the change does not advertise Dispatch before Entrust settlement is
implemented. The existing guided and ordinary payout policies were used.

## Dispatch power source and request granularity

In CSRGameStage::SetStage, the literal load at Ga27860/Ga27864
resolves to power (G1d776be). The original parser stores that value at
offset +0x18 in its INFO record before copying the record into the stage
map. This identifies the field used by IsEnabledEntrust. The pictured
16,950 threshold corresponds to stage power 11,300 under the recovered
1.5 multiplier. The current local Search stage inherits power 1, so its
threshold gives no historical balance evidence.

SRGetCardListToPower G10b19c4 looks up each deck instance in the owner
inventory at G10b1a24, skips missing records, and calls GetCombatPoint at
G10b1a56. That accessor reads the cached float at CSRCard+0x670.
G10b1a5a–G10b1a66 truncates each float to unsigned, converts it back to
float, then adds it to the sum. IsEnabledEntrust separately truncates
the sum before comparison. The cloned libnative_core's CardCombatPoint.cpp
and CardCombatMath.hpp cover the component arithmetic. A server check also
needs the correct equipped and gem-adjusted stat snapshot, and should
reject invalid ownership before scoring. Raw rank or a displayed grade
cannot substitute for the native deck calculation.

CSRPopUpFindShardEntrust::EntrustMission(int) at Gbeca84 keeps the
remaining count in popup callback storage at Gbecba0. For a nonzero
count, it calls CSRFindShardStage::EntrustMission at Gbecbb0. That wire
request has no count. At zero, the popup branches into ReqEntrustCB.
The result callback walks a popup-local list from +0x684 with sentinel
+0x680 and sums matching quantities for display (Gbed042–Gbed060).
This supports a single-operation server receipt and client-side batch
presentation. The exact callback rules for advancing after a failed
request still need verification. Identical native forms can represent
distinct operations in a batch, so a payload-only replay key cannot
establish safe settlement. Runtime behavior and save formats were
unchanged during this audit.

### Dispatch batches stop on the first refused request

The callback object installed at Gbecb9c–Gbecbb0 uses the original
vtable at G2169420, whose invoke slot G2169448 points to
ELF 0xbde109 (Thumb), or Gbee108. The callback checks result code 1
at Gbee136. A successful response is copied into the popup result list
at Gbee144–Gbee170. The common success continuation reads the remaining
count from closure +0x0c, subtracts one, and calls EntrustMission again
at Gbee2b4–Gbee2be. Reaching zero calls the aggregate result flow.

A non-1 result branches to Gbee1d6. It logs the failed result code,
shows the localized communication-error toast, and returns without
enqueuing the response or invoking the continuation. Nothing on that
branch reverses earlier successful requests. Each successful dispatch
in a partly completed batch therefore needs independent durable
settlement. A later failure must not undo prior rewards or charge for
the failed request.

On success the callback also tests RESULT+0xc0 at Gbee174. ParseEnd
sets that field to 1 only after a nonnull detect object. When the
popup's event queue is empty, the successful branch enqueues a
discovery event and then advances through the same continuation.
Discovery is distinct from the normal batch continuation. This
audit used the original ARM ELF identified above and did not enable
the Entrust route or change saved state.

### Combat-power arithmetic corroborated on ARM

The original ARM UpdateCombatPoint calls the defense indicator at
G86bc20, rank-adjusted attack at G86bd60, the attack indicator at
G86bf46, and the stat-power calculation at G86bf4c. The loop at
G86bf50–G86bfae iterates the card's skill-level map. Its table at
G1ddb50c contains float32 weights 10, 10, 15, 20, 25 for keys 1–5.
G86bfb2 calls total power and G86bfb6 writes the result to
card+0x670, the field read by Search's deck-power function.

The ARM literal pools independently match CardCombatMath.cpp in
the libnative_core checkout. Attack takes the critical excess
over 100%, clamps the excess at zero and uses the 0.006 scale.
Defense uses HP+100, block chance+100, block reduction+200, and
the 0.0000002 scale. Stat power is the square root of the two
indicators' product. Total power adds weighted skill levels,
subtracts 335 and clamps to zero. Native code uses float32 at
each stage, truncates each card's result before deck summation,
and truncates again before applying the Dispatch comparison.

The replica has owned IDs, skill levels, reference stats and
equipment/gem state. It does not currently assemble the full
native equipped-stat snapshot used by UpdateCombatPoint.
CardEquippedNumeric.cpp shows that primary stats combine
relationship and collection additions, percentage gem-set
bonuses, flat gem stats, equipment and skins in a defined order.
Consequently, a strength check using the server's raw reference
rows alone would misclassify equipped teams. This checkpoint
establishes the arithmetic and input boundary for a future
server-side projection. No runtime policy was enabled.

## Four-wave lab fixture

A disposable replica can set `BLUSTONE_LAB_SEARCH_FOUR_WAVES=1` at
process start to publish `local_search_017_four_waves`. The distinct
stage ID keeps the two variants out of the same native stage cache.
GetRef, stage references, the monster link, Begin wave info and the
reward-count vector agree on four waves. The fixture repeats the
existing local monster setup. It uses the existing capsule cost and
full-victory trace settlement. Original enemy progression and
partial-defeat box awards remain open.

The default remains the two-wave stage. An active Search must be
restored under the matching wave profile. Completed receipts can be
read under either profile. The ordinary default and four-wave fixture
both pass the Search atomic state test, including the real save fault
and restart cases. Android verification of the four-wave profile is
pending.

### Native four-wave result

The +15 Android client loaded the opt-in fixture with one seeded capsule
and the Search guide marked complete in a disposable guest copy. A manual
ordinary Search with Lantern advanced through all four waves. Combat
samples showed the box HUD increasing from zero to four, including four
on the last combat frame before the victory transition. Search Complete
showed level 4/4 and one Sylvester trace under the existing fixture award.
Begin and End each returned HTTP 200 once. The save recorded one spent
capsule, one new trace, the durable clear and no active attempt.

Seven peer game records matched exactly. One recovered peer's record in
the disposable copy gained only the expected legacy Search clear backfill
from its retained full victory. Both the normal lab state and the recovered
source state passed checksum verification. The normal replica resumed and
served stamp 1634696. The 4/4 result is in Instrumented
`local/search-four-result.png`, and combat sample
`local/search-four-samples/19.png` shows the final box count.
Native defeat and original per-box settlement remain open.

### Lab preview for partial Search rewards

On the four-wave lab profile, an additional process switch
`BLUSTONE_LAB_SEARCH_BOX_REWARDS=1` gives ordinary Search one local
Sylvester trace for each completed wave, including after defeat.
The original client documents one box per cleared wave. The trace
chosen for each box is a local test award.

End publishes one display row per box and applies the sum in a
single inventory update. A replay retains the display rows without
adding inventory again. The attempt stores which settlement policy
it started under so active or completed receipts remain consistent
if the box switch changes. Full victory alone records a Search clear.
The default, the four-wave fixture alone, and guided Search continue
to use their existing payouts. Android partial defeat and multiple
display rows remain to be tested.

### Android box-reward victory

With both lab switches enabled, a disposable ordinary attempt with one
authored capsule and the guide marked complete reached Search Complete
4/4. The +15 client displayed four separate Sylvester goggles at quantity
one and trace progress 4/10. The persisted receipt contains four display
rows and one inventory delta of four, the capsule reached zero, and
one completed log recorded the clear. Begin and End each returned
HTTP 200 once.

The first cold launch exited with a Thread-9 null read in anonymous
translated code before navigation. An ordinary relaunch reached
Village. The crash has no established relation to the preview.
Seven peer records matched exactly in the copy, and the remaining peer
differed only by the legacy clear backfill. The normal lab and recovered
source saves matched their original checksums, and the normal replica
resumed. The capture is Instrumented `local/search-four-box-result.png`.
This verifies native victory display and settlement with local test loot.
Native partial defeat remains open.

### Native forfeit leaves the replica attempt pending

In a disposable Android run of the four-wave box preview, manual combat
reached wave 2/4 with one box. By the time the pause menu opened, the
HUD showed wave 3/4. The Forfeit Game confirmation explicitly warns
that entrance tries and rewards gained will be lost. Confirming
returned to Collect Traces with zero capsules, trace progress 0/10,
and entrance limit 1/1.

The replica saw one successful Begin and a subsequent GetInst.
It received no End or separate abandonment request. The disposable
save retained the active log and the capsule debit, with no trace,
settled receipt, clear, or play-log entry. The current replica
therefore does not release the reservation or count the forfeited
entry against the limit. GetInst alone cannot establish whether a
client forfeited or simply reloaded while an attempt is active, so
using that read to settle a loss would risk closing a resumable battle.

The capture is Instrumented `local/search-partial-forfeit-confirm.png`.
An initial PV_INVALID_RESPONSE screen recovered through Try Again.
Both source save checksums passed and the normal replica resumed.
Forfeit is a separate native case from combat defeat. Native
partial-defeat box settlement remains open.

### Combat defeat and forfeit take different native paths

Original CSRFindShard::OnFinish G907ce4 copies the finish outcome into
the mission metrics at G907d08. Before calling RequestEnd at G907ec8,
G907e88–G907e98 selects the battle group's +0x24 field when the finish
flag is 1 and its +0x1c field otherwise. This is the producer of the
different victory and defeat cleared_wave values. The separate UI
forfeit observed above did not invoke RequestEnd.

A disposable +15 Android combat run used a private copy of the compiled
server with wave 1 unchanged and higher enemy HP/attack multipliers
from wave 2 onward. The guest cleared wave 1 by manual combat, then
lost its entire party on wave 2. These difficulty values were test
inputs only. One native Begin and End completed. The persisted receipt
recorded 1/4 cleared, one display row and one additive trace, with one
capsule spent, one completed play and no permanent clear or active log.

The client remained on the blurred arena background after settlement.
The process stayed alive and a tap did not bring up the result. Native
defeat settlement is verified, while the defeat result panel and
navigation remain unresolved. Instrumented captures are
`local/search-defeat-wave2.png` and `local/search-defeat-result.png`.
An initial PV_INVALID_RESPONSE recovered through Try Again. Peer games
matched in the disposable copy except the documented legacy clear
backfill. Both source save checksums passed and the normal replica
resumed.

### Partial defeat uses the shared result popup in mode 6

In the original ARM ELF, ParseEnd writes cleared_wave to RESULT+0x0c.
CSRFindShard::ProcessResult G9081f4 branches on that field at
G908216–G90821a. With one or more completed waves it enters the shared
result path, and the ordinary branch calls PopUpResultWin at G9084e4.
With zero completed waves it instead reaches the separate
CSRPopUpGameResultFail creation at G908672. The function names alone
would suggest the wrong path for the observed partial defeat.

PopUpResultWin loads the result popup, then at G908a94–G908a9e
passes video state 1 for a victory and state 6 otherwise.
PlayVideo's jump table at Gc3f692 selects Gc3f9f4 for state 6.
That branch accesses the popup's view at +0xa4 and its root,
then checks the motion handle at +0x108. This locates a separate
presentation path after a valid Search End result. The +15 lab
run has not established whether it reached this branch, whether
its scene and motion objects were present, or whether a later
event failed to fire. The successful settlement should retain
cleared_wave 1 while those client-side conditions are investigated.
No runtime patch or asset substitution was applied.

### Result view and motion resources are bundled with +15

The original CSRPopUpGameResult::Init calls CMMotion::Load with
RST_PRE_VWAT at Gc3e82c–Gc3e83c, then loads
NEW/SR_RS/1_SR_UI_VIEW/0_UI_RS_VI at Gc3e864–Gc3e86e.
The same two functions and the surrounding ProcessResult,
PopUpResultWin, PlayVideo and OnMotionEvent code ranges were compared
against the released +15 ARM library. All five compared ranges matched
the original bytes.

The released APK contains MOTION.jet byte-identical to the recovered
asset (SHA-256 a58f773b08f55cb1d144dbce15e4a4d5f8b13fc8bb87a10c128283fd6df59655).
Its result_pre_view records 72 and 73 both include a pause event at
2.0 seconds; their disappearance timings differ. This checks the
available motion records by XML content. The JET header check below
identifies the exact record used by the named lookup.

The APK also contains the byte-identical base UI_XML WAL
(SHA-256 181549842993471a79d5bdc8f6b7d5cee4e5e114692450c9c0bbdf13f50992c0).
The decoded key KO/NEW/SR_RS/1_SR_UI_VIEW/0_UI_RS_VI holds the
1,612-byte shared pre-result view, including RE_DIALOG, RE_CHAT_CHILD,
RE_TITLE and the victory video node. The same WAL contains the
separate 0_UI_RS_WIN view and the SR_UI_GV loss views. The inspected
CDN profile omits MOTION.jet; the released APK already supplies it.
The lab's actual mode-6 resource lookup, loaded locale/seed, and
motion event delivery remain unmeasured. No extra CDN pack or client
patch was applied.

### Result motion event handoff

The original ARM OnMotionEvent resolves the literal pause at
Gc41506/Gc4150c and tail-calls PlayVideo(4) on a match at
Gc41528–Gc41538. The PlayVideo jump table sends mode 4 to Gc3fb8c,
which records the mode at popup+0x3d0. The view's touch handler
Gc41ab0 calls PlayVideo(5) when the view exists. Mode 5 changes
the two motion time factors to 100 only when that recorded mode
is 4 (Gc3f9cc–Gc3f9f2). A touch before the pause event therefore
does not take the motion-acceleration branch.

The APPEAR handler reaches PlayVideo(3) at Gc4170a–Gc4170e,
which starts the result frame controller. The short and long
result_pre_view resources both contain these event names in that
order. The mode-6 field at +0x108 is a shared handle for the
victory image node obtained in mode 0 at Gc3f6a8–Gc3f6ca,
rather than the pre-result motion. Mode 6 detaches that node
and clears the handle at Gc3fa50–Gc3fa94. It does not directly
start the result frame controller.

This identifies the first runtime observations that can explain the
blank screen: whether the pre-result motion emits APPEAR and pause,
whether the popup records mode 4, and whether it later emits DISAPPEAR.
No event was forced and no Android or server state changed.

### Native motion lookup path

CMMotion::Load forwards the motion key to CMMotionParser::Load at
G72d234 and copies the resulting timeline into the motion object
at G72d23e. The parser has two resource lookup paths. The branch
at G7388de checks the client data manager's string slot at +0x6814.
When populated, the parser concatenates that prefix, the motion
name and .xml, and calls CMLoadTextRaw at G738952. With the slot
empty, it takes the resource manager path at G7389a6–G738a26,
using the name's final path component. The alias therefore cannot
be resolved by searching the XML element's internal motion name.

The released APK ZIP has no direct RST_PRE_VWAT filename. The
decoded base UI WAL keys have no RST_PRE_VWAT key. The entry name
is encoded as a base-38 integer in the MOTION.jet header, as
verified below. The actual lookup branch and event delivery in
the running defeat popup still need measurement.

### Repeatable defeat setup

For a disposable replica, set `BLUSTONE_LAB_SEARCH_FOUR_WAVES=1`,
`BLUSTONE_LAB_SEARCH_BOX_REWARDS=1` and
`BLUSTONE_LAB_SEARCH_DEFEAT=1` at process start. The distinct stage ID
`local_search_017_defeat_preview` keeps its wave data out of the
ordinary Search cache. Wave 1 uses the existing multipliers. Waves 2–4
use HP 5000% and attack 20000%, matching the temporary validation run.
The switch changes only the enemy multipliers. The native battle still
determines the outcome and reports it through End.

The Search regression verifies matching stage and wave metadata,
multipliers on fresh Begin and cold replay, and partial settlement with
the preview enabled. Use the same wave profile when restoring an active
attempt. The new switch has host verification; the earlier Android
evidence used the private compiled fixture with the same multipliers.

The released +15 client has now exercised the named defeat fixture
with the normal compiled server. The isolated ordinary guest used one
authored capsule and cleared the first wave before losing on the second.
The result settled 1/4 with one trace, no durable clear and no active log.
Begin and End each returned HTTP 200. The distinct defeat stage ID was
retained on the completed attempt.

The blurred arena reproduced after settlement. A center tap and Android
Back left the same view on screen. One transient viewer screenshot request
returned 503 during combat; subsequent captures resumed within the same
client process. The normal and recovered saves retained their checksums.
The blank result capture is Instrumented
`local/search-defeat-switch-blank.png`. This qualifies the fixture as a
reproducer and leaves the client presentation issue open.

### Defeat enters mode 6 without the victory playback start

The virtual call at G9089b8–G9089c0 dispatches through the original
CSRPopUpGameResult vtable slot at ELF 0x215c12c to Init (Thumb
0xc2e7e9). Init loads the pre-result motion and view, sets result
data, and calls PlayVideo(0) at Gc3e9d2–Gc3e9d6. Thus setup happens
before the outcome-specific PlayVideo call and before the modal
Push at G908c66.

The ordinary victory call selects mode 1. That branch enters at
Gc3f954, queues a frame-completion callback, starts the victory
frame controller at Gc3fb34, and calls Play on both CMMotion objects
at Gc3fb74 and Gc3fb88. The partial-defeat call selects mode 6.
Its branch at Gc3f9f4 makes the view root visible and detaches the
victory node, then exits without taking those playback calls.
Mode 3 separately starts the loot frame controller at Gc3f8e6–
Gc3f8f2. Mode 6 does not call mode 3.

The missing playback or direct loot-panel handoff is a concrete
candidate for the reproduced stall. A runtime observation of
popup initialization and the first mode-6 event is still required
to confirm whether any other path starts the motions in the lab.
No client patch, resource substitution or server policy change
was applied.

### Offline defeat handoff probe

Prepared a private ARM library copy from the exact released +15 APK.
At the outcome selection inside CSRFindShard::PopUpResultWin, the
probe sends partial defeat directly to the loot-panel start mode 3.
The victory comparison and call are unchanged. The Thumb window
was disassembled before and after, and a whole-file comparison
confirmed a single changed byte. Probe SHA-256 is
`6b1f54b32c9780e1c445a83521e0ff172f2b56b127a7837257261071924c790f`.

This is a diagnostic to distinguish a missing loot-panel start from
a failure inside the loot view. The direct transition bypasses the
mode-6 victory-node cleanup, so the probe does not establish final
visual behavior or constitute a shipping fix. It remains an offline
library at `local/search-defeat-mode3-probe/libnative_core.so`.
The signed APK and its installed copy were untouched.

### Native mode-3 probe result

The diagnostic library was temporarily bind-mounted over the extracted
library in the Android lab. The app's mapped library inode matched the
probe. The signed APK was never rebuilt or replaced. An isolated guest
with the same defeat fixture cleared the first wave, lost on wave 2 and
settled 1/4 with one test trace and no active attempt or permanent clear.

The direct mode-3 transition visibly played confetti on the blurred
arena. After that effect ended the arena remained blank, as captured
in Instrumented `local/search-defeat-mode3-native.png`. Starting the
mode-3 effect is therefore insufficient by itself to reveal the loot
panel. The mode-6 cleanup skipped by this probe and downstream view
visibility and frame events remain relevant to the investigation.

After the run, the app was stopped, the bind mount removed and the
temporary emulator probe files removed. The extracted library SHA-256
again matched the released original
`759481add6592a6e46a692d37e263cef791151a4897a8f98d9eff5ba3f0b6a34`.
Both source save checksums passed. The normal replica resumed.

### Loot data is attached during result initialization

In CSRPopUpGameResult::SetData, the original ARM instruction
at Gc3ecb4 loads RESULT+0x0c and +0x10 together, then Gc3ecba–
Gc3ecbe invokes CSRPopUpGameResultWin::SetWave on the child held
at +0xa4. The subsequent virtual call at Gc3ecde supplies the
same result to that child. The result child is therefore set up
inside the shared popup, before the outcome-specific start call.

Mode 6 makes the child view's root visible at Gc3fa02–Gc3fa22.
Mode 3 starts the frame controller and sets the effect visibility,
but does not take that mode-6 root visibility path. The Android
probe replaced mode 6 with mode 3, so it tested the animation
without preserving the preceding visibility step. The confetti
and still-hidden result are consistent with that control flow.

The registered callback at the view's +0x44c slot separately
invokes CSRGameBase::OnResultAnimEnd through G90a3b2. It does
not construct the loot child. The next diagnostic distinction
is whether mode 6 followed by a panel start exposes the already
initialized child. No additional library or client change was
applied during this source audit.

### Mode 6 visibility and cleanup followed by panel start

A second private Android probe redirected four branch instructions so that
mode 6 retained its visibility and cleanup steps and then entered the mode-3
panel-start block. The signed APK was left intact. The disposable guest's
`/explore/Begin` and `/explore/End` both returned HTTP 200. Confetti played over
the blurred arena, and the final capture still showed the blurred arena
without a loot panel. The captures are in Instrumented
`local/search-mode6-panel.png` and `local/search-mode6-panel-final.png`.

This probe rules out that branch sequence alone as a fix. The mode-specific
view flags and frame callbacks still need investigation. The app was stopped,
the temporary library mount and emulator probe files were removed, and the
extracted library matched the released SHA-256 above. Both baseline save
checksums passed. The normal replica resumed and returned HTTP 200 for the
280-package resource manifest.

### Exact motion record and APPEAR handoff

The bounded JET index resolves `RST_PRE_VWAT` directly from the base-38
header ID 6622190365898372241 at file offset 12207. Its 249-byte RW
payload has SHA-256
`f5e73a997ac99b0c48abcb9597b85660bb1192617379e9b8028292024623a6ba`.
The 243-byte text inside carries APPEAR at 1.4 seconds, pause at 2.0 and
DISAPPEAR at 6.2. The separate `RST_PRE_VW` header at 12028 selects the
short form with DISAPPEAR at 2.2. Server and DataDump MOTION.jet bytes
matched. The two entries share an internal XML name; the encoded
record header resolves the long form unambiguously.

The original Thumb branch at Gc41642 jumps to Gc4170a after a successful
APPEAR substring match. The separate DISAPPEAR check starts at Gc41644.
APPEAR calls mode 3, plays FX_VICTORY, parses the event duration, and
starts two timed state transitions in the wrapper at +0x350 and +0x388.
The branch-only mode-6 probe entered the frame-start block without
running this enclosing event handler. Its blank panel leaves the event's
visibility transitions untested. A useful native comparison is whether
the unchanged mode-6 path delivers the 1.4-second APPEAR event at all.
This audit was offline and made no lab or server runtime change.

### Start the original defeat motion after mode-6 cleanup

An instruction-level check assigns the named RST_PRE_VWAT load to the
CMMotion embedded at wrapper +0x128 (Gc3e820–Gc3e83c). Init gives that
motion and the separate +0x238 motion the same listener at wrapper +0x9c
(Gc3e84e–Gc3e860). The stock mode-1 start has two parts. The victory
component starts at Gc3fb28–Gc3fb34, then the shared motion start at
Gc3fb64–Gc3fb88 invokes each object's virtual slot +0x14 and calls
CMMotion::Play. Mode 0 configures the view and mode 6 handles the
defeat visibility and reference cleanup. Neither reaches that motion
start block on the inspected path.

A private third diagnostic redirects four mode-6 exits (Gc3fa56,
Gc3fa9a, Gc3fab6, Gc3fac6) to Gc3fb64. It keeps the original defeat
branches and node cleanup, skips the victory component, and runs the
shared motion start so APPEAR can come from the original timeline.
Victory's control flow is untouched. This is reversible diagnostic
code, with promotion dependent on a disposable Android run that checks
both result visibility and the ability to leave the result screen.

The staged library at `local/search-defeat-motion-start-probe/libnative_core.so`
has SHA-256
`864af963551c68c2c073ff27f1f2ca8935cf3cf21606587cd2b810dbe795d1ef`.
The source APK and its embedded ARM library matched the released hashes.
Thumb disassembly verified every before and after branch, and a
whole-file comparison confined changes to the four instruction spans.
The probe was not loaded. The normal lab returned HTTP 200 for its
resource manifest and both baseline save checksums passed.

### Android verification of the motion-start diagnostic

The isolated Linux Android lab mapped the staged library (mapped inode
65544 matched the bind source). The ordinary Search defeat fixture used
one authored capsule on its disposable replica. Begin and End both
returned HTTP 200. The party lost during wave 4, and the native result
showed Search Complete, Reached level 3/4, and three collected boxes.
Okay returned to Collect Traces, where the refreshed trace count was
3/10, with zero capsules and zero remaining normal entries. The result
panel itself showed 0/10 before navigation.

The persisted receipt had three one-trace reward rows and a single
inventory delta of +3. The capsule balance was zero and there was no
active attempt. Instrumented captures are
`local/search-motion-start-result.png` and
`local/search-motion-start-return.png`.

The motion-start change restored defeat presentation and navigation in
this 3/4 case. Further qualification includes the 1/4 defeat case,
victory and zero-wave retreat, and completion of the trace
count animation on the result panel. The probe was removed after the run, the signed library
hash and both baseline save checksums matched, and the normal replica
returned HTTP 200 for the 280-package manifest.

### The trace total on the defeat panel is an animation value

Original Search ParseEnd calls CSRInventory::AddItem at G916bcc using
the additive inventory result before parsing the separate reward display
vector. During result setup, Gc3f1e2–Gc3f200 calls SetPieceState for each
type-3 reward row in the Search result view (type 0x19). SetPieceState
reads the live inventory total at Gc4feba and stores it at result view
+0x644. It separately subtracts each displayed quantity from the prior
positive baseline or the current total and stores the clamped starting
value at +0x640 (Gc4feea–Gc4ff0c). The initial label at Gc4ffe4 takes
+0x640. For three one-trace rows and total three, the starting label is
therefore 0/10 even when inventory has already reached 3/10.

The original RST_TEMPLE record in MOTION.jet has PIECE_UPDATE at 3.5
seconds and PIECE_END at 4.0. Result view Init loads and starts that
motion at Gc45e26–Gc45e5e on the child +0x670, separately from the
wrapper's RST_PRE_VWAT. PIECE_UPDATE reads the start/end values at
Gc4ba88–Gc4ba8e. PIECE_END calls ButtonAnimFinishCB at Gc4bb6e–Gc4bb76.
The motion-start trace has one visible panel capture and no continuous
observation of the child timeline. Replica logs put End at 23:55:19.186
and the next GetInst at 23:55:36.803 (+02:00). The result PNG was copied
at 23:55:35.037. This brackets the result UI within a roughly 18-second
server interval but does not measure when the child timer started or how
long it advanced. The 0/10 frame is consistent with the initial value
and also with a child animation that never completed.

RST_TEMPLE independently schedules UI_RW_IT0, UI_RW_IT1 and UI_RW_IT2
at 1.4, 1.7 and 2.0 child seconds. The OnMotionEvent handlers converge
at Gc4b806 to make the corresponding item child visible and call
ItemAppearMotionPlayer. The trace update at 3.5 is a separate event.
For a three-row reward, evidence of item animation and the change from
0/10 to 3/10 should therefore be collected separately, along with the
post-Okay count. Time the capture from the first visible result frame
and record any touch, since the wrapper has its own timer acceleration
path. This also distinguishes an incomplete reveal from a mismatch in
the server receipt.

Existing Search battle and atomic state regressions passed, including
additive trace settlement and replay. No wire, policy or runtime change
was made in this audit.

### Timed 1/4 defeat confirms reward reveal

Replayed the same motion-start diagnostic with a fresh disposable
copy of the lab save and one authored capsule. The party lost on wave
2. After End returned HTTP 200, captured 25 timestamped frames without
touching the result. In Instrumented `local/search-motion-timed/`,
frame 06 shows the unopened box and 0/10, frame 08 shows the revealed
Sylvester trace at quantity one with 0/10, and frames 10–25 show the
settled 1/10 counter. Okay then returned to Collect Traces at 1/10
(`return.png`).

The disposable server stored one display row, one +1 inventory delta,
zero capsules, no permanent Search clear and no active attempt. Both
the normal lab and recovered Server save checksums passed after removal
of the temporary mount. The installed library matched the released
hash, and the regular replica served its manifest with HTTP 200.

Together with the earlier 3/4 defeat, this verifies result entry and
exit at two wave counts and verifies the full reward animation at 1/4.
The complete multi-box reveal, victory and zero-wave retreat with the
proposed library still need qualification.

### Timed 4/4 victory with the same diagnostic library

A separate disposable copy enabled four waves and box rewards and used
the ordinary enemy multipliers. The mapped library inode matched the
same motion-start diagnostic. Android displayed the Victory banner,
then Search Complete at 4/4. After the result animation, it showed four
distinct Sylvester Trace icons at quantity one each and a counter of
4/10. Okay returned to Collect Traces with 4/10 and zero capsules or
normal entries remaining. The 22 timed captures and the return screen
are in Instrumented `local/search-motion-victory/`.

Begin, End and the subsequent GetInst returned HTTP 200. The disposable
receipt has four display rows, one +4 inventory delta, a durable clear
for Search 017 and no active attempt. The earlier 1/4 defeat earned a
trace without a durable clear. After cleanup, the installed library
matched the released hash, both baseline save checksums passed, and the
normal replica served the resource manifest with HTTP 200.

The proposed library now has a native four-box victory regression.
A multi-box defeat left open through the complete animation and a
zero-wave retreat remain separate checks.

### Forfeit from the first wave with the diagnostic library

In a fresh disposable run with the motion-start library mounted, Paused
showed wave 1/4 and zero collected boxes. Confirming Forfeit Game
returned to Collect Traces at 0/10, zero capsules and entrance limit
1/1. No result panel was presented. The screenshots are in Instrumented
`local/search-motion-retreat/{paused,confirm,return}.png`.

The replica received GetRef, GetInst, Begin and the return GetInst, all
HTTP 200. It received no End or separate forfeit RPC. The disposable
save retained the active Begin reservation and the debited capsule,
with no receipt, play history entry, clear or traces. This reproduces
the older partial-forfeit gap before any box is collected. It does
not establish how a submitted zero-wave combat defeat renders. A
client-side reporting change would need to identify the explicit
forfeit confirmation and preserve resumable attempts across ordinary
GetInst reads.

The bind was removed, the installed ARM library matched the released
hash, both baseline saves passed SHA-256 checks, and the normal replica
served the manifest with HTTP 200.

### Forfeit confirmation selects a scene transition directly

The original pause handler recognizes BT_GIVEUP at Gc3df54–Gc3df74
and calls the event pool at pause view +0xa8. Search installs a handler
for that pool at G907980–G907996. Its invoke function G9095fc creates
the common confirmation popup and appends a distinct callback to
confirmation +0xa8 at G9096c6–G9096d8.

The installed Yes callback's function-object table is at G2156310.
Its invoke slot resolves to G909a6c. The callback has no Search scene,
attempt ID, or account capture. It loads the global scene manager and
calls SceneGoTo(9) at G909a7c, followed by PushSceneFadeOutIn(0xb9)
at G909a8a and PushSceneFadeOutIn(0x42) at G909a9c. It directly
explains the observed return to Search with no RequestEnd. The pause
handler, callback registration, and Yes invoke instruction ranges match
the released +15 ARM bytes.

An explicit settlement hook belongs at the confirmation boundary before
the scene transition. It would need an identified active attempt and
a completion or retry path across scene teardown. Reusing the normal
combat defeat path would be a behavior change because it can award
collected boxes, while the original confirmation warns that those
rewards are lost. No client, server, or saved state was modified in
this audit.

### Reproducible laboratory build

Instrumented `tools/patch-search-defeat-motion.py` takes the extracted
+15 ARM library and writes a separate create-only output. It pins the
input and tested output hashes and checks the original bytes at all
four branch offsets. A fresh build from the released APK entry matched
the Android-tested library byte for byte. Reapplying to an already
modified input and writing to an existing destination both refused.
The helper is standalone and does not participate in normal APK builds
or lab startup.

### Existing server contract for a zero-wave End

The atomic state regression now exercises a submitted End for an
active Search log with cleared_wave 0, clear 0 and empty item_use.
Both the default profile and the four-wave defeat profile with box
rewards produce an empty reward receipt, close the attempt, and record
one play against the entry limit. The capsule remains spent and any
existing traces remain exact. Injected write and rename failures leave
the pending attempt intact. The successful reply replays without a
write, and the transaction survives a cold reload.

This establishes what the existing server can accept before a native
reporting change. The original Yes callback still lacks an End call.
Representing a forfeit as zero rewarded waves would be a local client
compatibility choice, including when the player forfeits after earning
boxes. The original service's separate forfeit wire contract has not
been recovered. No endpoints, runtime policies or live saves changed.

### Native log identity and End callback ownership

ParseBegin reads log_id at G915d88 and writes both words at G915de2
to the record behind CSRFindShardStage +0x90, record offset +0x10.
RequestEnd reads that same record at G910b28–G910b40
and serializes its 64-bit log ID. Its explicit integer argument in
r1 becomes cleared_wave at G910b72–G910b82. Thus the confirmed
forfeit path does not need to construct or guess a log ID if it
can reuse the live stage and verifies that the stage still owns
the attempt being forfeited.

The ordinary OnFinish passes RequestEnd a callback whose function
object captures a weak game-scene owner and the finish outcome.
Its invoke slot at G909d20 locks the weak owner at G909d42. On
success and with a live owner it calls the normal Search result
processor at G909d60. If the owner is gone, that branch is skipped.
Reusing OnFinish would therefore introduce the combat result flow
or lose the scene-owned completion after teardown. The forfeit
confirmation's separate callback should own its navigation and
handle an acknowledged zero-reward settlement before releasing
the scene. The required handling of lost replies still needs a
client implementation and a repeatable lab check.

### Signed HTTP verification of the zero-wave reply

The compiled smoke test now earns a normal Search clear, uses a paid
retry funded in the disposable fixture, starts the next native-form
attempt, and submits End with clear 0, cleared_wave 0 and empty item_use
through the signed, encrypted HTTP path. The response is the exact
empty reward receipt and records the retry attempt in play history.
Resending the packet returns the same response with an identical
game state and no additional debit. The TypeScript build and smoke
test passed across 285 recovered routes. This closes the transport
check for a submitted zero-wave End. The released client's explicit
forfeit callback still needs to produce that packet.

### RequestEnd reads a native list, not a flat metrics buffer

OnFinish copy-constructs MISSIONPLAY_INFO from the live scene at +0x300
(G907cf8–G907d04) before writing the finish flag, elapsed time and death
count. The copy constructor at G9019e0 writes self-links for the empty
attack list at +0x00/+0x04 and zero size at +0x08. It copies four HP
floats at +0x0c–+0x18, copies the item-use vector at +0x1c, and copies
the trailing clear byte at +0x28 and two integers at +0x2c/+0x30.
The vector's empty constructor at G9034f4–G903506 clears all three words.

An all-zero scratch metrics buffer would be invalid for this ABI.
RequestEnd compares the attack list's next pointer to the address of
the metrics object at G91069e–G9106a4, and otherwise dereferences that
pointer at G9106a6. Equal start and end pointers are sufficient for
the empty item iteration at G910732–G910766. A native forfeit hook thus
needs a properly initialized list, empty item usage and separate
acknowledgement callback even though the server reads only clear and
item_use for this outcome. The portable MissionCompletePlayInfo in
libnative_core models the wire values and cannot be passed as this
binary layout. No test binary or live mutation was made.

### Native End acknowledgement dispatch

A bounded direct-branch scan of the Search request functions found
ParseEnd calls at G91bf98 and G91db22. The G91bf98 wrapper classifies
the response at G91beea and parses ret_data only for classified code
1. It invokes an optional completion function held at wrapper +0x28
with the classified code and a reference to the temporary native
RESULT. At G91bfb2 it destroys that temporary immediately after the
callback. The second path performs ParseBegin before ParseEnd and
belongs to a combined request path. It cannot establish the ordinary
End callback behavior independently.

The ordinary completion can use the code to decide when to leave and
must copy any values it needs after the callback returns. In particular,
an error callback must not be inferred from an empty RESULT, since
the failure path also initializes that object and reaches the same
completion dispatch. A fire-and-forget client hook would discard this
acknowledgement and cannot distinguish persisted settlement from a
failed request. The live replica checksum passed. This was an offline
ABI inspection and did not install a new client hook.

### Source-level forfeit request fields

The private libnative_core checkout now includes
`SearchForfeitRequest.hpp`. It provides the existing End route and
eight form fields for the confirmed-forfeit case, including exact
decimal account and log IDs and the native metrics keys with zero
rewarded waves and empty item use. The caller remains responsible for
supplying the active identity, using the existing signed transport,
and waiting for acknowledgement before navigation.

A C++17 host harness compiled with warnings as errors and exercised
form generation, exact maximum uint64 formatting and invalid log
rejection. A JSON check verified the metrics and empty item list.
The helper has no binary layout dependency. It is available to
source-level client integration, while the released Android callback
and the lab runtime remain unchanged.

### Source-level request queue and acknowledgement

Private libnative_core now has `requestSearchForfeit`, which submits
the form through the existing signed request builder and default HTTP
queue. It reports settlement only after transport success, the native
success code, and a decoded zero-wave receipt with five empty reward
and consumption arrays. Network failure, server refusal and malformed
or mismatched replies report failure to the caller. The shared form
request declarations now live in FcFormRequest.hpp and remain available
to existing Fight Club callers through FcEnterRequest.hpp.

A C++17 harness compiled with warnings as errors and exercised the
queue callback for success, transport failure, server refusal,
malformed JSON, incomplete receipt and a nonzero-wave receipt. It
substituted the form builder and body decoder to isolate callback
behavior. The earlier signed Server smoke test covers the actual HTTP
transport against the replica. The Android confirmation still needs
an engine binding that retains its attempt identity until settlement
and owns navigation and retry. No APK or lab process changed.

### Linked source transport verification

The shared form builder implementation now lives with its declarations
in libnative_core FcFormRequest.cpp. Fight Club Enter still calls the
same builder. A C++17 harness linked the actual CURL form builder,
HMAC/AES implementation, response decoder and Search forfeit adapter.
It decrypted the queued request to verify the log and zero-wave fields,
recomputed its signature, then delivered a signed encrypted success
receipt through the queued callback. Wrong signature, truncated
ciphertext, malformed or incomplete JSON, unexpected wave, server
refusal and transport failure all produced a negative acknowledgement.
The new Crypto++ exception handling preserves the retry path when
malformed ciphertext fails before JSON parsing.

The host harness uses a captured queue with synthetic negotiated
session material. The signed Server smoke remains the independent
network check. Android scene integration and acknowledgement-driven
navigation remain open. There was no lab activation or save change.

### Source-level confirmation lifetime

Private libnative_core SearchForfeitConfirmation binds one paused scene
to an account and Search log. Confirm calls the zero-wave transport,
blocks a duplicate while pending, and invokes the supplied return
navigation only on a valid acknowledgement. Failed acknowledgement
releases the pending request and invokes the supplied retry UI. Each
submission has its own identity so a late reply from the prior
submission cannot finish a retry. Closing or destroying the scene
invalidates pending navigation.

The host harness verified the account mismatch, double tap, failure
and retry, stale response while retrying, repeated success, explicit
closure and expired owner. It substituted the request function to
control completion ordering. The actual signed adapter has the
separate linked test above. The Android engine still needs to bind
the confirmation to the live scene and route completions to its UI
thread. No APK, running lab or save was modified.

### Linked confirmation and transport retry

A C++17 harness linked the recovered confirmation, existing form
builder, encryption and response decoder with a captured request queue.
A wrong signature failed the initial confirmation. While its retry
was pending, a late valid reply from the first submission did not
navigate or release that retry. The adapter now also requires a
positive integer max_wave. A signed response omitting it left the
confirmation retryable. The next request had identical signed bytes,
and its valid acknowledgement ran navigation exactly once.

This exercises the source pieces together with real crypto and
synthetic session material. The captured queue did not perform network
I/O or run inside the Android engine. The native button binding remains
open, and there was no live change.

### Zero-wave combat defeat fixture

On a disposable replica, set BLUSTONE_LAB_SEARCH_FOUR_WAVES=1,
BLUSTONE_LAB_SEARCH_BOX_REWARDS=1 and
BLUSTONE_LAB_SEARCH_DEFEAT=zero-wave. A distinct
local_search_017_zero_wave_defeat_preview stage protects the ordinary
and partial-defeat stage caches. The new fixture applies the existing
5000% HP and 20000% attack multipliers from the first wave. The
existing defeat switch value 1 still strengthens waves 2–4 only.
The zero-wave fixture changes enemy difficulty and leaves the actual
outcome to native battle. It cannot simulate the separate UI forfeit.

Build and atomic Search regression passed in default, partial-defeat,
and zero-wave modes. The checks cover the actual first wave packet,
active replay across restart, empty zero-wave rewards and rollback.
A native run using the stronger opening wave and the motion library
is still required to qualify the result screen. The public/default
profile and running lab were left as-is.

### Android zero-wave combat defeat

The isolated Android lab mapped the motion-start diagnostic, with the
mapped inode matching the bind source. The zero-wave fixture showed an
opening opponent with 5000 HP and zero collected boxes. The party lost
during wave 1. The client displayed Unfortunate Loss with Recruit New
Hunter and Retry. Closing it with X returned to Collect Traces at
0/10, entrance limit 0/1 and zero capsules. Captures are in
Instrumented `local/search-motion-zero/`.

Begin and End returned HTTP 200. The disposable save retained the
zero-wave stage identity and a 0/4 receipt with empty rewards and item
deltas, one consumed entry, no active attempt and no permanent clear.
This verifies the combat loss with the motion library. The explicit
Forfeit Game callback remains separate. An initial PV_UNKNOWN network
screen recovered via Try Again before entry.

After cleanup the installed library matched the released hash, both
baseline save checksums passed, and the normal replica returned HTTP
200 for the 280-package manifest.

### Timed multi-box combat defeat

With BLUSTONE_LAB_SEARCH_DEFEAT=two-waves and the lab's four-wave
and box-reward switches, the separate
local_search_017_two_wave_defeat_preview stage keeps waves 1–2 at
ordinary difficulty and strengthens waves 3–4. Build and atomic Search
tests passed in default and two-wave-defeat profiles.

Android with the motion-start diagnostic reached wave 3 carrying
two boxes, then lost. After the uninterrupted result animation,
Search Complete showed 2/4, two separate Sylvester Trace icons at
quantity one each, and 2/10 traces. Okay returned to Collect Traces
at 2/10. Captures are in Instrumented `local/search-motion-multi/`.
The replica stored two display rows, one +2 inventory delta, one
consumed entry, no active attempt and no permanent clear. Begin,
End and the return GetInst each returned HTTP 200. The regular
replica and original ARM library were restored and both baseline
save checksums passed.

### Opt-in Instrumented APK packaging

The Instrumented build entry now accepts --search-defeat-motion.
After the ordinary native build and verification it runs the pinned
defeat patch on a separate copy, passes that copy to ZIP assembly,
and places the requested variant under the search-defeat-motion build
subdirectory. BUILD-METADATA records the switch. The default build
still selects its ordinary override and output directory.

A fixture using the exact released ARM entry verified assembly with
both the ordinary and patched libraries and preservation of unrelated
asset bytes and telemetry. The +15 input and lab-tested output hashes
remain enforced. The full APK build and signing were not exercised:
this Linux checkout has the released APK but lacks the extracted
original build input and the Windows SDK/JDK binaries expected by the
APK builder. No package was installed or published.

### Signed Linux laboratory artifact

The Linux Android image includes SDK build-tools 36.0.0. A private
variant was repackaged from the preserved +15 APK with the exact tested
ARM library, aligned, and signed with a disposable lab key. apksigner
verified v1, v2 and v3 signatures and zipalign verification passed.
The original and lab ZIP inventories matched after excluding signing
entries. All 1,695 other member payloads were byte-identical by SHA-256.

The result is Instrumented
`local/search-defeat-signed.4UtbKL/search-defeat-lab.apk`, SHA-256
`d189b6aa7785845eb385e0008f0b7f6fca1e903dc511a58b0a4a66ac1dabaf4a`.
It keeps the Instrumented package ID and uses a different certificate,
so Android will refuse an in-place update of the released installation.
It was not installed. Native qualification still comes from the
previous reversible bind-mount tests of these exact library bytes.
The normal replica returned HTTP 200 and its baseline save matched.
The source rebuild and release signing path remain unqualified.

### Clean installation of the signed artifact

A fresh Android container and disposable data volume accepted the
separately signed lab APK through adb install. Its extracted ARM
library matched the tested patch SHA-256 and the launched process
mapped three native regions. With no replica in the disposable
network namespace, the app reached the connection dialog and
remained alive. The capture is
`local/search-defeat-signed.4UtbKL/clean-install-launch.png` in
Instrumented. This verifies clean install and native load of the signed
package. Gameplay validation remains the earlier bind-mount evidence.

Only the disposable clean-install container and its volume were
removed. The running replica continued serving the resource manifest,
and both baseline save checksums passed.

### Current-worktree regression checkpoint

The 2026-11-20 full Server test run passed all 262 programs, including
the compiled signed HTTP smoke and the Search battle, capsule, helper,
repeat, guide, and atomic settlement tests. Separate compiled atomic
runs passed with each of the three lab defeat fixtures enabled.
The full local log is `local/revival-regression-2026-11-20.log`.
The running replica served the 280-package manifest and both baseline
save hashes matched. No runtime activation was needed for this
qualification. Explicit client forfeit reporting and Hunter Search
Dispatch settlement remain open.

### Clear publication is additive in the running client

The cleared_explore branch of ParseInst, G915b64–G915c68, iterates the
supplied strings and writes byte 1 into the clear map at manager +0x24.
Unlike the play_log and retry_log branches, it does not clear its target
collection before insertion. An empty array therefore leaves any
already published clear in place in that manager. A rollback or reset
design cannot treat an empty list as revocation on a running client.

The replica's current empty list is intentional while Entrust settlement
is unavailable. The Search repeat regression now verifies that paid
Reset preserves the earned server-side clear across a cold reload, while
its receipt keeps that clear private. This checkpoint changes neither
the published list nor Dispatch availability.

### Dispatch strength comparison at the boundary

IsEnabledEntrust reads the currently selected target's stage power
and scores the player's CASE1 deck directly. The helper selection
and the event or ordinary counter are absent from this function.
At Ge1df64 it compares the float32 threshold against the unsigned
truncated deck score converted back to float32. The LS condition
at Ge1df6c accepts threshold <= score, including equality. It does
not truncate the threshold. For a stage power of 11,301, a deck
score of 16,951 would therefore fail and 16,952 would pass.
The pictured 16,950 threshold is for an even stage-power example.

The preparation caller at Ge1b7d4 and the Entrust click continuation
at Ge1f12a both call this predicate. Its result is one admission
check. The first-clear marker, ownership, capsule balance and
server settlement still need their separate checks. The current
fixture's stage power of 1 supplies no original strength threshold.

### Full forfeit form on the signed HTTP path

The compiled Server smoke test now sends all ten play_info fields
from libnative_core's SearchForfeitRequest helper, with decimal log
identity and zero rewarded waves. The existing signed encrypted
round trip verifies the empty reward and consumption arrays, clears
the active reservation, and returns the same receipt on replay.
Inventory and the play log retain the verified zero-wave behavior.
The build, 285-route smoke test and Search atomic-state regression
passed. The released Android confirmation still needs its engine
binding to send the request.

A delayed copy of the full forfeit form now has signed HTTP
regression coverage across paid Reset and the start of another
attempt. The old log is refused with the entire live game unchanged.
The same form carrying the new log then settles only that encounter
and records its zero-wave outcome. The compiled 285-route smoke test
passed. The source-level Android confirmation binding remains open.

### Search reset under a backward host clock

Paid Reset now keeps the later of the current period anchor and
host time. A backward clock adjustment cannot shorten the advertised
Search window after payment. The repeat regression exercises the
actual Reset fee, same-log replay and cold reload under a reversed
clock. The Search battle regression also verifies the existing
UTC-day helper reservation remains spent on rollback. Build,
Search repeat, battle and atomic-state regressions passed.

### Pending Search identity on reload

Save normalization now requires the active Search log to be newer
than the last settlement, period play records and last paid repeat
action. A contradictory save could otherwise let End address an
already-settled identity as a new attempt. The battle regression
uses a real pending attempt after a real settlement, verifies
round-trip admission, and exercises reused identities without
mutating the supplied snapshot. Build and Search battle, repeat,
and atomic-state tests passed. Read-only validation accepted the
three recovered games and nine games in the disposable save.

### Pending Search at the repeat deadline

The repeat regression now starts a paid-capsule encounter, advances
to the exact repeat deadline and reloads the save with the encounter
pending. Begin returns the same log and wave data with an empty
consumption delta and no save write. End still settles the reserved
attempt. GetInst keeps the expired play history out of the current
view. The TypeScript build, Search repeat and Search atomic-state
regressions passed. Native behavior across this deadline remains open.

### Search timer across the signed timestamp boundary

ParseInst reads the integer cooltime low word at G915b3c and stores
it at G915b60. FindShardRetry::SetTimer subtracts the server-time word
at Gbf7efa and tests the signed difference at Gbf7efc–Gbf7efe. This
differs from Supply's direct signed comparison of two timestamps.
For an active one-hour Search interval crossing INT32_MAX, the
subtraction still gives the correct positive seconds remaining.
The repeat regression now exercises that boundary with an actual
Begin, Retry, Reset, reload and expiry through the server handlers.

This establishes the active timer arithmetic only. The idle zero
sentinel after the signed boundary and other native clock consumers
still require separate qualification. No runtime policy changed.

### One clock sample per Search request

Search now uses the request's initial time for eligibility, helper-day
rollover, attempt timestamps, paid Reset and the returned cooldown.
Before this change a request crossing midnight or the repeat deadline
could evaluate different checks against different periods. The
regression places a used helper and the repeat deadline at the same
midnight, then advances the injected clock after the first read. Begin
still refuses the spent helper without writing. TypeScript build and
Search repeat, battle and atomic-state regressions passed.

### Exact virtual helper identity on Begin

The native Begin form names its virtual helper with the vfid string.
The replica now checks that field before comparing against the
active reservation. Non-string values could previously be coerced
into a matching helper name or the empty selector. The regression
checks refusal for array and null values with the same pending
attempt, game and saved bytes, alongside the valid form replay.
Build, Search battle, repeat and atomic-state passed.
