# Episode reward item IDs: current metadata boundary

The recovered Episode graph proves rewards and quantities, including E01
GC2x3, E03 GC3x3+GC4x3, E04 GC8x1, E09 CERUM03x20 and E10 SK13x30+SK23x30.
These declarations do not provide complete GetItem records. This bounded audit
keeps earned claim refusal for unsupported IDs; no item pool, thumbnail, use
classification, effect, sale or redemption authority was invented.

Two independent source lanes checked the current DataDump text exports and
public client tables, original UI_CSV/UI_ITEM/UI_SHOP records, and the newer
manual image-extraction text. The73 extracted TSV batches contain3626 rows
with3626 unique image indices. Exact SK13/SK23/CERUM03 tokens were absent from
that extracted text; this is not a claim that every source pixel was visually
inspected or that internal IDs must be printed in the game UI. GC2/3/4/8 likewise
have no defensible item-definition join in the scoped table/art checks.

Original UI_CSV HELP_DATA CONTENTS11_3, Modify Equipment, supplies meaningful
material names: Fire uses Flammable Material, Ice uses Coolant, Electricity
uses Lightning Box; the article identifies Mirage as their source. Extracted
images corroborate named items and historical prices: batch13/index624 Mirage
shop has those three names at x2/500; batch15/index726 inventory shows Lightning
Box and Coolant at1000; batch66/index3297 equipment goals display the corresponding
red box, blue bottle and lightning box x4. Those observations do not tie
CERUM03 to an element, prove its item use_type/effect, or recover its full row.
The numeric suffix03 is not accepted as an identity mapping.

Other extracted panels name Unusual Metal Piece, Invincible Shell, Scorching
Flamestone and Fruit-Bearing Herb. Without an exact ID join they cannot label
SK13/SK23. Item record namespaces such as IT_GCO identify original artwork;
they do not independently assign GC2 or GC8 to a particular GetItem thumbnail.
Native coupon request selector/type evidence is distinct from the missing
GetItem metadata and the original redemption pool.

Original UI_CSV has eight records and reaches exact EOF93380; its SHA256 is
73a9dc4755baf8eb84c3fa945b7dd8b10228fe73d47a945de27137de2c84dac8.
The text-bearing records are GUILD, HELP_DATA, HELP_LINK, IAP_CODE, LOCAL_AREA,
MOB_REF, SOUNDLIST and STAGE_REF. None is an original item-reference table.
A bounded web search for exact internal IDs provided no corroborating primary
source; unrelated search results were discarded.

A future enabling evidence unit is an original reference/capture or an
independently verified native/localization binding for the exact item ID,
including name, description, thumbnail, rank, use_type, effect, sell_price and
collect_qty. A reward quantity, a material name or a visually similar icon is
not that unit. No original/DataDump/private/runtime files were changed by this
audit, and no native claim or new Episode reward was attempted.

## E17 GC11 recruitment control and artwork (2026-11-19)

E17 declares exactly one GC11 in the original S01 chapter graph. The
280-pack lab replay sent a chapter reward request but retained no E17
reward marker or inventory credit under the existing server policy.

The installed +15 ELF `CSRSceneLottery::OnClickRequestGachaByCoupon`
compares the exact BT_4_ONLY control at 0xe30074–0xe30080. Its match
assigns GC11 at 0xe30086–0xe3008c, sets type 8 at 0xe30092 and joins
the ordinary owned-instance lookup at 0xe301d2. BT_4_ONLY_CHOICE is
a separate comparison at 0xe3018a that branches to the scene transition
at 0xe30510. This independently confirms the GC11 branch reported in
DataDump's GC2 coupon audit.

The retained KO/SR_SELECT/1_UI_SE_MN record from the lab's installed
UI_XML_RO copy is 34,933 bytes, SHA-256
`6785476301aea23f68a4944520fbd0dcad80749ef42d7a14abe08516805bad54`.
Its BT_4_ONLY button explicitly includes IT_4HQ_S. The neighboring
BT_4_ONLY_CHOICE instead includes IT_4SE_S. This makes IT_4HQ_S an
original GC11 recruitment-control icon, with an exact UI join rather
than a guess from its resource name. In the original UI_ITEM.jet,
IT_4HQ_S is a one-layer S2 pointing to I2 F6YBFC (0x47b31c02),
decoded payload SHA-256
`49a73d758ce9a8c3ce2e5412fd339f86430f16d013218e931fb4a81967809272`.
IT_4SE_S has a distinct I2, OR9XON.

This does not establish the historical GC11 GetItem thumbnail field,
item metadata, recruitment pool membership or weights. No display row,
claim or redemption was added. The focused Episode reward regression
now checks that even a disposable guest with all nine E17 story clears
cannot claim the unresolved coupon and retains exact game state after
refusal. TypeScript build and Episode reward regression passed.

### Type-8 configuration and paid fallback guard

In the installed +15 ELF, the GetGacha callback at 0xf74d4e checks
result code and passes the full response to CSRRefData::SetGacha.
SetGacha reads ret_data.gacha at 0xdd1366. Each row supplies type,
price, bundle_price, title, desc, ticket_id and ticket_qty. It
appends a 0x34-byte record to the vector at +0x29c/+0x2a0.
GetGacha at 0xdd47b4 searches that vector by type and returns
the object at +0xe0 if absent. The separate ad, mileage and bonus
branches do not supply a type-8 card pool in the inspected parser.
The old VSFan PCAPs show the request route but contain encrypted
reference bodies, so they cannot supply the missing response.

The confirmed coupon-only type exposed a replica fallback: absent
or zero item_inst_id could previously send type 8 through ordinary
paid settlement because the route admission only tested the instance.
The replica now returns the existing unsupported-coupon response for
native type 8 whether the enum is numeric or decimal-string and even
with an absent or zero instance. Ordinary paid requests and their
pricing remain unchanged. The API description now correctly assigns
the native 1-or-11 assertion to cnt. Focused tests preserve the
entire game state on the refusal. No pool or chance was inferred
and the running lab was not reconfigured.
The refusal reads an existing game's wallet directly, ahead of the
normal resource-clock refresh. This also preserves AP/BP anchors for
the other already-unsupported coupon instance forms.

## E12 EM02 and E13 LCOIN inventory consumers (2026-11-19)

The original chapter graphs declare EM02 x2000 for E12 and LCOIN x20
for E13. In the lab's installed +15 ELF, CSRTableShop::RefreshCurrency
loads EM02 at 0x10345f2 and LCOIN at 0x10346ba, then calls
CSRInventory::GetInstItemCnt at 0x10345fe and 0x10346c6 respectively.
ButtonEventOnBuy checks the same inventory IDs before opening its
confirmation. CSRPopUpShopBuy::SetPriceForShop selects EM02 for shop
type 4 at 0xd33e30 and LCOIN for type 6 at 0xd33e40.

CSRPopUpCardSell::UpdatePrice and CSRTableLotteryCardSell::OnReset
also count LCOIN at 0xb8880c and 0x1011e40 respectively. The recovered
English localization describes Lottery Mouse Coins as a reward for
releasing hunters of at least three stars. These consumers establish
ordinary inventory accounting for both IDs. The exact original item
reference rows, display bindings and corresponding shop offers remain
unrecovered.

The Episode reward regression covers E12 and E13 alongside E17. It
checks the original quantities, clears the story entries in a disposable
server fixture, attempts each claim and compares the complete game
before and after refusal.

### Ordinary shop reference and instance sync

In the same +15 ELF (SHA-256
`759481add6592a6e46a692d37e263cef791151a4897a8f98d9eff5ba3f0b6a34`),
CSRSyncRef's constructor binds /reference/GetShop at 0xf70f98.
CSRShop::ParseShopInfo indexes ret_data and list at 0xf0df9e and
0xf0dfa8. Its record reads id, refresh_interval, price_type, npc_id,
max_reset_cnt and type. libnative_core's InstanceSyncJsonRequest
identifies /lobby/GetShopInst as instance-sync index 5. The installed
ELF's CSRShop::ParseShopInst reads ret_data at 0xf0e750 and list at
0xf0e770. Instance records carry shop_id, refresh_datetime, reset_cnt
and item_list. The item loop reads serial, item_id, price, qty,
sold_out, product_type and res_id.

The replica now returns an explicit empty list within ret_data for
both reads. The encrypted resource-shop HTTP regression verifies the
exact success bodies and byte-for-byte save preservation on a
disposable compiled server. Original offers, shop IDs and reset
values still need source rows before these parsers can be populated.
The running Android lab was checked for readiness, and native testing
of the revised replies is pending.

### Ordinary shop purchase, refresh and reset

In the pinned +15 ELF, the three CSRSyncShop request writers add the
following fields to app_code, app_ver, market, pvid and otp:

| Request | Route literal load | Shop fields |
| --- | --- | --- |
| BuyItem | 0xf77bee | shop_id, serial, item_id, price, cnt |
| Refresh | 0xf7c4e4 | shop_id |
| Reset | 0xf7957c | shop_id, price |

The callbacks gate their success branches on result_code 1
(BuyItem 0xf7807c, Refresh 0xf7c986, Reset 0xf799fa). BuyItem then reads
achievement, user, consume_result and add_result. Its item consumption
entries read inst_id and qty, and its item addition entries read inst_id,
ref_id and added. Reset reads achievement, shop_id, user, item_list and
reset_cnt. The refresh parser reads shop_id, refresh_datetime, reset_cnt
and item_list. These observations identify receipt fields. Prices, offer
availability and reset rules still require server-side evidence.

The three replica routes return the local unavailable code 2001 with
null ret_data. Previously they fell through to a successful mock reply,
which reaches the native success branch without a shop receipt.
The resource-shop regression verifies all three refusals end-to-end over
the signed session, with byte-exact fixture save preservation. Its
separate AP/BP shop regressions still pass. Native UI verification of
the revised responses remains pending.

### Android cold-start verification

An isolated Linux lab restart loaded a byte-checked router overlay
containing only the ordinary-shop changes. The +15 app then cold-started
on the existing Fishing Sale QA guest. The server logged the native
secure exchange followed by HTTP 200 and encrypted replies from both
/reference/GetShop and /lobby/GetShopInst. Each reply was 86 plaintext
bytes and 96 ciphertext bytes. The native client reached Village with
its Daily Sign In Supply popup visible. This qualifies bootstrap with
the empty-list replies. The purchase, refresh and reset paths still have
signed HTTP coverage only.

The lab comparison checked the three recovered accounts and their game
records against the original source and both lab snapshots. All matched
exactly. The recovered source SHA-256 remained
`d8c7c860c83823c26c31d896072990a1c067d779a6e5dd766cce905e41f7c95d`.
The reversible lab overlay remains loaded. The pre-change router and
filtered transport evidence are retained under
`local/shop-sync-native-20261119/`.

### Wire shop types and reset-price records

The pinned +15 ParseShopInfo has a second top-level collection beyond
ret_data.list. It reads ret_data.reset_price at 0xf0e4ce. Each entry
supplies shop_id at 0xf0e586 and price at 0xf0e5ba. The parser looks up
the existing reference by shop_id, skips an unmatched row and appends
the 32-bit price to that shop's vector at 0xf0e60a or 0xf0e618.
GetShopResetPrice selects the vector entry using the supplied reset index
at 0xf0fff4 and uses the last element if the index exceeds the vector
at 0xf0fff8. This assumes a populated vector for that path. An absent
shop returns -1. No reset schedule values were recovered.

ParseShopInfo transforms wire type before storing it. At 0xf0e282 it
subtracts one, bounds checks the index and then reads the eight
little-endian words at ELF VA 0x1e74fb8. This yields:

| Wire type | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Internal shop enum | 2 | 3 | 1 | 0 | 6 | 0 | 4 | 5 |

Consequently EM02's internal shop enum 4 corresponds to wire type 7,
LCOIN's internal enum 6 to wire type 5, and HMEDAL's internal enum 5
to wire type 8. The two change-of-number mappings for EM02 and LCOIN
matter when constructing future reference rows. The recovered archive
names Mirage Fragments and Lottery Mouse Coins and describes examples
of stock, but the inspected references lack original shop IDs, reset
price entries, offer serials and complete item rows. The shop data and
claims remain as previously qualified.

The replica now emits an explicit empty reset_price collection alongside
list for /reference/GetShop. /lobby/GetShopInst continues to emit list.
The signed HTTP regression checks both exact payloads and save preservation.
A second +15 cold start on the isolated Fishing Sale QA guest received the
updated encrypted reference reply (120 plaintext bytes, 128 ciphertext)
and the instance reply, then reached Village. The shop-only overlay
remains loaded in the lab. All three recovered account and game records
matched the original source after the run. Ordinary offers and resets
remain unavailable because their original rows and values are missing.
The full server suite passed all 262 test programs.

### Currency detail and Hunter release

The +15 shop currency buttons pass EM02 and LCOIN into the generic item
detail flow at 0x1032df8 and 0x1032efc. The Hunter release popup and the
Lottery release table both instantiate CSRPopUpItemDetail and pass
LCOIN to its virtual Init. The factory calls are at 0xb88eaa and
0x10125e6, with Init calls at 0xb88eec and 0x1012626. The initialized
scenes are then pushed via CSRUIModalHandler. These additional literal
references open currency details. They do not issue sale or grant
requests. CSRPopUpItemDetail::Init and InitItem resolve the supplied ID
through CSRItemInfo::GetItemData at 0xcb3270 and 0xcb3d24. This gives a
direct native reason to recover the exact item table row even if the
server can already account for ordinary inventory stacks.

The existing Hunter sale evidence places actual profit selection in
GetExtra.card_sell_profit, keyed by the reference minimum rank, and
item credits in the successful SellCard receipt. The release modal
therefore corroborates LCOIN's player-visible association with release
without establishing a rank-to-quantity schedule. No positive original
row for either currency was found in this pass.

### Episode item allocator consistency

An E05 claim that needs a new capsule stack now refuses a stale next
item ID when any existing item ID is equal or higher. This matches
the new-stack rule used by local dispatch. The Episode regression
covers the greater-ID case without an exact collision and verifies
that the game data and saved bytes remain unchanged after refusal.
Existing eligible capsule stacks can still receive their original
credit. The supported reward set still uses explicit settlement rules
for E02, E05 and E18. The display catalogue adds no claim eligibility.

The Episode progress regression now exercises actual temporary-file
write and atomic rename failures for both native read and clear flags.
Both failures preserve the same progress object and the exact save.
Once the flags are committed, replaying either acknowledgment succeeds
even with the temporary write path blocked. A cold reload still
returns both flags. This qualifies the replica's deferred retry path
at the server boundary. Native battle completion remains separate.

### Village shop navigation check

On the isolated Fishing Sale QA guest, the Village SHOP shortcut
opened Package Goods. Its Best tab rendered the native message that
there were no products available, after the encrypted
/shop/GetHotDealSummaryList response. This verifies the package-shop
empty state. The ordinary Market was not reached and no ordinary
BuyItem, Refresh or Reset request was observed. Captures are retained
under Instrumented local/shop-market-*.png, with filtered transport
evidence in local/shop-sync-native-20261119/native-shop-navigation.log.
The guest returned to Village without an active battle. All three
recovered account and game records still matched the original source.

### Midgard Market native empty-catalogue behavior

The isolated +15 QA guest reached the ordinary Market through Village
Search, the Mirage introductory dialogue, and Mirage Shop on the Floor 0
screen. The client rendered Midgard Market with Fight Chip Shop, Mirage
Shop and Guild Shop tabs. The selected Mirage tab had zero currency, a
zero refresh interval display and no offers.

The circular refresh control opened the paid reset confirmation and
showed -1 Manda. Confirming it opened the local insufficient-Manda
dialogue and displayed 4294567271, which equals uint32 max minus the
guest's 400024 Manda. The replica logs contained no BuyItem, Refresh or
Reset POST following confirmation. This is consistent with the missing
shop sentinel entering the client's unsigned affordability calculation.
An explicit server refusal therefore cannot repair this UI path by
itself. The original reset schedule and an evidence-backed way to
suppress the unavailable control remain open.

Both prompts were cancelled and the guest returned to Village. No
battle or purchase was started. All three recovered account and game
records matched the original. Captures are under Instrumented
local/shop-market-mirage-*.png.

### Native reset-limit branch

The paid reset button in CSRTableShop::OnButtonClick resolves the
selected reference at 0x1032848 and the corresponding instance at
0x1032856. At 0x103285c it loads max_reset_cnt from the reference.
A zero maximum bypasses the limit check at 0x103285e. For a nonzero
maximum, the branch at 0x1032864 compares it to the instance reset_cnt
and takes the limit toast when reset_cnt is at or above the maximum.
The toast's original Korean source text at 0x1d82391 says there are
insufficient resets remaining. This branch precedes the price lookup
at 0x10328a0 and the confirmation popup.

This explains why filling in zero as a maximum cannot disable paid
reset in the empty-catalogue case. A nonzero maximum paired with an
exhausted instance has a native refusal branch, but would require
publishing a shop reference and instance that appear to have used
resets. Those rows were not recovered. CSRTableShop::ShopReset is
separate despite its name: its call at 0x10344ee targets
CSRSyncShop::RequestShopRefresh. The paid button above is the path
that needs a missing-price guard or recovered reference data.

### Offline missing-price guard candidate

A private, hash-guarded +15 candidate moves the reset-price lookup before
constructing the paid confirmation. Negative results branch to the existing
limit toast; nonnegative results retain the original popup setup. The
candidate reuses the existing instruction window at 0x1032868–0x10328ad
and relocates that window's sole PC-relative literal. The replaced string
self-alias check compared a local stack destination with an instance-model
source, which cannot alias. The replaced zero store at stack +0x10 was
already covered by the preceding vector zeroing.

The bounded disassembly check found one incoming branch into the window,
to its first instruction, and one reader of the adjusted literal inside
the enclosing handler. The generated candidate SHA-256 is
`0d8536d954d543fdcb2049e28a82ee9e3634171e29c6597b6bed781b04b99c36`.
The builder and binary are under ignored local/shop-sync-native-20261119.
The candidate remains offline pending native verification of both the
missing-price path and the normal confirmation path with a known price.

The candidate passed a bounded Thumb execution check with stubbed native
calls. At the handoff to the unchanged popup code, the original and
candidate matched on the stack frame and preserved registers for prices
0, 19 and signed32 maximum. For -1 the candidate reached the existing
toast before constructing a popup or writing to that stack frame.

A temporary bind mount then qualified the missing-price path in the
isolated Linux Android lab on Fishing Sale QA. The same Market reset
tap left the guest on the Mirage Shop tab and displayed the native
“All possible reset times have been used” toast. It opened neither
the paid confirmation nor the misleading Manda shortfall. The
server log showed no Reset, Refresh or BuyItem request from the tap.
Capture: Instrumented local/shop-market-guard-toast.png. The existing
toast is reused for unavailable pricing, so its wording implies a
limit even when the catalogue is empty. A priced row still needs an
end-to-end Android test.

The original library hash was verified after detaching the mount,
and the original app restarted. Candidate staging files were removed
from the emulator and container. All three recovered account and game
records matched the source, which retained its original SHA-256.

### Empty schedule on an existing shop

A separate bounded execution test runs the original +15 reset-price
vector lookup at 0xf0ffe8. The populated fixture [3, 11, 19] returns
each indexed value and repeats the last value for indices 3 and
0xffffffff. A single zero-price entry returns zero. With an empty
vector and a null begin/end pair, the last-entry fallback reads four
bytes at 0xfffffffc. The read happens inside GetShopResetPrice before
the button guard can inspect its result.

The Android test above covered an absent shop, which returns -1 before
entering the vector lookup. A future partial catalogue must avoid
exposing a reachable paid reset for an existing shop with an empty
schedule unless the lookup itself is guarded. The evidence harness is
local/shop-sync-native-20261119/check-reset-price-vector.py. No empty
schedule fixture was sent to the Android client.

A second private candidate extends the verified button guard with an
empty-vector check in GetShopResetPrice. The hook at 0xf0ffe8 transfers
to a leaf sequence in the zero-filled tail of .text at 0x1bd46b8.
The sequence performs the displaced load, compares begin and end,
and takes the original -1 return path when they match. Otherwise it
returns to the original indexed and last-price selection code. It
adds no external calls and preserves the original stack frame.

The execution harness compares the candidate with the original across
zero and positive prices, in-range and out-of-range indices, and the
maximum signed price. Null and reserved empty vectors both return -1
with the candidate. The combined candidate SHA-256 is
`93590b67fa0e08aa15bd3fd29fa3d98a048c032b3621bd36f9b6117883d0d4c7`.
It remains offline. The earlier Android result still qualifies the
button guard for an absent shop. Android coverage of existing-shop
empty and populated schedules remains pending.

### Combined guard Android verification

The isolated Fishing Sale QA guest cold-started with the combined
candidate temporarily mounted. A lab-only router supplied two authored
reference and instance pairs, with no offers in either shop. Mirage
wire type 7 had an empty reset-price schedule and Guild wire type 8
had one authored price of 19 Manda. Both reset counters started at zero
with a cap of three. The client rendered a countdown for each instance,
which distinguishes this run from the earlier absent-shop case.

The Mirage reset tap stayed in the Market and showed the existing
reset-limit toast. The Guild reset tap opened the normal confirmation
showing the exact 19 Manda. Confirming it sent one signed /shop/Reset
request with price and shop_id keys. The existing replica refusal
returned the client to the Guild tab with “Your Veteran Class is not
high enough.” That wording is the client's response to the local
refusal code and does not establish an original veteran requirement.
The QA guest's gold, paid/free Manda and item records matched the
pre-existing lab snapshot. No offers or reset settlement were added.

The original client library and pre-test router were restored and
hash-checked, the original app relaunched, and the three recovered
account and game records matched the source exactly. Captures are
under Instrumented local/shop-market-fixture-*.png and the filtered
transport record is local/shop-sync-native-20261119/native-reset-fixture-transport.log.

### Reset refusal message

CSRPopUpBasic::ShopResetCB compares its callback argument with 1 at
0xb7dbb2. Success calls SetShopReset. Every other argument takes the
same branch, which resolves the literal at 0x1d6cb23 through
CGMDataMgr::GetLocalizedText and displays a toast. The original literal
says the VIP level is insufficient and matches the Veteran Class
message captured in Android. The callback then closes the popup.

The toast branch has no per-error selection and never reads the
server's error string. Changing the replica's unavailable code to
another non-success value cannot select a different native message.
The signed HTTP refusal tests still pass with the existing code.
No successful reset or server-side Veteran Class rule was inferred.

### Original currency art and historical release amount

The retained Korean UI_XML_RO records match the native currency controls.
KO/SR_SHOP/HUNTER_SALE (4,983 bytes, SHA-256
`d231005603629c4f26c2d230c0e308a05fd42135c6daeafa7eed2478666b6d0f`)
uses IT_RC_S under BT_MY_IT, alongside TX_MY_CO. Its native counterpart
counts LCOIN at 0xb8880c and opens that exact item from the currency
button. KO/SR_ENHANCE/1_SR_EN_LI/2_HT_SELL_2 independently gives the
release currency button the same sprite. KO/MIRAGE/MIRAGE_SHOP
(5,787 bytes, SHA-256
`f1f28107f153ccc8e5ede005835f468704dbd6e019a46446db47a7e7c5f9c248`)
binds its currency button to UI_ITM_95. The installed Midgard Market
Mirage Shop tab uses internal type 4, whose native count is by EM02.

The original UI_ITEM.jet SHA-256 is
`4b4350559330947254764f795902b2f66ea48826290316b9eb2bd295bd446eda`.
Its one-layer records resolve IT_RC_S to I2 1AJ8V3D and UI_ITM_95
to I2 445UBQ. These are original UI artwork associations. The exact
GetItem thumbnail fields still require a retained reference row.

The archived Japanese rank-up guide gives a concrete historical example:
releasing a naturally three-star Hunter yields eight Chu-coins, enough
for two three-star trainers. This was verified in the retained
rankup_20190331.html body (SHA-256
`723c842e1bd1a5871fe76f81c9b21e96d6a40a1968f970a31b1210b92416eb72`).
The prior archive summary also attributes it to a November 2019 capture.
The example supports a historical rank-3 amount. It does not recover
the final-version card_sell_profit table, other ranks, or the item
metadata. No profit row or Episode claim was activated.

### Lab-only currency previews

New Linux development replicas can set
LAB_EPISODE_SHOP_CURRENCY_DISPLAY=1 at creation. The launcher translates
it to BLUSTONE_LAB_EPISODE_SHOP_CURRENCY_DISPLAY=1. GetItem then appends
EM02/UI_ITM_95 and LCOIN/IT_RC_S when the exact IDs are otherwise absent.
The sprites are original currency-button art. The names and neutral
display metadata are local projections for the preview. Existing
inventory references take precedence.

The focused regression compares the complete default catalogue with the
projected response, checks that inventory validation excludes the preview
rows and verifies that the E12 and E13 claims still refuse after all
story flags are set. The server build, Episode reward and Hunter sale
regressions, and Linux launcher unit tests passed. Native rendering of
these new previews remains to be tested. The running lab used its prior
configuration for this checkpoint.

### E12 and E13 native chapter tiles

A reversible lab router overlay used the exact two preview rows produced
by the compiled opt-in server. The isolated Fishing Sale QA guest
cold-started with the original +15 library, fetched GetItem over the
encrypted connection, then opened Airport > missions. In the Season 1
list, Episode 12 rendered the Mirage Fragment sprite and Episode 13
rendered the small Lottery Mouse Coin sprite. Both icons appear in
Instrumented local/shop-market-episode-preview-e12-e13.png.

The test scrolled the list without opening either chapter. There was
one Episode Read acknowledgment during navigation, with no difference
in persisted read, clear or reward flags and no Reward request. The QA
wallets and items matched the pre-test snapshot. The previous lab router
was restored and hash-checked, and the original app relaunched. All
three recovered account and game records remained exact.

### E15 and E16 recruitment control bindings

For GC9, CSRSceneLottery::CreateRainbowScrollCell counts the exact
inventory ID and loads RE_SE_CS_CHOICE. It passes GC9 to
CSRItemThumb::factory at 0xe369c2 and places the resulting thumbnail
in PA_SE_ITEM. The original KO/SR_SELECT/1_UI_SE_MN record supplies
that empty panel. The GC9 artwork is therefore selected at runtime
from the item reference on this path.

For GC10, CSRSceneLottery::CreateDefaultGachaCell counts the exact
inventory ID at 0xe38712. When nonzero, it enables the IT_10FREE_S
sprite at 0xe387cc and disables the competing IT_MIXMD_S sprite. The
original UI_ITEM.jet binds IT_10FREE_S to I2 10QJZC0, decoded SHA-256
`1c0c7318a884e4df91aa31e861392e8637eab17b2e165be16b436e65e85c62c2`.
This establishes an original GC10 control icon. It does not recover
the exact GetItem thumbnail field.

The exact BTN_RECRUIT_SCROLL_PREMIUM_10_1 branch obtains a GC10
instance at 0xe3094e, copies its 64-bit ID and stores internal selector
7 into the purchase callback capture at 0xe30a2a. The result retry
code also looks up GC10 and inserts the instance into its retry
payload. A separate callback-to-wire trace is required before
enforcing selector 7 as a coupon-only route value. No catalogue,
redemption, or reward settlement was changed.

The GC10 callback-to-wire trace now closes. The confirmation closure
places captured selector 7 into LotteryShot's type at 0xe3ff6c and its
64-bit coupon ID into ticket_id at 0xe40026. ProcessGachaVideo reads type
at 0xcddf54 and forwards it to RequestGachaPremium at 0xcde2c2. The
writer serializes it as gacha_type at 0xf6490a, next to item_inst_id.
The replica now applies the existing unsupported-coupon response to
type 7 as well as type 8, even when the instance is omitted or zero.
The focused regression covers numeric and form-string selectors and
verifies whole-game preservation. Ordinary paid controls still pass.
Build, recruitment prices and Episode reward regressions passed.

### Lab-only E16 and E17 coupon previews

The isolated native E16 finale recorded Story 09 and the chapter
clear, then requested `/episode/Reward`. The recovered chapter table
specifies one GC10. The current settlement whitelist does not admit
GC10, so the saved chapter clear remained present without a reward
marker or item grant. The default-mode regression now covers E16 with
all story clears and the parent clear present, and verifies that a
refused request preserves the entire save byte for byte. The original
GC10 item row and coupon recruitment pool remain unrecovered.

A new Linux development replica can set LAB_EPISODE_COUPON_DISPLAY=1
at creation. The launcher maps it to BLUSTONE_LAB_EPISODE_COUPON_DISPLAY.
The opt-in appends missing GetItem display rows for GC10/IT_10FREE_S and
GC11/IT_4HQ_S. It uses the original recruitment-control art with local
labels and neutral display metadata. Existing inventory references
take precedence. The inventory catalogue and previous preview flags
keep their existing behavior.

The focused regression compares the default and opt-in catalogues and
checks both claims and both coupon-only draw types with the display
flag enabled. The whole fixture game stays unchanged on refusal.
The build, Episode reward and recruitment price regressions, and
Linux launcher tests passed. Native coupon tile rendering is pending.

The +15 client on Fishing Sale QA cold-started with a temporary router
that published the exact two compiled coupon preview rows. Airport >
missions rendered both icons in the Season 1 list. The E16 and E17
chapters were left unopened. The encrypted log recorded GetItem and
GetLog, one Episode Read acknowledgment, and no reward or recruitment
request. The QA guest's Episode progress, Manda and items matched the
prior lab snapshot. During navigation, the Daily Sign In Supply popup
reopened and an input initiated its ordinary claim. The UI displayed
100 gold and 20 Veteran EXP on the QA guest.

The previous router was restored and hash-checked. The original app
was relaunched, and all three recovered account and game records
matched the original. Evidence is in Instrumented
local/shop-market-coupon-preview-tiles.png and Server
local/shop-sync-native-20261119/native-coupon-preview-transport.log.

### GC9 selected-Hunter request boundary

CSRPopUpCardBook::HunterPick resolves a GC9 owned instance at
0xb80e54. The selection flow calls RequestGachaSpecific at 0xb823f0.
That writer uses /world/UseItem at 0xf63df0 with the shared auth fields
and the two additional keys inst_id and target_ref_id. The separate
GachaSpecificList writer uses /shop/GachaSpecificList with the five
shared auth fields. The selection list response, original eligible
Hunter rows and use receipt still need verification.

The compiled quick-advancement HTTP test now supplies an already-owned
GC9 in a disposable fixture and sends a signed request with the exact
selected-Hunter field set. The request refuses with the save byte-for-byte
unchanged even when SU1 advancement is enabled. The existing valid SU1
transaction and cold replay checks still pass. No GC9 grant or redemption
was enabled.

### Native selectable-Hunter list response

The GachaSpecificList request wrapper's callback at 0xf69b88
locates ret_data and passes it directly to
CSRPlayData::ParseSelectGachaList at 0xf69c52. The parser clears its
existing string vector and converts each response element to a
string at 0xb58844. The replica now returns an authenticated empty
array at ret_data. The previous generic success object contained
metadata values that the selector could try to convert to IDs.

The signed quick-advancement HTTP test verifies the exact empty
response, refusal of the native GC9 use packet and unchanged save
bytes, followed by the successful SU1 control. No original eligibility
rows were recovered. The GC9 selection screen and the native successful
redemption receipt still need verification.

### Selected-Hunter redemption receipt

The installed +15 RequestGachaSpecific writer binds a request closure
whose vtable is at 0x217d090. Its response invoke at 0xf69f44
captures the decoded reply, and the follow-on closure vtable at
0x217d0d0 leads to the consumer at 0xf6a270. The result-code check
at 0xf6a2a6 gates the successful response path.

The consumer reads ret_data.gacha at 0xf6a33e and passes it to the
achievement parser. It iterates gacha.card, parsing each owned Hunter
record at 0xf6a412 and adding it to inventory at 0xf6a45a.
The optional gacha.point object carries prev and cur for mileage.
The consumer supplies the sibling ret_data.consumed_item_list to CSRInventory::UseItem
at 0xf6a6be. That parser reads full-width inst_id and qty, the quantity
to remove from the owned item stack. The Hunter selection UI passes
the result on to its GachaResult scene. This is a distinct receipt from
the SU1 advancement response on the same URL, whose card.target_inst
updates an existing Hunter.

These observations recover the success receipt's main consumers.
Original eligibility data, result presentation fields, initial Hunter
policy and original mileage values remain unresolved. The replica
continues to refuse selected-Hunter redemption.

### Lobby selection lists and the four-star marker

The recovered libnative_core PlayUserInfo parser independently shows
two bootstrap producers. It populates the three-star selection vector
from ret_data.gacha_specific and stores
ret_data.gacha_specific_only_4 as a session marker. These paths skip a
null field. CSRPopUpCardBook mode 1 (GC9) reaches GetSelectGachaList at
0xb7ef2e and resolves each supplied ID through GetCardData. Mode 3
(GC12) reads the separate gacha_specific_only_4 marker at 0xb7f0be
and resolves its entries through the same card catalogue. The titles
are explicitly three-star and four-star respectively, and the
visible entries are grouped by reference role.

The lobby now publishes explicit empty arrays for both fields. This
gives the returning client an empty eligibility snapshot, including
after a session previously exposed selectable rows. The separate
GachaSpecificList read continues to return the same empty three-star
list. The signed HTTP regression verifies both bootstrap fields,
empty list sync and unchanged save bytes on GC9 use refusal before
the valid SU1 control. Exact original eligibility rows and native
scene testing for these bootstrap fields remain pending.

The four-star selector's installed +15 loop computes the marker array's
element count from its begin/end pointers at 0xb7f11e–0xb7f128. With
an empty array it exits at 0xb7f142 before any indexed access. The
recovered SetPlayMarker implementation replaces array values rather
than merging them, so an explicit empty array replaces a populated
marker. The three-star parser independently clears its vector before
iterating the input.

A temporary Linux lab overlay applied exactly the two compiled bootstrap
fields. The original +15 app cold-started on Fishing Sale QA, completed
encrypted lobby entry and reached the Village Event overlay. No UI input
or coupon grant was needed. This verifies bootstrap acceptance. It does
not verify opening either picker with an owned coupon. The previous
lab state module was restored and hash-checked, the app was relaunched,
and all recovered records and the source save hash matched.

### GC9 attendance label and artwork boundary

The installed +15 seven-day attendance cell compares the reward
against GC9 at 0xd5f2f4 and uses the Korean localization key
3지명 의뢰서 at 0xd5f320. The retained localization table maps that
key to “★3 Selection Recruit” in English. The adjacent GC12 branch
uses 4지명 의뢰서, which maps to “★4 Selection”. This independently
ties the exact item IDs to player-visible selection labels.

The 28-day GC9 branch at 0xd5abe6 selects GC_LIGHT. The retained
KO/SR_REWARD/DAILY_CELL XML binds GC_LIGHT to DRW_3SE_BG, a glow
layer. This exact association identifies attendance decoration and
does not establish a GC9 item thumbnail. The E15 regression now pins
the original one-coupon reward and verifies refusal with an unchanged
game after all required story flags are set in a disposable fixture.

### GC9 result scene and receipt nesting

A register-level follow-up corrected the recorded receipt hierarchy.
At 0xf6a33c the consumer saves ret_data on the stack, then keeps
ret_data.gacha in r4 at 0xf6a344. The card lookup at 0xf6a356 and point
lookup at 0xf6a53c both use that gacha object. Only the consumption
lookup at 0xf6a6b6 returns to the saved outer ret_data. Thus the wire
receipt needs gacha.card, optional gacha.point, and a sibling
consumed_item_list. The generic advancement receipt remains separate.

The selection callback at 0xb824c8 constructs a result object from
the returned ID pair using RESULT::RESULT(uint64_t) and dumps it into
the scene-local gacha_result field. RESULT::dump and RESULT::parse
agree on ref_id, inst_id, index_id, is_duplicate, is_skin and a reward
pair containing ref_id and qty. CSRPopUpGachaResult::SetResultData
feeds its scene entries into that parser. These fields describe the
client-created presentation DTO, rather than additional required
fields at the root of the server reply.

The item metadata, original eligibility, initial Hunter rules and
mileage amounts remain unrecovered. No change to live routing or
settlement was made in this checkpoint.

### Historical Rainbow Scroll eligibility observations

The raw English forum bodies in Blustone-DataDump under
`sources/community/raw/forum-en-2026-10-05/pass2/body` preserve several
different kinds of roster evidence for the three-star picker.

| Archived post | Observation | Evidence boundary |
| --- | --- | --- |
| [399970](https://web.archive.org/web/20201201180758/https://bs.visualshower.com/forum_en/399970), comment 400699, February 2018 | A player explicitly recommends obtaining Hermes with the 28-day Rainbow Scroll. | Direct eligibility report. |
| [937515](https://web.archive.org/web/20191018114846/https://bs.visualshower.com/forum_en/937515), July–August 2018 | The owner of a Rainbow Scroll considers selecting Karl or Hermes. | Corroborates Hermes and identifies Karl as a candidate. No selection outcome is reported in that exchange. |
| [976505](https://web.archive.org/web/20190723090149/https://bs.visualshower.com/forum_en/976505), comment 977223, September 2018 | After asking whom to choose and receiving a recommendation for Bibi, the original poster reports receiving Bibi. | Player-reported outcome in the picker thread. The surrounding name list describes the poster's collection gaps, so it cannot serve as a transcription of the picker. |
| [631414](https://web.archive.org/web/20201129201054/https://bs.visualshower.com/forum_en/631414), comments 631451 and 632471, April 2018 | A reply names Edward and Papillon as reported additions and says Bright and the twins were unavailable at the time. Another describes a limited pool. | Edward and Papillon are secondhand positives. The exclusions are date-bound. |
| 380744, February 2018, retained under `get-body/body` in the same archive | A player reports that Vincent was unavailable through the selection scrolls and required Guru 3. | Historical exclusion. The forum census separately records a reported grade change, so the current grade cannot establish historical eligibility. |

Posts 976505 and [308959](https://web.archive.org/web/20201204052617/https://bs.visualshower.com/forum_en/308959)
point to four September and two January picker screenshots respectively.
No matching attachment basename was found in the shared files. Requests
for all six exact Wayback image URLs returned HTTP 404. Names, role order,
and any omissions visible only in those screenshots remain unverified.

Together with the native list-driven picker, the reports give specific
historical candidates and date-bound exclusions. Preserve the observed
roster dates when comparing future footage or raw lists. The installed
client's complete eligibility list and settlement policy remain open.
This evidence checkpoint changes no runtime policy or save data.

### The native picker uses reference IDs without checking grade

In the installed +15 ELF, the three-star selector iterates the
`GetSelectGachaList` vector in 12-byte string steps at 0xb7ef5c. Each
entry goes directly to `CSRCardInfoContainer::GetCardData` at 0xb7ef6c.
The subsequent string comparison skips catalogue records whose leading
string equals `NULL_STR`. The literal at 0xb7f098 plus the Thumb PC at
0xb7ef42 resolves to GOT slot 0x021ab04c, which relocates to the exported
`NULL_STR` object at 0x021ce3d8. The accepted branch calls
`CSRCardInfo::GetRefRole` at 0xb7efd4 and appends to that role's vector
at 0xb7ef4e or 0xb7f01a. This loop preserves incoming order within each
role and applies no grade check or deduplication.

The recovered `libnative_core/SelectGachaList.cpp` independently
describes clearing the old vector and storing string-converted JSON
entries in input order. Future server eligibility rows should therefore
use exact, unique catalogue reference strings and preserve observed
ordering. A server roster based on the entire three-star catalogue would
make extra resolved rows visible in this client. The historical
candidates can be joined to the recovered catalogue as 012 Karl Steiner,
023 Hermes, 040 Bibi, 041 Edward and 043 Papillon. These joins identify
the characters for future comparisons while the dated eligibility
evidence remains separate.

### Special Supply refresh also replaces the three-star roster

The installed +15 callback `CSRSyncSupply::ReqRefreshSpecialListCB`
checks transport success and result code 1 at 0xf8977e–0xf89784.
It extracts `ret_data` at 0xf897f0 and skips the refresh if that value
is null. Otherwise it reads `ret_data.special` at 0xf89804 and then
`ret_data.gacha_specific` at 0xf89912. The latter goes to the same
`CSRPlayData::ParseSelectGachaList` parser at 0xf8991a. This is a third
direct writer of the three-star vector, alongside lobby and the shop
list request. This callback has no corresponding four-star marker write.

The replica now includes an explicit empty `gacha_specific` array
alongside existing `special` rows in `/supply/RefreshSpecialList`.
Any future nonempty eligibility policy must keep all three response
surfaces consistent so a normal supply refresh cannot discard or
substitute the published roster. The complete original list, redemption,
and an opened native picker remain unverified.

### The Airport gates selection controls on owned coupons

The installed +15 Airport builds its selection controls from the
ordinary play-data inventory. `CreateRainbowScrollCell` resolves the
literal GC9 and calls `CSRInventory::GetInstItemCnt` at 0xe36870.
It exits on a zero count and otherwise formats the unsigned count
for the cell at 0xe368ea–0xe368f4. The GC12 selection counterpart is
`CreateChoice4RankScrollCell` at 0xe372f0, which resolves GC12 and
calls the same inventory function at 0xe37338. Mode 3 confirmation
then resolves a GC12 instance through `GetItemInst` at 0xb80dcc.

The similarly named `CreateOnly4RankScrollCell` at 0xe37854
counts GC11 at 0xe3789c. This is the distinct random four-star control
described in the E17 audit. Its presence or count cannot verify the
GC12 selection picker.

Special Supply refresh updates the pending supply vector and the
three-star eligibility vector. Its callback has no ordinary
inventory update. Publishing selection IDs alone therefore cannot
make an Airport selection control appear for a guest with zero
coupons. A native picker test needs a disposable guest with the exact
owned coupon in ordinary inventory and a separately supplied roster.

### Original Airport selection-control art

The retained `KO/SR_SELECT/1_UI_SE_MN` record from Instrumented's
`instrumented-seed-complete-ui-delta-v2/UI_XML_RO.db` matches the
installed copy's 34,933-byte digest recorded in the E17 audit above.
The XML binds `RE_SE_CS_CHOICE/PA_SE_CS_AP_CHOISE` to `IT_3SE_S` and
`RE_4_ONLY_CHOICE/BT_4_ONLY_CHOICE` to `IT_4SE_S`. These are Airport
control icons for the GC9 and GC12 picker paths.

The 1,655,400-byte `UI_ITEM.jet` in Server and the independently
retained DataDump extraction both hash to
`4b4350559330947254764f795902b2f66ea48826290316b9eb2bd295bd446eda`.
The bounded resource index reached exact EOF and resolved each
S2 to one local I2 dependency:

| Control sprite | I2 | Decoded I2 SHA-256 |
| --- | --- | --- |
| IT_3SE_S | 525T25 | `22f6dcb536c72b71290618f37729607799d2192273a565065c1c47f54f17eb8d` |
| IT_4SE_S | OR9XON | `34ea5e941792a6241fc4aaf00c28b2adb0c0e243a1fe3c6c9e734dbb2f4f1047` |

This recovers the original control art for a future isolated
fixture. Original GetItem thumbnail and item metadata remain open,
and the coupon controls have yet to be opened with an owned fixture.

### Exact coupon IDs in the ordinary inventory response

The signed HTTP fixture exposed a transport mismatch before the Airport
could use an owned GC9 with an instance ID above JavaScript's safe integer
range. `/lobby/GetItemInven` emitted the persisted decimal string as a
quoted JSON value. The native `ParseUserItemInven` consumes a numeric
uint64 for each absolute row, as documented in the expedition item repair
audit. The route now shares the existing inventory repair serializer,
preserving the full numeric token, quantity, lock and any optional
instance fields. The saved representation stays lossless.

The disposable fixture checks all three roster responses, the ordinary
inventory's unquoted `9007199254741001` instance ID and quantity one,
and unchanged owned inventory across the reads. The roster reads and
refused GC9 use preserve the save byte-for-byte. The ordinary inventory
route can settle independent shop counters on read.
This repairs the inventory transport shared by other owned items.
Native Airport and redemption testing are still pending.

### Lab-only selection coupon item references

The existing development-lab coupon preview now publishes GC9 and
GC12 through `/reference/GetItem` alongside its GC10 and GC11 rows.
It binds the original Airport sprites IT_3SE_S and IT_4SE_S to local
display-only definitions. The names follow the recovered English
attendance labels. Rank, use type, sale price and the remaining metadata
are inert fixture values, since the original GetItem records are missing.

The Linux lab uses its existing `LAB_DEV_SHORTCUTS=1` and
`LAB_EPISODE_COUPON_DISPLAY=1` launch settings for this opt-in. The
preview does not grant coupons, publish eligibility or settle rewards.
The focused test checks the default and internal reference tables,
the four opted-in rows, and that the two owned selection coupon
fixtures are refused without changing game state. Native interaction
with an owned coupon and a populated picker remains pending.

### Native selection controls and empty pickers verified

The Linux +15 client opened both native selection pickers on Fishing
Sale QA after the isolated shortcut supplied one GC9 and one GC12.
The route is Village lower level → Recruit → search for Outfits or
Hunters → Recruit Hunters. Earlier references to the Airport picker
describe the selection controls' scene assets. The Airport NPC is a
separate navigation path.

The running lab build lacked the new item-reference rows. With coupons
seeded and those rows absent, login reached the post-lobby requests
but stopped at PV_INVALID_RESPONSE. A temporary lab router overlay
published only the two compiled inert coupon definitions. After retry,
the client reached the Village. Recruit Hunters showed both controls
and Requests 1 for each, with distinct original artwork. Each button
opened its correctly titled picker with four role tabs and no visible
Hunter rows on the default tab. The server recorded no UseItem request
during the picker test, both coupon quantities remained one, and all
peer account and game records matched the pretest backup.

Captures in Instrumented local/ are picker-recruit-counts.png,
picker-three-empty.png and picker-four-empty.png. The lab router and
lab save were restored through the existing backup flow. A populated
roster and successful redemption remain unverified.

The launcher now checks the live lab's GetItem response for both
selection references before stopping the app or mutating the save.
The older restored replica refused the shortcut at this check, with
its container start timestamp unchanged. Launcher tests verify that
a partial catalogue triggers no stop or mutation commands and that
both rows satisfy the preflight.

### GC12 shares the selected-Hunter request and receipt

In the installed +15 ELF, `CSRPopUpCardBook::HunterPick` resolves
mode 3 to GC12 at 0xb80dcc and mode 1 to GC9 at 0xb80e54. Both paths
copy the owned item record into the same stack buffer and converge
at 0xb80ec0. The common confirmation closure stores the full instance
ID at offset 0x28. Its invoker loads both words at 0xb823dc and calls
`RequestGachaSpecific` at 0xb823f0 with the selected reference string.
Both modes therefore use the same `/world/UseItem` fields and success
consumer. The coupon type is determined by the owned instance,
while the two eligibility sources remain distinct.

The signed HTTP regression now hydrates both coupon IDs above the
JavaScript safe integer range through ordinary inventory, checks the
exact numeric tokens, and exercises the shared selection packet for
each owned coupon. Both refuse with the persisted save unchanged.
This covers the replica's current refusal path. The original
redemption policy and a native successful receipt remain open.

### Guest-scoped Hermes picker fixture

A current development lab can publish one three-star reference, Hermes
(023), using LAB_SELECTION_PVID with the coupon display option and the
later-episodes profile. The Linux launcher excludes recovered IDs and
the lab startup checks existing guest ownership. The shared roster
provider is used by lobby, Special Supply and the shop list. It emits
023 only for the configured guest and only when that reference exists
in the active card catalogue. The historical Hermes evidence is in
the forum table above. The single-row roster is a test fixture.

The compiled signed HTTP regression verifies all three owner responses
and all three empty peer responses using separate P-384 transport
sessions. The four-star marker stays empty. Shop and Supply reads
preserve save bytes, as does a refused redemption targeting the
visible Hermes row. Native rendering of the populated fixture remains
pending.

### Historical four-star eligibility and Windblade fixture

The recovered raw forum bodies distinguish the four-star selection
request from random four-star recruitment. On November 13, 2019,
comment 1268351 in [post 1268259](https://web.archive.org/web/20230325130505/https://bs.visualshower.com/forum_en/1268259)
explicitly identifies Windblade as selectable from the day-28
four-star request. The recovered catalogue associates Windblade
with reference 052.

The archive also places limits on extrapolation. September post
1230457 reports Audrey missing at the time. December 23
[post 1294160](https://web.archive.org/web/20200925210912/https://bs.visualshower.com/forum_en/1294160)
names Junia, Lawrence, Monica, Blondie and Westfield as examples
outside the selection list. The later [post 1301534](https://web.archive.org/web/20201024092424/https://bs.visualshower.com/forum_en/1301534)
reports Audrey, Junia and Sofia in the selection. These are dated
player observations, including a reversal for Junia, and do not
establish the final roster or any random draw weights.

The existing guest-scoped lab mode now places Windblade alone in the
four-star lobby marker when 052 is published in the active Hunter
catalogue. The three-star shop and Supply paths still carry only
their own roster. The signed fixture validates both owner markers,
empty peer/default markers and refused redemption for both visible
targets with unchanged save bytes. The populated native pickers
and successful redemption remain pending.

### Populated picker thumbnail dependencies

The +15 picker builds each row through
`CSRPopUpCardBook::CreateData` → `CommonData`. The latter sets the
reference ID on a transient card at 0xb805c8, copies the catalogue
minimum rank into that card at 0xb805ce–0xb805d2, and initializes a
thumbnail at 0xb805f6. `CSRThumbCard::InitChar` retrieves the card's
resource prefix at 0x10563f8 and calls `SetThumbnail` at 0x1056404.
That function calls `SRGetResThmID` at 0x10587b2. The resolved
suffix literal at 0x1d6c342 is `_TH`.

The later-episodes profile selects the body, Q, effect, and sound
packs for both Hermes and Windblade. The live workspace Q-pack
bytes match the existing original pack pins. The bounded JET audit
reached exact EOF and resolved the original one-frame thumbnail
animations through the following sprite/image pairs:

| Hunter | Animation | Sprite | I2 | Decoded I2 SHA-256 |
| --- | --- | --- | --- | --- |
| Hermes | C023_TH | C023_THN | 1B4CP8F | `49959f16e667cc3655543b7830e6eb6134dcde7128e0b5007da238d46808df54` |
| Windblade | C052_TH | C052_THN | 20W0AG | `8efb42253177fe4f57743b646be4d660aa631e5846b49f0755c16d58959e4943` |

This verifies the required archive entries and catalogue binding.
The live client still needs to render these populated rows and
exercise confirmation.

The existing later and expanded material asset regressions now check
the exact one-frame picker chains and decoded image hashes. The
later-material regression also checks that the active lab's
later-episodes-skills profile selects both Hunters' package sets.
Both compiled material test programs passed with the extended checks.

### Coupon receipt side effects and mileage omission

The installed +15 success callback passes each `gacha.card` row to the
ordinary `ParseCardInst` at 0xf6a412 and calls the owned-card overload of
`CSRInventory::AddCard` with flag 1 at 0xf6a458–0xf6a45a. That overload
inserts into the full-width instance map at 0xad9470 and the
reference bundle at 0xad9494. Its flag-dependent branch checks the
bundle and applies the relevant local card-book/relation state, and
the shared tail calls `CSRSkin::AddDefaultSkin` at 0xad951c. The
selection callback takes the result ID from the parsed card itself
at 0xf6a4c8. The result scene therefore depends on an owned instance
registered by the ordinary parser, with the real published reference.

When `gacha.point` is present, the callback converts `prev` and `cur`
to uint32, sets the absolute mileage to `cur` at 0xf6a602, and writes
`mileage_action/before_point` and `mileage_action/after_point` locally
at 0xf6a62c and 0xf6a672. When the object is absent or null, the
branch at 0xf6a546 bypasses all three mileage writes and continues
to consume `ret_data.consumed_item_list`. An empty point object can
instead set mileage to zero. This establishes the omission behavior
for a future isolated receipt test. Original mileage awards and
initial Hunter stats remain unverified.

### Isolated selection success receipt

The existing guest-scoped lab fixture optionally settles both known
coupon/target pairs when launched with LAB_SELECTION_REDEEM=1.
It requires the matching published fixture roster and an unlocked
owned coupon. It creates one ordinary Hunter at a local initial
rank of 3 for Hermes or 4 for Windblade and consumes one coupon.
The normal roster-capacity and instance-ID bounds apply. The item
quantity, Hunter, card book and allocator persist together, with
in-memory rollback on persistence failure. The receipt contains
gacha.card[] and the separate full-width consumed_item_list delta.
It omits point and any currency grant. A single-stock replay refuses.
Multiple units of the same coupon stack can be used independently.

Compiled signed HTTP verified both successes, exact numeric coupon
IDs, refusal of a cross-coupon target and peer request, empty-stock
replay, wallet and deck preservation, and cold reload. This is
local settlement for native receipt testing. Original availability,
initial stats and mileage awards remain open. No live activation
or native success interaction was performed at this checkpoint.

The signed redemption regression now forces an actual temporary-file
write error for each coupon. Both calls return HTTP 500 with the save
bytes unchanged. The same running process still publishes quantity one
through ordinary inventory. After removing the obstruction, the same
request assigns the original next Hunter ID, creates exactly one roster
entry and consumes one coupon. An empty-stock replay then refuses and
the cold reload preserves the settled state.

### Native Hermes and Windblade success screens verified

The installed Linux +15 client successfully redeemed both coupons
through Village → Recruit → Recruit Hunters. A temporary replica ran
the compiled workspace build and the 280-package later-episodes-skills
profile with both selection flags on a private copy of the lab save.
Only the designated Fishing Sale QA guest received fixture coupons.
Each picker rendered its original thumbnail. Both confirmation
portraits and Recruited screens rendered, with Hermes at level 1,
rank 3 and Windblade at level 1, rank 4. Hermes's confirmation badge
showed one star before the rank-3 result, consistent with the current
catalogue minimum rank used by the preview. Windblade showed rank 4
on both screens. This is a visible fixture discrepancy.

The replica dispatched exactly two UseItem responses during the run.
The disposable save has one new instance of each Hunter and both
coupon stacks at quantity zero. Wallets, decks and all eight peer
account/game records match the private pretest copy. The normal lab
replica was restarted and its save was byte-compared to that copy
before relaunching the app. The recovered source checksum also matched.
Captures are under Instrumented local/picker-live-*-{row,confirm,result}.png.
The private transport trace is native-selection-routes.log in the
Server live case directory. This verifies the local native workflow
with authored eligibility and rank values. The final original pools,
Hunter initialization and mileage remain open.

### Lab-only Hermes confirmation rank alignment

The one-star Hermes confirmation came from the first ordinary stat
row. The existing expanded minimum-rank projection includes Windblade
but leaves Hermes at rank 1. The selection lab launcher now enables
a dedicated projection that extends the existing expanded mode by
removing only Hermes's ordinary rank-1 and rank-2 rows, using the
community catalogue's three-star grade. Retained stats and other
reference rows remain exact. This is a replica-wide catalogue change
within the opted-in lab process, so existing incompatible owned
ranks are rejected by save validation. The prior native case's
pretest snapshot contained no owned Hermes instances.

The pure projection and signed HTTP checks pass. GetCard now starts
Hermes at 3 and Windblade at 4 under the lab fixture, matching the
verified redemption results. The normal profiles are unchanged.
The corrected confirmation badge remains to be rechecked in the
native client.

The +15 client now shows three stars on Hermes's confirmation badge
with the corrected lab profile. A fresh disposable save was used
for this recheck. Tapping No returned to the populated picker,
with no UseItem response, both coupon quantities still one, and
the owner's Hunter roster and all eight peer records unchanged.
The normal replica was restarted and its save compared byte-for-byte
before app relaunch. The recovered source checksum matched.
The confirmation image is Instrumented local/picker-rank-hermes-confirm.png.

### E15 coupon settlement in the isolated recruitment fixture

For the designated selection lab guest with the redemption fixture
enabled and Hermes published, E15 now settles the original chapter
graph's GC9 ×1 reward. It reuses the Episode item path and requires all
descendant clear acknowledgments. An existing unlocked coupon stack,
including a zero-quantity stack left by redemption, can receive the
additive reward. The receipt emits the exact numeric instance ID,
added quantity one and user:null. Inventory and the reward marker
settle together. The public default still refuses E15 settlement.

The compiled signed HTTP test covers uncleared refusal, peer refusal
after clear acknowledgments, an actual temporary-file write fault,
retry on the same replica, an exact full-width coupon stack and empty
additive receipt on cold replay. This tests acknowledged progress and
local reward settlement. Native E15 progression and claim rendering
remain unverified.

### Native E15 claim through Hermes recruitment

The installed +15 client claimed E15's GC9 on a disposable copy of
the Fishing Sale QA save. The copy started with all eight required
descendant clears already recorded during earlier lab setup, no
E15 reward marker, and no GC9 stack. Airport → missions → E15
displayed the original coupon icon and the Story All Clear receipt
with quantity one. Village → Recruit → Recruit Hunters then showed
one three-star request. No inventory fetch occurred between the
claim and redemption, so the additive reward updated the live cache.

The same session used that one coupon and showed the three-star,
level-1 Hermes Recruited screen. The disposable replica recorded
one E15 marker, one spent GC9 stack, and exactly one new Hermes.
Wallets, decks and all eight peer records matched the pretest copy.
The normal lab resumed with its save byte-identical before app
relaunch. The recovered source checksum matched. The claim,
Recruit Hunters stock and result captures are in Instrumented
local/episode-gc9-{claim-receipt,hot-recruit,hermes-result}.png.
The signed routes are in the private Server case's native-routes.log.
This validates the claim and redemption flow from prepared clears.
Playing all E15 story dependencies in order remains unverified.

### Native E15 final-story clear triggers the coupon

A second disposable +15 run started with E15_S08's read and clear
flags absent, its seven siblings prepared, and no chapter reward or
GC9. The season tile still showed CLEAR because the prepared save
retained the parent chapter marker. Opening the chapter made a reward
request, but the final story was individually uncleared. The client
opened Quandary (EP_2208A), rendered the Hermes and Vincent dialogue,
and finished via the native Skip control. The disposable save then
contained both E15_S08 acknowledgments, one E15 reward marker, and
exactly one GC9. The client displayed the Story All Clear receipt
with the coupon. Both CB1501 (S02) and CB1502 (S05) were covered by
prepared flags in this run. Their native battle completion remains open.

The first boot showed PV_UNKNOWN and recovered on one native retry.
Wallet, decks, Hunter roster and all eight peer records matched
the original lab copy at the end. The normal replica resumed with
the original lab save byte-identical before app relaunch, and the
recovered source checksum matched. Native captures are Instrumented
local/e15-final-{before,dialogue,gc9-award}.png.

### Equipment material ordering and default reward coverage

Server's shipped EPISODE_S01 matches DataDump's exports/server copy
byte for byte (SHA-256
`c5d70b11fbbc5c38ba608bfd73f45a50213ca7686aa8d0f32ab96a25e66f4bb0`).
In the original ARM library from DataDump, CSRCellIAP::ArrangeMD
initializes consecutive sorting pairs for CELUM01 (13), CELUM02 (12),
CERUM03 (11), CERUM02 (10) and CERUM01 (9). The PC-relative string
adds for the three CERUM IDs are at ELF 0x88969a, 0x8896aa and
0x8896ba. This confirms the exact IDs participate in goods sorting.
The sort integers carry no element, use type, or thumbnail binding.

The default Episode Reward regression now pins the original item
arrays for all 15 unsupported chapters, including both entries in
E03, E10 and E11. It records every descendant clear and the parent
clear, then verifies refusal with identical saved bytes and game
state. The same suite covers the supported E02, E05 and E18 paths.
The TypeScript build, Episode Reward suite and later Episode graph
regression passed. The recovered save checksum matched. Item metadata
and settlement for the unsupported chapters remain open.

### E01 and E04 coupon artwork joins

The original ARM `CSRSceneLottery::OnClickRequestGachaByCoupon` joins
`BTN_NORMAL_RED_SCROLL` to GC2 and `PA_SE_CS_AP3` to GC8. DataDump's
GC2 coupon contract audit identifies the corresponding single-draw
selectors 1 and 4. The exact button names occur in the recovered
`KO/SR_SELECT/1_UI_SE_MN` record, SHA-256
`6785476301aea23f68a4944520fbd0dcad80749ef42d7a14abe08516805bad54`.
Their child sprites are `IT_HQ_S` and `IT_3HQ_S`, respectively.
The original UI_ITEM pack resolves those single-layer S2 records
to distinct I2 images `IMPII` and `8601LJ`.

The existing opt-in episode coupon display now uses those sprites
for GC2 and GC8. Both preview names use the generic local label
Recruitment Request. The original GetItem rows and recruitment pools
remain open. The focused regression verifies the preview rows stay
outside ordinary item lookup, leave the default catalogue intact,
and authorize neither chapter claims nor recruitment with populated
coupon instances. The build, Episode Reward and Recruitment Prices
regressions passed. Native chapter tile rendering under this opt-in
is still pending. The running lab and recovered save bytes matched
their baselines.

### GC7 and GC8 cannot fall through to paid recruitment

The original Lottery coupon handler sets selector 3 for GC7 and 4
for GC8, then joins the owned-item lookup before launching
LotteryShot. The original Manda handler at ELF 0xe30824 uses 1
for its paid controls and 7 for its GC10 branch. Its fallback
initializes selector and ticket to zero. GC2 also uses selector 1
with an owned item instance, so the instance remains necessary to
distinguish GC2 from paid recruitment.

The replica now applies its existing coupon refusal to selectors 3
and 4, including requests with an absent or zero ticket. Previously
those requests could debit Manda and grant a Hunter through the
ordinary paid path. Regression coverage checks numeric and form
values, missing and both zero ticket forms, and the complete game
state. Explicit selector 1 with each zero-ticket form still
completes a paid draw at the existing price. The build, recruitment
pricing and Episode reward regressions passed. GC7 and GC8 pools,
reward settlement and Android qualification of this change remain
open.

The compiled signed HTTP fixture now exercises selectors 3, 4, 7
and 8 with both omitted and zero form-encoded coupon instances.
It verifies the signed encrypted response, exact native refusal
receipt and unchanged save bytes after each request. The same
session completes the existing selector-1 paid draw. The fixture
uses a disposable three-guest save and passed alongside the
recruitment pricing regression. Android qualification remains open.

### GC7 recruitment control artwork

The original coupon handler selects GC7/type 3 from
`PA_SE_CS_AP23`. That exact button in DataDump's recovered
`KO/SR_SELECT/1_UI_SE_MN` contains `IT_2HQ_S`. The original
UI_ITEM pack links it to the single I2 image `145H8L8`
(decoded SHA-256
`002e0b9626e7d133659849278612409ab9f83c639a7ae8ca9b6e65cac80763bc`).

The existing lab coupon preview publishes GC7 with this artwork
and the same local Recruitment Request label used for GC2 and GC8.
The focused tests verify the default response and ordinary item
lookup exclude this preview and selector 3 still refuses recruitment.
Build, Episode Reward and Recruitment Prices passed. GC7 does not
appear in the shipped S01 reward graph. Its original GetItem row,
recruitment pool and native preview rendering remain open.

### Native E01 and E04 coupon previews

The installed +15 Android client fetched GetItem from the compiled
280-pack lab replica with coupon display enabled. Season 1 Missions
rendered the GC2 icon on A Sudden Test and the GC8 icon on The Day of
Tyltyl. Captures are Instrumented `local/coupon-art-e01-tile.png`
and `local/coupon-art-e04-tile.png`.

This pass used a disposable copy of the normal lab save and only
scrolled the chapter list. The replica logged GetItem success and
no Reward or GachaPremium request. Wallets, inventory, roster,
reward markers and all eight peer games matched before and after.
The normal replica resumed with byte-identical save state, and the
recovered save checksum matched. GC7 has no Season 1 tile and was
outside the native visual check.

### Historical request odds and asset scope

DataDump retains the VSFan Hunters' Drop Rate community entry, revision
6231 from December 2017, in an August 2019 capture. The retained HTML
SHA-256 is `935ba5bf76b9c56f5f0167692d9adbc5a7a60f92473ee6177cb295709b457b85`.
It reports Elite Requests at 76.19% one-star, 19.05% two-star and 4.76%
three-star. For two-star requests it gives 85.77% two-star and 14.23%
three-star. Three-star requests yield only three-star Hunters. It also
describes a 40/60 split between recent and earlier three-star releases
and ownership-dependent exceptions. The GC7 and GC8 control icons are
consistent with the latter two categories. The archive supplies neither
internal coupon IDs nor the final-client roster and weights. It gives
no basis for assigning the Elite table to GC2.

Decoded all records in the two current recruitment-named packages.
MP4_GACHA contains 29 SN records. UI_GACHA contains 42 I2, 41 S2 and
15 AT records. The early VSFan 1.1.2.0 and 1.1.3.0 GACHA.pkg text
exports share SHA-256
`47b70376aab99fa4b75ce3f6171f53e0f8a3cffc3d50d31253c983c9ee0e4570`
and are printable strings listings. None of these scoped artifacts
supplies a pool configuration. The recovered save checksum matched.

### E05 final-clear and reward persistence

The E05 regression blocks the actual temporary-save path while
acknowledging the final story. GetLog keeps its prior entries,
the reward gate reports an incomplete chapter, and the saved
bytes remain exact. Retrying the clear after removing the fault
opens the reward gate. The same filesystem fault also covers
reward writes with and without an existing capsule stack. Each
failed write preserves inventory, the reward marker and save
bytes. The existing successful retry and cold replay checks
still pass. TypeScript build, Episode Progress and Episode Reward
passed on disposable state.

### Duplicate reward-stack identity

Episode settlement now refuses an additive receipt when the existing
target stack shares its numeric instance ID with another inventory
row. A receipt for that ID would be ambiguous to the native inventory
reader. The E05 regression admits a duplicate across different item
references, verifies that refusal preserves game state and saved
bytes, then removes the duplicate and verifies successful settlement.
TypeScript build, Episode Progress and Episode Reward passed on
disposable state. The recovered save checksum matched.


### CERUM reference search in shipped JET payloads

Walked the headers of 786 runtime JET files to EOF and searched 8,122
inflated RW chunks for the three CERUM IDs and the native offline key
REFEN/REFERENCE/GETITEM, case-insensitively. The only matches were the
three known reward declarations in R_EPISODE.jet, SEASON1. The one
non-JET input, the 46-byte UI_XML_RO.db.jet text fixture, contained none
of the strings. A separate all-record-type scan of EQUIP, UI_CSV,
UI_ITEM and MIRAGE also found no matches.

This scopes the negative result to the inspected original payload
types and literal strings. Other record types outside the four named
packs, generated keys and uncatalogued references remain possible.
Neither the reward declarations nor the known native sort order
supplies the CERUM item definitions. The Episode Reward regression
continued to pass with the existing refusal for these chapter claims.

### Ordinary shop Hunter receipt branch

The prior BuyItem audit identified item consumption and additions.
A bounded original-ELF scan also resolves `add_result.card` at
Gf88770 and Gf88782. The callback iterates that collection, calls
CSRPlayData::ParseCardInst on each row at Gf88828 and passes the
result to CSRInventory::AddCard with flag 1 at Gf8886a. A
trainer purchase can therefore use an ordinary owned-card row
in the generic shop receipt. A separate literal route dedicated to
Secret Shop trainers is unnecessary. The item-spend branch calls
CSRInventory::RemoveItem at Gf88454 with instance ID and quantity.
The callback also selects shop_id and serial and calls
CSRShop::SetShopItemSoldout at Gf88eaa.

This refines the earlier audit of the archived rank-three trainer
example. The native receipt has both a stack-debit seam and a
Hunter-addition seam. The archive does not identify the exact offer,
product type, Hunter reference, serial, restock rule or supply cap.
The organization public repository inventory contains the three
main Blustone checkouts and Maintenance. The local Maintenance and
libnative_core checkouts did not yield a matching offer table in
this search. Generic shop mutations remain refused in the replica.

### Shop Hunter offer classification and request binding

The original GetShopInst parser reads the wire `product_type` at
Gf1ebee and stores its converted value at Gf1ec38. Before publishing
the local row it overwrites that member at Gf1ec4e with the inverse
of CSRItemInfo::IsItemData(item_id), called at Gf1ec40. Thus the
internal product discriminator is 0 for a published item reference
and 1 when that exact ID is absent from the item reference table.
A numeric wire product_type alone cannot force the card display
branch for an ID present in both namespaces.

Both CSRCellShop::SetItemData (G89ef30 through G89ef86) and
CSRPopUpShopBuy::InitShop (Gd450c6 through Gd450fe) take their
card branch for internal value 1 and resolve item_id through
CSRCardInfoContainer::GetCardData. A reconstructed trainer offer
therefore needs its exact published card reference and an ID that
does not collide with an item reference. An arbitrary unknown ID
would also be classified as a card, so classification alone is not
evidence that an offer is valid.

The RequestBuyItem overload resolves the shop reference from the
selected internal shop type at Gf891ea. At Gf8922c through Gf8923e
it forwards the selected row's serial, item_id and price with the
separate selected count to the inner request writer. These bindings
give the replica a basis for checking a future quote against the
published instance. The exact original offer rows, restock and
supply rules remain unknown. No shop policy or save changed.

### Three-star Trainer identity, offer art and historical prices

The retained original CHAR_STR extraction identifies 903 as
the three-star Trainer, with the existing training and advancing
helper description. The char-str.tsv SHA-256 is
`b7ab74c994fe5519b0844d81d4c5449eafc5988818f84f8cc1d24a2581afe3b3`.
This identifies the product independently of the shop screenshots.
The original asset census found C903_TH and C903_THN in C010_Q.jet,
which is already served in the 282-pack lab profile. Its SHA-256
is `f2a19358c627047df72baa8329428147e70f8a0d36960b1e0a3996301985955d`.
The complete thumbnail chain is C903_TH (AT) to C903_THN (S2) to
QN5SOA (I2). The decoder reached the exact 53,683-byte EOF.
No separate C903.jet is needed for that thumbnail chain. A full
owned-card reference and broader rendering remain unverified.

The archived screenshot transcriptions in DataDump's
manual-scrapes-2026-10-14 provide distinct price cohorts. Batch 11
image 508 (2018-08-03 filename) and batch 73 image 3625 (date
unattributed) show the three-star Trainer at 4 and the four-star
Trainer at 16 in Hidden Shop. Batch 20 image 986 (date unattributed,
medium-confidence transcription) shows 3 and 12 in Secret Shop.
The Japanese guide's two three-star Trainers for eight coins
corroborates the 4-coin cohort. These observations support a
historical price choice with source attribution. They do not fix
the final 2.8.0.1 offer price or establish quantity, offer
serials, restock rules, or the original GetCard row.

### Shop card thumbnails and the minimum-rank preview

GetShopInst stores a flag indicating whether res_id is nonempty at
Gf1ecb4. In CSRCellShop::SetItemData that flag selects a custom-art
branch at G89efbe. That branch appends `_BG` and `_CHA` to
res_id at G89eff6 and G89f090. The normal card branch instead
constructs a temporary CSRCard, sets its ref_id at G89f43e and
passes it to CSRThumbCard::InitChar at G89f462. The original
C903_TH chain is therefore evidence for the ordinary card thumbnail.
It does not identify any custom offer art prefix.

The buy popup's card branch resolves item_id to the card reference
before calling SetCardInfo. SetCardInfo initializes a temporary
card with that reference ID at Gd40c42, requires FindCardByID to
produce an actual reference at Gd40c50..58, and reads GetMinRank
at Gd40c72 before constructing its thumbnail. The preview is
therefore tied to the published reference's minimum grade. An offer
row plus a standalone sprite does not supply the missing GetCard
reference, and an offer count does not set the preview grade.
This audit did not recover an original Trainer stat row or publish
a partial offer.

### Three-star Trainer reference fields and provenance

The actual GetMinRank implementation at G87b302 reads the first
entry in the stat vector at card reference +0xa0 and returns its
leading rank word. It returns zero for an empty vector or null
first entry. The shop card popup therefore needs the first
published stat row to carry rank three for the 903 preview.

The native SetCard parser treats is_source as an independent wire
field. Its derived source mask for exact ID 903 is 3, shared by
901, 902 and 904. The mask is computed from the ID; setting the
raw source_field cannot substitute for the wire is_source flag.
See the [source-mask audit](hunter-overcome-native-2026-10-16.md#the-derived-flag-is-an-id-mask-not-raw-source_field).
The existing replica Group Advancement and Hunter Release paths
filter on ordinary references with is_source zero. Publishing a
Trainer as an ordinary Hunter would route it incorrectly into
those source pools.

No complete 903 GetCard row was found in the retained Server
reference JSON, DataDump source tables or libnative_core search.
The archived rank-up screenshot records one level-one,
three-star Trainer at combat power 1,503. Combat power alone
does not identify the underlying HP, attack, defense, growth or
skill rows. These are sufficient facts to bound a future lab
preview, but they do not give unambiguous original stats for an
owned Trainer. No new reference, offer or purchase was enabled.

### Isolated 903 offer renders and opens its purchase preview

A private copy of the compiled replica supplied one Secret Shop
reference, one offer, and a preview-only 903 card reference. The
offer used wire type 5, an authored shop ID and serial, quantity
one, price four and empty custom res_id. Four LCOIN were seeded in
the disposable guest only. The card row used minimum rank three,
is_source 1 and C903 art prefix. Its numeric fields were copied
from a fixture solely to satisfy the preview parser. The replica's
shop mutation refusals remained in place.

The native Secret Shop rendered a three-star Trainer offer for
four Lottery Mouse Coins. Opening it displayed the original
training-helper text, current amount zero, quantity one and
the four-coin Buy now button. Both views drew a silhouette in
place of Trainer art. Presence of the C903_TH chain in the
served C010_Q package is insufficient to qualify native asset
selection or loading for this offer. No purchase was submitted,
no BuyItem request was sent, and the fixture wallet, inventory,
decks, rosters and peer games matched the input.

The private overlay and captures were kept outside production
source. The normal replica and native files were restored and
verified using both baseline save checksums, the UserDB archive
and the standard resource manifest.

### The Trainer silhouette is the original thumbnail artwork

The earlier preview treated the silhouette as a possible missing
asset. A repeat on the private overlay used native RANN INFO logs
and observed registration of C903_TH, C903_THN and the QN5SOA image
and textures. The client had C010_Q.jet in its local resource cache.
The original thumbnail call uses CSRCard::GetResPrefix at G10663f8
and appends `_TH` via SRGetResThmID at G10687b2. It passes that
key to LoadAnim at G10688b0.

Decoded the original QN5SOA I2 bytes independently with DataDump's
JET viewer decoder. The image itself is a flat gray head-and-
shoulders silhouette with transparency, matching the shape and
color drawn in the offer and buy panel. The appearance is the
original Trainer thumbnail in this package. It is not evidence
that a full Trainer body or an original GetCard stat row has
been recovered. No purchase was submitted in the second preview.
The standard lab and RANN W were restored and both baseline saves
and UserDB verified.

### Native 903 purchase receipt on a private one-off replica

Extended the private preview overlay with a one-unit purchase rule
bound to the disposable guest, authored shop and serial, exact 903
product and four-coin historical quote. The rule debits the one seeded
LCOIN stack, allocates a single rank-three Trainer, persists both
changes together and returns the recovered item-consume and card-add
receipt. The copied reference fields, serial and stock rule are lab
fixtures. Refresh and reset still refuse.

One Buy now confirmation sent one signed BuyItem request and
displayed Successful Purchase. The native item tree held the exact
LCOIN instance at quantity zero and the native card map held the
new instance at rank three. The saved game showed that same debit and
allocation. Other Hunters, decks, gold, book and peer games matched the
input. The on-screen balance changed from four to zero. The offer tile
still showed its price after the callback, so stock repaint and cold
re-entry are not qualified by this result.

This establishes that the existing client applies the ordinary shop
item-debit and Trainer-addition receipt. The overlay is confined to
the private disposable replica. Original offer identifiers, complete
Trainer stats and production stock persistence are still open. The
normal lab was restored and its UserDB, both baseline server saves
and standard manifest were verified.

### Cold Secret Shop re-entry after Trainer purchase

Restarted the private one-off replica and Android app using the
actual settled save and the native data archived after purchase.
Secret Shop reopened with a zero coin balance and a dimmed offer
tile marked Purchase Complete. Tapping the tile left the shop
visible and did not open a confirmation. The server recorded one
GetShopInst and zero BuyItem requests after restart. Read-only
native snapshots verified the exact rank-three Trainer in the card
map and the spent LCOIN stack at quantity zero.

This exercises the client's sold-out instance-list path with the
private replica's stock projection from owned Trainer state.
A separate stock journal, original restock behavior and the hot
callback repaint remain unverified. The standard lab and native
files were restored. UserDB, both baseline server saves and the
normal manifest were verified.

### Secret Shop intentionally skips the hot sold-out setter

The BuyItem success handler reads shop_id and serial from ret_data
(Gf880b4 stores that object at stack +0x14; Gf88e26 and Gf88e3e
read the same pointer). The private fixture already supplied both
keys at that level. CSRShop::SetShopItemSoldout resolves the shop
entry at Gf1fec4. It returns immediately for internal shop enum 1
(Gf1fed2..d4) or 6 (Gf1fed6..e2). Internal enum 6 is Secret Shop.
For other admitted shops it scans the offer vector and sets the
sold-out byte on the matching serial at Gf1fee6..ec.

This explains why the private purchase updated the wallet and roster
while leaving the price tile visible. The client deliberately skips
the hot mutation for this shop. The cold GetShopInst response is a
separate path that rendered Purchase Complete in the settled replay.
Changing the serial or nesting of the success receipt is unnecessary
for this bypass. Original stock and refresh policy are still open.

### Secret Shop expiry requests Refresh

SwitchTab writes the selected shop's refresh timestamp to table
+0x668 at G1041d10 and its type to +0x66c at G1041d1e.
CSRTableShop::OnRefresh skips a zero timestamp. It compares a
nonzero timestamp against CGMTime::GetCurServerTime at G10441d4,
updates countdown text while the timestamp is in the future, and
calls ShopReset with the cached shop type when due at G1044222.
Despite its name, that path sends RequestShopRefresh at G10444ee.

A disposable Trainer preview changed the shop instance's
refresh_datetime to 1 and retained the replica's standard
mutation refusals. Opening Secret Shop produced one signed
/shop/Refresh request during the observed interval. No /shop/Reset
or /shop/BuyItem was sent. After the refusal, the client still
showed the existing Trainer offer and four coins. This qualifies
the native expiry-to-request route for Secret Shop. It does not
establish the original interval, stock rotation, or the UI result
of a successful refresh.

Restored the preview overlay to its earlier timestamp and
restored the normal lab. The normal manifest and both server save
checksums passed, as did the compiled resource-shop HTTP regression.

### Successful Secret Shop refresh on Android

A private preview started with an expired, sold-out Trainer offer
(serial 1, four coins). Its sole successful Refresh reply supplied
the same shop ID, a future refresh timestamp and one available
Trainer offer under serial 2 at three coins. The three-coin quote
is an alternate historical screenshot value. The serials, stock
and timing are authored test data.

Opening the tab sent one signed Refresh request and received
HTTP 200. The Android client displayed the available Trainer
at three coins and opened a Buy now preview at that price.
The wallet stayed at four coins. No purchase or reset was
submitted. Owned Hunters, items, gold, decks and peer games
matched their inputs. This verifies a hot replacement through
the Refresh receipt, separately from the intentional Secret Shop
buy-callback sold-out bypass. The original stock schedule remains
unknown.

Reverted the private overlay, stopped its app and replica and
restored the standard lab. The normal UserDB archive, both server
save checksums and standard manifest matched. The compiled
resource-shop HTTP regression passed.

### Paid reset visibility in Secret Shop

In the original ELF, `CSRTableShop::SwitchTab` resolves
`RE_REFRESH` at G1041a5e. It calls
`CMUpdatable::SetVisible(unsigned char)` at G1041a84 with visibility
enabled only for internal shop types other than 1 and 6. Secret
Shop is type 6. Its earlier Android captures also showed no paid
reset control.

The table's paid button handler resolves `BT_SH_UP` at G104282c
and calls `CSRShop::GetShopResetPrice` at G10428a0. The confirmation
handler calls `RequestShopReset` at Gb8d5c6. The automatic expiry
path remains independent and has a successful Secret Shop replay
above. The visibility check establishes the native presentation
rule. Server eligibility for a direct Reset request and the original
restock schedule remain open.

### Automatic refresh retries and receipt boundaries

The original DataDump ELF (SHA-256
`c4646ac3817b0008b6ea387fde9c8279fd439343ccc272acdc5883fab9d00eec`)
has a per-table refresh guard at +0x670. In ELF virtual addresses,
`CSRTableShop::ShopReset` returns if that byte is 1 (0x103436e)
and sets it before dispatch (0x10343f4). The request callback
at 0x1035f0c clears the guard on result 1, calls `SwitchTab`
and redraws the selected tab's currency. Its refusal branch
at 0x1035f52 shows a communication-error toast and leaves the
guard set. This explains why the earlier expiry refusal produced
one request during observation. The inspected callback cannot
automatically retry on the same table after refusal. Reopening
and transport-failure behavior have yet to be verified on Android.

`ParseShopRefresh` takes the replacement key from the string
`ret_data.shop_id` (0xf0f098), skips an empty key, and replaces
the cached instance through erase and insert (0xf0f65c–0xf0f67c).
Both `refresh_datetime` and `reset_cnt` are stored in 32-bit slots.
The table compares the refresh time as signed 32-bit seconds
against the server clock (0x10341cc–0x10341d6). A scheduled
refresh reply should carry the exact requested shop ID, a
representable future timestamp, the authoritative reset count
and the complete replacement item list. For a retry after a
committed refresh, the server can return that same snapshot
without rotating stock twice. The original offer data and
rotation rules remain open.

The compiled signed resource-shop HTTP regression passed
and the recovered server save hash matched its baseline.

### August 2019 Secret Shop stock was reported as permanent

The local archive of forum post 1202179 retained the question and
a list entry showing four replies, but omitted the replies themselves.
A direct read of the September 17, 2019 Wayback capture recovered all
four. Three players responding on August 20 said the shop did not
refresh and purchases were limited by coin balance. One reported
buying approximately 100 traces in one transaction. The question
specifically refers to Twins traces. The October 26, 2020 replay
contains the same replies. These are player observations for that
period. The reported transaction does not establish the exact pack
quantity or a numeric purchase cap.

- [September 2019 forum capture](https://web.archive.org/web/20190917185838id_/https://bs.visualshower.com/index.php?mid=forum_en&document_srl=1202179&l=en), downloaded HTML SHA-256 `1b80861232c1e0c7fc7d2cefe25b7a6bb8f615c7e2426ba876f8ee0eaab65ad3`.
- [October 2020 replay request](https://web.archive.org/web/20201026094814id_/https://bs.visualshower.com/index.php?mid=forum_en&document_srl=1202179&l=en), downloaded HTML SHA-256 `57f68881f336293e47b3c78773a3b1cd860caad19e9c06a4e01e8298c66669e9`.

An earlier January 17, 2019 discussion reports the removal of Boutique
Tickets from Secret Shop. One commenter attributed it to an announcement
the day before and another recalled a six-coin price. This is evidence
of catalogue changes over time. The announcement itself remains
unrecovered, and the thread supplies no timed restock schedule.
[January forum discussion](https://web.archive.org/web/20210620014420/https://bs.visualshower.com/forum_en/1094801)

For a replica profile tied to the August 2019 evidence, a static
catalogue and zero `refresh_datetime` fit the observed shop and the
native zero-timestamp guard. This also fits the client's decision to
skip the immediate sold-out update for type 6. The forced-expiry
Android replay above qualifies the client's fallback path. Final-build
catalogue, limits and timestamp values remain unverified.

### Ordinary shop confirmation buys one offer pack

The original DataDump ELF identified above binds the ordinary shop
popup in `CSRTableShop::ButtonEventOnBuy` at 0x10334f6. Its
confirmation closure at 0x1035d4c passes literal 1 at 0x1035db6 as
the count argument to `CSRSyncShop::RequestBuyItem` at 0x1035dbc.
The overload forwards that argument at 0xf79230 and the request
writer loads the `cnt` key at 0xf77b1e.

The popup separately reads the offer quantity at +0xc of
`SRSHOP_ITEM` in both its item and Hunter paths (0xd350dc,
0xd350f6) and reads the offer price at +0x10 (0xd35102).
For shop type 6 the price is displayed in LCOIN (0xd33e18–0xd33e42).
This establishes that the inspected client sends one offer pack per
ordinary confirmation even when the pack contains multiple units.
The old report of approximately 100 traces in one transaction cannot
be used to assign a value to `cnt` or infer a pack size in this build.

The recovered CHAR_STR table and the catalogue identify Strange
Twins Lily & Lyla as Hunter 047. DataDump image transcriptions
1265, 1280 and 2691 independently show a 160-trace recruitment
threshold. That threshold is distinct from the Secret Shop pack
quantity and price, which remain unrecovered. No developer notice
corroborating the relevant offer terms surfaced in the bounded
search. The signed shop HTTP regression passed.

### Twins trace item and artwork remain separate joins

The recovered Hunter ID 047 is the `effect` target for a Twins
trace item row of `use_type: 3`. It does not identify the
inventory item itself. The original `CSRItemInfo::SetItem`
reads `use_type`, `thumbnail_id` and `effect` separately
(ELF 0xadff94, 0xae00c8 and 0xae0118). The reconstructed
libnative_core ItemCatalogParser also reads source-navigation
rows from a distinct `ret_data.trace` array keyed by `item_id`.
The original item ID and Secret Shop offer serial are still missing.

On the ordinary item tile path, `CSRCellShop::SetItemData` passes
the offer's item ID to `CSRItemThumb::factory` at 0x88f624.
`CSRItemThumb::LoadRes` looks up that item at 0xae7506 and hashes
the returned metadata's thumbnail at +0x38 before calling
`CSRUIImageNode::LoadSprite` at 0xae7528. The card-art path in
the same cell is separate. The item tile therefore needs the
trace row's own thumbnail binding.

The recovered C047_Q.jet matches the imported manifest and
indexes to exact EOF at 66,406 bytes across 40 records. It
contains complete original Hunter art paths C047_TH (AT) →
C047_THN (S2) → TYN17C (I2) and C047_STH (AT) →
C047_STHN (S2) → TC6HJU (I2). The pack is absent from the
checked-in resource profiles searched. Neither path identifies
the original Twins trace `thumbnail_id`. No trace item,
offer or art binding was added.

### Ordinary and global shop route separation

The compiled HTTP regression now uses the native application
fields for ordinary mutations. It submits a one-pack Trainer
purchase alongside Refresh and Reset for the same authored Secret
Shop ID. It also sends an ordinary BuyItem request naming
`local_ap`, an item actually offered through BuyGlobalItem under
the test profile. Every ordinary call returns 2001 with null
`ret_data` and preserves the fixture save bytes immediately
after the call. The same test then buys the AP offer successfully
through the global endpoint. This guards the boundary while a
separate ordinary catalogue and settlement policy are developed.
`npm run test:resource-shop` passed.

### Secret Shop selection and four-star request quotes

Direct inspection of the original batch 20 image 986
(`image1-86104c83e8b02901.png`, SHA-256
`e7096e15cb60928cb7e8955b93cf5db823bdbd4dc610807f112b8dd9a6c145ca`)
confirms two one-unit Secret Shop offers. The blue target scroll
labelled ★3 Selection Request costs 108 coins. The magenta scroll
labelled ★4 Request costs 298 coins. Their art visually matches the
original UI_ITEM sprites IT_3SE_S → 525T25 and IT_4HQ_S → F6YBFC
decoded from the checked-in manifest's pack. Those sprites are also
used by the client recruitment controls for GC9 and GC11,
respectively. This supplies a visual join between historical
shop quotes and those recruitment controls. The screenshot has
no verified build or date, and the shop's original item ID fields
and offer serials are still missing.

Direct inspection of images 508 and 3625 confirms the earlier
Hidden Shop catalogue shows one Elite Request for five coins and
one Special Request for 20 coins. The pictured rolled scrolls
have different silhouettes and emblems from the final client's
IT_HQ_S, IT_2HQ_S and IT_3HQ_S. The earlier prices cannot be bound
to those coupon IDs by icon color. The audit found no dated
developer notice establishing the production offer rows.

### Secret Shop Metron Crystal and elemental-heart artwork

Batch 20 image 986 also shows a one-unit Metron Crystal offer
for five Lottery Mouse Coins and one-unit Burning Heart, Frozen
Heart and Sparkling Heart offers. The heart prices are clipped.
Decoded the 194 single-image S2 entries in original UI_ITEM.jet
(SHA-256 `4b4350559330947254764f795902b2f66ea48826290316b9eb2bd295bd446eda`,
exact EOF 1,655,400 bytes) and compared them visually against the
screenshot. The matching art is:

| Display name | Matching sprite | Image record |
| --- | --- | --- |
| Metron Crystal | UI_ITM_41 | _4ZGBH |
| Burning Heart | IT_OVF_M | 16TR.UG |
| Frozen Heart | IT_OVI_M | B8M.IR |
| Sparkling Heart | IT_OVL_M | 1FBFS2. |
| ★3 Transcendence Ticket | IT_TKTR_3 and IT_TK_EN | 13JWKVN |

The heart families include other sizes. The two ticket sprites
share the same image, so the screenshot cannot distinguish them.
The E02_S07 localized title and the recovered EV_INFO localization
independently name Metron Crystal. They supply no inventory ID.
These are art and historical offer observations. No GetItem row
or shop settlement was enabled.
