# Hunter Overcome: ordinary recipe, effects, and settlement

Bounded read-only original ARM research, 2026-10-16. DataDump original
`local/inputs/extracted/lib/armeabi-v7a/libnative_core.so` SHA256
`c4646ac3817b0008b6ea387fde9c8279fd439343ccc272acdc5883fab9d00eec`.
Addresses are Ghidra coordinates, ELF code offsets plus `0x10000`.
Symbol provenance is `sources/native/symbols/native-evidence.tsv`.
No original numeric recipes/effect ladder, item identities, save changes,
or native gameplay validation are supplied by this investigation.

## Ordinary and awakened operations are different contracts

The ordinary table route is **`/reference/GetCardOvercome`**, not a guessed
GetAwake route. `CSRSyncRef::ReqOvercomeCB` Gf84de6 checks result 1
at Gf84df4/6 when a response is present, then invokes
`CSRAwake::SetOvercome` G861cb8 at Gf84e04. The class name CSRAwake
does not make this table exclusively an awakening table.

Separately, `CSRAwake::RequestAwakeRef` G85d7f8 uses the original literal
**`reference/GetCardAwaken`** at G85da5c. Its awakened mutation
`RequestAwakeOvercome` G85e37c sends `target_inst_id`, `target_cnt`,
and `src_inst_id_list` under the literal **`gym/AwakenOvercome`**
(G85e69c/6c6/6f8 and G85e8ac). These requester literals omit the
initial slash; ordinary RequestOvercome's literal includes it.
The awakened requester also contains the warning `Card AwakeOvercome
is 3`; it is not proof that ordinary grade-3 hunters admit three steps.

Historical terms such as capacity transcendence must be tied to these
actual final-client tables before a screenshot cost is assigned to a
route. The first-party Bear before/after observation retained in
`findings/hunters/base-stats-visual-hunt/transcendence-t1t2-hunt-2026-10-06.md`
is historical evidence, not an original final-client recipe or universal
effect ladder recovered by this note.

## Ordinary reference wire shape and lookup

`CSRAwake::SetOvercome` consumes:

```json
{"ret_data":{"effect":[{"cnt":0,"hp_percent":0,"atk_percent":0,"def_percent":0}],"src":[{"target_base_rank":3,"overcome_cnt":1,"card_required_rank":3,"card_cnt":0,"item_list":[],"gold":0}]}}
```

This is a **structural illustration**, not a published recipe or default
fee/effect. Configured successful use must require explicit meaningful rows.

Effect `cnt` is uint32: its literal is loaded at G861d9e and formed at
G861da8; value conversion/store is G861e04..e4a. A naive literal helper
that pairs a PC-relative load with the wrong intervening ADD can report
`%s)` at a neighboring address; the actual matching-register ADD resolves
the key **`cnt`**. `hp_percent`, `atk_percent`, `def_percent` are loaded
at G861db6/G861eb8/G861f28. They are stored as float32 at
G861eba/G861f2a/G861f9c. Numeric/string-number coercions are native
behavior; canonical server tables should use finite numeric values.

Source row fields are uint32 `target_base_rank`, `overcome_cnt`,
`card_required_rank`, `card_cnt`, and `gold`, plus `item_list` rows
containing reference string `ref_id` and uint32 `qty`. Literal owners:
G862180/2188, G862250/229e, G8622ec, G862374/238a, G862500.
The resulting recipe layout is base rank `+0`, destination count `+4`,
required material grade `+8`, material count `+0xc`, gold `+0x10`,
item-vector begin/end `+0x14/+0x18`.

`GetOvercomeSrc(uint,uint)` G861980 does an exact pair-key lookup in
the ordinary recipe map at CSRAwake `+0x28`; it does not interpolate a
missing grade/count row. On success it returns the stored row at
G861a90. The ordinary popup `SetSourceCardList` Gfe0370 supplies
the target reference's **first stat rank** at Gfe03f2 and
`GetTotalOvercome()+1` at Gfe03f6..0400. `SetRequiredGold`
Gfe1140 similarly adds 1 to its current-count argument at Gfe1162,
calls the getter at Gfe1166, and reads row gold at Gfe1194.
Missing required rows must refuse instead of relying on native diagnostics.

## Combined ingredients and bounded target/source gates

The ordinary popup checks cards **and** items **and** gold for the same
recipe in `IsPossible` Gfe15ac:

- Gfe15d8..15e0 requires `target current rank - current count > 2`
  in the native unsigned branch. For well-formed nonnegative ordinary
  progress this permits at most `rank - 2` completed steps: grade3→1,
  grade4→2, grade5→3. Do not use unsigned underflow as admission.
- Gfe1618..1622 requires selected source-card count at least row
  `card_cnt`. This is not an equality proof for original backend handling
  of excess cards.
- Gfe1654..16be iterates every configured item requirement and checks
  owned reference quantity through `GetInstItemCnt` Gfe1682.
- Gfe16c0..16d2 separately checks the row's gold against current gold.

This positively establishes **one combined bill of materials**, not
mutually exclusive ordinary-card and capacity-item routes. Either component
can be empty in a locally supplied recipe, but no original zero requirement
is inferred merely from that structural possibility.

The bounded source picker establishes:

- Normal candidates must match the target reference's **`base.char_id`**
  exactly (reference `+0x30`, Gfe04c4 onward), and differ from the target
  full64 instance ID (Gfe0518..0528).
- `SetCard`'s `char_id` parser is located by the published
  `sources/native/hunters/ghidra-card-keys.txt:34`; G87bce4 writes the
  parsed string to allocation `+0x3c`, returned reference object `+0x30`.
  This is not the unrelated resource prefix or display name.
- Source current grade must be at least `card_required_rank`
  (Gfe05b8, Gfe05fa/5fc); source `GetAwakeStep` must be zero
  (Gfe0600..060a).
- An additional resource-card branch accepts `is_source==1` and a native
  **derived Overcome-admission flag** at reference `+0x3e`, with a matching
  reference base rank (Gfe04ae..04bc and Gfe0580..0588). This flag is
  **not** the raw JSON `source_field` value. The exact derivation and the
  branch's bypass behavior are closed in the follow-up below; no resource
  stock or original acquisition law is implied.

Complete credit transfer from already-transcended sources and every UI
lock/commitment path remain unclosed. A safe configured initial subset can
require ordinary awake-zero targets, exact same reference sources with
zero ordinary/awake transcendence, exactly the configured card count,
and existing ownership/lock/active-commitment protections. Those stricter
conditions and a one-step settlement are **LOCAL policy**, not a claim
that the original backend rejected every other source combination.

## Effect units and lifecycle

`CSRCard::SetOvercome(uint ordinary,uint awake)` G869bb8 stores ordinary
count at card `+0x68c` (G869bda) and awake count at `+0x698`
(G869bd6), calls `GetOvercomeEffect` G86154c at G869bea, and
retains its effect object at card `+0x54` (G869bfa).
`GetTotalOvercome` G867e48 returns ordinary count if awake step `+0x694`
is zero; otherwise it returns ordinary plus awake count. The getters
G867e60/G867e66/G867e6c expose awake step, awake count, ordinary count.

`GetOvercomeEffect` looks up the ordinary effect by its ordinary count
(G86159a..1614), separately selects the awakened-count effect
(G86167a..172a), and adds their float32 HP/ATK/DEF values. These
are selected cumulative rows, not an instruction to sum every preceding
ordinary row again.

`CSRCard::Validate` G86acd0 converts the stored percentages into factors:
G86ad74/78 handles DEF; G86ae3e/42 handles HP; G86af1a/1e handles
ATK. The exact float32 constant at **G86ae50** is
`0.009999999776482582` (binary32 0.01). It adds 1 at
G86adf8/G86aece and uses a 1-initialized accumulator at
G86af12..1e before multiplying calculated stat values
(G86ae02/G86aed8/G86af96). Therefore wire percent **10 means
an added 10 percent**, not 0.10. Other equipment, level, relation,
and growth contributions remain separate native arithmetic; this is
not a blanket instruction to multiply every server-sent stat.

Changing the count and publishing explicit effect rows lets the native
engine apply its recovered modifier. The server should preserve existing
base/equipment/skill values rather than pre-applying a second invented
buff. No numeric effect ladder is recovered here. Config changes or mode
disable must not silently remove the effect row needed by earned nonzero
counts; retain compatible references or refuse incompatible activation.

## Ordinary mutation and exact receipt

`CSRSyncCard::RequestOvercome` Gf577b0 sends auth5 plus
`target_inst_id` full64 (literal Gf57984) and `src_inst_id_list`
(Gf57a0e), a string containing a dumped array of numeric full64 IDs.
Its route is `/gym/Overcome` (Gf57b50). There is no client-selected
effect percent, currency amount, destination count, or recipe identity.

`ReqOvercomeCB` Gf57f98 checks native result code at Gf57fb6 and
accepted result 1 before its success mutations. Canonical successful
`ret_data` needs:

- `achievement:[]`, `dailyquest_min_stage:""`, `daily_quest:[]`,
  `linear_quest:[]` for the established neutral achievement branch
  (Gf5808e/Gf58098).
- `user.gold.cur` **absolute** gold and `user.deck` in its existing
  complete deck grammar (`ParseDeckSetting` Gf58126).
- `target:{inst_id:<numeric uint64>,overcome_cnt:<uint32 scalar>}`;
  these are not prev/cur pairs. Gf58200..5820a calls
  `SetCardOvercome(target,count,0)`, explicitly zeroing the awake
  count in this ordinary callback. It also updates matching cached
  user-pool cards via `CSRCard::SetOvercome` Gf582ac/Gf582c8.
- `removed_card:[<numeric uint64>,...]`: bare IDs, iterated into
  `RemoveCard(id,true)` Gf583b6.
- `removed_item:[{inst_id:<numeric uint64>,qty:<uint32>},...]`:
  **consumed quantity deltas**, passed to `RemoveItem` Gf58520,
  not absolute remaining stock or reference-level stock grants.

No rank, EXP, level-reset or skill setter occurs in this established
ordinary settlement contract. A configured restoration can atomically
debit its explicit combined BOM/gold, remove exactly its admitted owned
sources, and increment the target ordinary count under a clearly stated
LOCAL one-step rule. It must not admit awakened targets that this callback
would clear, invent an original ticket, derive a price from Gym100/1000,
or adopt the historical Bear recipe merely because a UI label sounds alike.

## Follow-up: full ordinary-family and special-resource picker branches

`CSRTableCardOvercome::SetSourceCardList` Gfe0370 resolves the TARGET
reference at Gfe03e6, reads its cached first-stat rank at Gfe03f2,
and selects the next recipe at Gfe0400. It copies that target
`CSRCardInfo` into stack storage at Gfe0450. Candidate source cards are
then resolved independently through `GetCardData` at Gfe04aa.

The normal branch compares **`base.char_id`** (source reference `+0x30`
against copied target `+0x30`, stack `+0x58`) by exact string length and
bytes at Gfe04c0..0516. It does not compare `base.id`/owned `ref_id`.
Therefore **different published reference IDs with the same nonempty
char_id can be normal-family materials**. There is no requirement to
invent or merge reference identities to represent this relationship.
Gfe0518..0528 then excludes the target's exact full64 instance ID;
Gfe05b8..05fc checks source current rank at least recipe
`card_required_rank`; Gfe0600..060a requires source awake step 0.

The special branch precedes that normal-family path:

1. Gfe04ae..04bc checks candidate source reference `+0x3c == 1`
   (`is_source`) and derived flag `+0x3e == 1`.
2. Gfe0580 loads **copied TARGET reference first-stat rank** from
   stack `+0x6c`; Gfe0582 loads **SOURCE reference first-stat rank**
   at source `+0x44`. It compares those two base ranks at Gfe0584.
3. On equality Gfe0588 marks the candidate eligible and jumps directly
   to Gfe054e/push. This bypasses normal char_id equality, self-ID,
   current material-rank requirement, and source awake-step checks.
4. If either special flag is false, or the two first-stat ranks differ,
   control falls back to Gfe04be's **normal-family branch**. It does
   not immediately reject the candidate solely for a failed special test.

An implementation may still impose explicit LOCAL ownership, distinct-ID,
lock/commitment, published current-stat-row, and zero ordinary/awake-source
counter guards for safe economic settlement. Those must not be described as
all having been checked by this special native picker branch.

### The derived flag is an ID mask, not raw source_field

The original `SetCard` routine indexes JSON `source_field` at G87bf40.
Only its string-type branch calls `strtod` at G87bf5a. Its returned
number is then discarded: G87bf5e onward reads the reference ID and
derives an independent bit mask. Exact equality applies only when the
ID length is three bytes (G87bf6c/6e):

- `901`, `902`, `903`, `904` → mask **3**. Literal construction
  addresses G87bf80/G87bf92/G87bfa2/G87bfb2; equality branches
  retain r5=3 before G87bff6.
- `912`, `913`, `914` → mask **4**. Literal construction
  G87bfc0/G87bfd2/G87bfe4. The first two select G87c802's
  `mov r5,#4`; the final equality selects G87bff0's `mov r5,#4`.
- Every other ID/length → mask **7**, through G87bfea/G87bff4.

G87c004/008 writes mask bit0 to allocation `+0x49`, returned
reference `+0x3d`; G87bff8/G87c000 writes bit1 to reference
`+0x3f`; G87c00c/00e writes bit2 to reference **`+0x3e`**.
`is_source` is independent: its JSON conversion writes allocation
`+0x48` at G87bf3a, reference `+0x3c`.

Consequently the special Overcome selector is `is_source==1` and
**derived mask bit2**, not `base.source_field==1`. Within the native
hardcoded map, 901..904 lack that special bit; 912..914 have it;
unlisted published source IDs receive it from the native mask7 fallback.
This mapping proves a selector, not the missing art/stats/availability or
issuance of any absent original source-card identity. Resolve candidates
against the actually published reference registry before admission.

## Follow-up: source-counter credit transfer remains unclosed

The ordinary preview demonstrably uses only target progress:
Gfe136a/Gfe2844 reads the selected target's `GetDefaultOvercome`,
then Gfe1374/Gfe284e calls `CSRCardAnalyzer::SetOvercomeNext`.
That function compares its ordinary-count input with 2 at G86eb80;
G86eb86..8e increments it **exactly one** and selects awake count 0.
Its other branch G86eb94..eba2 increments the awake input only when
ordinary progress is already 3. Selected-source counters are not arguments.

A bounded direct-call/field scan of ordinary UI Gfdf9bc..Gfe2d50 found
`GetTotalOvercome` only in target adjustment/recipe/display paths
(Gfdfb22/42/5a, Gfdffe0, Gfe03f6, Gfe07d8), and the target preview
calls above. No source `+0x68c/+0x698` counter read or source-counter
sum was established. This is bounded negative evidence, not a proof that
the original backend never transferred any source progress.

The backend's final count is still the scalar response described above.
Transfer from already-transcended sources, excess-copy charging/refunds,
and leftover-credit behavior remain **UNKNOWN**. Keep zero ordinary/awake
source-counter restrictions in the local restoration until a separate
authoritative rule is established. Do not infer a source-credit algorithm
from the target-only one-step preview.

## Awakening material recipe boundary

The original ELF separates initial Awakening from the two
Transcendence flows above. `CSRAwake::RequestCardAwake` writes
`target_inst_id` and `target_step` at ELF 0x84f748 and 0x84f770.
It sends them through the literal `gym/Awaken` at 0x84f8f4.

The Awakening reference parser `CSRAwake::REF::parse` loads
`card_ref_id`, `awk_step`, `role`, `attr` and `res_prefix`
at ELF 0x850608–0x85074a. It also reads `src_list`,
`gold` and `item_list` at 0x850798–0x85083c, and passes
each item row to `CSRItemBundle::parse` at 0x850900. That
parser reads `qty` and `ref_id` at 0x851b16 and 0x851b66.
The client expects recipe item identities from the reference
response. The inspected recipe parser supplies no literal
element-to-item mapping.

DataDump's archived community FAQ, question 26 under Awakening
(`_swipe/gdoc/faq.txt`, SHA-256
`c1ed6e95fdec5a56a88645f9a52910e825d269d65353fa8cdb97c93c61ee9506`),
reports elemental hearts at 799 Lottery Mouse Coins each in
Secret Shop. It also describes daily sign-in and paid sources.
This is an independent historical quote. The bottom of image 986
still clips the heart prices, and the quote has no verified build
join to that screenshot. The original heart IDs, per-Hunter
recipe quantities and settlement remain unrecovered. Do not use
these observations as ordinary Transcendence material rows.

The replica now returns result 2001 with null `ret_data`
for GetCardAwaken, Awaken and AwakenOvercome. Previously those
routes returned generic mock success. Signed HTTP coverage
checks the three refusals and byte-identical save state while
a configured ordinary Overcome operation still succeeds. The
Awakening recipe and transaction remain pending.

### Initial Awakening success receipt

`RequestCardAwake` installs the completion task through the
vtable at ELF 0x2140f68. Its invoke entry at 0x854ae0 checks
`GetPVCode() == 1` at 0x854afa–0x854afe before reading
`ret_data`. The success branch uses these fields:

| Field | Native application |
| --- | --- |
| `user.gold.cur` | Writes the absolute gold balance at 0x854bd8. |
| `card.awaken.inst_id`, `step`, `exp` | Updates the same 64-bit Hunter instance through `SetCardAwake` at 0x854d00 and `SetCardExp` at 0x854d56. |
| `achievement` | Passes achievement data to the native parser at 0x854e30. |
| `removed_item[].inst_id`, `qty` | Passes the full-width inventory instance ID and quantity to `RemoveItem` at 0x854f98. |

The gold write precedes the Hunter and item updates. The
callback's numeric conversion reaches zero on an unsupported
value, so a mock success without a populated gold field can
overwrite the client's displayed gold. The existing refusal
avoids this branch. An eventual success must commit the recipe
cost and resulting Hunter state before returning the complete
receipt. The disassembly supplies the receipt contract.
It does not supply original costs, the EXP rule or the
separate AwakenOvercome success contract.

### AwakenOvercome uses the captured request to update Hunters

`RequestAwakeOvercome` installs the task vtable at ELF
0x2140ee8 and copies the source ID vector at 0x84eae6.
Its invoke entry 0x853c44 gates on PV result 1, resolves
the captured target by 64-bit instance ID and checks
`HasAwake` at 0x853d10. It passes the target's current
ordinary count and the captured requested count into
`SetCardOvercome` at 0x853d56. The loop at 0x853d8c–0x853dfe
removes the captured source IDs locally. A success reply
therefore requires the server to have settled the exact
requested target count and source Hunter set.

The reply supplies `ret_data.user.gold.cur` as an absolute
balance, `ret_data.user.deck` for `ParseDeckSetting`,
`achievement`, and `removed_item[]` entries containing
`inst_id` and `qty`. The item loop calls `RemoveItem` at
0x8540a8. A reply cannot use a different source Hunter list
to correct the client's request-derived removals.

The separate GetCardAwaken callback reads `ret_data.base`,
`ret_data.overcome` and `ret_data.overcome_src_list` before
the three corresponding parsers at 0x8536a6, 0x8536b8 and
0x8536ca. This identifies the envelope structure. Original
rows and native end-to-end settlement remain open.

### Awakening reference data and quest updates

The reconstructed libnative_core `AwakeningReferenceParser.cpp`
shows why a recipe-only GetCardAwaken base row is insufficient.
Each base row also feeds the ordinary CardStat parser in mode 1
and includes `skill_list`. The original ELF confirms the
CardStat call at 0x850604. The reference includes three tables,
with AwakenOvercome costs keyed by `card_ref_id` and `cnt`
and containing `src_card_cnt`, `gold` and `item_list`, as
shown in `AwakeningOvercomeCost.cpp`.

Both successful mutation callbacks also pass all of `ret_data`
to `CSRAchieve::ParseLobbyEnter`. This call occurs at 0x854e3a
for Awaken and 0x853f1e for AwakenOvercome, after checking for
the optional `achievement` member and before item removal.
The lobby achievement parser looks for
`dailyquest_min_stage`, `daily_quest` and `linear_quest`.
These are quest update fields, separate from the gold and
inventory receipt.

The preserved community guide's Awakening section gives 30, 50
and 100 crystals and 30,000, 100,000 and 150,000 Rupees for
A1–A3, with nine hearts total. The guide supplies no exact
per-step heart split or wire `ref_id`, and it does not label
the route. The observed step costs cannot establish the
separate AwakenOvercome cost rows. The bounded search of the
cloned source repositories found the parser and route notes
but no original reference response. Neither mutation was enabled.

### Installed Android lab binary parity

Read the installed package through the Linux lab's ADB connection.
The embedded ARM library hashes to
`759481add6592a6e46a692d37e263cef791151a4897a8f98d9eff5ba3f0b6a34`,
matching the retained +15 research copy. Comparing it with the
original DataDump library found no byte differences in the scoped
requester and callback ranges for GetCardAwaken, Awaken and
AwakenOvercome, or in the Awake base-row parser and item-bundle
parser. This ties the static contracts above to the installed
client. The signed HTTP refusal regression passed and the
recovered save hash matched. The app was not driven through the
Awakening UI during this check.

### Android startup requires the Awakening reference reply

On the isolated Fishing Sale QA guest, a temporary lab overlay
returned 2001 for GetCardAwaken. The installed +15 client called
the route during startup and retried it repeatedly while the
loading screen displayed 48%. Replacing that read refusal with
an encrypted success containing exactly three empty arrays
(`base`, `overcome`, `overcome_src_list`) let the client proceed
through GetShopInst and reach Village with Daily Sign In Supply
visible. Both mutation routes retain their 2001 responses.
The signed HTTP regression verifies the exact read shape and
both refusals with byte-identical disposable saves.

The original lab router was restored and its resource manifest
served successfully. The lab app was stopped after the replay.
The lab save checksum changed across the boot runs, which included
normal login traffic. The recovered source save checksum matched
its baseline. No Awakening mutation or supply claim was submitted.

### Hunter Details entry gate for initial Awakening

`CSRPopUpCardDetail::SetTrainingButton` calls `HasAwake`
with the selected Hunter's exact reference ID and current
Awakening step plus one at ELF 0xdc275a–0xdc2760. It derives
the current level through `GetCardLevel(rank, exp, step)`.
The initial Awakening action requires rank at least 5,
level at least 30, an available next-step row and current
step zero (0xdc2782–0xdc2794). The step-zero branch looks
up the localized label `각성하기` and stores action 4.
`OnSelectedTrainingButton` maps that action to scene 0xa6.
The requester, gate and button handler match the retained +15
code in the inspected ranges.

The current empty reference response cannot satisfy this
lookup. To exercise the action on a disposable guest, the
reference fixture must include a step-1 row keyed by that
guest's exact owned Hunter reference ID, and the guest needs
a legitimately levelled or development-seeded rank-5 level-30
Hunter. The button gate does not establish the recipe or
server-side admission rules. No guest or lab state was changed
during this static check. The focused signed HTTP test passed.

### Awakening preview candidate in the current lab profile

A read-only check of the six managed guest games found no rank-5
Hunter. Fishing Sale QA has two level-30 starters at rank 1.
This explains why that guest cannot reach the rank-5 Awakening
entry even if the reference response contains a valid row.

Vincent `010` is a candidate for an isolated preview. Loading
the actual 280-pack profile in a fresh process confirmed it
publishes the ordinary `010` rank-5 stat row and `C010` art
prefix. The profile does not publish `010_1` as an ordinary
Hunter reference. The four served C010 body, Q, effects and
sound packages all index to exact EOF. They contain the
`C010` family. The pinned story donor named `CB0302_010_1`
also uses `C010`; its actor suffix does not identify a separate
Awakening resource prefix or recover an Awakening stat or skill
row. A preview can use those existing bytes as explicitly local
test data. Original Awakened Vincent art and reference data
remain unverified. No guest was seeded or modified.

### Vincent's Awakening preview uses a zero-EXP copy

The reconstructed `AwakeningCombatPreview.cpp` matches the
original path in `CSRAwake::CalculateAwakeCombatPoint`.
At ELF 0x84d5ec it copies the existing Hunter, calls
`SetAwake(current step + 1)` at 0x84d5fa and zeroes EXP on
the copy at 0x84d604 before running the combat analyzer.
That range is byte-identical in the +15 build. The preview
is therefore a calculation on the next-step reference
at zero EXP. The success callback still applies whatever
EXP the transaction reply supplies.

Two preserved records for Awakened Vincent at level 30,
five stars and five maxed skills disagree on the displayed
stats. DataDump `datasets/hunters/observed-stats/010_1.md`
reports HP 4980, ATK 2634, DEF 1992 and Strength 61815.
Batch 69 image 3436 (2022-08-03 filename) reports HP 4833,
ATK 2626, DEF 2077 and Strength 60000. Unknown loadouts,
Awakened Transcendence counts and data revisions prevent
either panel from supplying the base row. The asset search
located the ordinary C010 family and the original awakened
title and skill localization. The exact awakened prefix
remains unresolved.

### January 2021 initial Awakening recipe observation

A January 2021 player reply on VisualShower's forum describes
initial Awakening at five stars and max level, matching the
Hunter Details gate above. The reply reports three hearts of the
destination element and gives Rebecca as a concrete example:
three Fire Hearts, 300 Metron Fragments and 30,000 Rupees.
It names Captain (fire) and Vincent (ice) as exceptions to
using the Hunter's pre-Awakening element. The thread also
reports that regular and Santa Rebecca could both awaken.
This is a dated player report. An original developer notice
and exact server table remain unrecovered.
[Archived VisualShower forum thread](https://web.archive.org/web/20210228014149/https://bs.visualshower.com/forum_en/1480939)

The screenshot-era FAQ above reports 30 Metron Crystals for A1.
Fragments and Crystals are distinct resources, so the two
accounts cannot be collapsed into one recipe by matching the
Rupee charge. The forum quote supplies a concrete historical
Rebecca preview recipe and a candidate ice-heart selection for
Vincent. It does not give Vincent's Metron or Rupee cost or any
of the underlying wire item IDs. The signed HTTP test passed,
and the recovered save hash matched.

### Metron Fragment visual identity and remaining wire gap

DataDump batch 68 image 3367, dated June 18, 2021 in its filename,
shows a named Rupee Shop offer of 60 Metron Fragments for 2,000
Rupees. Its icon is a pile of blue shards. Batch 71 image 3539
shows that pile next to a separate round blue crystal in Yuri's
Transcendence materials. This corroborates the distinction between
Fragments and Crystals for the historical recipe reports. The
Transcendence image does not establish an Awakening recipe.

A read-only header walk reached exact EOF in all 774 `.jet` files
at the root of the imported asset directory. It found no resource
names containing METRON or FRAG, or matching UI_ITM_30–39 or
UI_ITM_40/42–49. This is a resource-name check. The fragment art
could be stored under an unrelated or encoded name. UI_ITM_41 is
the separately matched Crystal art. No authoritative Metron
Fragment wire ID surfaced in this check, and the EM01 display
ordering literal and OV1 reward literal remain unbound to it.

Source image SHA-256 values are
`6efa73e1c468bcadf8e6d299fb8cb61b60639edf2e700ed0206f9633221cda2c`
(3367) and
`17e6c6aef5ee62ae47df0ee7e9122c97bbe204585fca5ee274f83d6cd1ac96de`
(3539). The signed HTTP regression passed. No lab or production
references were added.

### Awakened EXP needs its own progression table

An Awakening recipe and stat row alone cannot reproduce post-Awakening
levels. The recovered CSRUserLV implementation reads `/reference/GetLevel`
`card_awk` rows with `awk_step`, `level`, `min_exp`, `upgrade_exp`
and `sell_price`. It groups the rows by Awakening step, preserving input
order. The original GetCardLevel at ELF 0x1090b46 selects the separate
step-keyed table when step is nonzero. A missing key returns level one.
An ordinary rank-five curve is therefore insufficient for an awakened
Hunter, even if its owned EXP and rank are unchanged. The replica
currently publishes empty `card_awk` and refuses training for positive
steps. No original awakened EXP thresholds were found in this check.

### Rebecca preview art and encounter identity

The original CB0901 graph selects `CB0901_021_1` for a rank-5,
level-20 Rebecca encounter. Actor index 137 explicitly binds
that encounter to `ref_id: "021"` and `res_id: "C021"`. Its
three skill types are 1, 2 and 4. A second source actor,
`CB0003_C021` at index 48, uses the same art at rank 4.
The recovered `021_1` localization has entries for all five
skill slots, including types 3 and 5 absent from the encounters.
The encounter suffix alone cannot identify the player Awakening
art or supply that skill set.

The current lab profile includes the four C021 body, Q, effects
and sound JETs. All four index to exact EOF, with their resource
names in the C021 namespace. The DataDump catalogue's C021_1
prefix is labelled as an inference. The checked imports do not
establish that prefix. C021 is available as an explicitly local
preview choice, paired with the historically reported Rebecca
recipe once material fixtures are provided. The actual player
Awakening reference, art binding and native preview remain open.
The signed HTTP regression passed and the recovered save hash
matched.

### Original initial Awakening screen and literal art dependencies

In the original ELF, the scene manager creates
`CSRPopUpAwakeLevelUp` at 0xe9c6cc and assigns the
`SR_TRAINING_AWAKE` frame name at 0xe9c71e. The popup's
`OnInit` passes `SR_AWAKE/SCENE_AWAKE` to `LoadView`
at 0xb737e6–0xb737f0. The original and retained +15
APK UI_XML logs both contain the exact
`KO/SR_AWAKE/SCENE_AWAKE` record. Its 5,277-byte
value matches SHA-256
`35f61624c002c22f0b072e39c0c2d1aa1e8c6552690d4b97c290dd221eab13fb`.

The literal layout dependencies resolve to N002_BG in
N002.jet, IT_CO and IT_CO_S in UI_ITEM.jet, and MS_BG,
BT_CH_P_O, BT_FI_BA, TR_ARROW1 and TR_ARW_B in UI_TUTO.jet.
All three packages are embedded in the retained +15 APK.
The 280-pack lab profile also serves N002.jet and UI_ITEM.jet.
This establishes original XML and literal asset availability.
It does not establish base-card art, dynamic recipe icons or
rendering on a rank-5 guest. No APK or asset was modified.

### Material display and confirmation gates

The initial Awakening popup builds its material cards in
`CSRPopUpAwakeLevelUp::SetAwakeMaterial`. It looks up the
Awakening row at ELF 0xb755e6, opens the `ARR_MATERIAL`
template at 0xb755f2 and builds an item thumbnail for each
recipe entry. It reads owned quantity by the recipe item
reference through `GetInstItemCnt` at 0xb75730.
A preview fixture therefore needs an item catalogue row
for each material it wants to draw. The recipe metadata
and stock counts are independent, so a zero-stock guest
can show the requirement without an inventory grant.

On confirmation, the same popup runs `HasException` at
0xb739b4 before it can dispatch `RequestCardAwake` at
0xb73e44. That gate checks for a reference, compares the
wallet to the row's gold price at 0xb74140–0xb74148 and
compares owned item counts at 0xb74198–0xb741ca. This
supports a shortage-path preview independently from a
funded transaction test. Original material IDs and native
preview execution remain open. Signed HTTP regression passed
and the recovered save hash matched.

### Android Rebecca preview with zero material stock

A temporary router overlay scoped to the Fishing Sale QA guest
published one response-only rank-5, level-30 Rebecca and one
step-1 reference. It used ordinary C021 art and stats, local
material IDs and the historical 3 Fire Hearts / 300 Metron
Fragments / 30,000 Rupees quote. The imported heart art was
IT_OVF_M. UI_ITM_41, the Crystal sprite, was used explicitly
as a placeholder for the unresolved Fragment art.

The client booted through signed GetCardAwaken and GetCardInven,
then Village → Gym → Hunter List → Rebecca → Awaken rendered
the two characters, the level-1 next-step badge, zero owned stock
against both requirements and the 30,000 Rupee button. The
preview displayed Strength 9209 → 8158 using the authored
ordinary stat projection. That comparison is a fixture result.
One press on the bottom Awaken button sent zero Awaken or
AwakenOvercome requests with both materials missing.

An initial router attempt called a method absent from the older
lab server image and was corrected to its existing item reference
method. A subsequent boot with a blank Fragment thumbnail
crashed before GetCardAwaken. The retry with a valid placeholder
reached the preview. This sequence does not establish the crash
cause. The emulator and bridge were restarted after ADB initially
had no device, and the original router was restored and verified
after replay. The app was stopped. No preview Hunter or materials
persisted in the guest, and the recovered source save hash matched.
No settlement was exercised.

### Ordinary material count is a first-match lookup

For ordinary item references, the original
`CSRInventory::GetInstItemCnt` walks the inventory tree from
ELF 0xadceae. It compares the requested reference with the
node string at offset 0x30. On the first match it returns
the single quantity at node offset 0x18 (0xadcf42). On a
miss it returns zero. This branch neither sums additional
matching nodes nor checks a lock flag. The lookup alone
cannot establish whether inventory ingestion coalesces
same-reference stacks or filters locked entries before
they reach this tree.

The Awakening preview and its confirmation gate use this
client count. It does not establish original server debit
rules. The current local Overcome server still plans
consumption from unlocked eligible stacks.

The original `CSRInventory::SetItem` resolves the remaining
duplicate-stack question for absolute inventory upserts. It
searches the same tree at inventory offset 0x68 using the
incoming record's 64-bit instance ID at offset 0x10
(ELF 0xadc35a–0xadc3a8). It replaces that ID and inserts the
supplied record. Two distinct instance IDs sharing a
reference can coexist. The first-match walk visits nodes in
ascending unsigned instance ID order, so a zero-quantity
lower-ID row can mask positive stock in a higher-ID row.

The reconstructed `GlobalSyncItemInstanceRequest.cpp` reads
`inst_id`, `ref_id`, `qty`, and the two purchase counters
from `/world/RefreshInven` and calls this upsert for each row.
The server sends every requested owned stack, including
zero-quantity rows used to repair stale cached quantities.
The inspected native parser has no lock field or lock filter.
The smallest-ID result therefore also applies when the server
marks that row locked. Keep the server's eligible-stock check
independent of this UI count. A funded duplicate-stack
Awakening preview remains unverified on Android.

### Reserved inventory count references

Before scanning the ordinary tree, the original quantity getter
matches eight exact strings. In original ELF coordinates, AP calls
CalcTotalAP at 0xadcb2a and BP calls CalcTotalBP at 0xadcca6. FC,
RP and VIP load PlayData offsets 0x148, 0x154 and 0x150 at
0xadcbaa, 0xadcc28 and 0xadcd26 respectively. The VIP, MIXMD and
FMD comparison literals resolve to 0x1d6a04b, 0x1d6a04f and
0x1d6a055. MD reads CPVDataMgr +0x9c, FMD reads +0xa0, and
MIXMD adds both 32-bit values at 0xadcda6. A stored ordinary
stack with a reserved reference does not override that result.

The recovered InventoryItemLookup dispatches these references using
values supplied by the caller, including already calculated AP and BP
totals. A compiled host check covered all eight branches, wrapping
MIXMD addition, reserved-reference precedence, case sensitivity and
the ordinary duplicate-stack path. Android runtime wiring remains
unverified.

### AP and BP totals in the reserved-reference branch

CalcTotalAP at ELF 0xb5c848 starts from PlayData +0x130 and uses
the active PlayData maximum at +0x13c. CalcTotalBP at 0xb5c676
starts from PlayData +0x134 and uses the reference maximum at +0x268.
For normal nonnegative recovery arithmetic, each limits the sum to
the larger of current stock and the configured maximum. Existing
above-cap stock survives. The two additional-point routines use
next-charge deadlines at PlayData +0x160 and +0x164 and interval
values at ReferenceData +0x270 and +0x274. A zero deadline substitutes
a fresh GetCurServerTime sample before subtraction. At a stable
clock second that yields one interval, so zero is unsuitable as an
ordinary no-recovery deadline.

The default server emits a nonzero next-charge deadline through
resourceChargeTime and settles recovery against millisecond anchors.
The wire deadline previously floored that anchor, allowing the native
model to display recovery up to 999 ms early with aligned clocks.
The server now rounds the wire deadline up. A client following that
deadline can see recovery up to 999 ms after server settlement.
Whole-second anchors and persisted recovery arithmetic retain their
existing behavior. An AP/BP regression covers a fractional anchor
at the settlement boundary. Android timing and zero-mode behavior
remain unmeasured.

CSRRefData::SetExtra maps GetExtra's `max_ap` and `max_bp` to
ReferenceData +0x264 and +0x268 (ELF 0xdc8224 and 0xdc8272).
It stores `ap_refresh_interval` and `bp_refresh_interval` as
float32 at +0x270 and +0x274 (0xdc8348 and 0xdc83b4). Both
additional-point routines explicitly truncate the float interval
to signed integer seconds before the recovery calculation
(0xb5cb48 and 0xb5ca70). The server's integer fixture intervals,
300 and 1800, survive that conversion exactly.

Native CalcTotalBP reads the global reference cap regardless of
the user snapshot's `max_bp`. The server regenerates BP against
the persisted game's `max_bp` while GetExtra publishes 10.
All three recovered game records use 10, so this does not produce
a cap mismatch for those records. An imported game with a custom
BP cap can diverge after elapsed recovery. No cap normalization
was applied. Android testing of custom caps remains open.

The signed HTTP regression boots a disposable guest with the server clock
set 999 ms into a second. Its decrypted Lobby Enter snapshot carries the
rounded-up deadline for both resources, and the later Activity Supply
receipt carries the corresponding AP deadline. This verifies the two
wire shapes. Native timing still requires a lab replica with the new
build and a sampled recovery boundary.

A disposable Podman replica loaded the updated compiled clock helper
and the 280-package lab profile on port 18090. It used a private
temporary state path and read-only source and resource mounts. An
HTTP request from the Android emulator shell to 10.0.2.2:18090
received GetExtra status 200 with AP/BP caps 50/10 and intervals
300/1800. The disposable replica was removed after the probe. This
establishes emulator network reachability. The game still targets
the existing lab port, so this probe does not exercise its countdown.

An isolated Android trial booted the existing Fishing Sale QA guest
against a disposable copy of the lab save on the normal emulator port.
The copied guest started at 49/50 AP with a deadline ending in .999
seconds. The first boot attempt exposed a required fishing-policy
dependency when restoring the lab copy. With the original lab policy
environment carried over, GetExtra and Lobby Enter returned 200.
Android showed 49/50 in the last sample started 61 ms before the
server deadline and 50/50 in the next sample about 9.4 seconds
afterward. The screenshot sampling confirms visible native recovery
across the deadline without measuring the precise transition time.
The trial did not spend AP or exercise BP recovery. The trial instance
was removed, the original replica was restarted, the app was stopped,
and both the lab and recovered save hashes matched their baselines.

The matching Android BP trial used the same policy environment
and a disposable copy of the lab save. The guest started at 9/10
BP with a deadline ending in .999 seconds. GetExtra and Lobby Enter
returned 200. The native HUD showed 9/10 in the sample started
6.506 seconds before the server deadline and 10/10 in the first
sample started 0.906 seconds after it. This verifies displayed BP
recovery across the deadline. The sampling window leaves the exact
transition and BP spending unmeasured. The app was stopped, the
trial container removed, and both baseline save hashes matched
after the original replica restarted.

The Arena regression now spends BP at cap with a clock ending in
.999 seconds and asserts the rounded deadline in the flat
BattleStart receipt. After settling that battle and advancing
123 seconds, a second BP spend below cap keeps the same deadline.
This verifies the server's partial-interval behavior through Arena.
Native BP spending remains unverified in this clock trial.

Arena's fault-injection test now also starts with zero BP and
one point due. Both temporary-write and rename failures during
lazy recovery preserve the saved bytes, BP, anchor, and battle
state. A successful retry recovers and spends one point, keeps
the residual interval, and returns the same receipt on replay.
Lazy recovery and Arena admission are separate persistence
boundaries. The existing failure tests cover Arena's own debit
rollback independently.

Arena admission now skips the idle refresh of capped resource
anchors before processing a request. This allows its existing
rollback to restore the original clock on a failed Start. A
successful spend from the BP cap sets the new anchor, and due
recovery still settles before admission. The fault-injection
test checks old capped AP/BP anchors through an invalid Start
and both write and rename failures. Other paths keep their
existing idle refresh behavior, including ShopFuel receipts.

A follow-up Android Fight Club trial booted the updated replica
with 10/10 BP on a disposable copy of the Fishing Sale QA save.
The first launch exited during reference loading with SIGSEGV and
fault address 0x0. A retry registered successful lobby service
traffic while the retained raw frame still showed Loading 0%.
The server log contains no Arena BattleStart request. The fault
is unassigned and the trial gives no evidence of a native BP
debit. The disposable replica was removed, the original lab
replica restarted, and both baseline save hashes matched.

Android event-log correlation narrows that result. The first
process died with a native crash, and Android resumed its launcher.
The retry process became the top resumed activity, completed Lobby
Enter, and had no recorded crash or exit before the trial cleanup
force-stopped it. Opening the raw retry frame at a unique path
confirmed Loading 0%. The Home image came from the first launch.
The retry and successful BP recovery trial returned the same set
of HTTP route paths, including GetHotDealSummaryList. With no
missing route to isolate from these traces, the remaining startup
gap is between receiving those callbacks and rendering the Village.
The captured frames do not establish which callback or native
loading transition stalled.

The successful BP boot and the stalled Fight Club retry each logged
85 successful HTTP responses from launcher base info onward. Two
responses changed position. GetBattle dispatched before GetStage,
GetCard and GetItem in the successful boot, and after all three in
the stalled retry. GetUserDetail and GetIapMainIcon also switched
order near the end of lobby loading. The initial crash trace had
the same late GetBattle dispatch as the retry. The lab sends spaced
responses in request arrival order and does not enforce a fixed
reference order. These traces identify a timing variable for an
isolated replay. They establish neither the client's callback
execution order nor the cause of the crash or stall.

A follow-up disposable run used 120 ms diagnostic response spacing
in place of 40 ms. The client held one PID, rendered the Village
with 10/10 BP, and accepted navigation to the upper Village and
side menu. GetBattle still dispatched after GetStage, GetCard and
GetItem, so late GetBattle alone cannot explain the earlier stall.
One successful run cannot establish that spacing fixed startup.
No Arena route was reached during the bounded trial. Cleanup
restored the original lab replica and both save hashes matched.
