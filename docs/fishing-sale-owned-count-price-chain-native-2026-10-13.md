# Fishing sale UI: general-item seed, grade-count selection and raw total

Original immutable ARM SHA256
`c4646ac3817b0008b6ea387fde9c8279fd439343ccc272acdc5883fab9d00eec`;
Ghidra code convention ELF+0x10000. Direct original instruction/TBB inspection;
DataDump read-only, Server document only; no game grants/inputs/transactions.

## Positive general-item dependency and original fish use_type17

CSRTableShopSell.SetTab G1046fa0 obtains CSRInventory.GetItemList at
G1047032. It walks those GENERAL owned-item records, resolves their ref_id
through CSRItemInfo.GetItemData G1047172, and skips general quantity0 at
G1047178..17c. It selects INFO.use_type+4 G10471bc, subtracts3 G10471c0 and
uses TBB at G10471c6. The exact original jump-table byte index14 (=17−3)
targets G1047260. That branch requires Fish tab1 G1047262..64 and invokes
PushFish G104726c.

This positively binds original GetItem.use_type17 to the fish sale row
producer, rather than guessing from the popup's later discriminator. The
original final-client loop needs BOTH a nonzero general item record for that
fish ref AND the separate Fishing inventory count row. A read-only neutral
use_type0 catalogue does not create those sale rows. Do not claim native Shop
sale activation from count-only owned_fish or pool/price metadata.

This closes an enum consumer but not the original fish metadata contents,
general owned stack allocator, acquisition or how general quantity relates
to the three grade totals. Publishing a use_type17 reference alone still
does not supply a genuine owned item seed.

## Sale row quantity comes from separate Fishing grade counts

PushFish G10480d0 resolves the exact fish string via Fishing.GetInvenInfo
G104816a. It reads count payload word0 G1048176; when positive it overwrites
the temporary SELL_INFO quantity G1048182 with that bronze count, sets
grade1 G1048184..86, calls GetFishPriceByGrade G1048190 and stores its returned
price G1048196. Zero quote suppresses this row G1048198: a configured zero
price is valid read data but does not prove a visible sale control.

The silver path reads count+4 G104828e and sets temporary grade2 G1048298..9a;
gold reads count+8 G10483a6 and sets grade3 G10483b0..b2. Their quote calls
occur G10482a6/G10483be. These two branches visibly load the incoming
ITEM_INFO+2c for the quote argument rather than the just-written temporary
grade field. That quirk must not be rewritten into a claimed original backend
quote law or silently described as tested UI parity. GetFishPriceByGrade's
independent exact1/2/3 mapping is the recovered authoritative lookup seam.

Thus the selected available quantity is grade-specific aggregate count,
not the original general-item stack quantity. General inventory remains the
outer seed/filter, not proof that its quantity equals sum(b_cnt,s_cnt,g_cnt).

## Popup limits and arithmetic carry that SELL_INFO through unchanged

CSRPopUpShopSell.SetItemInfo Gd540ca copies SELL_INFO scalar bytes into
popup+b8 Gd540dc..ec, then copies its quote/grade fields into popup+dc/+e4
Gd5410a..14. Its fish string is stored at popup+d0. Init reads copied
quantity popup+b8 Gd53600 and stores slider maximum popup+ac Gd53606.
Slider initialization Gd53840..4c passes min0, that maximum, step1.
OnButtonClick requires selected quantity popup+b0>=1 Gd53eee..ef4.

UpdateSlideBar reads the selected value Gd53bec and stores popup+b0
Gd53bf8. It loads that quantity Gd53c9c and unit price popup+e0
Gd53ca2, performs plain32-bit MUL Gd53caa, then formats/displays that result
Gd53cae/Gd53cb8. No Guild fee/proceeds transformation or random catch
calculation intervenes in this bounded total path. Overflow wraps in the
native display; a replica may retain explicit overflow refusal.

Final fishing request branch compares copied item type popup+ec to17
Gd53ef6..f00, loads selected qty+b0 Gd53f0c, grade+e4 Gd53f12 and fish
string+d0 Gd53efa/Gd53f2c, then calls RequestSell Gd53f32. Wire is the
already recovered fish_id/grade/qty request; no general stack ID is supplied.

## item-removal receipt remains a distinct producer responsibility

ParseSell accepts absent/empty item collection and performs no RemoveItem
calls in that case; no receiver assertion makes an item removal mandatory.
Positive item rows instead invoke RemoveItem(uint64,REMOVAL_DELTA), independently
of the absolute sell_result grade-count replacement. Therefore it is incorrect
to claim client parsing requires nonempty sale.item for every fish sale.

It is equally incorrect to infer the original server always omitted it.
The actual UI dependency above proves general item state can coexist with
aggregate fish state. An original or explicitly imported general inventory
relationship needs coherent authoritative settlement; dropping its removal
semantics from an alleged complete original sale would be unjustified.
No source here establishes general quantity=sum(all grades), which stacks
to consume, original zero-stack removal policy or nonce-free retry law.

An explicitly local aggregate-only API sale can be considered separately from
native Shop UI and original general-item parity, provided no unrelated general
stack is silently modified, authoritative counts/quotes/wallets settle atomically,
and repeated nonce-free requests remain honestly distinguished from retries.
That design would be local policy, not an original fish acquisition/RNG/grant.
This evidence lane implements no transaction and makes no native pixel claim.

## Installed +15 client confirmation (2026-11-19)

The Linux lab's installed ARM ELF confirms the price quirk on the Shop
Fish-tab caller. SetTab at ELF 0x10370d4 assigns the incoming sale row
base to stack +0x58. At 0x10370e8 it forms row +0x2c, then clears
the first 16 bytes at that address with zeroed d8/d9 at 0x1037188.
The row-population path at 0x10371b4-0x10371ba fills only its first
three words, and 0x1037268 passes that row to PushFish.

PushFish preserves the input row in sb at 0x10380e8. Bronze quotes
using grade 1 from the temporary row (0x1038186 and 0x103818c).
Silver and gold set grades 2 and 3 in the temporary row, but use the
still-zero incoming word at +0x2c for their quote calls
(0x10382a0 and 0x10383b8). GetFishPriceByGrade returns zero for
grade 0 and the respective row branches skip insertion at 0x10382ae
and 0x10383c6. This Shop caller can therefore omit silver and gold
sale rows even when the server sends valid grade 2 and 3 prices.
The lab's native automatic-sale successes for those grades use a
different path. Native standalone bronze sale still needs a retained
catch test. The existing auto-sale journal pins its policy on restore,
so a retained-catch test needs a separate disposable replica or cohort.

### Development-only keep-and-sell configuration

LAB_FISHING_CASTS=keep configures retained catches and standalone
sale for the single guest selected by LAB_FISHING_TUTORIAL_PVID.
Existing lab cast-owner checks cover Begin, EndWithSell and SellFish.
In this owner-scoped mode restore still validates all journal references,
history and stock against their recorded policies and bindings. It
compares the active configuration only with the selected owner's journal.
The global, unscoped mode still requires all captured policies to agree.

The selected guest needs no prior ordinary cast journal under an
incompatible policy. The existing Development auto-sale journal can
remain on the same replica as an inactive journal. A focused test
settled an auto-sale, switched to a funded peer with the keep policy,
earned a retained fish, confirmed the sale was refused while that peer
was inactive, then switched back and sold it. The auto-sale owner's
game and journal remained exactly equal. Build, cast state, encrypted
HTTP, cohort and launcher tests passed. The live lab has yet to load
the keep configuration, and native Shop sale remains unverified.

### Live keep-mode isolation checkpoint

Registered a new managed guest, Fishing Sale QA (1000009). Applied the
explicit development preset only to that guest. The shortcut validator
now loads the pinned practice item and catalogue references when a
candidate save already contains Fishing journals, keeping all Fishing
mutations disabled during the offline validation. The preset's snapshot
comparison confirmed that all other game records and Fishing journals
matched exactly.

Rebuilt and started the isolated replica with keep mode scoped to
Fishing Sale QA. Its previous auto-sale container is retained stopped.
The new container restored Development's existing journal and all three
recovered account/game records matched the original source again. The
fresh guest started first-use local resource downloads. The retained
native catch and standalone Shop sale still need a runtime test.

## Native retained bronze catch and standalone sale (2026-11-19)

Fishing Sale QA cold-reloaded after the tutorial settlement crash, bought
10 LU003 bait and ran the guarded short-cast sequence. The replica kept
the ordinary 100.00 cm bronze catch. The success popup displayed zero
gold and the text "You have sold your Fish." despite the retained stock.
This is a separate client presentation gap.

Village menu > Inventory > Fish showed one Practice Fish priced at
10 gold. The confirmation had quantity 1/1 and a total of 10. Sell sent
the native /fishing/SellFish request. HTTP 200 returned and the live Fish
tab immediately showed No Goods Owned. The replica retained its winning
cast and both zero-quantity fish item tombstones, with no owned bronze,
silver or gold count. Bait remained 9 and the balance was 1,000,020
including the tutorial and standalone sale credits. All other game
records and Development's prior journal matched the pre-test snapshot.
Captures: keep-qa-result.png, keep-qa-fish-tab.png,
keep-qa-sale-confirm.png and keep-qa-sold.png.

### Native silver row omission and stale popup amount

The next guarded short cast on Fishing Sale QA kept a 120.00 cm silver
Practice Fish in ordinary log 2. The popup showed the record and
displayed "You have sold your Fish" with 10 gold, matching the preceding
standalone bronze sale. The stored wallet stayed at 1,000,020.
The replica had one positive general fish stack and an absolute silver
count of 1. The native Inventory Fish tab nevertheless displayed
No Goods Owned. This directly corroborates the grade-0 lookup problem
for silver. Gold's equivalent branch remains source-confirmed only.
The preceding bronze sale supplied a plausible source for the stale
10-gold popup amount, but the specific client cache write is unverified.
All other game records and Development's journal still matched.
Captures: silver-qa-catch.png and silver-qa-inventory.png.

### Isolated client patch candidate

Instrumented's `tools/patch-fishing-sale-quotes.py` creates a separate native
library from the SHA-256-pinned +15 ARM ELF. It replaces the two silver and
gold quote argument loads with the same stack-slot load bronze uses. The
preceding instructions already store grades 2 and 3 in that slot. A Thumb NOP
preserves the length of each replaced instruction and leaves flags untouched.

The candidate was generated from the extracted lab ELF. A full binary
comparison found exactly eight changed bytes at the two documented offsets.
Thumb disassembly confirmed both replacement sequences. The patch command
refused a previously patched library and an existing destination, including
when the destination was the source file. Candidate SHA-256:
`912cecd0858ace47c6246e993f45e20a14c6ba677de4d114d1974b9c1d565ab0`.

Native qualification still requires running this library in an isolated
installation, observing the retained silver and gold rows and their prices,
and confirming that each sale decrements only the selected grade and credits
the exact quote. The retained-catch popup remains a separate UI defect.

### Native silver sale with the candidate

The isolated userdebug Android lab cold-launched the +15 package with a
temporary bind mount of the candidate ELF. The running process mapped the
mounted path. On Fishing Sale QA (1000009), Inventory > Fish displayed the
previously hidden retained silver Practice Fish, quantity 1, priced at 20 gold.
The confirmation quoted 20 for 1/1. Sell returned to the empty Fish tab and
showed the sale toast. The replica's durable state moved silver 1 to 0,
bronze and gold-grade counts stayed at 0, and the wallet moved from 1,000,120
to 1,000,140. The pre-sale baseline includes 100 gold from the same guest's
daily sign-in claim during navigation.

Captures: fish-patch-silver-row.png, fish-patch-silver-confirm.png and
fish-patch-silver-sold.png in the Instrumented local/android-lab directory.
The temporary mount was detached after force-stop, then the package was
cold-launched again. The new process namespace had no candidate mount and
exposed the original +15 ELF digest. The recovered Server save retained its
SHA-256 digest. Native gold sale and mixed-grade selection remain pending.

### Native gold sale and duplicate mixed-grade rows

Two guarded native casts on Fishing Sale QA retained bronze (100.00 cm)
and gold (150.00 cm). The replica persisted one of each, zero silver, and
1,000,140 gold. The gold catch screen again showed sale wording with zero
proceeds despite retention.

After a cold launch with the same temporary candidate, the Fish tab showed
four tiles: two bronze at 10 gold and two gold at 30 gold, all quantity 1.
This is consistent with SetTab invoking PushFish once for each positive
general stack while PushFish emits every positive aggregate grade for that
fish ID. The mixed-grade UI still needs one tile per fish ID and grade.

Selecting the first gold tile offered 1/1 for 30 gold. After Sell, the
client showed one bronze tile and the success toast. Durable state showed
gold grade 1 to 0, bronze unchanged at 1, silver unchanged at 0, and the
wallet increased exactly 30 to 1,000,170. This verifies grade selection
and settlement for gold with bronze stock present.

Captures: gold-qa-retained.png, gold-qa-mixed.png, gold-qa-confirm.png and
gold-qa-sold.png under Instrumented local/android-lab. The temporary mount
was removed and a clean launch verified the original library digest in
the app namespace. The recovered root save matched its prior SHA-256.

### Duplicate tile producer in the +15 ELF

SetTab's 0x1037032 call retrieves the general inventory. Its first traversal
inserts into a temporary tree at 0x1037062 using the specialization keyed
by unsigned 64-bit instance ID. Separate catch instances therefore remain
separate through the second traversal. The 0x1037178–0x103717c quantity gate
skips sold stacks, which explains why the bronze tile appeared only once
after selling gold. Every remaining fish stack reaches the same PushFish
call at 0x103726c, with no fish-ID uniqueness check.

PushFish resolves the aggregate inventory row once by its string ID at
0x103816a. The bronze, silver and gold insertions all append to the
ITEM_INFO vector at scene +0x66c, using 0x40-byte elements. The fish ID
string is at element +0x18 and grade is at +0x2c. SetTab clears the vector
before rebuilding it. This gives a client-side deduplication boundary:
within a rebuild, suppress an already-emitted fish ID and grade using
string value equality. The Fish tab also has a separate PushItem path at
0x103727e, so any scan of this vector must distinguish fish rows from
other rows. The row deduplication itself has not been implemented.

The replica retains the separate bound catch instances as settlement
identities. The mixed-grade state regression sells the last gold stack
after cold restore, checks its exact 64-bit item delta, and submits the
same request again as a stale-tile case. The replica refuses it byte-for-byte
and keeps the bronze stack and peer state intact. Server build and the
focused state and encrypted HTTP sale programs passed.

### Duplicate tile patch candidate

Instrumented's tools/patch-fishing-sale-dedup.py accepts only the pinned
quote-fixed +15 ARM library and writes a new copy. It guards SetTab's fish
dispatch at 0x1037260, leaving PushItem and the actual PushFish call intact.
For the Fish tab it scans the current output vector for an existing row
with grade 1–3 and an exact match on the fish ID. PushFish emits all priced
positive grades for that ID in one call, so a match skips the redundant
invocation. PushItem retains the zero grade from SetTab. The string
comparison uses the existing length-aware libc++ overload and handles
both inline and heap-backed strings.

The 116-byte guard occupies zero padding at 0x210d4d0–0x210d544 in the
existing final RX page without moving the next load segment. The section
table has no overlapping file-backed section. The existing direct branch
scanner found no references into that padding. Its sole apparent hit into
the dispatch veneer was 0x1037070, where instruction-boundary disassembly
shows a backward branch to 0x103706a. The fish branch of the TBB selects
the veneer entry. Generated ELF SHA-256:
`49109ebc975ed8fd94da857a545419fb5eb810157c99e53c691e38bbcf41ca84`.

Thirty relocated Thumb emulation cases covered empty and populated vectors,
unrelated and matching fish, grade-zero rows, short and long string layouts,
embedded NUL, non-Fish tab bypass, and register/stack preservation. This
used a comparison-call stand-in to check the call ABI and arguments.
Native rebuild, render and sale qualification remains pending.

### Native duplicate tile qualification

Fishing Sale QA completed guarded cast log 5 and retained a silver Practice
Fish alongside its existing bronze fish. Wallet was 1,000,170, with one
bronze in general stack 5 and one silver in stack 7. A cold launch under
the temporary dedup candidate mapped its exact ELF digest. Inventory >
Fish showed one silver tile at 20 and one bronze tile at 10, each quantity
1. The same two unique rows survived Rank sort and switching Items > Fish.

The bronze confirmation quoted 1/1 for 10 gold. Sell showed the success
toast and left one silver tile. The durable wallet rose to 1,000,180,
bronze count fell to zero and stack 5 became a zero tombstone. Silver count
and stack 7 remained 1, and other game records matched their pre-sale
digest. The mount was removed and a cold relaunch verified the original
ELF in the process namespace. The recovered source save and recovered
account/game records in the replica matched their original digests.

Captures: dedup-qa-mixed.png, dedup-qa-rank-sort.png, dedup-qa-confirm.png,
and dedup-qa-bronze-sold.png in Instrumented local/android-lab. This run
qualified a two-stack bronze/silver inventory, sorting, tab rebuild and
one native sale. Multiple distinct fish IDs and a full three-grade inventory
remain untested in the app. Retained catches still use the sold-result popup.
