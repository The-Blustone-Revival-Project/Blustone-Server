# Campaign replay progression and hidden-origin ownership fix

One ordinary n_01_01 replay won natively against the migrated server. Its
accepted completion awarded10EXP each: Lantern590→600, Mowgli490→500,
Nene490→500 and Tyltyl1090→1100, plus Search capsule61→62. Replay gold and
teamEXP stayed13000/1500 in that receipt. Native Build Team after client reload
displayed levels7/6/6/12 and strength26243, up from26130. Level growth magnitudes
remain local fixtures over historical stat observations, not recovered balance.

That replay exposed an inherited full-mode fixture bug. n_00 (hidden Village
origin) and n_01 (Snowfield) both linked n_01_01. Return routing selected Village,
displaying a malformed node number4294967287 and3/3 stars. Its synthetic origin
reward catalog allowed native claims for thresholds1 and2:500gold and one914 plus
one913 ticket. These are erroneous fixture rewards exposed by the duplicate link,
not replay gold or recovered original rewards. The saved claims/items/gold were
preserved; no rollback, host grant or save edit was performed. Baseline gold13500
therefore includes this observed bug. A later native Day7 login receipt added100
gold/20VIP EXP, yielding13600/80; it is separately recorded from campaign rewards.

## Change

Full mode retains the hidden ordinal0 origin record with no playable stage links
or chest rewards. All50 recovered campaign IDs now have one CSV-matching area
owner; n_01_01 belongs only to Snowfield. Both nested and top-level link forms
remain consistent. Empty visible areas still refuse, and a synthetic origin chest
claim now refuses without mutating the game. Historical minimal mode keeps its
original two areas, origin link and17stage table unchanged.

Recovered evidence supports hidden origin visibility and the50stage ownership
mapping. An original empty-origin server response has not been recovered; this
is a compatibility correction for the observed duplicate ownership defect.

Read-only original ELF inspection from DataDump independently verifies
CSRGameStage::GetStageLinksDataToStageID: dynsym st_value a19811 (Thumb), size112;
ELF entrya19810 corresponds to Ghidraa29810. It walks the link vector at+18/+1c
in1c-byte strides, compares the stage string atlink+10 and returns the first
match. GetPairArea (ELFa19d20/Ga29d20) instead looks up a separate map at+30; its
map writer and exact result-scene caller were not audited here. Do not describe
that separate function as a direct call to the vector helper. Raw bounded
disassembly is private in Instrumented's campaign-levels-001 evidence directory.

## Verification and activation

All48 server test scripts, TypeScript build and diff checks passed. Tests cover
50unique owners, both link forms, empty origin/rewards, rejection of an empty
visible area, independent same-threshold rewards in Snowfield/Glacier and
nonmutating origin-claim refusal. An isolated minimal-mode check preserved its
historical content.

The compiled external-process verifier now requests encrypted GetArea and asserts
unique50ownership, absent origin rewards and Snowfield ownership of n_01_01. It
also passed encrypted ECDH/HMAC/AES, lobby/reference/Episode,139package/ranged206
checks and persisted credential restart with all three preserved games intact.

Activated against the existing save with wrapper10020/listener55192, current-e6,
139packages/stamp1634683. Before client reload, all three gameStates were exactly
unchanged against the activation snapshot. Installed+15 APK was not rebuilt or
cleared; new client25370 booted and the native team view displayed earned levels.
No resource/version stamp was bumped for this reference correction.

Native corrected return is VERIFIED after the user restored BlueStacks. Fresh
replay n_01_01 displayed Snowfield - First Expedition, ended in native Victory
after one guarded12-pair attack burst, and returned to the correct Snowfield
map (25/30) without the malformed origin node or another origin claim. Evidence:
Instrumented/local/captures/testing/origin-fix-native-002/08-prep.png,
fight/013.png,09-return-map.png and10-settled-map.png. Earned EXP increased
600/500/500/1100 to610/510/510/1110; capsule62 to63. Gold13600 and teamEXP1500
unchanged. Returned safely to Village; no active battle/helper.

### Linux Snowfield chest checkpoint (2026-11-18)

Supply QA started with nine earned stars and cleared `n_01_04` for three more
using its starter team. The native replacement guide advanced after an upward
swipe from the reserve Hunter toward the cabin door, then the Captain attacked
and won. At 12/30 stars, tapping the 10-star chest called
`/mission/ReqAchieveReward` (HTTP 200) and displayed Received: 300 Rupees.
The isolated save recorded `{area_id: "n_01", achieve_cnt: 10}` and 10370 gold
(10060 before the battle, plus 10 for the clear and 300 for the chest).
A second tap issued no further claim and the balance stayed 10370.

The native level-up popup also displayed 60 Fuel, while the saved balance
was 49 after starting from 50. This observation does not establish a
level-up payout. The popup and actual settlement need separate tracing.
Captures in Instrumented `local/android-lab/`: `snowfield-stage4-after-swipe.png`,
`snowfield-chest-panel.png`, and `snowfield-first-chest-received.png`.
The recovered source save matched its migration checksum.

The recovered original ELF resolves the level-up Fuel label. In
`CSRPopUpUserLevelUp::Init` (Ghidra 0x00d99f58), the text cast
`TX_GE_BG_IT` is selected at 0x00d9a476 and the literal `x60` is loaded
at 0x00d9a482, constructed at 0x00d9a486, and handed to the same text
setter used for the level label. The popup separately reads
`increase_ap.prev/cur` for max-Fuel presentation. The reconstructed
`libnative_core/MissionCompleteUser.cpp` applies actual balance from
`user.ap.cur` and treats a change in `user.exp.level` as its own flag.
The captured stage-4 reply carried level 1 → 2, max AP 50 → 50, and
current AP 49 → 49. Thus the 60 shown in the popup is a client constant
and cannot verify a settlement or establish original eligibility rules.
No new payout policy was added.

Historical footage narrows the interpretation of the literal. DataDump's
`video-victory-resample-2026-10-05.md`, rows B1 and B2, transcribes
[Errorflame's December 2017 session](https://www.youtube.com/watch?v=9fUxOnlmwxg)
at 14:15 and 24:43. The team level 2 and 3 popups both display x30 with
the red Fuel icon. The independent `stat-panel-hunt-2026-10-11/frame-results.tsv`
also has x30 OCR hits on an alternate gameplay recording; these are
corroborating leads rather than verified settlements. The 2017 sample has
over-cap Fuel elsewhere (102/60 and 153/60), but those frames are too far
from the transitions to attribute a delta to leveling. The two observed
client presentations disagree (x30 in archived footage, x60 in the lab).
A same-transition original balance trace or original server response is
needed before importing an amount, overflow rule, or level eligibility.

The archival Snowfield popup settles at 3,000 Rupees at 19:26 in
[Errorflame's 2017 recording](https://www.youtube.com/watch?v=9fUxOnlmwxg).
DataDump rows B3b/B13 establish the map and amount, but do not identify
the selected chest threshold. The lab's 300-Rupee first chest remains a
local fixture.

The chest handler now restores the claim list, item inventory, next item
ID and gold when saving fails. The focused regression blocks the actual
temporary save write, checks the unchanged save and in-memory inventory,
then retries and confirms a single payout. Build and chest tests passed.
The full server suite passed all 262 programs on the checkout with chest
rollback and optional stage labels, including campaign receipt tracing.
Log: `local/chest-rollback-full-20261118.log`. The recovered save digest
still matched. The running lab image predates the rollback fix.

The isolated Linux replica now runs the rebuilt image containing the chest
rollback fix. The existing lab volume still contains eight game records;
Supply QA retained 10370 Rupees and its Snowfield 10-star claim, with no
active battle. The old replica container is stopped and retained for
rollback. The full suite covers the simulated write failure; the running
lab has not been put into a write-failure state.

After the replica and client restart, Supply QA reopened Snowfield at 12/30
stars. The 10-star chest rendered open. Tapping it showed the 300-Rupee
Complete Reward preview and sent no claim request. The save retained the
single claim and 10370 Rupees. Capture: Instrumented
`local/android-lab/chest-restart-snowfield.png`.

Supply QA earned three stars on Snowfield `n_01_05` with the starter team.
The native client played post-battle story dialogue with rendered portraits.
After using the native story Skip confirmation, it opened the Dispatch
tutorial on Prepare for Battle for the already cleared `n_01_04`. The saved
stage-5 clear was settled, with no active battle and 10380 Rupees. Dispatch
execution remains pending. Captures: Instrumented
`local/android-lab/snowfield-stage5-dialog.png` and
`local/android-lab/snowfield-stage5-settled.png`.

The Dispatch tutorial reached the highlighted Dispatch button, but opening
it exited the native app during tutorial scene initialization. The ARM
diagnostic identified `CSRSceneMStageEntrust::SetSlideView` at module offset
0xe69e26, with `CSRSceneMStageEntrust::OnInit` and
`CSRSceneTutorialEntrust::OnInit` candidates. The replica logged no
Entrust request and persisted zero dispatch records. Stage 5 retained its
three stars and no battle was active. Relaunch was requested. This localizes
the failure before job admission; the missing UI or reference input has not
yet been identified.

### Expedition chest item identity

The expedition chest uses `qty` in its item receipt. The separate
Mission Complete parser in libnative_core/MissionCompleteItems.cpp
reads `added`; it is a different callback. Before awarding a chest,
the replica now checks the whole proposed item-ID range for existing
IDs and safe-integer capacity. If allocation fails, it returns an
unmatched achievement count and an empty item list, leaving the
claim available for retry. The disposable chest regression covers
both an existing item at the saved allocator and an exhausted
allocator, then confirms the normal claim and idempotent retry.
The TypeScript build, chest and Episode reward tests passed.
Android behavior for this refusal remains unverified.

### Expedition chest refusal count

The native ReqRewardCB scans the published reward thresholds for
the reply's achieve_cnt and marks the matching chest received.
It does not inspect the replica's claimed diagnostic. A claim below
threshold previously returned the matching count even while refusing
the payout. Refusals now return zero, which matches no published
chest. The regression also checks malformed and unauthenticated
claims and unknown areas. Successful and already-settled claims
still return the chest threshold, and the test verifies a later
eligible claim pays. Build and chest regression passed. The new
refusal response remains unverified in Android.

### Chest save failure receipt

When persisting a chest payout fails, the replica restores the
original item and claim arrays in place, the item allocator, and
gold. It now replies with result_code 1, achieve_cnt zero and an
empty item list. The native callback can take its unmatched-count
refusal path without a success animation or a transport retry.
The real temporary-path write fault regression checks the exact
receipt and original save bytes, then verifies one successful
payout after recovery and an unpaid replay. Build and chest
regression passed. Android verification of the fault path is open.

### Expedition chest gold limit

The recovered ReqRewardCB stores the low 32 bits of the receipt's
gold.cur at PlayData +0x154. A payout above uint32 capacity could
therefore wrap on the client. Chest settlement now checks the gold
total before allocating items or recording the claim. The regression
checks a one-unit overflow, unchanged save bytes, and successful
settlement at exactly 4,294,967,295 after reducing the balance by
one. The native callback's separate `gold.prev != 0` gate still
needs Android verification for a zero starting balance.

### Zero-gold chest receipt

In the original ARM ReqRewardCB, the literal loads at ELF 0xb2c87e,
0xb2c888, 0xb2c8f4 and 0xb2c94c resolve to gold, prev, cur and cur.
The callback tests both prev and cur for nonzero before writing the
absolute cur value to PlayData. Thus an honest prev of zero skips the
immediate native wallet update. The server still settles the reward.
The disposable regression confirms the credited wallet survives
restart and a repeated request returns the settled balance in both
fields with no additive item receipt. This verifies the server
receipt and native gate by source inspection. Whether the Android UI
refreshes the balance afterward remains open. Build and chest
regression passed.

The zero-gold regression also routes a post-restart lobby entry
through the real game router. Its user.gold scalar is the credited
balance, so the replica publishes an absolute refresh independently
of the chest receipt. Original CSRPlayData::ParseUserInfo references
the gold key at ELF 0xb55dee and 0xb569e8. The test establishes the
lobby response contract. Automatic lobby refresh after the chest
popup and the Android balance animation remain unverified.

Original ARM CSRInstanceSync::ReqEnterCB checks for result code 1
at ELF 0xad551a and calls CSRPlayData::ParseUserInfo at 0xad5530
with its response JSON argument. ParseUserInfo selects ret_data
and user at 0xb5586e and 0xb55a8a. It loads the gold key at
0xb55dee and writes the scalar to PlayData +0x154 at 0xb55e40,
the same destination used by the chest callback. This establishes
the native absolute wallet update in the successful entry callback
without relying on a previous-balance field. A trace of whether
returning from the chest popup invokes that entry callback is
still needed.

### Native zero-start chest sequence and cold wallet

The +15 client entered Snowfield on an isolated guest copy with
the existing 30 stars, zero gold, and no recorded chest claims.
Entry automatically opened the 10-star claim and displayed
Received 300. Each dismissal advanced to the next eligible chest,
displaying 200 and 100 before returning to the map. The replica
logged three successful ReqAchieveReward requests and no additional
lobby entry during that sequence. The save held 600 gold and
exactly the 10, 20, and 30-star claim markers. Stars and eight peer
games matched the baseline.

After relaunch, the native Inventory screen displayed 600 gold.
The live wallet immediately after the first popup was not directly
visible, and later chests supplied nonzero previous balances.
Instrumented `local/chest-zero-{received,second,third,cold-inventory}.png`
captures the sequence. The original lab save was restored byte for
byte and the recovered save checksum matched.

### Native single-chest zero-gold retest

On an isolated copy with zero gold and the 20- and 30-star chests
marked received for this test, Snowfield entry claimed only the
10-star chest. Android displayed Received 300, but Inventory still
showed zero after dismissing the popup and returning via Village.
There was one ReqAchieveReward response and no new lobby entry in
that interval. The save held 300 gold and one new item 914. After
a cold launch issued lobby entry, Inventory showed 300. Both
Inventory captures showed No Goods Owned, leaving the visibility
of the 914 reward in the native UI unverified.

Captures are Instrumented
`local/chest-zero-single-{received,hot-inventory,cold-inventory}.png`.
All eight peer games matched. The normal lab save was restored byte
for byte and the recovered save checksum matched.

### Chest ticket reference evidence

The saved 914 reward is a local chest-fixture choice. The original
ReqRewardCB passes the received item row to CSRInventory::SetItem.
Separately, the native SetCard parser assigns source mask 4 to
912–914 when processing card references. CHAR_STR_RO names those
IDs Transcendence Tickets. These facts establish an inventory
receipt and a separate source-card selector, with no exact original
GetItem definition or entitlement joining them.

The shipped C913 and C914 packs contain original card thumbnails.
The latter contains C914_TH (AT), C914_THN (S2) and I2 1C.A5GO.
Neither pack is selected by current-later-episodes-skills, and
C912 is absent from the scoped runtime assets. The native Inventory
observation therefore remains consistent with missing presentation
references. This trace supplies no basis for converting existing
914 stacks into owned cards or publishing substitute item semantics.
The chest regression passed and the recovered save checksum matched.

### Zero-gold callback fix candidate

Instrumented's `tools/patch-chest-zero-gold.py` produces a separate,
hash-gated +15 lab library. In the integer gold.prev dispatch it
replaces the conditional branch at ELF 0xb2c8a8 with an unconditional
branch to the same existing gold.cur lookup at 0xb2c8f4. The replica
emits integer pairs. The cur checks and absolute wallet write remain
in place, as do the item receipt and chest match paths. Other
previous-value JSON tags still follow their original branches.

Capstone confirmed the branch target and a byte comparison confirmed
that only the two branch bytes changed. The tool refused the patched
library as input. Output SHA-256 is
`609cfa775d41848f7233f511d783ee485e6136e10bd184f190f5f85542be55b9`.
The native candidate still needs a single-chest live wallet retest.

### Native verification of the zero-gold callback fix

The isolated +15 process mapped the candidate library inode. It
started with zero gold and used the same single-chest fixture as
the unpatched comparison. Snowfield awarded the 10-star chest.
After dismissing Received 300 and opening Inventory through Village,
Android showed 300 in the same session. The replica recorded one
chest request after the initial lobby entry and no later lobby
entry. It saved 300 gold, one new 914 stack and the 10-star claim.
Item 914 was still absent from the Inventory display.

The chest regression passed. Captures are Instrumented
`local/chest-zero-patched-{received,hot-inventory}.png`. All eight
peer games matched. The temporary library mount was removed and
the installed +15 library hash matched the original. The lab save
was restored byte for byte and the recovered save checksum matched.

### Historical 30-star reward wording

The retained Korean article's expedition paragraph says
`만다나 의뢰서를 보상으로 준다`. Here `만다` is Manda and
`-나` is the disjunctive particle. The phrase means the reward
is **Manda or recruitment requests**. The same construction
appears in the retained Items article when listing rewards other
than Fight Chips. The previous ledger reading “Mandaring
commission” joined the particle to the currency name.

The expedition capture is DataDump's
`findings/hunters/base-stats-visual-hunt/namu-browser-2026-10-10/main-stages.txt`
(SHA-256
`f865b8da4fa140a01f3a93279d269636474742a9d2e1da26e405c926853d0e9c`).
It names broad categories at 30 stars. The archived English
VSFan Expedition Area entry instead describes a regional Hunter.
Neither source identifies the exact Snowfield payout row, its
amount, or any award at 10 or 20 stars. The replica's gold and
ticket payouts remain local fixtures.

### Chest receipt and recovery clocks

Chest claims reuse an existing game without running AP/BP
regeneration. Previously a replay could write the save through the
generic game accessor, even though the chest receipt carries no
recovery state. The replay regression now makes both clocks due
and verifies unchanged game state and save bytes. Build and the
chest regression passed on disposable state. The recovered save
checksum matched.

### Area reward reference encoding

The original SetArea decompile converts item_list and card_list to
strings before parsing their contents. The recovered StageData.cpp
implementation independently models this on top-level achieve_reward
rows. The replica now emits JSON text for both fields in those rows.
Nested compatibility rows and internal settlement still use arrays.
The route regression decodes the two strings and compares every row
with the settlement table. Build, chest and campaign tests passed.
Android verification of reward presentation with this encoding is open.

### Native area reward encoding verification

The unpatched +15 client fetched GetArea from a temporary compiled
280-pack replica, then claimed the 10-star Snowfield chest. The
disposable fixture marked the two later chests received. With JSON
text lists in the area reference, the popup displayed both 300
Rupees and a separate blank tile with quantity one. The old array
encoding displayed only the Rupees tile. The saved award was still
300 gold and one 914 stack. Item artwork remains unresolved in the
active catalogue.

Capture: Instrumented `local/chest-wire-received.png`. The chest
regression passed, all eight peer games matched, and the normal
replica resumed with its original save checksum. The recovered save
checksum also matched.

### Chest item thumbnail lookup

Original CSRPopUpMStageRewardShow::Init constructs CSRItemThumb
at ELF 0xd02a8e for an item-list row. It zeroes the CREATE_INFO
and copies the reference string before calling Init at 0xd02ad6.
CSRItemThumb::Init checks its character-mode flag at 0xae6fa6.
The zero flag selects LoadRes at 0xae6fb6, which resolves the
reference through CSRItemInfo::GetItemData at 0xae7506. The separate
card branch in the popup calls GetCardData and InitChar at
0xd026c8 and 0xd02732.

The blank tile is on the item lookup path. Serving C914.jet alone
does not supply the missing item reference and thumbnail binding.
The original payout ID and original GetItem metadata remain open.
No reference, resource profile, or settlement behavior was changed
during this trace.

### Lab-only 914 item artwork preview

`BLUSTONE_LAB_CHEST_TICKET_DISPLAY=1` adds a display row for 914 at
the GetItem response boundary. It pairs the recovered ticket name
and original C914_TH artwork with local inert item metadata. The
preview requires a lab resource profile that serves C914.jet.
The default catalogue and the internal item lookup exclude the
preview. The chest and Episode reward regressions passed, including
a comparison of the complete default catalogue against the opt-in
response with its single added row removed. The original item
metadata and payout remain unresolved. Native artwork rendering
under this opt-in is still pending.

### Native 914 artwork candidate rejected

The disposable replica advertised C914.jet at a distinct resource
stamp. The +15 client downloaded it and successfully fetched GetItem
and GetArea. The Snowfield chest request succeeded, but the client
raised `Already released resource 'C914_TH'` while presenting the
reward. Capture: Instrumented `local/chest-art-914-received.png`.
The earlier lab display row has been removed from the source.
The assertion does not establish which resource owner released it.
The normal replica resumed with its save checksum intact, and the
recovered save checksum matched. The lab client may refresh its
resource cache on its next normal boot because the test used a
different stamp.

### C914_TH assertion site

The original ARM library resolves the exact “Already released
resource” message to CRMResource::DecreaseRefCnt. At ELF 0x10d8482
it acquires the resource mutex, loads the counter at object +0x1c
at 0x10d8486, and branches to normal handling only when the
counter is nonzero. The zero path passes the resource name to
_RMAssert at 0x10d84b2. This establishes an attempted release
with a zero reference count. The retained Android log buffer no
longer contained the matching assertion event, so the caller that
attempted the release remains open. No assertion or resource
lifetime checks were modified.

### Native 914 sprite preview

The recovered CSRItemThumb::LoadRes passes the item thumbnail ID to
CSRUIImageNode::LoadSprite. C914_TH is an AT wrapper. Its authored
C914_THN child is an S2 sprite, the same record type as the working
request-scroll and free-Manda icon assets. The sprite points to I2
1C.A5GO in the original C914.jet.

A temporary compiled lab route used the C914_THN binding in GetItem
and the already installed test resource version. After a startup
PV_UNKNOWN recovered on one retry, the +15 client claimed the
10-star Snowfield chest and rendered the ticket sprite, quantity one,
beside 300 Rupees. The earlier assertion did not recur. Inventory
still reported No Goods Owned, so the result qualifies the chest
presentation only. The binding was local to the disposable replica.
Saved gold, stack and claim matched the fixture payout, all eight peer
games matched, and the normal replica resumed with its original save
checksum. The recovered save checksum and chest regression passed.
Captures: Instrumented `local/chest-sprite-914-{received,inventory}.png`.

### Repeatable lab ticket preview

For a newly created development replica, the Linux launcher accepts
`LAB_CHEST_TICKET_DISPLAY=1` with current-later-episodes-skills.
It appends C914.jet to the in-memory profile before resource
preflight and uses the same coherent stamp as the native sprite
test. The GetItem preview points at C914_THN and defers to any
actual item definition. Internal item lookup is unchanged.

The packaged launcher reached listening with 281 packages on a
byte-identical copy of the current lab save using its existing
Fishing and Dispatch options. Build, chest and resource preflight
tests passed. The earlier native run qualifies the sprite binding.
This turn did not change the running lab or repeat the Android run.

### Why the 914 preview stays out of Inventory

In the original ARM binary, CSRTableShopSell::SetTab reads the
owned item tree at ELF 0x1037032, looks up each reference at
0x1037172, and branches on its use_type at 0x10371bc–0x10371c6.
The jump table admits types 5, 6, 7, 8, 10, 15, 20 and 21 to
tab zero, 17 and 19 to tab one, and 3 to tab two. Type zero
takes the default skip branch. The local 914 preview deliberately
uses type zero. This filter explains why the popup can display
the sprite while the Inventory screen omits the stack. It does
not recover the original type or justify setting a different
type to bypass the filter. The chest regression passed and the
recovered save checksum matched.

### Ticket preview asset pin

The 914 preview launcher verifies any present copy of C914.jet in
both resource directories against the SHA-256 of the pack used in
the Android test. This prevents a stale package-directory copy from
shadowing the verified asset while reusing the same version stamp.
An isolated startup refused a deliberately mismatched preferred
copy. Startup with the verified fallback reached listening at 281
packages and preserved the copied save bytes. The chest regression
passed and the recovered save checksum matched.

### Published chest response schemas

Fixed the OpenAPI object nesting that hid AreaCatalog and other
schemas outside components.schemas. The regenerated JSON and YAML
documents agree, and every local schema reference resolves. Area
Catalog documents the native top-level reward lists as JSON strings
and the nested compatibility lists as arrays. The chest response
includes the current refusal diagnostics and Android qualification.
YAML exports avoid shared-object aliases so ordinary parsers can
load the document. Build and chest regression passed.

### Integrated server checkpoint

The full server suite passed all 262 programs after the campaign
chest changes, recruitment selector changes and schema repair.
This includes the normal HTTP smoke route, campaign atomicity,
chest and Episode rewards, and signed recruitment HTTP checks.
All six Linux launcher unit tests passed as well. Full server
output is retained in `local/campaign-integration-full.log`.
Public profile files and the recovered save checksum matched.

### Level transition receipt regression

The campaign atomicity test now starts one EXP below the published
second-level threshold. The accepted first clear crosses the threshold
and returns a changed user.exp.level, unchanged user.exp.max_ap and
the same current AP as immediately after the mission's Fuel charge.
Write and rename fault tests cover this transition before the
successful retry. The build, campaign atomicity and receipt trace
tests passed. This verifies current replica settlement independently
of the client's hardcoded Fuel text. The original level-up payout
policy remains open.

### Campaign capsule receipt identity

Mission Complete now emits an exact numeric uint64 token for an
existing capsule stack with a decimal-string ID. It uses the same
serializer as the absolute inventory response. A duplicate existing
stack ID or collision with the allocator skips the capsule drop
without consuming an ID. This follows the existing item-capacity
behavior and preserves the accepted clear. The focused tests
exercise the full-width token, both collision cases, normal
replay settlement and persistence rollback. Android verification
of the full-width capsule receipt remains open.

The signed HTTP smoke test now seeds a disposable capsule stack
with decimal-string ID 9007199254741001, starts a new replay and
checks the decrypted, signature-verified Mission Complete bytes.
The exact ID appears as an unquoted numeric token with added:1.
The stack rises from two to three, and duplicate completion sends
an empty item list without a second increase. Build and HTTP smoke
passed. This qualifies the transport; native rendering remains open.
