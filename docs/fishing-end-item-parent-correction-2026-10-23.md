# Fishing End item parent and native defaults correction

Original ELF SHA256
`c4646ac3817b0008b6ea387fde9c8279fd439343ccc272acdc5883fab9d00eec`.
Addresses prefixed G use the retained Ghidra/code coordinate, ELF code offset
plus0x10000. This is a read-only original-source audit and disposable HTTP
regression update; it does not establish a native catch or tutorial completion.

## Actual correction: additions belong directly under ret_data

Both ordinary and tutorial EndWithSell share ReqEndCB Gb2a308 and ParseEnd
Gb2a560. ReqEndCB calls ParseEnd on the full decoded envelope at Gb2a468,
then optionally calls ParseSell on ret_data.sell at Gb2a488. An HTTP success
or a correct server balance alone does not establish a matching native item cache.

The ARM register provenance removes the ambiguity in the older reports:

- Gb2a582 indexes fullJSON.ret_data; Gb2a588 retains that result in **fp**.
- Gb2a58c indexes that object's user; Gb2a592 retains user in **r8**.
- fp is not reassigned before the item lookup. Gb2a9ca executes **MOV r0,fp**;
  Gb2a9cc/Gb2a9d2 resolve literal item, and Gb2a9d4 calls operator[].
  Therefore the actual collection is **ret_data.item**, not user.item.
- Gb2a9ce also saves fp at stack+0x10; the later card lookup at Gb2ab5e
  reloads this same ret_data pointer. The nearby resource-user parser does not
  change the item/card parent.
- Item rows read inst_id (Gb2aa0a/Gb2aa12), added
  (Gb2aa16/Gb2aa18), and ref_id (Gb2aade/Gb2aae2), then call
  CSRInventory.AddItem. A null/missing item list skips that additive branch.

The source-compatible catch then sale ordering is:

1. ret_data.item adds the newly generated general item stack.
2. ParseEnd's nonempty fish_id adds the fish count at Gb2ae3a and updates
   the longest record at Gb2ae46.
3. ParseSell consumes ret_data.sell.item removal deltas, including the exact
   uint64 item instance and uint32 quantity at Gb2b1be/Gb2b262–Gb2b26a.
4. ParseSell publishes the absolute remaining fish counts through sell_result
   at Gb2b2a2–Gb2b2ba, and its optional user.gold synchronizes the wallet.

Placing the addition only in user.item silently skips step1. A subsequent
sale removal cannot remove a stack that the native general inventory never
received. Both tutorial and ordinary producers require the same parent repair.
Their server mutation, prices, bait policy and outcome identity need not change.

The older DataDump fishing-tutorial-settlement-contract report correctly names
ret_data.item. This finding supersedes the conflicting user.item statement in
Instrumented docs/fishing-cache-repair-boundary-2026-10-23.md. DataDump remains
read-only. HTTP assertions now require direct ret_data.item and absent
user.item, independently of the final stored quantity or wallet.

## Quest fields are optional here; no new snapshot plumbing is justified

ParseEnd unconditionally calls CSRAchieve.ParseLobbyEnter at Gb2aec4. That
alone does **not** make its three quest fields mandatory. The original client
uses permissive custom JSON conversion rather than the strict behavior one
might expect from another nlohmann build:

- Missing-key operator[] G7930f8 reaches G7931be and returns a guarded static
  null JSON object; initialization at G7931ec/G7931ee zeroes data/type.
- ParseLobbyEnter indexes dailyquest_min_stage at G844940, then invokes
  the actual string converter G728b08 at G844950 without a preceding null guard.
- The converter's null/default branch G728ba4–G728bdc writes an empty
  temporary string and returns. It does not throw a type exception.
- G844962 checks that temporary's length; only a nonempty value can replace
  the cached minimum at G844966 onward. Missing or empty values preserve it.
- Missing daily_quest and linear_quest yield empty iteration. The inspected
  body has no global quest-list clear before those loops; only supplied rows
  enter their update/removal paths.

Thus omitted fields do not establish a crash, cleared minimum or lost loaded
quest progress. An initial audit warning that treated the converter as strict
was retracted after tracing its actual null branch. Adding neutral or populated
quest fields solely to address that warning is unnecessary.

## Type17 is the sold-fish presentation

Success.Init Gd0704c obtains Fishing.GetInfo and calls SetItemInfo using
INFO+0x18, the fish_id written by ParseEnd; there is no required hardcoded demo
fish seed. GetItemData lookup is Gd0764e. The item's field+4 is compared with
17 at Gd07670. Type17 hides RE_NON_SELL (literal Gd07658), shows RE_SELL
(Gd076b6), and enters the fish branch selected after Gd0771c.

That branch renders the fish name, length/grade medal and SPR_FISH; the latter
uses thumbnail_id+"_V" at Gd07c28–Gd07c3c. Complete LOCAL practice metadata
with thumbnail FS001 therefore requests original FS001_V. The existing
FISH_LIST resource proof remains separate from an original species identity.
Type17 must not be described as the bait/item presentation: the contrasting
non-sell branch contains the BAIT artwork consumers. The fish branch uses
the fixed sold wording at Gd07dfa and displays the sale delta from INFO+0x30.

The authored tutorial auto-sale receipt matches that presentation after the
item-parent correction. Generic additive success replay is still unsafe;
the pending-cast guard and one-time duplicate refusal remain necessary.
No native rendering, cache settlement or guide27/2 success is claimed here.

## Retained catch presentation in the installed +15 build

The isolated QA guest's retained bronze, silver and gold catches reached
the type-17 success popup with no sale child. The popup still showed the
localized sold message and either zero or a previous sale amount. The
persisted wallet stayed unchanged while the catch count and general stack
increased. The displayed proceeds are unrelated to the retained settlement.

Installed +15 ELF addresses below are virtual addresses, without the
Ghidra +0x10000 adjustment:

- ReqEndCB calls ParseEnd at 0xb1a468, looks up ret_data.sell at 0xb1a47c
  and skips ParseSell when the JSON tag is null at 0xb1a484. The skip
  jumps directly to cleanup at 0xb1a48c, bypassing the sale amount reset.
- ParseSell clears CSRMFishing +0x80 at 0xb1b02c, then stores cur minus
  prev there at 0xb1b112. GetInfo returns CSRMFishing +0x50, so the popup
  reads that same word as INFO +0x30 at 0xcf7d60. Standalone SellFish uses
  ParseSell too, so it can seed the amount displayed by a later keep.
- Success::SetItemInfo chooses between RE_NON_SELL and RE_SELL using item
  use_type alone at 0xcf7670–0xcf76d8. RE_NON_SELL leads to the ordinary
  item thumbnail and BAIT2 presentation. A retained use_type-17 fish
  still needs its fish artwork, name, length, grade medal and record UI.
- The fish layout initializes the IMG_TXT_DETAIL sale counter around
  0xcf7d32–0xcf7dae. It separately looks up TX_GE_IF and sets the
  localized sold sentence at 0xcf7dd0–0xcf7e0a. The English locale
  recovered in DataDump matches the observed wording. The standalone
  sale path uses its own Shop success toast.
- CSRMFishing +0x84 is a live libc++ string, as shown by its destructor
  checking the inline/heap tag at 0xb169da. Its interior bytes are
  unavailable for a sale-present flag.

A presentation fix needs to preserve the optional sale child's presence
through to the fish popup and condition only the sale-specific elements.
The replica permits a correctly configured zero-price sale. The focused
state test now distinguishes a committed zero-price sale with an item
removal and absolute remaining counts from a keep with no sell child.
A proceeds-based visibility test would conflate these cases. No client
popup code or server runtime policy changed in this audit.

### Exact popup resource and safe visibility targets

The installed lab copy of UI_XML_RO.db and the +15 APK seed expose the
same 10,251-byte `KO/FISHING/FISH_WIN` record with SHA-256
`26618fbd1a2e120edc5b24d64f6541a3997aad4c64e0e4e89c851ea9cedeb753`.
This was read from temporary DB copies and parsed as XML. The relevant
nodes are:

| Node | Parent | Purpose |
| --- | --- | --- |
| IMG_TXT_DETAIL | RE_SELL | Gold sprite IT_CO and quantity textbox TX_GE_CO |
| TX_GE_IF | PA_GET | Localized result sentence |
| BT_GE_BT | PA_GET | Okay button, a sibling of the sentence |
| TX_FI_NAME1, RE_RECORD2, RE_NEW_RECORD | Within RE_SELL | Fish name, length, grade medal, and record banner |
| SPR_FISH | RE_FISH | Fish artwork |

This confirms that hiding just IMG_TXT_DETAIL and TX_GE_IF in a keep
would leave the fish details and Okay button available. Hiding RE_SELL
would also hide the fish name, length and record banner. Hiding PA_GET
would remove the dismissal button. The similarly named FISH_WIN1 is a
different record and has no IMG_TXT_DETAIL.

The standalone sale callback can still write the shared amount, so a
keep gate should be driven by the latest successful ReqEndCB sale-child
tag. The +15 RW PT_LOAD zero-fill ends at VA 0x28bc790 and remains within
its final 4 KiB page. A dedicated flag in extended zero-fill is a
candidate that avoids an assumed gap in CSRMFishing; it would require
verified segment bounds plus native testing. The existing dedup guard
also leaves only 12 bytes before the next file-backed segment, so its
current RX padding cannot hold the popup changes as well.

### Receipt-state patch candidate

Instrumented's `tools/patch-fishing-receipt-state.py` builds a separate
copy of the pinned release +15 ARM ELF. The successful ReqEndCB dispatch
at 0xb1a480 saves the original sale JSON tag to a dedicated byte at
0x28bc790. A null tag also clears the cached proceeds word at Fishing
+0x80. A non-null tag still invokes the original ParseSell with its
original receiver and JSON child. Both return to the same callback
cleanup, and earlier failure paths bypass the new hook.

The candidate extends the writable zero-fill by one byte within the
same page and uses 44 bytes of existing executable padding. The
direct-branch scanner found no incoming branches to the veneer interior
or the guard. Ten Thumb emulation cases at two bases checked positive,
zero and maximum sale amounts, keep-after-sale clearing, exact ParseSell
arguments and stack, and the common continuation. The emulator substituted
only the ParseSell body. Candidate SHA-256:
`a86ccb1183eaae8f3d6c73e04e7c7a07e8d2148f38f44464c7991972d98dc56c`.

This builds against the release ELF separately from the inventory dedup
candidate, which occupies the same padding. The popup widgets do not
read the flag yet. Native loader and receipt verification are pending.

### Combined popup and inventory candidate

Instrumented's `tools/patch-fishing-combined.py` builds on the pinned
quote/dedup library. It inserts a 4 KiB file gap before the writable load
and adjusts subsequent program/section file offsets. The original
virtual addresses and page mappings are preserved. The relocated receipt
guard and two visibility guards fit on the original last executable page.
The Keep path hides only the two sale nodes; the Sold path resumes the
original counter setup and localized wording. The separate item layout
and dismissal remain on their original paths.

ELF comparison found unchanged virtual addresses and byte-identical
existing section payloads except for the three expected .text veneers.
The direct-branch scan reported two apparent text-hook interior targets.
Instruction-boundary checks identify 0xcf7c04 as a backward bne to
0xcf7bf8 and 0xcf7d90 as the second halfword of the BL at 0xcf7d8e.
No direct branch into the new guard region was found. Ten receipt and
sixteen popup emulation cases passed at two load addresses. Popup tests
stubbed SetVisible and the localization manager and verified their calling
arguments and original continuations. Candidate SHA-256:
`4efa640e55c9b34aec8e1219f911cc266545042889f5c8c0e6775d6b4933f811`.

On an isolated Linux lab cold boot with the combined candidate, Fishing
Sale QA retained a 150.00 cm gold Practice Fish. The result kept its
artwork, medal, name, length and functioning Okay button. The coin and
sold sentence were absent. The replica kept 1,000,180 gold and added one
gold fish in stack 8 alongside the existing silver in stack 7. The Fish
tab then showed exactly one tile per grade, gold at 30 and silver at 20.
Peer game digest stayed the same. Captures: popup-qa-retained.png and
popup-qa-combined-inventory.png. The temporary mount was removed and the
release ELF and recovered save digest verified after relaunch. Native
auto-sale rendering with the combined build still needs qualification.

### Native auto-sale on the combined candidate

The isolated replica temporarily selected Development (1000004), whose
existing ordinary cast journal already pins auto-sale. The retained-cast
guest's recorded policy and journal remained intact. The same combined
ELF cold launched and mapped its expected digest. A guarded short cast
won log 18 and automatically sold a 150.00 cm gold Practice Fish. The
native popup displayed the coin amount 30 and the localized sold sentence.
Okay returned to the idle shore with two bait remaining.

Replica state moved from 1,000,980 to 1,001,010 gold and from three bait
to two. All fish grades stayed at zero. Peer game and fishing journal
digests matched before and after. Capture: popup-auto-sold.png under
Instrumented local/android-lab. The release ELF was restored and the
original keep-mode replica resumed. Native zero-price auto-sale and
additional fish species remain untested.

## Automatic sale with existing stock

The configured ordinary auto-sale now removes the stack created by the
current catch. Previously it reused manual sale's lowest-ID allocation,
which could remove an older fish of the same species and grade. The
native callback applies the new item before applying the sale's exact
instance removal. The server uses that ordering to keep the prior fish
and leave a zero-quantity row for the newly sold catch. This is the
local configured auto-sale rule. The original service's choices across
existing stacks remain unverified.

The regression starts with an explicitly bound bronze stack, completes
an automatic bronze sale, reloads the save, and then manually sells
the preserved stack. Build, cast and sale state tests, and the existing
encrypted sale regression pass. The mixed-stock case has no Android replay.

The first-catch tutorial already isolates the newly created item in its
sale planner. The ordinary cast regression now also covers mixed stock
over encrypted HTTP. A disposable account starts with one explicitly
bound older bronze fish and buys its bait through BuyGlobalItem.
EndWithSell adds and removes the same new full-width instance and
reports one bronze fish left. After restart, GetItemInven shows the older
stack at one and the new stack at zero. Repeating EndWithSell then
returns 10203 and preserves the save bytes. The compiled ordinary and
first-catch encrypted tests passed.

## Pending cast bait consistency

The pending cast validator now checks that each captured lure instance
still belongs to the right lure reference, is unlocked and has enough
quantity. Restore and repeated Begin use the same check as settlement.
Previously an inconsistent save could restore and repeatedly return
the pending cast's tuning before End discovered it was impossible to
settle. The validator checks only the pending cast's bait. Terminal
casts may refer to bait already consumed.

The state regression covers insufficient quantity, a lock and a
mismatched lure in separate save copies. Each refuses restore without
rewriting the file. The existing encrypted test still restores a
valid pending cast with purchased bait and completes it successfully.

Ordinary EndWithSell now validates both native form fields before looking
up the cast. A terminal log with missing or out-of-range is_win returns
2001 instead of the 10203 response that clears native consume markers.
Valid terminal requests retain the existing 10203 behavior when no later
cast is pending. The encrypted regression verifies both malformed
requests and an unchanged save. The API description also identifies
ret_data.item as the catch addition array, matching the native parser.

A cold-start regression now tests the captured automatic-sale reference
hash while a cast is pending. Changing the configured bronze price or
the fish item definition refuses restore without touching the saved
cast. With the original references, retrying Begin returns the same
log and consumes no bait. End then settles the cast for the captured
11-gold fixture quote. The keep policy excludes prices from its hash
because it pays nothing at End. This distinction concerns the local
policies and does not establish original Fishing prices.
