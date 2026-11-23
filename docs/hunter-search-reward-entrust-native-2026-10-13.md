# Hunter Search deferred Reward and Entrust: native closure

2026-10-13. Read-only original ARM Thumb evidence, checked against the pinned
`libnative_core.so` SHA256
`c4646ac3817b0008b6ea387fde9c8279fd439343ccc272acdc5883fab9d00eec`.
Addresses use the Ghidra `G` convention (ELF code address +0x10000). DataDump
was not modified. No live inputs, jobs, awards or server activation occurred.

The targeted starting evidence was DataDump
`findings/revival/search-end-contract.md` and `search-begin-contract.md`, plus
`findings/protocol/search-entry-reference-contract.md`. This note closes
previously partial reward parsing and Entrust callback attribution; it does
not reconstruct original reward quantities, discovery law or eligibility.

## Deferred Reward uses the current account's My record

`CSRFindShardStage::RequestReward G9118b8` posts `/explore/Reward`
(G911ba8) with auth5 plus `ref_id` and `inst_id`. The form fields are strings:
ref_id comes from INFO.id and inst_id is decimal full unsigned64 conversion
of PLAY_DATA.instance+8 (G911a2a..a3e). It does not post log_id, owner, a
claimed amount, or a job list.

More precisely than the earlier note's "selected instance" description,
RequestReward calls **CSRFindShardStage::My G90bfb4 at G9118d8**. Its returned
record's INFO+68 supplies ref_id (G911a12..a26). My looks up the instance map
by the current account's PVID (G90bfe4..c01a), compares the found record's
end_datetime+2c against current server time (G90c01e/G90c05c..05e), and calls
fallback G90c14c when absent or expired. The complete fallback lifecycle is
not promoted here. There is no recovered empty/no-job Reward read branch.
This lookup must not be replaced with arbitrary client-selected ownership.

The previously attributed successful callback `G91c5f0` checks application
result_code1 at G91c626..62a. It calls My again at G91c630, obtains the returned
PVID+18 (G91c642), and erases the matching uint64 map key at G91c680. It then
passes ret_data directly to ParseReward at G91c6b2, and forwards that same
ret_data to the UI callback. Erasure is before item parsing. A server-side
one-time ledger and deliberate lost-response/replay policy are required;
returning success after the owned record has disappeared is not proven safe
or idempotent merely because rewards are empty. Non1 skips erase/ParseReward.

## Complete ParseReward mutation is item-only, with a narrowed instance ID

`ParseReward G917c04` indexes only **item**, iterates rows, and reads exactly
**inst_id, ref_id, added** (G917c9e/ca4/caa). ref_id is a strict string via
G917d48→G728b08; added is effective uint32 (numeric integral lowword or
converted string/double, G917d54..d92). The call is the existing
`CSRInventory::AddItem(uint64, string, uint32) Gaec508` at G917da2.

An important correction to the previous generic uint64 description:
**this caller narrows inst_id to uint32 and zeroes its high word**. Integral
JSON loads only the low word at G917d06; floating/string branches convert
with VCVT.U32.F64 G917d2e. The resulting r6 is placed in r2 at G917d9e,
and r3 is explicitly zeroed at G917da0 before AddItem. Thus a high-ID grant
would alias an unrelated low-ID inventory row despite AddItem's uint64
signature. A future supported receipt must restrict its item instance IDs to
the effective namespace instead of emitting arbitrary full64 IDs here.

The full normal function returns at G917e24..e2a after that item loop; its
exception cleanup ends G917e76, with the next distinct function at G917e90.
There is **no SyncUser, gold/AP/BP, Hunter/card grant, gem or special-supply
branch** in this parser. Do not transplant mission or Search-End rewards
into deferred Reward. `item:[]` skips AddItem, but is not proof of a valid
claimable instance, complete award policy or playable claim lifecycle.

## Reward display also consumes nickname_list

`CSRSceneExploreReward::SetData Ge3b9c4` consumes **nickname_list** as a
collection of strict strings (Ge3b9e0/e3ba80), calls AddUserList Ge3baf4, and
then consumes **item[]** with ref_id STRING and added numeric values
(Ge3bafe/e3bb76/e3bb7c). It resolves the item reference through GetItemData
Ge3bc40→G853de8 and builds display rows via PushItemList Ge3bc9c. Therefore
authoritative receipt rows need real published GetItem references in
addition to actual inventory mutation, and a future full claim DTO should
include the proven display list rather than guessing a reward wrapper.
Neither nickname_list nor display quantities supply account authority.

## Entrust is a combined Begin→End callback, not Reward

`EntrustMission G913f08` posts `/explore/Entrust` (G91431c). The exact form
contains auth5 plus **owner, type, ref_id, inst_id**: owner is selected
PLAY_DATA.pvid+18 converted unsigned64 decimal (G914068..07c), type is the
selected INFO.type (G9140aa..0c2), ref_id is INFO.id (G9140fa..10e), and
inst_id is selected PLAY_DATA.instance+8 unsigned64 decimal
(G91412e..144). No count, period, reward amount or auto-job ID is posted in
this request. This does not prove all owner/type values are admitted.

Original vtable G2146b40, invoke slot G2146b60, contains ELF90da25,
identifying the second TASK_READY callback **G91da24**. It creates an ordinary
RESULT, checks HTTP application result1 at G91daf4..af6, and only on success:

- selects full envelope.ret_data G91dafa..afe;
- selects **ret_data.begin**, calls ParseBegin G915d6c at G91db10;
- selects **ret_data.end**, calls ParseEnd G9167b4 at G91db22;
- forwards result_code and the constructed RESULT to the UI callback
  G91db26..34.

These are sibling objects, not bare End ret_data or a deferred Reward DTO.
ParseBegin writes the selected target's battle log/reward/wave cache and
applies consume_result; ParseEnd handles its own item/gem/supply/wave/detect
branches. Existing exact parent schemas remain in the targeted source notes.
Entrust therefore needs the same real selected-target/cache/reference and
consumption prerequisites as those parsers, even when no native fight is
played. A synthetic success `{begin:{},end:{}}` is not a neutral read.

## Actionable boundary

The request and receipt seams now permit an offline source-backed DTO/parser
unit, but do not justify enabling awards or Entrust settlement. Original
deferred claim eligibility, item quantities/IDs, discovery/timing law,
per-account claim ledger and replay behavior remain missing. Existing
non1 refusals are compatible with the callback guards. Preserve the current
GetInst no-job read and existing Begin/End local fixtures; do not create a
reward job, grant a Hunter or choose a reward pool to fill this gap.

## Dispatch batch identity at the replica transport

The native popup sends one request per operation and advances only
after success. The recovered form carries no per-operation ID. The
replica-compatible encrypted transport produces the same ciphertext
and signature for the same ordered form within one session. Those
values therefore cannot distinguish a newly queued operation from an
identical retry. The callback's local remaining count never reaches
the server.

The signed HTTP smoke test now builds the same Dispatch form twice,
checks that the envelopes match, and submits two authenticated
requests after an earned Search victory. Both return the current
unsupported result and preserve the game state, including the earned
clear and inventory. Future admission needs an explicit decision
about lost replies and distinct funded operations. A body-based
deduplication window would also suppress legitimate batch entries.

## Historical result screens and attribution

Two recovered images show a four-wave **Search finished!** result with
1,400 collected Rupees. The Blood Red Canyon image shows four item slots
with counts 4, 5, 3 and 20; the last is a Hunter portrait. The two copies
`image-0f6b38ce9a5565ca.png` and `image-a255eb9b5c0f6c11.png` are one
observation, SHA-256
`8ecd1632c961a42c89d099790f82e5156b59e659a127922d1c66d6360d1e9d48`.
The Giant Shelter result (`Screenshot_20180304-113157-1a2f505efcd1b2fa.png`,
SHA-256 `8873ca051e4ccb40b5f2936901d3d66c2aee5094dae66774669c4f9f8ee57b97`)
shows no item icons. A separate dated Ready to Battle capture for the
same Giant Shelter title shows Hard, Explorations Left, Select Partner
and a 15-unit entry icon. These images do not show the request that led
to either result. The source is DataDump's BLUSTONE Manual Scrapes archive.

Video vXuGNGCMg3Q frames 961–976 show a different workflow: Ice Zone
Expedition Dispatch, followed by a progress timer and an offer to finish
immediately. That timed example cannot establish the timing or payout
for the four-wave Hunter Search route. For the later Hunter Search
client, HELP_DATA CONTENTS12_5 is the direct evidence for immediate
Dispatch after capsule consumption and a cleared, sufficiently strong
team. Neither archive provides a normal Search 017 Dispatch receipt,
the item reference IDs, or a reliable rule for Rupees. The replica's
unsupported Dispatch route and existing reward policy were left as-is.

## Shared instance identity and viewer eligibility

ParseInst allocates the shared PLAY_DATA value at allocation +0x10
(G91548e–G915490) and passes that pointer to PLAY_DATA::parse.
Immediately after parsing, G9154e0 loads the map key from allocation
+0x28, which is PLAY_DATA+0x18, the full owner PVID. G91550c–G915532
compares both words, and G915578 writes that pair to the new tree node.
An equal key skips insertion. This corrects the early entry-contract
description of the map as keyed by inst_id: two rows with the same
owner cannot coexist in this instance map, even with distinct IDs.

Other independently skips rows whose owner is the current PVID
(G90ca34–G90ca74). It compares the candidate's separate instance ID
(+0x08) against the play-log records' instance ID (+0x10) at
G90caa6–G90cb00, records the matching count on the candidate, and
skips it if the count is nonzero (G90cb32–G90cb54). It also excludes
expired candidates. A shared fixture would therefore need a distinct
owner, an unplayed instance ID for the viewer, a resolved reference,
and a live deadline. The ordinary zero-owner, zero-instance play logs
cannot establish this contract. Archived fuel-era screenshots corroborate
the visible owner and deadline only.

This was an original ARM inspection. It did not enable shared
admission or modify account, save, or replica state.

### Shared target rendering and deadline ordering

SetOtherEventExplore stores the shared object returned by Other at
scene +0x6b8/+0x6bc (Ge25aae–Ge25ac4). A missing or expired candidate
hides BT_OTHER. On the live branch, Ge25bfe–Ge25c2a binds the
EXPLORE_OTHER marker to the position of BT_OTHER, Ge25c76–Ge25c90
makes the button visible, and Ge25cce–Ge25d16 passes the selected
instance into the other view. This ties the native button to an
actual shared record, rather than a normal target with a different
label.

In the observed candidate path Other sorts a temporary vector at
G90cc90. The sort's deadline comparison at G9193f4–G919410 uses
signed ascending PLAY_DATA+0x2c values. Other later returns the last
entry of its output vector at G90cdf0–G90cdfe. The function builds
multiple temporary collections before that final read, so the
comparator alone does not establish global priority when multiple
candidates are eligible. A fixture with a single eligible shared
row avoids relying on the unresolved collection priority. No
shared state or runtime behavior changed in this pass.

### Released Android shared map rendering

A private compiled replica copy supplied one read-only inst row using
reference 017, a distinct fixture owner and instance ID, an authored
nickname, and a live 30-minute deadline. The released client rendered
a second Search card with the nickname and countdown. Tapping that
card opened Collect Traces and showed the shared target at 1/1
while the viewer's own Retry allowance was exhausted. With zero
capsules, Search opened the Helium Capsule source panel. It did not
send Begin, End or Reset.

This verifies the lab row's rendering and selection. It does not
establish a legitimate producer for shared events or a successful
Reset invocation. The injected row existed only in the disposable
compiled copy, with no shared settlement implemented. Instrumented
captures are in `local/search-shared-reset/`. The normal replica and
both baseline save checksums were restored and verified.

### Released Android shared target with one capsule

With one capsule in the disposable viewer's inventory and its ordinary
Retry allowance exhausted, the same shared card still showed Entry Limit
1/1. Tapping Search opened Prepare for Battle with Available 1 times
and Select Partner. The server log recorded GetRef and GetInst only.
The run stopped before partner selection, so shared Begin admission,
settlement, and the global Reset trigger remain unverified. The native
capture is `local/search-shared-reset/with-capsule-prepare.png` in
Blustone-Instrumented. The compiled Search repeat regression passed.
After restoring the normal replica, both baseline save checksums matched
and the resource manifest returned HTTP 200.

### Shared Begin round trip on the disposable replica

On the same one-capsule fixture, Select Partner → Begin Battle →
confirm without a partner sent POST /explore/Begin followed by
GetInst. Both returned HTTP 200. The save hash stayed identical and
the client returned to Collect Traces without starting combat. The
card had changed from Entry Limit 1/1 to 0/1 and offered One more
time! That button opened the ordinary single-entry offer with a
disabled 10-Manda button, Entrance Availability 0/1, and displayed
balances of 20 free and 40 paid. No Retry, Reset, or End RPC was
observed. HTTP status alone does not establish the application
result or explain the client counter change. The server's Begin
handler currently admits only ordinary zero-owner, zero-instance
requests. A sanitized decoded request and callback trace would
distinguish the exact refusal from client-side counter handling.

The capture is `local/search-shared-reset/after-shared-begin.png` in
Blustone-Instrumented. The normal replica was restored, both baseline
save checksums matched, and its resource manifest returned HTTP 200.

The next Android run added an allowlisted diagnostic solely to the
disposable compiled Begin refusal branch. It confirmed that the client
posted the shared fixture owner and instance as decimal strings, type
`"1"`, reference `"017"`, both friend IDs `"0"`, empty `vfid`, and
cold wave flag `"1"`. This matches the RequestBegin field layout in
Blustone-DataDump's `findings/revival/search-begin-contract.md`. The
ordinary-only guard returned Unsupported Search owner, target or helper
before reaching capsule debit or attempt reservation. HTTP 200 carried
that application refusal. The disposable file hash changed across this
full launch-and-navigation run, so byte preservation is established
only for the previous run. The temporary compiled diagnostic was
restored after stopping the fixture. Both normal baseline saves
verified and the restored manifest returned HTTP 200.

### Counter source for shared confirmation

Original ELF inspection separates the two Entry Limit calculations.
FindShardConfirm::SetData loads the full selected instance ID at
Gbe14c6. A nonzero ID calls G90c6e6 at Gbe14da. That routine iterates
the manager's completed play-log vector (+0x3c/+0x40) and counts full
64-bit LOG instance-ID matches (G90c700–G90c718 and
G90c736–G90c74c). At Gbe1516 the popup subtracts the count from the
reference's maximum plays. For a zero instance ID with reference type
1, SetData instead calls GetPlayCnt by reference at Gbe1512, which
subtracts matching paid retries from matching plays.

The captured fixture had two ordinary completed logs, both with
instance ID zero, one retry, and no completed log for the shared
instance. These same logs yield 1/1 on the shared calculation and 0/1
on the ordinary calculation. The observed 0/1 and targeted Retry
screen after refusal therefore fit a return to ordinary confirmation.
The selected identity was captured in Begin, but was not observed
after navigation, so the fallback remains an inference. The 0/1
display does not establish a shared play debit. Next native probe:
compare the destination identity with the shared card reopened
explicitly after the refusal. Search repeat regression passed.

### Native comparison after a shared Begin refusal

The released client returned to Collect Traces at 0/1 with One more
time! and a network-communication toast. Closing the popup and tapping
the shared card reopened Collect Traces at 1/1, with Search costing
one capsule. Closing it again and tapping the ordinary centre card
reproduced the automatic popup's 0/1 and One more time! in the same
session. The capsule display stayed at one. This verifies the UI
fallback's ordinary behavior and that the shared card stayed usable
for selection after the refusal. The exact automatic-navigation
callback and its selected pointer remain untraced. Lab captures are
`refusal-auto-confirm.png`, `refusal-reopen-shared.png`, and
`refusal-reopen-ordinary.png` under Instrumented's
`local/search-shared-reset/`. Both normal baseline hashes matched
after restoration and the normal manifest returned HTTP 200.

### Why the automatic return selects the ordinary card

The original RequestBegin writes the local `explore_complete`
marker before dispatch (SetMarker call G90f7a4). The type-1 branch
at G90f66c–G90f674 copies INFO.id into `explore_complete_id`.
For the shared fixture, that is the reference string 017. The
separately serialized Begin request still carries its owner and
instance. The type-1 marker carries neither.

The partner Begin continuation's function-object invoke slot points
to Ge30fa8. Its non-success branch at Ge30fe6 displays the error
toast and navigates through scene manager call Ge3101e with scene
0x19. In the Search scene, SetPopupOn Ge26a40 reads the
`explore_complete` marker at Ge26ae0 and removes it at Ge26bc8.
For type 1 it reads `explore_complete_id` at Ge26dec and calls
FindExploreInst at Ge26e08, then PopUpComfirm at Ge26e10. This
is the ordinary reference lookup used by the centre card. The
shared button instead calls Other. This explains the same-session
Android comparison without attributing a debit to the shared target.
The inspected marker writer and reader instruction ranges matched
the retained Instrumented APK library. The Search repeat regression
passed. A return that preserves shared identity would need to carry
the selected identity through navigation and resolve it against the
refreshed eligible instances.

### Discovery notification and shared instance production

The recovered ParseEnd decompile distinguishes the discovery notice
from a shared instance. A nonnull `detect` resolves its `ref_id` through
the Search INFO map, copies the INFO card string into RESULT+0xd0,
and stores the supplied deadline in RESULT+0xc8 with result flag 0x10.
The notification branch builds `user` from the local profile nickname
and `card_id` from the resolved INFO. After its card-string comparison,
it submits the same JSON through CSRChat::Chat with message code
0x2716 and channel selectors 0 and 1. The inspected branch supplies
neither an owner/instance tuple from the receipt nor a PLAY_DATA insertion.
Shared map availability still depends on the authoritative GetInst row.
A client chat notice supplies no authority to mint that row.

DataDump's visual archive indexes several historical discoveries with
roughly an hour showing on their countdown. Batch 46 indexes the Kain
discovery and a Discoverer Reward in captures 2294, 2299, and 2300.
Batches 25 and 30 independently record Joy and Papillon discoveries.
These are fuel-era captures. They support a timed discovery and a
separate discoverer reward UI, while the producer's eligibility,
configured lifetime, cross-user distribution, and payout remain
unrecovered for the released client. The original decompile source is
DataDump's `sources/native/hunters/ghidra-find-shard-battle-end.txt`,
ParseEnd's detect branch beginning at G91719e. The public organization
listing exposes Server, Instrumented, DataDump, and Maintenance. The local
libnative_core clone remains an additional source. The inspected
Maintenance source yielded no Search producer.

The shipped HELP_DATA narrows the historical uncertainty above.
CONTENTS12_4 describes chance discovery after clearing fixed Hunter
Searches, a one-hour window, up to ten friends and an extra trace per
two participating friends. CONTENTS12_6 describes one event clear per
discovery. These are documented gameplay rules. The odds, eligible
fixed clears, event rotation, exact participation accounting and
reward claim lifecycle remain open. See
`search-original-help-art-2026-11-19.md` and DataDump's
`help-2_8-sweep-2026-10-05.md` for the shipped text and provenance.

Use the per-instance `end_datetime` for shared visibility. Other
compares PLAY_DATA+0x2c against server time, and the shared card
displays the resulting countdown. GetInst's top-level `cooltime`
is consumed by the separate global Reset popup. The DataDump
consumer survey associates cooltime with the one-hour event window,
but that field alone cannot time two independent discoveries.
Neither deadline provides proof that an eligible friend played.

A Korean community summary also distinguishes ordinary fixed Search
from occasional event Search. Its ordinary box and capsule descriptions
are commentary on a historical ruleset, and its footnote is internally
inconsistent about the maximum trace yield. Do not use those figures
to fill the missing shared-event economics.
[Community Search description](https://seore.org/w/%EB%AC%B8%EC%84%9C:%EB%B8%94%EB%A3%A8%EC%8A%A4%ED%86%A4)

### Event reference parser and required join

The original GetRef success callback calls ParseRef before ParseEvent.
ParseEvent G91506c iterates the nonempty event_ref collection and calls
EVENT::parse at G9151ce. Each event entry has a strict string
`ref_id`, plus `begin_utc` and `end_utc`, stored in the native EVENT
at +0x08 and +0x0c as 32-bit values (G90b264 and G90b2a8).
These fields describe the event reference window. The individual
discovery still needs its own GetInst `end_datetime`.

EVENT::parse resolves `ref_id` through the INFO map at G90b1ba.
ParseEvent immediately loads the resulting INFO and uses its +0x08
ID string as the event tree key at G9151d2–G9151da. There is no
missing-INFO check between the parser call and that dereference.
A nonempty event_ref must therefore join to an INFO supplied via ref
before it reaches the client. The prior lab row only exercised GetInst
with an existing ordinary INFO. This pass recovers the event reference
shape and join, while the original event catalogue, window values, and
native rendering of a nonempty event_ref remain unverified.

### Per-instance expiry edges and event confirmation lookup

The original client uses CGMTime::GetCurServerTime for per-instance
expiry. My reads PLAY_DATA+0x2c at G90c01e and excludes deadlines
less than or equal to the current server second at G90c05c–G90c05e.
Other skips deadlines strictly earlier than that second at
G90cbde–G90cbe0. SetOtherEventExplore then independently checks the
selected row's deadline at Ge25b24–Ge25b62. Its visible path requires
deadline >= now. Thus a shared marker can remain visible at the
deadline second even though the owner's My lookup excludes its own
expired entry at equality. This is client behavior, not evidence
of the original server's admission rule at equality.

GetEvent G917e90 is a keyed lookup that returns an empty shared
pointer on a miss. FindShardConfirm::SetData calls it for the
selected INFO ID at Gbe20ce, and a miss at Gbe20d6 bypasses
the event-specific owner context setup. The earlier disposable
fixture published an empty event_ref. Its shared card tested
instance rendering and the shared Begin wire request, but did
not qualify the event-specific confirmation branches. The
begin_utc/end_utc calendar gating remains unverified. A native
event fixture needs the joined event_ref row in addition to
a live instance to exercise those branches.

### Released Android with a populated event reference

The disposable replica published a joined event_ref for existing INFO
017, with an authored live event window and a shared instance from a
different fixture owner. The released client rendered three cards:
ordinary Search, a Wanted event card, and the shared card. The shared
confirmation gained a Discoverer label naming the fixture owner and
showed Entry Limit 1/1, with Search costing one capsule. The Wanted
card opened an Undiscovered confirmation with about an hour remaining
on the event window and a disabled One more time! button. Tapping the
disabled button produced no Search transaction. The replica served
GetRef and GetInst; this run stopped without sending Begin or Reset.

The existing type-1 INFO and the authored times served as a parser
and UI fixture. These observations leave original event-reference
values, calendar filtering, and admitted event gameplay open.
Captures are event-ref-map.png, event-ref-shared-confirm.png, and
event-ref-undiscovered.png under Instrumented's
`local/search-shared-reset/`. Both baseline saves matched after
restoring the normal replica, and its manifest returned HTTP 200.
The Hunter Search entry and repeat regressions passed.

### Released Android before the event window

A cold launch against the same disposable fixture moved only the
event_ref window to one–two hours in the future. The shared
instance deadline remained about 30 minutes ahead. The Wanted
card disappeared, while the ordinary and shared cards remained.
The shared confirmation still showed its Discoverer, 1/1 entry,
and a one-capsule Search button. Thus the future window hides
the Wanted card in this fixture, but neither suppresses the
live shared marker nor removes its joined event context.
Publication must consider the event window and instance
eligibility independently. Exact boundary seconds, past windows
and shared admission remain unverified. Only GetRef and GetInst
ran. Captures are event-ref-future-map.png and
event-ref-future-shared.png in Instrumented's
`local/search-shared-reset/`. The normal replica was restored
and both baseline hashes verified.

### Released Android discoverer view

With the joined live event and the disposable viewer's PVID as
owner, the bottom-left event card switched from Wanted to a
colour portrait with the instance countdown. No separate shared
card appeared. The owned confirmation showed 1/1 and Search for
one capsule, with no Discoverer badge. This verifies the owned
GetInst route into the map and popup. The run stopped before
Begin. Captures are event-ref-owned-map.png and
event-ref-owned-confirm.png in Instrumented's
`local/search-shared-reset/`.

The first cold launch exited with a null-pointer SIGSEGV during
startup, before any Search request. A second launch against the
same fixture reached the map. The crash origin remains unresolved.
The entry and repeat tests passed. The disposable changes were
removed, both baseline hashes matched, and the restored replica
manifest returned HTTP 200.
