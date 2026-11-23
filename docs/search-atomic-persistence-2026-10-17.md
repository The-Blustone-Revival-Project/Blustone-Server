# Atomic Search persistence

2026-10-17. The existing Missing Hunter Search loop already supports local
capsule consumption, helpers, guided recovery, trace rewards and paid Retry/
Reset. This change preserves its costs, reward quantities and native receipts.

Previously searchBattleRequest mutated the live account game before invoking
the persistence callback. A failed write/rename could therefore leave a spent
capsule/helper, advanced log, granted trace or Manda debit in memory while the
saved game retained the old state. Repeating within that process and restarting
would see different authoritative histories.

ServerState.searchAction now plans against a detached game. The callback marks
that a write is required; invalid requests and acknowledged replays do not
publish anything or touch disk. The synchronous writer temporarily stages the
complete candidate in the account map and always restores the original map
entry in finally. Only after atomic file replacement succeeds does it publish
the five Search mutation fields: search, items, next_item_inst_id,
gacha_free_qty and gacha_iap_qty. Existing nested item/array identities are
preserved during successful publication, including a retained capsule row.

A write or rename exception leaves every live object, original nested reference,
optional field, account and prior save unchanged. No failed Begin reserves a
helper/log/waiver or spends a capsule; no failed End exposes a trace/allocator
advance; no failed Retry/Reset spends Manda or rewrites period/history state.
The same valid operation remains retryable after persistence becomes available.
No elapsed-time scheduler, new discovery, deferred Reward or Search Entrust
behavior is introduced.

`tests/search-atomic-state.ts` checks both real .tmp-write and target-rename
failure for Begin, End with new/existing trace stock, Retry, Reset and initial
guided zero-capsule waiver. Its ordinary capsules are earned through actual
local campaign Start/Complete handlers. It verifies complete game/account
values, nested reference identities, helper/log/waiver/reward/Manda counters,
refusal/replay no-write behavior and successful restoration. Existing Search
battle/repeat/guided-recruitment tests also pass. Device execution and original
Search economy remain outside these host persistence checks.

### Full-width capsule identity at Begin

A paid Search Begin now serializes the capsule identity with the
same exact numeric uint64 encoder as the inventory and campaign
receipts. The persisted attempt retains the source number or
decimal string, and restore validates either representation.
Duplicate identities refuse before debit. Neither a warm nor a
cold Begin replay repeats the consumption receipt.

The disposable atomic regression spends one capsule from the
stack with ID 9007199254741001, checks the unquoted numeric token,
and reloads the active attempt and its reduced quantity. Existing
write and rename fault coverage also runs on this stack. Build,
Search atomicity, battle and capsule regressions passed. The
recovered save checksum matched. Android verification remains open.

### Full-width trace identity at End

Search End now keeps an existing trace stack's exact decimal ID in
the saved receipt and emits its numeric uint64 token on the wire.
The settlement refuses ambiguous or colliding IDs before consuming
the active attempt. The regression rejects a duplicate, retries
with the unique full-width stack, tests write and rename rollback,
and verifies cold restore of the settled receipt. Existing replay
behavior still omits additive items. Build, Search atomicity,
battle and repeat tests passed. Android verification remains open.

The signed HTTP smoke test now runs Search Begin and End after a
campaign replay on the same disposable guest. Its decrypted replies
carry the full-width capsule and trace IDs as exact unquoted JSON
numbers. Begin decrements the capsule once and End increments the
trace once. Resending each request produces no duplicate inventory
delta. The TypeScript build and compiled smoke test passed.
This verifies wire serialization, with Android UI testing pending.

### Full-width trace recruitment

PieceExchange resolves the owned trace stack by exact positive
uint64 identity and echoes a numeric consumption token. It keeps
the saved decimal string, refuses duplicate IDs before settlement,
and checks the quantity and debit against native uint32 capacity.
The ordinary exchange regression recruits one Sylvester from a
full-width stack after both write and rename failures, then reloads
the result. The separate guided response regression still passes.
Build, ordinary and guided trace exchange tests passed. Android
verification of the full-width recruitment path remains open.

The signed HTTP smoke test now carries the full-width trace stack
through PieceExchange as well. The fixture starts at nine traces,
earns the tenth through Search End, and spends ten to recruit
one Sylvester. The decrypted, signature-verified reply carries the
exact unquoted ID 9007199254741017 and debit quantity ten. Resending
the exchange against the empty stack refuses and leaves the roster
unchanged. Build and compiled smoke passed. Native UI validation
of the full-width exchange remains open.

### Full-width Search inventory alongside Fishing

A disposable copy of the Android lab save with an authored
full-width trace stack exposed a restore conflict. Both Fishing
journals required unrelated inventory rows to use safe JavaScript
numbers. Restore and Fishing purchase, cast and sale validation
now use exact uint64 identities for the shared inventory. Locally
allocated Fishing stacks and journal bindings still use numeric
IDs and retain their existing bounds. An unrelated full-width
trace survives the signed Fishing tutorial, bait purchase, catch
and restart fixture. Fishing cast, sale, bait shop and trace
atomicity regressions also passed.

The disposable replica then booted the +15 client. Inventory
listed ten Sylvester Traces. Search NPC > missing hunters >
Sylvester > Request opened the native confirmation for ten,
and Recruit issued PieceExchange and displayed Recruited Sylvester.
There was one request. The saved stack retained its exact decimal
ID with quantity zero and the roster added one Sylvester.
The ten starting traces were authored for this test. Gold, Manda,
decks and all eight peer games matched. The normal replica resumed
with its original save checksum and the recovered checksum matched.
Captures: Instrumented `local/wide-trace-native-{stock,confirm,result}.png`.

### Sylvester trace artwork candidate

The original UI_ITEM_CHA.jet contains the S2 sprite IT_CHA_006,
which points to I2 BWK.4C. Decoding the image shows Sylvester's
goggles. The lab display switch
`BLUSTONE_LAB_SYLVESTER_TRACE_DISPLAY=1` links this sprite to the
existing local trace row only when that pack is advertised.
This is a local binding to original artwork. The original item
reference ID is unresolved. The reference regression checks the
pack gate and verifies that the response differs only in this
thumbnail, with internal trace and exchange rules intact. Build,
trace reference and trace exchange tests passed. The Android
Inventory and Search reward popup still need a preview retest.

### Native Sylvester trace Inventory art

The +15 client fetched GetItem and downloaded UI_ITEM_CHA from an
isolated 281-pack replica at temporary stamp 1634797. The Hunter
Traces tab displayed the goggles and quantity ten on the Sylvester
tile. The ten traces were seeded in the disposable copy. All eight
peer games and the guest's wallets, decks and roster matched.
The normal replica resumed with its original save checksum and the
recovered checksum matched. Capture: Instrumented
`local/sylvester-trace-art-inventory.png`. The Search victory popup
remains outside this verification.

All 262 server test programs passed with the full-width Search
and Fishing compatibility changes and the trace display switch.
The output is retained in `local/search-wide-integration-full.log`.

### Repeatable Sylvester artwork preview

New Linux development replicas can enable
`LAB_SYLVESTER_TRACE_DISPLAY=1` with current-later-episodes-skills.
The launcher pins UI_ITEM_CHA.jet in both searched resource
directories and adds it before preflight. The trace-only setup uses
stamp 1634797 and 281 packs. Enabling the existing chest preview
alongside it uses stamp 1634798 and 282 packs, preventing shared
cache identity across the two manifests.

Both variants reached listening in isolated containers and returned
the expected GetItem previews. Both copied saves remained byte
identical. The launcher unit tests passed. The normal replica was
left running with its prior configuration. The earlier Android test
qualifies the trace Inventory sprite; Search victory and the combined
preview remain unverified in Android.

### Native combined preview

The +15 Android client loaded the combined 282-pack profile at stamp
1634798. In one session the first Snowfield chest popup showed 300 gold
and the green ticket at quantity one. Inventory → Hunter Traces then
showed the Sylvester goggles at quantity ten. The replica returned 206
for both artwork packages and 200 for GetItem and ReqAchieveReward.

The disposable guest copy started with authored 20- and 30-star
Snowfield claim markers and ten traces at string instance ID
`9007199254741017`. The 10-star claim persisted exactly once during the
run, with +300 gold and one item 914. All eight peer game records
matched exactly. The guest's Manda balances, decks and roster matched.
Both the normal lab save and recovered source save passed their
checksum checks, and the normal replica served stamp 1634696 again.
The Android app was stopped after capture and may refresh its cache
at next launch. Search victory popup rendering remains unverified.

Full-size captures in the Instrumented checkout are
`local/combined-art-chest.png` and `local/combined-art-trace.png`.

### Native guided Search victory

The +15 Android client used the combined artwork preview and a disposable
copy of guest 1000009. The copy started with one authored Helium Capsule
and zero Sylvester traces. Search → missing hunters → Sylvester showed
the goggles in Collect Traces. The native guide selected Lantern as
partner and the capsule-backed Begin started Hunter Search. Manual
attacks cleared both waves. After the guide dialogue and Mowgli victory
card, Search Complete showed Reached level 2/2, the goggles at quantity
10 in Collected Items, and Sylvester Traces 10/10.

The replica received one successful Begin and one successful End. The
save recorded the capsule at zero, ten new traces, one completed Search
log, no active attempt, and matching item and reward_item quantities.
Native navigation also recorded tutorial type 37 step 0. The award is
the existing local guided quantity. Gold, Manda, AP/BP balances,
campaign achievements, decks and roster matched, and all eight peer
game records matched. The five focused Search regression programs
passed. Both normal and recovered state file checksums matched, and the
normal replica served stamp 1634696 after restoration.

The first cold start crashed before Search navigation on Thread-9 with
a null read in anonymous translated code. A subsequent start showed
PV_UNKNOWN during reference loading. A further ordinary cold launch
reached Village. The crash address does not establish an ARM caller or
a causal link to Search.

Full-size result capture is in Instrumented
`local/search-victory-result.png`. Ordinary non-guide Search victory,
loss, paid Retry/Reset UI and deferred Reward remain unverified in this
run.

### Search End replay validates the settled outcome

An End retry now uses the same log, wave and supported metrics checks as
the original settlement. It must report the recorded cleared-wave count.
A matching retry still returns the cached wave and display reward with an
empty additive item list. A conflicting outcome or malformed metrics
returns the existing application error without changing the receipt,
inventory or save. The comparison uses the stored attempt's wave count,
including older completed attempts, and does not compare diagnostic
metrics such as elapsed time.

### Search Begin binds the virtual partner identity

The request now accepts a zero leader serial with the known virtual
helper, as observed in the native Lantern request preserved in
DataDump's search-attempt-persistence note. It also accepts the selected
template's published serial. An unrelated nonzero leader serial is
refused before a capsule, log, or helper reservation can change,
including when an attempt is already active. No-helper requests
continue to require zero. The server still uses the named template
to construct the local partner. The OpenAPI exports reflect both
accepted representations.

### Search validates stored party composition before admission

The Search Begin route already respects live Mirage and dispatch
reservations, and the reverse start paths already refuse active Search.
A separate gap existed in stored deck admission. Begin checked ownership
but could reserve duplicate instances or too many members, which the
active-attempt loader refuses after restart. Begin now checks the
one-to-five member bound and the same distinct Hunter reference rule
used by ordinary deck registration. Invalid stored parties are refused
before consuming a capsule or reserving a helper or log. Existing
active attempts continue through their saved snapshot. The regression
injects a duplicate deck slot and checks refusal with exact in-memory
objects and save bytes.

### Paid Search wallet bounds

Retry and Reset validate both Manda balances before planning a debit.
A negative, fractional, nonfinite, or out-of-uint32 balance cannot
produce a paid receipt or update entry history. This uses the same
per-balance bound as other native currency receipts. Existing quotes,
free-first debits, and the read-only acknowledgement of a committed
same-log purchase retain their behavior.

Compiled Search repeat and atomic state tests passed. Each invalid
balance was exercised through both routes with complete game state and
save-byte equality after refusal. The live replica was not restarted.

### Paid Search receipts preserve live Manda balances

Both paid callbacks invoke the same ParseInst entry as GetInst
(Retry G91cdbe, Reset G91d40e). ParseInst forwards user to generic
SyncUser. The older repeat audit stopped after the prev/cur wallet
writes. The later scalar writes documented in
episode-wallet-receipt-fix-2026-10-13.md also apply here: SyncUser
overwrites both Manda balances from iap_qty and free_iap_qty.
Paid Retry and Reset now supply those exact post-transaction scalars
alongside their existing pairs. Otherwise the client can display zero
Manda despite correct server accounting. Same-log replay still has
user:null, so a lost first reply may need a lobby refresh.

Build, focused Search repeat and atomic state tests, and the signed
HTTP smoke passed. Native paid Retry and Reset with the corrected
receipt still need qualification. No live restart or save edit occurred.

A same-log replay now returns the current paid and free wallet scalars
without prev/cur pairs. This refreshes a client that missed the paid
receipt, without presenting another debit or restoring historical
balances after intervening wallet changes. Idle GetInst still carries
user:null. Tests cover an intervening wallet change, cold Reset replay
and byte-identical persistence on read-only acknowledgement. Native
UI lost-response recovery remains unverified.

The signed HTTP smoke now asserts the paid Retry scalars and delta
pairs, a capsule-backed second attempt, zero-wave settlement, and
paid Reset with a split debit (20 free and 10 paid). Both replay
responses carry absolute balances without wallet deltas and preserve
the complete disposable game record. The smoke passed across 285
recovered routes. The live lab save checksum matched.

### Released Android paid Retry wallet check

The released client loaded a disposable copy of the completed 2/4
Search attempt. Only the disposable wallet (5 free, 40 paid) and
repeat-period start were set for the test. One more time displayed
5/40 and the 10-Manda quote. Confirming sent one Retry and reopened
the entry (1/1). The persisted state had 0 free, 35 paid and one
retry marker. From Search, Home then Shop displayed 0 free and 35
paid. Replica logs showed no intervening Lobby Enter after Retry.
Captures are in Instrumented `local/search-paid-native/`.

This qualifies the corrected Retry receipt on the client. A native
Reset and induced lost-response replay remain separate checks. The
normal replica was restored, returned HTTP 200 for its resource
manifest, and both baseline save hashes matched.

### Released Android second entry and Reset discovery

A disposable continuation of the paid Retry used its reopened entry
without a partner (the prior helper was already used). Actual combat
lost on wave 1, and Begin and End each returned HTTP 200. The released
library showed Unfortunate Loss and returned to Collect Traces at
0/1 normal entries. One more time still opened the targeted 10-Manda
Retry popup, now with 0/1 paid availability and a disabled button,
rather than opening the separate global Reset dialog. The stored
history was two plays, one Retry, zero Reset, and no active attempt.
The 20 free / 40 paid fixture wallet remained intact and no Reset
RPC arrived. See Instrumented
`local/search-reset-native/retry-exhausted.png`.

This verifies the reopened battle, exhausted Retry counter and
zero-wave result with the released library. It leaves the UI
conditions for entering global Reset unresolved. The normal
replica resumed and both baseline save hashes matched.

### Global Reset is gated by the selected Search target

The two Reset popup constructors are reached from distinct branches
of the original FindShardConfirm click handler. Gbe5c30 and Gbe5c42
compare the selected context at popup +0x660 to the literal strings
stage and other. The stage match branches elsewhere; a nonmatching
other value exits this path. The other branch checks the time against
the Search manager's +0x54 deadline at Gbe5c86–Gbe5c94 before constructing
the global Reset popup at Gbe6c30. The other constructor at Gbe6ae0
comes from a branch that reads selected PLAY_DATA +0x68 and requires
INFO.type == 2 at Gbe6014–Gbe601e, followed by the same live-deadline
test at Gbe6058–Gbe6066.

The inspected gates match the released +15 instruction bytes. The
normal Search catalogue here uses INFO.type 1. An exhausted normal
Retry button is therefore not evidence that the client should offer
global Reset from that target. Adding a bogus type-2 row to reach
the UI would also require nonlocal target, ownership and entry
semantics. No catalogue or runtime change was made. Native Reset
still needs a verified target and navigation path.

#### The Reset `other` context comes from a different owner

FindShardConfirm::SetData saves the selected PLAY_DATA at +0x66c.
At Gbe20de it loads the full owner identity from PLAY_DATA+0x18,
then compares both words to the current PVID from CPVDataMgr+0x58
at Gbe20e6–Gbe20f4. A mismatch reaches Gbe273c and writes the literal
other into the popup string at +0x658 (Gbe2796–Gbe27be). The same
branch selects the other UI state and prepares the owner-name
field. The click handler's earlier +0x660 load is the long-string
pointer slot of that +0x658 object, with a short-string fallback.

This closes the owner predicate behind one global Reset path.
The ordinary self-owned target and an exhausted per-target Retry
do not reproduce it. The audited SetData byte ranges match +15.
Shared owner rows still need authoritative identity, deadline and
availability evidence before they can enter native lab qualification.

#### Shared target selection is wired to BT_OTHER

SceneFindShard::OnButtonClick matches the BT_OTHER ID at
Ge248ca–Ge248d4 (CRC32 ccf66df2, checked against the original
literal). This branch calls CSRFindShardStage::Other at Ge249aa
and passes its returned target directly to PopUpComfirm at Ge249b2.
Other reads the candidate's PLAY_DATA deadline at G90cb7e and
compares it with server time. The observed path skips candidates
whose deadline is earlier than that time (G90cbde–G90cbe0).
SetOtherEventExplore also references Other at Ge25aae.

Archive screenshots with a Discoverer label, such as capture 3473
and the 2018 capture indexed as 3448 in DataDump, demonstrate visible
shared targets and deadlines in an older fuel-based version. They
do not establish modern IDs, target lifetime policy, or a fixture
record for Search 017. The concrete UI path to qualify is BT_OTHER
fed by an eligible shared instance, followed by its confirmation.
The ordinary self-owned card click takes FindExploreInst instead.

### Search after an older Expedition save

Search Begin, Retry and Reset now check the Expedition record's state
before treating it as an active combat commitment. Older saves can
retain a completed battle in the active_battle slot. The previous
presence check blocked Search indefinitely on those saves. A genuinely
active expedition still blocks Search. No completed record is cleared
or migrated by Search.

The repeat regression earns capsules through Expedition, checks the
active battle refusal, then restores a disposable save with a completed
Expedition record in the legacy slot. The same guest can begin Search,
buy Retry and Reset, and run the existing cold reload checks. Build
and Search repeat, atomic persistence and battle tests passed. This
legacy save case has no Android replay.

### Repairing a mismatched Search formation

Search Begin already captured the ordered ordinary Hunter party, but
a retry could previously return the pending log against a different
live formation. The ordinary deck setter also rejected any repair
because it compared against the already mismatched live row. Begin
now checks the saved party before replaying the pending log. SetDeck
can restore that party in order, while unrelated changes remain
blocked. Once the formation matches, re-registering the same slots
retains the existing no-write behavior.

The regression changes a disposable live formation, confirms the
retry and an unrelated formation are refused without writing, restores
the captured party through SetDeck, and resumes the original log
without a new capsule debit. The repair uses the existing atomic
deck write. Android replay of this mismatched save remains open.

### Idle Search wallet boundary

The hash-pinned original client
(c4646ac3817b0008b6ea387fde9c8279fd439343ccc272acdc5883fab9d00eec)
passes the GetInst user field from CSRFindShardStage::ParseInst to
CSRPlayData::SyncUser at ELF 0x905c78–0x905c84. SyncUser checks the
JSON null discriminator at 0xb604ae–0xb604b2 and exits before any
wallet processing. This verifies why the idle reply uses user:null.
A paid acknowledgement is different because its non-null user object
must supply the current absolute balances.

The repeat regression verifies the null idle reply with nonzero
balances after both Retry and Reset. It also changes the live paid
balance after cold Reset restore and checks that acknowledgement
returns that live value without another debit or save. Native Reset
entry and lost-response behavior remain open.

### Search log width through Begin and End

In the hash-pinned original ELF, ParseBegin reads log_id and stores
both words at selected PLAY_DATA +0x10 (0x905d88–0x905de2).
RequestEnd loads both words from the same field at 0x900b40 and
converts them to text before building the log_id form entry at
0x900b44–0x900b56. The adjacent cleared_wave uses a separate
32-bit input. The original GetInst LOG parser also stores a
64-bit log_id. This distinguishes the wire log identity from the
32-bit wave count.

The encrypted smoke now exercises log 4294967311 through Begin and
End, plus Retry and Reset with later logs. The atomic state test
checks that allocation at JavaScript's safe-integer boundary refuses
before spending a capsule or changing the save. These are deliberate
disposable allocator values. A native Android high-word replay has
not been exercised.

### Search trace awards with multiple stacks

Search End now credits the lowest instance ID among unlocked stacks
of the awarded trace. The earlier implementation selected the first
saved row, so inventory ordering could change the recipient. This
local rule follows Dispatch's stack ordering and compares full IDs
without numeric rounding. The award still targets one stack and
uses the existing full-width additive receipt.

The regression puts a higher unlocked stack first and a lower locked
stack second. The middle ID receives the award, both other quantities
remain intact, and the rollback and restart checks pass. The build,
Search state and battle tests, and encrypted smoke passed. The
original service's stack selection rule remains unknown.

Search Begin now uses the same exact-ID ordering when spending a
capsule. It selects the lowest unlocked stack that can cover the
cost. The state test puts a higher eligible stack and a lower locked
stack ahead of the selected stack, then verifies the captured
full-width debit, replay, cold restore, and both untouched balances.
This is a local allocation rule. Capsule price and the recovered
Begin receipt fields are unchanged.

### Hunter upgrades during committed battles

Training and advancement now refuse targets in the captured party of an
active Search, Fight Club or Expedition attempt. Source protections
already covered those Hunters. The target guard prevents an out-of-band
upgrade from changing EXP or rank while a pending client battle still
uses the captured party. Completed Expedition records do not trigger
the guard. This is a local consistency rule.

The Search and Fight Club regressions exercise both handlers against an
active party member and verify unchanged save bytes. Existing encrypted
smoke coverage still exercises ordinary inventory and battle flows.
