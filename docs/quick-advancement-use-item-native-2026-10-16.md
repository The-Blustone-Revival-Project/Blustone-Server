# Quick advancement tickets and UseItem: bounded native evidence

Current implementation follow-up: optional `local-owned-tickets` settlement
is documented in [the owned-ticket policy](quick-advancement-local-ticket-2026-10-16.md).
Recovered protocol and preview rules are separated from its explicit LOCAL
counter-reset policy. Default remains guarded; original IAP verification and
ticket issuance are still absent. Historical blocker statements below record
the order of investigation, not a requirement for a server extra_data marker.

Read-only native investigation, 2026-10-16. Original DataDump input:
`local/inputs/extracted/lib/armeabi-v7a/libnative_core.so`, SHA256
`c4646ac3817b0008b6ea387fde9c8279fd439343ccc272acdc5883fab9d00eec`.
Published symbol index: `sources/native/symbols/native-evidence.tsv`.
Addresses use Ghidra coordinates, ELF code address plus `0x10000`.
This note records bounded Thumb inspection of the immutable original, not
an implemented server operation or a live-client validation.

## Proven activation and ticket selection

`CSRPopUpIAPQuickRankUp::OnButtonClick` starts at Gcb33c0. Its owned-item
path checks the cached ticket reference at popup offset `+0xdc` through
`GetInstItemCnt` at Gcb34c0 and checks a positive quantity at Gcb34f0.
It then calls `CSRInventory::GetItemInst` at Gcb3524. The returned item is
dereferenced at Gcb352c without a separate null guard in this branch.
An absent-ticket path must not be represented as an owned zero-ID ticket.

The same handler calls `CSRSyncGlobal::ReqUseItem` at Gcb3844:

- Gcb37ce loads the selected card from popup `+0x100`;
  Gcb37d4 loads its full 64-bit owned instance ID from card `+0x10`.
- Gcb37ca loads the copied source ticket instance ID.
- Gcb3834 selects quantity **1**; Gcb3836 places the full target-card ID
  into the request arguments before the call.

Additional calls to this same requester occur at Gcb7296 and Gcb7c7c
inside the quick-rank popup continuation region. Their existence does not
establish a wider target domain.

The genuine reference names **SU1** and **SU2** are hardcoded by this UI:

- `IsIncompletionImmediatlyAdvanced` Gcb4e24 calls `FindCard` Gaeb5b0
  at Gcb4e74 and `CSRCard::GetRank` G86ac1c at Gcb4e7a.
- Its comparison at Gcb4e80 is rank **3**. The equality branch selects
  **SU1** (literal load Gcb4e82); the other branch selects **SU2**
  (literal load Gcb4e7e, conditional selection Gcb4e8a).
- `InCompletionImmediatlyAdvancedPopup` Gcb4978 repeats that selection:
  SU2 literal Gcb4a4a, comparison against 3 at Gcb4a4c, SU1 literal
  Gcb4a50, conditional move Gcb4a58. It calls `GetItemInst` at Gcb4a64
  and dereferences the result at Gcb4a6c.

**The non-3 branch is not proof that ranks 1, 2, 4, 5, or every other
rank are eligible for SU2.** A caller can constrain the domain before
this selection. Only the rank-3 selection itself is closed here.

## Request and callback contract

`CSRSyncGlobal::ReqUseItem` Gf6ab8c takes source instance ID uint64,
target instance ID uint64, quantity uint32, and a result callback.
The request uses the normal five auth fields (`app_code`, `app_ver`,
`market`, `pvid`, `otp`), with `inst_id` at Gf6acec, `target_id` at
Gf6ad16, `qty` at Gf6ad3e, and route `/world/UseItem` at Gf6aeb8.

`ReqUseItemCB` Gf6b2f4 checks result code 1 at Gf6b312. The accepted
response reads `ret_data` at Gf6b3cc, passes that object to achievement
lobby parsing at Gf6b3e2, and handles achievement data at Gf6b3fe.
Its relevant inventory/card mutations are:

- `consumed_item_list` (Gf6b402/40a): per-row full64 `inst_id`
  (Gf6b474), uint32 `qty` (Gf6b480), then `RemoveItem` Gaec5f4
  called at Gf6b564. This is a **consumed delta**, not absolute stock.
- `card.target_inst` (Gf6b5a2/b4): target `inst_id` Gf6b5c6,
  `rank.cur` Gf6b61a/624, `rank_up_cnt.cur` Gf6b69a/6a4, and
  `exp.cur` Gf6b6ee/6f8, then `SetCardRank` Gae9c78 at Gf6b76c.

The callback accepts server-supplied resulting rank and EXP; this does
not determine what the original server awarded. No AP/BP, gold, or
Veteran EXP setter was identified in this bounded callback call list.
It therefore does not establish owned consumption of the revival's
virtual `local_ap`, `local_bp`, or `local_rupee_pack` shop references.
GC6 gifting has a separate `/world/UseVIPTicket` contract.

See [the shared UseItem and inventory-sync contract](world-use-item-and-inventory-sync-native-2026-10-16.md)
for the distinction from absolute RefreshInven receipts.

## Pending-state gate and unresolved transition

`IsAvailableCondition` Gcb43e0 reads the local marker key with the
original spelling **`immediatly_rankup`** (literal references Gcb4400
and Gcb448c), through `GetMarker` Gb72798. It parses a pending instance
ID, calls `RemoveMarker` Gb726c0 with that key at Gcb449e, and searches the owned-card
map for the pending ID. Thus availability includes a pending cached
state, not merely a rank comparison against every owned hunter.

`SetData(uint64)` Gcb3fac finds the selected card at Gcb4092, gets its
rank at Gcb4098, and compares against rank 4 at Gcb409e. The nearby
`PACKPOP_02` / `PACKPOP_04` selection is popup presentation evidence;
it is not proof of the awarded rank or level. Another overload,
`SetData(int,uint64)` Gcb5330, is called by the continuation at
Gcb7afc. Its integer argument has not been closed as an award value.

The following remain **unresolved** and block enabling a successful
SU1/SU2 settlement from this note alone:

- Exact target rank domain, maximum-level requirement, and other
  eligibility conditions before the popup/cached-state path.
- Whether the award is exactly rank +1, the resulting level/EXP
  (level 1 versus maximum), and rank-up-count semantics.
- The producer and complete lifecycle of `immediatly_rankup`, including
  whether the original operation requires an account/package entitlement.
- Original ticket metadata, acquisition/issuance, and any purchase law.

No original ticket amount, entitlement, generic item-use effect,
currency debit, or grant is inferred. There is no UseItem implementation
change in this checkpoint. The separate historical advancement gold
display projection does not close these ticket transition rules.

## Follow-up: original-rank gate and next-rank level-1 preview

Further bounded original-native inspection closes two of the earlier
questions, with an important separation between an automatic-popup gate
and the server's settlement authority.

`IsAvailableCondition` Gcb43e0 admits its pending owned card only when:

- Gcb45d8 loads card `+0x24` (the rank field; `CSRCard::GetRank`
  G86ac1c is exactly a load from this offset). Gcb45e0 subtracts 3,
  Gcb45e2 compares with 1, and the unsigned-higher branch Gcb45e4
  rejects. This gate therefore accepts **only current ranks 3 and 4**.
- Gcb45ea gets `CSRCardInfoContainer`, Gcb45f4 calls its
  `GetCardData(ref_id)`, and Gcb45f8 calls `CSRCardInfo::GetMinRank`
  G87b302. Gcb45fe compares that result with the saved current rank;
  Gcb4600 rejects inequality. Thus the card must match the reference
  rank returned by this getter; the getter's exact first-row behavior
  and revival-reference incompatibility are described below.
- The following owned-card traversal excludes the pending card by its
  full64 ID at Gcb4686..4694. For another card with the same exact
  reference string, a greater rank excludes the candidate
  (Gcb4720..4728); equal rank with nonzero card `+0x28`
  (`rank_up_cnt`) also excludes it (Gcb476e..477c). Matches are
  collected and a nonempty collection makes the return ID zero at
  Gcb487c..488e. These are additional account-roster conditions.

There is **no maximum-level comparison in this exact gate**. The
`GetMinRank` call is a rank/reference test, not a level/MAX test. This
does not prove that every other activation path has identical gates,
nor that the original backend accepted any level.

The popup's preview is now positively closed:

- In `SetData(int,uint64)` Gcb5330, `CSRCardAnalyzer::Load` is called
  at Gcb5a00 for the selected full64 card ID.
- Gcb5a06 reads its rank; Gcb5a0a adds **1**; Gcb5a0e calls
  `CSRCardAnalyzer::SetRank` G86e7d4.
- Gcb5a14 sets argument 1 and Gcb5a16 calls
  `CSRCardAnalyzer::SetLV` G86df3c. Gcb5a26 gets that analyzer's
  detached instance, and Gcb5a32 initializes the after-preview card
  from it. Gcb5b70 computes the displayed after-power from the analyzer.
- Analyzer SetLV copies the card and calls `CSRCard::SetLV`
  G869cec at G86df8a. That setter records level at `+0x678` and
  derives EXP/min/max boundaries from the published `CSRUserLV`
  functions (`GetCardMinExp` G10a0da0 and `GetCardMaxExp`
  G10a0d0c), at G869cfc..9d1c. The supported statement is
  **next rank, level 1 according to the supplied level reference**;
  it does not independently prove a universal literal EXP value of 0.

The preview does not establish resetting the credited-material counter:
Analyzer SetRank reads the old card `+0x28` at G86e820 and passes it
to `CSRCard::SetRank` at G86e826. The actual UseItem response separately
supplies `rank_up_cnt.cur`. No original backend counter-reset rule is
recovered by treating this preview as an authoritative receipt.

### Caller and timing boundary

The direct opener at Gdc7280 creates/initializes this popup and calls
`SetData(uint64)` at Gdc72a8 with the closure's full64 card ID from
`+8`. Another opener at Ge3df56 calls `IsAvailableCondition`; its
nonzero return is the ID passed to `SetData(uint64)` at Ge3df78.
The one-argument setter queues a task at Gcb4272; the continuation
calls the two-argument setter at Gcb7afc. It is not a second rank award.

A neighboring bounded predicate Gdc70f0 finds the owned instance at
Gdc712e, obtains server time at Gdc7194, and calls
`CSRCard::GetJustRankUpRemainedT` G867a3c at Gdc719c. That getter
checks the numeric reference identifier at G867a58 against 900,
returns 0 for identifiers at least 900, and otherwise returns the
positive remainder of card `+0x18 + 3600 - supplied_time`
(G867a5e..7a68). The complete binding of this predicate to the
direct opener and the exact server origin/meaning of card `+0x18`
remain unclosed here. Do not convert this into an invented acquisition
timer or entitlement in persistent server state.

The decisive remaining blockers are the original pending-state producer,
all activation-path eligibility/timing requirements, and actual backend
settlement values (especially `rank_up_cnt.cur` and entitlement). The
rank3/rank4 minimum-rank gate and rank+1/level1 preview are concrete
progress, but do not authorize a general SU2 non-3 fallback or successful
UseItem implementation in this checkpoint.

### GetMinRank is the first published stat row, not a separate birth grade

`CSRCardInfo::GetMinRank` G87b302 does not search a base-info birth-rank
field and does not compute a numeric minimum over all rows:

- G87b306 loads the stat vector begin/end from CardInfo `+0xa0/+0xa4`.
- G87b30a..314 returns 0 for an empty vector/null first entry.
- G87b30e loads the first pointed entry; G87b32e reads that entry's
  first uint32 word and returns it (the no-control-block branch reads
  the same word at G87b34c).
- `sources/native/hunters/ghidra-card-stat-level-detail.txt`,
  `CSRCardInfo::GetStat` G87acc8, lines 26 onward, independently shows
  this same `+0xa0/+0xa4` vector being searched for rank and awake
  step as entry words 0 and 1.

Therefore the native name "MinRank" relies on the supplied reference
ordering. It returns the **first stat row's rank**. The revival's
ordinary rank-1-through-5 stat rows make this result 1, even where its
separate server-side recruitment birth-rank map says 3 or 4. Such a
reference cannot pass the automatic-popup rank3/rank4 equality gate.
The separate birth-rank map is not a native field read by this getter.

Changing reference row availability/order would affect existing owned
cards and other native consumers. This note does not propose trimming
rank1/rank2 references or changing earned hunters to activate the popup.
Reference compatibility must be solved explicitly before claiming this
native quick-advancement flow is usable with the current ordinary refs.

## Follow-up: the one-hour field is parsed regdate in seconds

The field identity and unit in the timer above are now positively closed.
`CSRCard::parse` G8680a4 loads literal **`regdate`** at G8681ac,
forms the key address at G8681b4, and indexes the card JSON at G8681b6.
Its numeric branch loads the value's low word at G8681ce. Its
floating/string-number conversion uses `VCVT.U32.F64` at G8681f6;
the default path supplies 0. At G868200 it stores the resulting low
uint32 together with the zero register r6 as a doubleword at **card
`+0x18`**. This field is not a full-width uint64 timestamp just because
its native storage occupies eight bytes. Canonical server wire values
should be integral numeric uint32 timestamps.

`GetJustRankUpRemainedT` G867a3c then reads exactly that field's low word
at G867a5e. G867a60 adds `0xe10` (**3600**), G867a64 subtracts the
supplied server time, and G867a66/68 returns the difference only under
the signed **GT** condition; otherwise the prior result 0 is returned.
Arithmetic is native low32 arithmetic, followed by a signed-positive
test. The earlier numeric-reference guard at G867a58/5c still applies.
Do not describe this as unbounded JavaScript timestamp arithmetic.

Seconds are established independently by the clock owner:

- `CGMTime::GetCurServerTime` G797628 calls `RMGetTickCount`
  G10ff8e8 at G79762e, divides the returned 64-bit quantity by **1000**
  at G797632..638, and applies its stored server-time offset at
  G79763c..642.
- `RMGetTickCount` calls imported `clock_gettime` G62225c with
  clock ID **0** at G10ff8fa..8fc. G10ff914..926 converts the
  realtime seconds/nanoseconds pair into milliseconds. Thus the
  divided clock represents realtime epoch seconds before server offset.
- `CGMTime::SetTime` G79794c also samples this clock divided by 1000
  at G79795c..966, stores that baseline at `+8`, and stores supplied
  server seconds at `+0x14` via G797974..976. The current-server getter
  returns supplied server time plus elapsed seconds.
- The bounded popup-region predicate passes `GetCurServerTime`'s
  result directly to `GetJustRankUpRemainedT` at Gdc7194..719c.

Consequently a revival factory that always emits `regdate:0` for a
newly earned ordinary hunter cannot expose a positive present-day
hour remainder through this getter. Timestamping an actually new
earned hunter with current server seconds would repair that missing
input. It must not rewrite old owned hunters, imply an original grant
date for migrated records, or turn transient Arena/Search templates
into newly earned ownership. The complete UI predicate binding and
original package/entitlement settlement remain separate unresolved
boundaries; a nonzero timer is not proof of backend purchase admission.

## Follow-up: local gacha marker and persistent purchase recovery are distinct

The pending marker's producer is now closed. It is not a required
`account.extra_data.immediatly_rankup` response field:

- `CSRLotteryX10Card::SetCharData(uint64)` Gb03f18 constructs the
  result-card display. Its displayed-rank check is `>=3` at
  Gb03f7e/80. It then calls `CSRPlayData::SetMarker64` Gb72280
  at Gb03fae with marker **`immediatly_rankup`**, subkey **`inst_id`**,
  and the full64 card ID loaded at Gb03fa0.
- `CSRPopUpGachaResult::SetCardData` Gcdfaa8 reads the same marker
  through `GetMarker` at Gce02ac. If present, it resolves the stored
  candidate through `FindCard` at Gce0336. When both cards resolve,
  Gce0370/378 reads their ranks and Gce039e/3a0 skips replacement
  when the existing candidate is greater. Otherwise it stores the
  displayed card's full64 ID through `SetMarker64` at Gce03ce.
  This comparison must not be promoted to a new backend award rule.
- `SetMarker64` builds a JSON object with the requested subkey and
  a uint64 value, then delegates to `SetMarker` Gb67bbc at
  Gb722e4. The latter indexes/updates **PlayData `+0x330`**
  (Gb67bca and Gb67be0), without a network request in this setter.
  `GetMarker`, `RemoveMarker`, and `ClearMarkerAll` use that same
  JSON owner. The published constructor export
  `sources/native/campaign/ghidra-campaign-marker-play-owner.txt`
  lines 222/223 initializes its `+0x338` payload and `+0x330` type
  to zero/null.
- `IsAvailableCondition` reads and **removes** this local marker at
  Gcb4412/Gcb449e, before testing the pending owned card. Its
  rank/reference/roster tests still decide whether it returns the ID.

Thus the normal native gacha result UI can generate the candidate from
the actual acquired card DTO. Injecting a server marker or extra-data
field is unnecessary for these positively identified producers. This
does not claim that no other generic native marker API can ever be
fed by server content; the claim is about this exact key's closed path.

There is a **second, persistent local record** for an already purchased
quick advancement that still needs consuming:

- `CSRUserDB::PutImmediatlyAdvencedCard(uint64)` G109c464 creates
  a per-user local DB key ending **`/IMMEDIATLY_ADVENCED_CARD`**
  (literal G109c484). It converts the supplied uint64 to a decimal
  string at G109c496 and writes via the local DB at G109c4a2.
  The corresponding getter G109c50c and remover G109c790 use
  the same key (literal loads G109c528 and G109c7b2).
- The success continuation queued by `PurchasePackageCB` Gcb3a58
  begins at Gcb6c24. Its result comparison Gcb6c42/44 accepts 1;
  it loads the selected card's full64 ID at Gcb6c4e/52 and writes
  this persistent recovery record at Gcb6c56.
- The continuation reads purchase-result **`item`** at Gcb6c62,
  iterates rows with **`inst_id`**, **`ref_id`**, **`added`**
  (literal loads Gcb6ce4/f0/f6), and calls `CSRInventory::AddItem`
  at Gcb6df2. These are purchase stock additions, not the later
  UseItem consumed deltas.
- It checks the popup-selected SU reference's owned quantity through
  `GetInstItemCnt` at Gcb7034, refuses the automatic continuation
  when zero at Gcb7058/5a, obtains the owned instance at Gcb7084,
  and invokes `ReqUseItem` at Gcb7296. Quantity is explicitly 1
  at Gcb7286; source and target IDs are supplied separately.
- Recovery methods `IsIncompletionImmediatlyAdvanced` Gcb4e24
  and `InCompletionImmediatlyAdvancedPopup` Gcb4978 start from
  the persistent UserDB getter at Gcb4e40/Gcb4998. The former
  checks the selected SU reference's current quantity at Gcb4f82
  and resolves the saved target card again at Gcb5136. This is
  evidence of recovery of an owned purchased ticket, not issuance
  of a ticket when no stock exists.
- Successful UseItem continuations remove the persistent record only
  after result 1: Gcb64f4..650c, Gcb7554..7566,
  Gcb7d78..7d94, and Gdc53bc..53d4. Non-success branches do
  not take these demonstrated removals.

The persistent getter's callers in the recovery methods pass its
returned low word as the target ID and explicitly zero the high word
(Gcb4e6e/70 and Gcb5132/34). The purchase-record setter accepts
uint64, but full-width recovery must not be assumed from that signature
alone. Current revival owned-card IDs fit the safe lower subset; this
note does not authorize changing or renumbering storage identities.

The two local owners explain normal-popup selection versus interrupted
purchase recovery without inventing a server entitlement journal.
Original purchase verification, ticket issuance/product economics,
complete alternative activation gates, and authoritative UseItem
`rank_up_cnt.cur` settlement remain outside the closed contract.

### Village entry for interrupted advancement

In the original ARM library, CSRPopUpVillage::OnInit calls
IsIncompletionImmediatlyAdvanced at Gd9f8e8 and opens
InCompletionImmediatlyAdvancedPopup at Gd9f8f0 only when the predicate
returns 1. This establishes Village initialization as a direct route
into the persistent owned-ticket recovery popup. Direct predicate
calls also occur in Level Up, Rank Up, Lottery Card Sell, Transcendence
and group Rank Up selection initialization. The bounded direct-call
scan found the popup opener itself only at the Village site.

The UserDB writer constructs the key from its string at this+0x20 and
the /IMMEDIATLY_ADVENCED_CARD suffix at G109c48c. The getter uses the
same string and suffix at G109c530. The suffix alone is therefore
insufficient to seed a disposable recovery fixture. The native
user-prefix producer and an Android recovery run remain unverified.
The existing server settlement and issuance policy were unchanged.

### Recovery UserDB key prefix

CSRUserDB::SetPVID (G109853c) formats the full unsigned PVID with
to_string(uint64) at G1098558. It reads CPVDataMgr +0xb8 at G1098560,
formats that field with to_string(int) at G1098568, then appends
its bytes directly at G1098580. The combined string is assigned
to UserDB +0x20 at G109859e. CPVDataMgr::UpdateSelectedServer
(G7e0f98) writes the selected server to the same +0xb8 field.

The resulting recovery key is decimal PVID followed immediately
by decimal selected server and then /IMMEDIATLY_ADVENCED_CARD.
There is no intervening delimiter between the two numbers. The
value is the selected owned Hunter's decimal instance ID. This
derives the key from the original setter and recovery accessors.
The record has yet to be staged and exercised on a disposable
Android guest.

### Disposable recovery fixture prepared

A private offline copy of the lab guest's UserDB contains records
under the predicted player-and-server prefix. The copy now has
one recovery marker pointing to an authored owned rank-four
Windblade. Reopening the copy read the marker back exactly and
all other logical records matched. The paired server replay copy
contains one authored SU2 and loads with owned-ticket mode and
the original replay's fishing policies, without rewriting the save.

The live UserDB archive matched a fresh read byte for byte after
preparation. Both baseline server saves matched. The fixture is
private and has not been loaded into Android. The native Village
prompt, consumption and removal of the recovery marker are still
unverified.

### Android profile boot and recovery fixture format

The disposable Android run booted the 282-pack profile and requested
PK_NEW and PK_RENEW with successful HTTP 206 replies. Village opened,
but the recovery prompt did not appear with either of the two offline
marker variants. No UseItem request was received. The marker, rank-four
Windblade and one SU2 remained present in the replay state.

The native writer at G109c4a2 calls the three-string CGMLevelDB::Put
overload with the same full key as both key and member. Libnative_core's
recovered implementation adds regist_time, then passes the resulting
JSON through the encrypted string writer. A raw LevelDB Put of either
decimal text or plaintext JSON therefore does not reproduce the native
storage envelope. Native-writer staging or a verified encoding is
still needed before drawing conclusions about Village admission.

The normal UserDB was restored and matched its archive byte for byte.
The original and normal lab server save hashes matched, and the
restored 280-pack manifest returned HTTP 200. The emulator fetched
the disposable profile's resource cache during the run. Native
popup rendering, ticket consumption and marker removal remain open.

### Android retry with encoded UserDB record

The private fixture used the recovered RmEncryptedDbWrites
word-based storage format. Its independent staging utility decoded
an existing native DECK record and re-encoded its complete bytes
exactly, then wrote the recovery JSON with zero alignment padding.
The copied database reopened and decoded the new marker. Other
logical records matched.

Android booted the disposable 282-pack replica again. The Village
recovery prompt still did not appear and no UseItem request arrived.
The encrypted record survived byte for byte, with the staged Hunter
still rank four and the SU2 stock still one. The encoding round trip
does not establish that the runtime getter loaded or admitted this
particular record. Runtime getter, target and stock visibility
remain to be checked on the isolated client.

The normal UserDB matched its original archive after restoration.
The normal replica returned HTTP 200 and both baseline server save
checksums matched.

### Recovery admission diagnostics from the installed Android library

A read-only comparison used the extracted original from DataDump and the
ARM library installed in the Linux lab (SHA256
`759481add6592a6e46a692d37e263cef791151a4897a8f98d9eff5ba3f0b6a34`).
The writer, getter, remover, Village OnInit, recovery predicate, recovery
popup and encrypted Put/Get ranges matched byte for byte. The inspected
JSON Put/Get range differed only at G794cfe, the known empty-value
assertion argument. The staged recovery value is nonempty. This rules
out a changed implementation in those ranges as the explanation for
the previous lab result.

The getter resolves the decoded target in the current native card map
at G109c646 before returning it. For an absent target it calls
RemoveImmediatlyAdvencedCard at G109c6c2 and advances to the next value.
This remover looks for the target's decimal string as an object key at
G109c81a. It then submits the resulting JSON to Put at G109c88a. The
writer's fresh record stores the target as the **value** of a different
key, so the marker's survival cannot establish that the getter found
the card or that the getter was never called.

After a nonzero getter result, the Village predicate selects SU1 for
native card rank three and SU2 otherwise. It checks owned quantity at
Gcb4f82 and retrieves the owned item at Gcb4fcc. The code emits the
level-2 native log `IsIncompletionImmediatlyAdvanced` with
`immediately_rank_up %s` and the decimal target ID at Gcb50e4. This
happens after the ticket gates and before the last target lookup at
Gcb5136. A matching line from the sandbox retry would therefore be
evidence that the native getter returned the intended target and that
native inventory admitted the chosen ticket. It would leave popup
admission and settlement to be checked separately.

An isolated retry should capture this diagnostic from launch and re-enter
Village after native card and inventory hydration, or exercise another
verified predicate caller after hydration. The previous encrypted run
only establishes the initial Village result. Its still-present marker
and authoritative server card and ticket rows do not establish native
visibility at that point in scene initialization.

### Hydrated Village re-entry on the disposable Android guest

The isolated 282-pack replica served the authored rank-four Windblade
and one SU2 fixture again. A cold launch reached Village after the
replica received both GetCardInven and GetItemInven. Returning to
Village through the Home button from Goals and Build Team produced
no recovery popup. Build Team displayed a level-one Hunter in the
roster. The ordinary Items tab displayed No Goods Owned. That tab
has its own presentation rules, so this observation does not establish
the result of the recovery predicate's native SU2 stock lookup.

The retained Android log window contained no recovery diagnostic.
The replica recorded no UseItem and still held Windblade at rank four
and SU2 at quantity one at shutdown. The diagnostic log level and
predicate invocation on the Home path were not confirmed in this run.
The next discriminating test is a verified Rank Up selector entry
with diagnostic logging confirmed. Inventory visibility can then be
tested independently of Village re-entry.

The app was stopped and the normal native files restored. USER.db
matched its prior archive, the standard 280-pack manifest returned
HTTP 200, and both the normal replica and original save checksums
matched their baselines.

### Owned ticket lookup is independent of item presentation

Compared the original and installed ARM code for ParseUserItemInven,
SetItem, GetInstItemCnt and GetItemInst by reference. All four ranges
matched byte for byte. The inventory parser upserts the ordinary owned
row by numeric instance ID. Neither SU reference takes a special
currency branch in GetInstItemCnt. Both use the ordinary map scan at
Gaeceb2 through Gaecf46, matching the complete reference string and
returning the first matching stack's quantity. GetItemInst at Gaec894
scans the same map by exact reference. These two recovery reads do not
consult item-reference metadata, use type or sale price. The empty
Items tab on the isolated guest is therefore insufficient evidence for
changing the ticket's reference metadata.

The compiled expanded-profile regression now checks the initial signed
GetCardInven and GetItemInven responses before exercising UseItem. It
checks the exact rank-four Windblade identity and a single SU2 at
quantity one with an unquoted full-width uint64 instance ID. This
qualifies delivery from the replica. Native recovery predicate entry
and the in-memory contents of the Android client's two maps still need
direct observation.

### Verified Group Advancement entry for a recovery probe

The original Hunter List has a direct route to the recovery predicate.
CSRTableCardList::OnButtonClick resolves `BT_GROUP` at Gfd59a0 and
matches the clicked control at Gfd59aa..b4. The matched branch passes
scene type 0x65 to PushSceneFadeOutIn at Gfd59c6. The ApplyScene jump
table at Gea6744, indexed by 0x65, branches to Gea7668 and constructs
CSRPopUpGroupRankUpSel at Gea7672. Its OnInit loads
`SR_ENHANCE/GROUP_EN_01` at Gc5d742 and calls the recovery predicate
unconditionally at Gc5d746. DataDump's archived Hunter List captures
(batch-11 TSV image 540 and batch-18 TSV image 861) independently
record the English **Group Advancement** button on that screen.

This gives a concrete diagnostic route through Hunter List and Group
Advancement. It is separate from the prior Build Team screen. The
selector uses the predicate result to schedule a callback, while the
bounded direct-call scan places the recovery popup opener at Village
OnInit. The diagnostic should therefore be collected upon selector
entry without submitting any group advancement request. This route was
verified in the original code and archival UI evidence. Live selector
entry and recovery settlement remain pending.

### Group Advancement selector exercised on Android

On the disposable guest, the Village bottom arrow opened the lower
Village map. Gym dialogue, followed by “Westfield, I'd like to get
stronger!”, opened Hunter List. Tapping Group Advancement rendered
the native selector with its two choices, one-star to two-star and
two-star to three-star. This screen exercises the predicate at Gc5d746.
Neither advancement option was submitted.

The bridge verified native log level 2 for the running process. Its
Android logcat contained no recovery diagnostic. Returning to Hunter
List and opening the authored target showed Windblade by name at
Lv. 1/30 with four stars. This confirms native presentation of the
target from the fixture, independently of the UserDB getter. The server
saw GetCardInven and GetItemInven, and no UseItem or RankUpBundle.
Windblade remained rank four and SU2 quantity one at shutdown.
This run leaves the getter result, exact native ticket-map entry and
delivery of the recovery log to logcat unresolved.

The normal app data was restored with the app stopped. Native USER.db
matched its baseline archive, both server saves matched their recorded
checksums, and the normal resource manifest returned HTTP 200.

### Recovery retry with Android INFO logging enabled

RMTrace G10c3ba8 checks the native level at G10c3c04 before calling
G1100fe8. The Android adapter emits priority 4 (INFO) with tag RANN.
The bridge's fast path independently sets log.tag.RANN to W. A native
level of 2 alone therefore did not qualify logcat as an observation
channel during the earlier Group Advancement probe.

Replayed the same private encrypted fixture on the disposable guest.
After the bridge verified level 2 for the new process, temporarily
set log.tag.RANN to I and entered Gym, Hunter List, then Group
Advancement. The selector visibly opened. The process log buffer
contained 25,811 RANN INFO lines at the first check and no recovery
diagnostic. The replica recorded the card and item inventory reads
without UseItem or RankUpBundle. This distinguishes the result from
global INFO suppression. The predicate can still exit before its
diagnostic at the UserDB getter or either owned-ticket check.

Restored log.tag.RANN to W, stopped the disposable app and replica,
restored the native files and restarted the normal replica. The
normal USER.db matched its archive, both baseline server saves
matched their checksums and the standard manifest returned 200.

### Native-written control from the same disposable run

Compared copies of the actual injected UserDB and the UserDB collected
after the INFO-enabled selector run. The client added
`SCROLL_POS_SAVE175` under the same guest-and-server prefix as the
recovery marker. Decimal 175 is the Hunter List scene (0xAF).
The original PutScrollPosSave builds its key from UserDB +0x20 at
G1098c44 and calls the same three-string Put at G1098cc8 as the recovery
writer. The new record decoded with the staging cipher to an object
with `regist_time` and `scroll_pos`, and encoding the full decrypted
bytes reproduced the ciphertext. The recovery marker itself remained
byte-identical between the two archives and decoded to the authored
Windblade ID.

This is positive evidence of the active UserDB namespace and the
cipher on a freshly written record from the same client and run.
The scroll and recovery writers supply different member names to
the generic writer. Both recovery accessor literal loads resolve to
the same suffix at G1d940b5. For a string JSON value, the recovery
getter routes through the strtod import at G109c608 and converts the
result to uint32 at G109c61a. The fixture's decimal ID fits this
range exactly. The offline comparison leaves runtime marker lookup
and native SU2 visibility open.

### Owned inventory observation anchors

The existing Instrumented `--item-references` observer reads the
reference catalogue singleton, so it cannot distinguish either owned
SU2 gate. The original recovery path instead obtains CSRDataMgr at
G8b3390, resolves active PlayData through G8b26c4
(`[[DataMgr + 0xa858] + 8]`), then loads the inventory shared pointer
at PlayData +0x11c. The singleton weak-pair loader G8b33f4 uses the
relative relocation at ELF 0x21ac5f0 with addend 0x21d034c. The
separate UserDB path uses DataMgr +0xa838 at G8b26dc.

SetItem, the inventory constructor and the quantity getter independently
agree on the owned-item tree at inventory +0x64/+0x68/+0x6c
(minimum/root/count). The instance key is the unsigned 64-bit value at
node +0x10, quantity is at +0x18 and the reference string is at +0x30.
GetInstItemCnt starts from the minimum and walks in tree order until
the first exact reference match. GetItemInst returns the record at
node +0x18 on a match and its default record at inventory +8 on a miss.
A targeted snapshot of this tree can test SU2 visibility without calling a
native getter or touching the guest's state. A snapshot should verify
the active owner chain and tree invariants before interpreting absence,
and recheck them after capture. These offsets were audited against the
original ELF. A live owned-item snapshot has not been taken.

### Live owned SU2 and UserDB prefix verified

A private read-only snapshot of the disposable client followed the
active DataMgr to PlayData and the owned-item tree. It verified the
DataMgr primary vtable and live ownership, then checked tree count,
parent links, unique unsigned instance ordering, matching embedded
instance IDs and the minimum node. The captured headers, nodes,
external strings and owners were read again before reporting. The
hydrated tree had nine items and one SU2, instance 9, quantity 1.
A second snapshot with the Group Advancement selector visible
returned the same result. The active UserDB +0x20 prefix matched the
marker fixture directly in memory. The comparison sentinel used by
the predicate was an empty string, distinct from SU2.

The selector run had 24,479 RANN INFO entries and zero recovery
diagnostics. Native card presentation from the preceding probe,
positive SU2 stock and a correct active prefix now favor a problem
before ticket admission, such as marker lookup, parse or target
resolution inside the getter. The snapshots did not sample registers
at predicate entry and do not establish which branch returned.
No advancement option was submitted. The private collector and
summaries are in the disposable fixture directory.

Restored normal native data and RANN warning verbosity. USER.db
matched its baseline archive, both baseline server saves matched,
and the 280-pack manifest returned HTTP 200.

### Original ARM decryptor checked against both records

Ran original RMDecryptData2 at ELF 0x10c2f64 in an offline ARM
emulator. The harness mapped the original ELF segments, supplied the
stack canary and handled the imported strlen and memcpy calls. The
native key derivation and decrypt instructions executed through normal
return. For both the archived recovery marker and the same run's
native-written scroll record, every output byte matched the independent
staging decoder. The marker's 72-byte plaintext fills an exact word
boundary and decodes to the intended Windblade instance.

This checks the native crypto operation on the actual fixture bytes.
Android database lookup, the JSON parser and the recovery getter's card
map lookup were outside this emulation. No Android process or save was
changed. The private harness and inputs are in the disposable fixture
directory.

### Original getter branch controls

The private offline ARM harness also executed the original
GetImmediatlyAdvencedCard function (ELF 0x108c50c). Controlled inputs
stood in for key construction, the database/JSON member read, strtod,
the native card-map service and object cleanup. The original getter's
iteration, numeric conversion and branch instructions ran directly.
Four controls returned the expected results:

- Database miss returns zero before selecting a JSON member.
- A null member returns zero without attempting a card lookup.
- The fixture's decimal string reaches card lookup with the exact
  Windblade ID in the low word and zero in the high word. A supplied
  matching card makes the getter return that ID.
- The same decimal string with an absent card calls the native remover
  with that ID, then returns zero.

These controls confirm the original getter can carry the fixture ID
through its conversion and return path. In particular, observing the
remover would distinguish a parsed ID with an absent target from
a database miss or null member. The controlled harness does not
establish which branch the Android client took. No lab run or
server-state mutation was needed for these checks.

### Exact owned target verified in the Android card map

Replayed the private encrypted fixture and took a read-only snapshot
of the native inventory card hash map. The initial cold launch
terminated with an unmapped-null SIGSEGV before the snapshot. A second
launch on the same isolated fixture hydrated the inventory and reached
Village. The snapshot read the active buckets at inventory +0x70/+0x74
and followed the original lookup's hash and bucket chain for the
exact saved Windblade instance. The matching node had a live shared
owner and the card's native rank field at +0x24 was four.

Repeated the snapshot with Group Advancement visible. The exact
card was again reachable, SU2 instance 9 was present at quantity one,
and the active UserDB prefix matched the marker. The process log had
26,348 RANN INFO lines and zero recovery matches. This rules out an
absent hydrated target or absent hydrated ticket in the observed
snapshot. Runtime database lookup and JSON member extraction remain
open, along with any timing difference during the predicate itself.

Stopped the isolated app, restored native files and reset RANN to W.
The normal UserDB matched its baseline archive, both server saves
matched their checksums, and the standard manifest returned HTTP 200.

### Active LevelDB handle matches the staged store

On a fresh disposable boot, a read-only snapshot followed the
active CSRDataMgr to UserDB and its database pointer at UserDB +0xc.
The live object's primary vtable matched leveldb::DBImpl, and the
virtual Get slot at vtable +0x14 pointed to the original
leveldb::DBImpl::Get (ELF Thumb entry 0x1b62b39). DBImpl's constructor
copies the database name to +0x50. That field identified
`files/local/USER.db/`, and the app held the same store's lock,
manifest, log and table descriptors. The snapshot rechecked the owner
chain, database pointer, vtable and name after the read.

The copied UserDB archive taken after shutdown still contained the
exact encrypted recovery marker. Taken together, the active handle and
archive exclude a different UserDB directory as the explanation for
this replay. They do not expose the Get status for the marker or the
parsed JSON member. No additional advancement action was sent.
The normal app data and replica were restored and both baseline server
save hashes and the normal manifest were verified.

### Native JSON parse-error observation

CGMLevelDB::Get calls the JSON reader at G794eb4 only after the
encrypted value read succeeds. Its string adapter passes the exact
byte range into the parser at G71f31a and requests strict parsing at
G71f326. The exception handler formats
`GetJson(%s) Parse Error: (%s)` at G794f76 and emits it at native
level 2 at G794fbe. The first substitution is the database key.
A failed lookup can return before this diagnostic.

Replayed the private fixture and enabled RANN INFO during the
loading screen after the bridge reported native level 2. Opened
Group Advancement without submitting either option. The app's
log buffer contained 25,723 INFO entries, zero GetJson parse-error
entries and zero recovery entries. This specifically checks the
known parse-exception channel. It does not prove that the marker
was fetched or parsed. A malformed encrypted marker in a separate
disposable copy would provide a positive control for that channel.

Stopped the app and restored the original RANN setting, native files
and normal replica. The normal manifest returned 200 and both
baseline save hashes matched.

### Positive control for reading and parsing the recovery key

A separate copy of the disposable UserDB replaced only the recovery
value with an encrypted eight-byte incomplete JSON object. Reopening
the copy verified the malformed plaintext and equality of every
other logical key/value pair. The paired server fixture kept the
same Hunter and ticket as the valid-marker run.

With the native level at 2 and RANN INFO enabled before Village
finished loading, the client emitted one GetJson parse error naming
the recovery key. The error was already present before entering
Gym. Group Advancement then opened normally. Its final process log
contained 24,828 RANN INFO lines, one recovery-key parse error and
zero recovery diagnostics. There was no second observed parse error
on selector entry. That count does not by itself establish whether
the selector performed a separate database read.

This is positive evidence that the Android path can find the staged
key and deliver its decrypted bytes to the JSON parser. The previous
valid-marker run produced zero parse errors under the same logging
settings. The valid marker's member extraction and return during
Village initialization remain unobserved. Neither advancement
option was submitted. RANN W, the normal app data and replica were
restored. The normal UserDB matched its baseline archive, both
server save checksums matched, and the normal manifest returned 200.

### Native recovery and settlement with a numeric fixture marker

A disposable UserDB copy changed only the recovery value's target
from a decimal string to a JSON integer. The record kept the same
key and timestamp with trailing JSON whitespace to reach the same
word-aligned byte length. The copy reopened with all other logical
records unchanged. The original writer remains known to emit a
decimal string, so the integer is a fixture choice.

On startup the native recovery diagnostic appeared and Village
rendered the interrupted-advancement confirmation. Tapping Okay
produced one signed POST to /world/UseItem (HTTP 200). Windblade's
native advancement animation and “Advancement successful” screen
rendered. The disposable replica recorded Windblade at rank five
and SU2 at quantity zero. No IAP purchase or ticket issuance was
exercised.

The captured UserDB still contained the recovery member and its same
numeric target after success. Its encrypted bytes changed, consistent
with a rewrite that retains the target member. This replay therefore
qualifies confirmation and settlement with the fixture integer while
persistent marker cleanup and the original decimal-string recovery
producer/consumer discrepancy remain open. Native cold re-entry
after settlement was not exercised in this run.

The normal native data and warning-level logging were restored with
the app stopped. Both baseline server save checksums and the normal
UserDB archive matched, and the standard manifest returned HTTP 200.

### Cold re-entry after the numeric-marker settlement

Cold-started the disposable Android client with the actual post-success
native data and the settled server save. The recovery marker was still
present at startup. Village opened without the confirmation. Windblade's
Gym profile displayed the promoted state at level one and strength
11,520. The native owned-item tree held the same SU2 instance with
quantity zero. Returning Home from the profile also showed Village
without the recovery prompt.

The replica saw one GetCardInven and one GetItemInven and zero UseItem
requests. Its Windblade remained rank five and SU2 quantity zero.
The process log had 30,098 RANN INFO entries and no recovery diagnostic.
The post-restart UserDB marker matched the post-settlement marker
byte for byte. Thus the retained numeric marker did not reopen or
repeat the recovery in this settled, zero-stock fixture. Marker
cleanup and original decimal-string recovery remain unresolved.

Restored the normal replica, native data and RANN W. Normal USER.db
and both baseline server saves matched their archived checksums and
the standard manifest returned HTTP 200.

### Native floating-point control for the recovery discrepancy

Used a separate disposable copy with the exact same target ID
written as an unquoted JSON floating-point token ending in .0.
The aligned plaintext was again 72 bytes, and all other logical
records matched the input archive. Both this float arm and the
decimal-string arm reach the same VCVT.U32.F64 instruction at
G109c61a. The float arm loads a double directly from the JSON
value at G109c616. The string arm takes the extra strtod path
at G109c608 and moves the returned words into the double register.

The native float test emitted one recovery diagnostic with zero
GetJson parse errors and displayed the interrupted-advancement
prompt in Village. No confirmation was tapped and no UseItem
request was sent. This shows the shared floating-point conversion
works for the exact fixture ID in the Android environment. The
string-specific path remains the relevant difference. The result
does not expose the runtime strtod return value or establish why
the string branch does not admit the same ID.

Restored RANN W, normal native files and the normal replica.
The normal UserDB archive and both server checksums matched and
the standard manifest returned HTTP 200. The disposable settled
server fixture was preserved for subsequent checks.

### Heap-backed decimal-string recovery on Android

A disposable marker stored the same Windblade instance as a decimal
string padded with leading zeroes to 15 characters. This exceeds the
11-byte inline storage capacity of the ARM libc++ string object and
exercises the heap-pointer arm at G109c604. The original writer's
ordinary seven-digit representation uses the inline arm. All other
logical UserDB records were verified unchanged in the staged copy.

The initial loading screen reported PV_UNKNOWN. Tapping Try Again
on the same launch and fixture reached the native interrupted-
advancement confirmation. Tapping Okay sent one UseItem request,
advanced Windblade to rank five, consumed the single SU2 and
rendered Advancement successful. Together with the prior float
control, this establishes that the string-to-double call can work
for the exact ID in the lab. The ordinary short-string marker
remains unresolved. String storage and the retry sequence differed
from the original short-string runs, so the exact cause is open.
The padded string is a diagnostic fixture form.

The normal lab, native data and RANN setting were restored. The
normal UserDB archive and both server save checksums matched, and
the standard manifest returned HTTP 200.

### Inline decimal-string positive control

A separate disposable record padded the same decimal target to ten
characters with leading zeroes. This fits the original ARM libc++
short-string representation. The fixture kept every other logical
record unchanged and used trailing JSON whitespace for cipher
alignment. On the first cold launch, Village opened the recovery
confirmation. The process reported one recovery diagnostic and no
parse error. No confirmation was tapped and no UseItem was sent.

The previous 15-character result therefore does not require heap
storage or a launch retry. At least one inline decimal-string
representation works in the real client. The failing canonical
seven-character fixture differs in its string bytes and the JSON
record length/alignment. The zero-padded control does not isolate
which difference matters. The original producer is still known to
emit unpadded decimal text.

The normal native files, RANN setting and replica were restored.
The UserDB archive and both save checksums matched, and the standard
manifest returned HTTP 200. The settled disposable server fixture
was preserved separately from this unconfirmed test.

### Unpadded decimal target succeeds with a different JSON byte layout

A disposable control retained the original unpadded decimal-string
target and original timestamp. Four ASCII spaces after the closing
JSON brace extended the serialized object from 72 to 76 bytes,
matching the encrypted length of the working ten-character inline
control. The logical recovery object and all other logical UserDB
records matched the input.

On the first cold launch Village opened the recovery confirmation.
One confirmation produced one UseItem request, advanced Windblade
to rank five, exhausted SU2, and displayed Advancement successful.
The bridge initially reported a diagnostic-level write verification
failure, so this result relies on the rendered prompt, the request
ledger and the settled replica state.

The canonical string is therefore accepted in the tested 76-byte
fixture. The contrast with the compact 72-byte string fixture is
consistent with sensitivity to serialized bytes or a prior run
difference. It does not establish a universal length requirement
(the 72-byte float control opened recovery) or establish what the
original writer actually produced for this marker in a real purchase.
The spacing is a lab control. Original marker generation and cleanup
remain separate verification work.

Restored normal RANN verbosity, native data and replica. Both baseline
save hashes and the UserDB archive matched, and the standard manifest
returned HTTP 200. Kept the prior settled fixture and archived the
new disposable result separately.

### Compact unpadded marker fails again under archive-based staging

Decoded the input archives byte for byte and verified that the
successful 76-byte unpadded marker is the failing 72-byte plaintext
followed by exactly four ASCII spaces. The canonical string,
timestamp, JSON member order and all original object bytes are the
same. Replayed the exact compact marker using the same archive
staging method as the whitespace-extended control.

The app initially showed PV_INVALID_RESPONSE after Village began
loading. Tapping Try Again reached Village without a recovery
prompt. Read-only snapshots saw the correct UserDB prefix, the
exact Windblade at native rank four and SU2 quantity one. The
process log contained 10,629 RANN INFO entries, zero parse errors,
and zero recovery diagnostics. The replica recorded zero UseItem
requests. This repeats the compact-marker failure even after a
startup retry, but startup behavior still varied across the two
arms. The serialized byte difference is verified. The underlying
live getter difference and the original writer's output remain open.

Restored normal app data, RANN W and the standard replica. The
normal UserDB archive and both server saves matched their baseline
checksums, and the standard manifest returned HTTP 200.
