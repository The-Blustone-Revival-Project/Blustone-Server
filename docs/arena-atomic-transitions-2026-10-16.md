# Fight Club save failure recovery

A disposable in-memory reproduction confirmed that failed Enter persistence
left deck count1 ->3 while reporting failure. BattleStart and BattleComplete
used the same mutate-before-persist sequence without rollback: a failed Start
could retain a BP debit/attempt, and a failed completion could retain a reward
and remove the attempt before its receipt became durable.

arenaRequest now wraps its existing transition with an exact targeted snapshot:
BP, BP anchor, honor, Arena field values and original formation length. Any
exception restores those values on the original nested objects and truncates
only appended formations. Original deck rows/lists, active attempt and previous
receipt references survive. Successful native payloads and existing local BP,
honor, rating, league and no-nonce semantics are unchanged.

This transaction boundary begins after ServerState's existing gameFor resource
access. Its independent lazy recovery/migration is not rolled back by the
service wrapper. This change does not invent a transport transaction nonce or
make stale completions across later same-target Starts distinguishable.

Tests use isolated disposable state, fixed time and real filesystem failures:
a directory blocking .tmp writes and a directory blocking final rename.
Entry with no Arena decks and with an existing attack deck, Start without
prior Enter, winning/losing completion, exact nested references, unrelated
accounts, successful retries, no-write receipt replay and restart are covered.
No original assets, live client, private saves or instrumented APK are changed.

## Android Village navigation evidence

DataDump manual scrape row 1483 (batch 30) identifies the Fight
Club entrance by the large crossed swords above a red roof and
the gold rank banner. The retained close-up
`image-dcfab92dcec8340b.jpg` has SHA-256
`1e1e3e44fc4701698bad390a626934b6f202ebe8e35a48ae3b9374f9888dddce`.
The close-up gives a visual target but no reliable screen coordinate.
The original ELF exposes CSRPopUpVillage::RequestEnterFC at 0xda0280,
separate from the Fight Club popup and combat request. Earlier
BlueStacks validation reached the native ranking screens through
this Village flow. The current Android lab trial reached the
Village and side menu without reaching an Arena endpoint.

The original Village entry checks button 4 before calling the
Fight Club sync request. The helper at ELF 0xda042c finds that
button's `PA_TITLE` drawable and admits entry when byte +0x270
is zero. The refusal branch formats a toast using the title
returned by GetStageData for tutorial type 11. The admission
branch requests tutorial clear type 3, step 0, then reaches
CSRSyncFC::RequestEnter. This function does not compare BP
or group level directly. Identifying the writer of the title
state is still required to recover the actual unlock rule.
The development lab supplies completed tutorial rows, so an
entry there would not establish the earned unlock condition.

The locked-entry toast names ordinary stage `n_03_03` as the
prerequisite. The original GetStageData(TU_TYPE) calls
CSRStaticData::GetStageID and forwards the resulting string
to the normal stage lookup. Type 11 selects ELF 0xf32874
from the Thumb branch table at 0xf3282a, which loads
`n_03_03`. The locked branch's localization format at ELF
0x1d5ef81 means “Opens after clearing %s.” The recovered
campaign table identifies the row as area 3, stage 3.
This establishes the prerequisite advertised by the client.
The title-state writer and a native before/after clear
remain unverified.

The Village rank-notification path independently calls the
tutorial-type overload of IsNameTagVisible with type 11
(ELF 0xda0bfc). That overload returns true if tutorial step
0 has state greater than 1 or if the mapped stage has a
nonzero achievement count (0xda0df4–0xda0e12). The second
branch resolves the same `n_03_03` row through
GetStageAchieveCnt(TU_TYPE). This establishes the alternate
conditions for the rank-notification check. The entry button
uses the separate drawable overload, so the rank path alone
does not prove that either condition updates its title state.

The original first-open guide supplies a stronger navigation
anchor. ResumeTutorials checks tutorial type 3 step 1 and
the type 11 stage achievement. When the tutorial state is at
most 1 and the achievement count is nonzero, it writes the
client-local `fc_open` marker (ELF 0xd90988–0xd909d2).
SetTutorials reads that marker. If it is present and type 3
step 0 is still at most 1, the client removes the marker,
switches to Village side 0, and obtains the rectangle for
button 4 from Village +0x790 for the guide
(0xd9114e–0xd911e2). This links the stage clear to original
Fight Club guidance and locates the target on side 0. The
guide does not establish the general title-state writer or
a stable Android tap coordinate.

Village OnReset binds button 4 to the named drawable
`BT_BT` at ELF 0xd92f68–0xd92f94. The recovered UI_XML_RO
entries `KO/SR_MAIN/0_SR_MN_BG` and
`KO/SR_N_MAIN/NEW_MAIN_1` both place it under
`PA_TOP/RE_TOP`. The button declares position (684, -630),
size (173, 274), left/bottom alignment and a pressed event.
It contains the `UI_MA_BT2` animation, `MA_LOCK` overlay
and `PA_TITLE` descendant used by the entry check. These
coordinates are local to the Village layout. Parent scaling
and the scroll position affect the Android screen rectangle.

## Linux Android native battle verified

On a disposable copy of Fishing Sale QA, the 120 ms diagnostic
spacing boot reached Village after one cold-start crash and a retry.
After dismissing Daily Sign In Supply, switching Village panels and
swiping down exposed the Fight Club sign to the right of the Airport.
A tap at (535, 535) in that captured 720×1280 frame opened the venue.
The native dialogue, waiting room, rival preparation and combat
rendered. The preparation screen displayed a cost of one BP.

Enter, GetMyRank, FindRival, BattleStart and BattleComplete each
returned HTTP 200. The copied guest's development overflow balance
went from 10,000 to 9,999 BP and stayed there through settlement.
The saved result had one win, 10 rating points, 10 honor and no
active attempt. The trial used the server's local sparring rival.
It verifies the spend and settlement through the native client.
The result screen was not captured, and this run does not measure
post-spend recovery at ordinary cap. The original lab replica was
restored, and its save and the recovered source save both matched
their baseline hashes. Private evidence is in local/arena-entry.FNCckw.

The post-trial save audit found no AP balance, roster, deck or
campaign progression delta for the guest. The stored completion
receipt reports honor 0→10, wins 0→1 and equal before/after EXP
for each listed Hunter. The only peer-game difference inside
the disposable copy was a Search clear field derived from a
pre-existing completed 017 attempt by the current restore
normalizer. All other peer game fields matched. The original
lab volume remained byte-identical.

The native preparation screen's opponent strength text
`?????` is intentional. The vector overload of
CSRSceneStageConfirm::SetEnemyTeamCombatPoint finds `TX_ST_YOU`
and passes the literal `?????` to SetText at ELF 0xe7b79a–0xe7b7ac.
The scene 0x54 branch swaps the containing display pane but both
paths reach this same literal. The captured battle introduction
later showed numeric opponent Strength 6293. No strength field
needs to be added to the FindRival reply to replace the
preparation placeholder.

BattleComplete now requires an active attempt or a matching
signature for the most recent saved result. Previously a valid
but unmatched packet with no active attempt returned a synthetic
success with unchanged counters and an empty card receipt.
The refusal regression checks an initial request without a start,
a modified packet after settlement, and the unchanged saved
receipt for an exact replay. These checks use a blocked write
path for the settled cases. Recovery before admission remains
a separate operation.

The original ReqBattleCompleteCB parses and appends a result
only when the result code is 1. Other codes go through
VertifyResultCode, then may schedule a retry depending on
that verdict and the request retry count. The local 2001
refusal therefore keeps unmatched completions out of the
native result parser. The verifier at ELF 0xea4e0e returns
zero for 2001, so the callback takes its retry path until
the request retry count exceeds 8. The resulting Android
UI behavior remains unverified.

The updated compiled server also cold-loaded a copy of the
completed Android trial save using the original lab policy
environment. The disposable replica reached its alternate
listener at port 18090 and the copied save was byte-identical
after startup. This exercises production restore admission
for the captured result. Android re-entry and display of
that settled result were outside this cold-load check.

An offline cold-load check also authenticated the copied guest
through the compiled Arena service. Enter returned 1 win,
0 losses and 10 rating points. GetMyRank agreed with the rank
in the Enter profile. The test held the recovery clock at the
saved anchor and mounted the trial save read-only. This verifies
the server projection used on re-entry. The Android waiting-room
display after restart remains unverified.

## Rival refresh wire contract

The original preparation scene dispatches RequestRefreshOpponent
at ELF 0xe7f9b0. Its /arena/RefreshRival form includes
`price_type` and `price` alongside the normal auth fields.
On result code 1, ReqRefreshOpponentCB passes `ret_data`
to ParseRefreshRival at 0xf54242. That parser reads an
optional achievement, consumes the next root `refresh_price`,
then iterates the defenders under `arena.rival_list`, retaining
the last one in its single target slot. It also updates the
local `rival_pvid` marker. The nested price parser applies the
optional wallet receipt before replacing the target.

The server still refuses paid refresh. Its displayed quote is
local, and the current single-rival provider supplies no second
opponent. No refresh was submitted during the Android trial.

The authenticated refusal now runs before loading the game. This
prevents an unsupported refresh from settling due AP or BP, moving
their charge anchors, or binding a fresh transport. The state
regression places a due BP on the account and blocks temporary
save creation. Refresh returns 2001 with exact memory and disk
state preserved, and the following valid BattleStart can still
recover and spend that BP.


BattleComplete now uses the existing game state directly. Its native
receipt carries the battle result, honor and card updates, while the
BattleStart reply carries AP, BP and their charge timestamps. Completion
had been preloading the resource clocks, so an invalid result or a
failed settlement could still commit due recovery separately. The
completion regression makes both resources due and verifies that
overflow refusal, failed persistence, successful settlement and an
exact replay preserve both balances and timestamps. Resource-bearing
routes still apply due recovery.

A repeated BattleComplete can return the stored success receipt only
while its current values still match the saved account. The recovered
`BattleResultParser.cpp` applies absolute Fight Chips, Arena counters
and matching CASE4 Hunter EXP values from the receipt. A historical
success after a Market debit or Hunter training could otherwise
overwrite the newer values in the client. The server now refuses a
stale receipt without mutating the game. An unchanged receipt still
replays exactly. This check does not identify delayed completions that
cross a later start of the same opponent.

The opt-in encrypted HTTP regression joins the actual Market and
Arena routes. In the disposable save, a guest earns 80 Fight Chips
through eight accepted wins with test battle metrics, then buys a
75-chip trace offer and receives two traces. The previous completion
replays before purchase. After purchase it refuses both before and
after a cold replica restart. The five-chip balance and inventory
remain in the exact post-purchase save. To run the opt-in portion
after building, set `BLUSTONE_CARD_REFERENCE_PROFILE=materials`,
`BLUSTONE_TRACE_THRESHOLD_PROFILE=archive-images-2017-2018`,
`BLUSTONE_LOCAL_MOWGLI_TRACE_EXCHANGE=1` and
`BLUSTONE_LOCAL_FIGHT_CHIP_MARKET=1` for
`node dist/tests/arena-global-rankings-http.js`.

Fight Club Enter and FindRival now use the saved game without settling
resource clocks. The recovered `BattleEntryParser.cpp` reads season,
battle profile, weekly reward availability and formations.
`FindRivalParser.cpp` reads the target, refresh quote and optional
achievements. Neither parser updates AP or BP. Enter still persists
missing formations in one write. The regression verifies that a due
tick survives FindRival, failed or successful formation initialization,
and a later read-only Enter. Start remains the path that sends and
settles both resource clocks.

BattleStart now validates the request and stages AP/BP recovery before
committing the first BP spend, attack deck initialization and attempt
in one save. A repeat of an active start still returns current resource
scalars and may settle a due tick, but it does not spend BP again.
The regression makes both resources due, blocks save creation, injects
rename failure, and checks that a valid retry persists exactly once.
An invalid bid leaves the due recovery and save untouched. The
existing compiled encrypted HTTP tests still accept and settle
Fight Club battles. The new transaction has no separate Android replay.

The preparation confirmation checks the quoted price before
sending the request. Type 1 compares against the sum of paid
and free Manda at CPVDataMgr +0x9c/+0xa0 (ELF 0xe7f8d4–0xe7f8e8).
Type 2 compares against gold at PlayData +0x154
(0xe7f908–0xe7f91c). These branches read balances and refuse
insufficient funds without a debit. The scene completion
closure calls RefreshRival on success (0xe7fb9e–0xe7fbb4).
Its failure branch displays a toast and switches to scene 0x28
(0xe7fbba–0xe7fbee). Neither branch applies a wallet update in
that closure. The type 2 quote is therefore confirmed as gold. Historical
price and original rival selection remain unrecovered.

The RefreshRival animation event handles scene updates. RefreshRival registers a copied defender in its
event callback at ELF 0xe7b130–0xe7b156. The captured function
table resolves its invocation slot to 0xe7fe00. On the
`change` event it replaces the opponent label, league and
deck slots, updates the masked strength label, and rebuilds
the deck display. It has no direct wallet setter or wallet
response input. The wallet update belongs to the response parser, before the
animation runs.

The recovered C++ RefreshRivalParser provided the wallet lead.
The original ParseRefreshCost at ELF 0x9376bc corroborates it.
It reads optional `user.iap.iap_qty` and
`user.iap.free_iap_qty` and writes absolute paid and free
balances to CPVDataMgr +0x9c/+0xa0 (0x937746, 0x9377a0).
Optional `user.gold.cur` writes the absolute gold balance
to PlayData +0x154 (0x93780e). Keep the two Manda values
together when publishing that nested object. No generic
wallet sync or client-side debit is needed for this path.
No paid refresh was activated.

## Historical preparation screens

Two original screenshots in the DataDump manual scrape show
the Refresh button without a price. The June 19, 2019 capture
(row 3112, SHA-256
`24c06f7a52f143363f4b7f996f83d2ed89105583b5a609a279653f4e4326f5a5`)
shows 6/6 invitations. The June 26, 2021 capture (row 3404,
SHA-256
`30417ae2163c479bad6a5cc4931bbbeea72cf7393f0f5d7cd3b90e67235f99d3`)
shows 1418/6. Both show a one-invitation Begin Battle cost
and masked opponent strength. They provide two dated
observations of the denominator 6 and direct historical
evidence of displayed stock above 6. They do not establish
a refresh quote, a recovery interval, or a universal cap
for the final client. The local GetExtra cap remains 10.

The June 19, 2019 preparation image is part of a three-frame
archive sequence. Row 3114, SHA-256
`f43b8aefb685553175b519d05b24478455be9b2ad84886a563d99e3ce6f31879`,
shows the matching victory over Monrou with +15 Victory Points
and a green reward chest. The capture identifies neither the
chest contents nor the inputs to the point calculation. It
establishes that the local +10 rating fixture cannot reproduce
every historical win. The preparation and result images do not
show a rival-refresh purchase confirmation or its price.

A second 2019 result image (May 25, manual scrape row 395,
SHA-256 `e0dae9c66d6931b492c73ca1a993a683aee1a72d53b39ee72e4ba6beeab05b05`)
shows +14 Victory Points and ten crossed-swords chips on
the same screen. The original result popup renders its
points label from the magnitude of the rating pair difference
(ELF 0xc11396–0xc113d0). Separately, it passes literal FC1
and the honor pair difference to the item display
(0xc114d6–0xc114f0). This connects the historical screen's
two numbers to distinct fields. The +14 and +15 observations
leave the scoring formula unknown. The chip image does not
identify the contents of the other capture's green chest.

A separate HilmMarch sequence in manual scrape batch 62
bounds a historical scoring interval. The first waiting
room capture (row 3089, June 13 at 23:58:36) shows rank 150,
1,578 points, 3/6 Mandarin stars toward the next league
reward and 8/6 invitations. The June 14 00:01:07 result
(row 3094) shows +15 and 10 Fight Chips. The next waiting
room capture (row 3096, 00:12:54) shows rank 135, 1,607
points, 5/6 league stars and 6/6 invitations. The observed
win accounts for 15 of the net 29 points. The remaining
14 cannot be assigned to a specific event from the
available frames. Starting and ending rank also depend
on other players' standings.

The original image SHA-256 values in row order are
`fc76d99771a1aac0a09f4d76746e0933f527a5876dc87f3c0d90f6475347aaf8`,
`d42e06e1fc358e6349cc9e3fbbaa59d9e49fa5c22f2fd11a1d212acb83e72c74`,
and `b21f8c485e9887a5754856ec62df8aca8ee6dff3176fa1350c83597a8ca8c8f8`.

## Historical invitation recovery notice

DataDump manual scrape row 3532 preserves an early-May
Fight Club notice that announces a return to six Challenge
Invitations and a change from one charge per 45 minutes
to one per 80 minutes. The retained notice crop
`unknown-6deced0df20780ab.png` has SHA-256
`b504a9060d2d180c5de2b6ea39788051ac6ba9bc7ee306813275fc1ea44b2178`.
Companion rows 3522 and 3525 discuss the invitation maximum
and charging change. The crop does not show the year or
confirm rollout. The announced pair is cap 6 and interval
4,800 seconds, with 2,700 seconds as the prior interval.
The short Replace After countdown on opponent selection
is a separate display and does not supply an invitation
interval. The current public replica still uses its local
cap 10 and interval 1,800 seconds.

A disposable compiled-server trial substituted only the
archived BP cap 6 and interval 4,800 seconds in a private
build copy. GetExtra published both values. A fresh guest
started at 6/6, Arena BattleStart spent one invitation and
returned the rounded deadline, and a cold reload held 5 BP
until the exact server recovery boundary before returning
to 6 BP. This exercises fresh-state compatibility for the
archived pair. Existing save migration, production profile
selection and Android display under this pair remain open.

The Linux Android client also booted against that disposable
build with only the QA guest's copied BP state authored to
5/6. GetExtra and Lobby Enter returned HTTP 200. The native
HUD showed 5/6 in the frame started 5.112 seconds before the
server recovery boundary and 6/6 in the next frame started
0.755 seconds afterward. The 80-minute interval was tested
using an already elapsed anchor, without waiting 80 minutes
or initiating another battle. This verifies native display
and threshold behavior with the archived pair. The trial
was removed and both original save hashes matched.

The three notice crops contain only PNG image chunks, with no
embedded date. The nearby dated archive rows are separate images
and cannot date the early-May notice. GitHub organization search
returned the Server, Instrumented, DataDump and Maintenance
repositories already available locally. The local organization
libnative_core checkout remains an additional native source.

Read-only normalization with the private historical build
retained all three recovered games' persisted cap of 10.
All three already hold more than six invitations and have no
active Arena attempt. A detached projection to cap 6 retained
each balance through elapsed recovery. This confirms a compiled
default change alone cannot migrate existing caps, and that a
cap projection can preserve above-cap stock. No save migration
was run and the notice year remains unknown.

Arena settlement now checks native counter widths before
changing an active battle. The recovered BattleResultParser
uses a signed rating pair and unsigned win, loss and honor
pairs. A win that would exceed signed 32-bit rating or
unsigned 32-bit honor/wins, or a loss that would exceed the
unsigned loss counter, returns a refusal and retains the
attempt. The regression sets the rating one point beyond
what the local +10 result could represent and checks the
original in-memory and saved state. It then settles the
normal result. The default reward law was preserved.

Ranking projections retain the unsigned rating field supported
by the recovered BattleUser and FriendRanking parsers. The
signed settlement limit applies to the result pair only.
The ranking regression verifies that a restored UINT32_MAX
rating survives the read-only global page unchanged. Settlement
still refuses an unrepresentable signed result without writing
or reducing the restored rating.

The boundary regression now also settles a win exactly at
INT32_MAX rating and a loss exactly at UINT32_MAX losses. A
separate attempt to exceed each limit preserves the full save
and the active attempt. Exact replay and cold restore still
pass with the boundary result stored.

The native result parser formats the full Hunter instance ID
from the current CASE4 deck as a decimal lookup key. The
replica's owned namespace stops before the reserved Search
helper ID 900,000,001. The settlement regression now uses
900,000,000, the highest supported owned ID, verifies the
exact decimal receipt key and unchanged EXP pair, then cold
loads and replays the stored result. Wider Hunter IDs are
outside the current persisted ownership model.

Fight Club now checks that the active battle's ordered Hunter
list still matches CASE4 before replaying Start or settling.
The native result reader uses the current CASE4 roster, so a
mismatched imported deck could otherwise suppress some EXP
receipt entries on the client. The regression imports a
mismatched deck, verifies refusal in memory and after cold
load, and settles normally after restoring the committed deck.

The normal deck route can now repair a mismatched imported
CASE4 deck while the attempt is active. A repair must restore
the exact committed Hunter order. The saved attempt does not
record empty slot positions, so the incoming repair supplies
them. Once CASE4 matches the attempt, the existing full-slot
lock applies again. The regression rejects an unrelated
lineup, exercises write and rename rollback on a repair,
and settles after a successful repair through SetDeck.

The repair regression exercises the normal /world/SetDeck route
with the native JSON-encoded `deck_info` form field. Its response
contains the repaired CASE4 row expanded to `inst_id_1` through
`inst_id_5`. After cold load, a repeated BattleStart returns
the same active-battle snapshot without another BP debit or save
write. Android UI repair of an imported mismatch remains open.

## Fight Chip Market entry and archived prices

The Fight Club waiting-room handler accepts either `BT_SHOP`
or `SHOP_ITEM` and pushes scene 0x96 (ELF 0xbfcbca–0xbfcc38).
It then sets the local `battle_lobby.item_noti_off` marker.
The current replica's ordinary shop reference and instance
routes publish empty lists, and BuyItem, Refresh and Reset
refuse. The FC1 display row alone carries no spending action.

The August 28, 2017 Fight Club Shop screenshot (manual scrape
row 2143, SHA-256
`a1e45892962979a53412996af87804eb8219f0fa37e1dd63e5563032b288edc7`)
shows two Lantern traces for 150 chips, two Akasha traces
for 150 chips, and three Unscathed Shells for 25 chips.
It also shows already-purchased offers whose prices are hidden.
These are historical quotes for a displayed rotation. The
screenshot cannot identify the original offer IDs, reset
schedule or purchase receipt. These prices have no bearing
on the separate Arena rival refresh.

## Ordinary Market purchase boundary

The original /shop/BuyItem builder (ELF 0xf77934) sends normal
auth fields plus `shop_id`, `serial`, `item_id`, `price`
and `cnt`. The latter three numeric form values are serial,
price and count. Currency is absent from this form, so the
offer must determine it. The preparation caller obtains the
shop ID from its selected shop type and the item identity
from the displayed offer.

On success the ordinary callback consumes absolute
`ret_data.user.honor.cur` for the Fight Chip wallet. It also
supports separate absolute gold and Manda paths. Ordinary
item debits are `consume_result.item[]` with full instance
ID and removal `qty`. Item awards are
`add_result.item[]` with instance ID, reference ID and
`added` delta. The same callback has separate branches for
other reward classes. Returned `shop_id` and `serial`
drive SetShopItemSoldout at ELF 0xf78eaa after processing.
This establishes a wallet, inventory and sold-out receipt
boundary. Offer references, rotation state and payment
policy still require independent evidence. No purchase or
shop behavior was enabled.

The original shop loaders split catalogue and stock.
ParseShopInfo reads `ret_data.list[]` with `id`, `type`,
`price_type`, `npc_id`, `refresh_interval` and
`max_reset_cnt`. It also reads `ret_data.reset_price[]`
with `shop_id` and `price`. ParseShopInst clears the cached
instance collection before reading `ret_data.list[]`.
Each row carries `shop_id`, `refresh_datetime`,
`reset_cnt` and `item_list[]`. The item entries use
`serial`, `item_id`, `price`, `qty`, `sold_out`,
`product_type` and `res_id`. The original code anchors
are ELF 0xf0df7c and 0xf0e72c. The catalogue ID and
instance shop ID are the join. The Fight Chip scene's
specific shop type and historical IDs remain open.

Fight Chip shop type 3 is corroborated by two native switch
tables. CSRCellShop::GetCurrencyName selects the original
`IT_BT_S` icon for type 3 (table at ELF 0x890352, branch
0x890378). CSRTableShop::RefreshCurrency selects the honor
balance at PlayData +0x148 for that same type (table
0x103459c, branch 0x10345be). This identifies the shop category.
It does not establish the server's original catalogue ID or
offer serials, or turn the category into a purchase-form
price_type. No Market references or payments were activated.

The August 3, 2017 Fight Club rotation independently shows
three Unscathed Shells for 25 Fight Chips, alongside three
Fresh Herbs for 25. The first quote therefore appears in
two dated rotations. This capture is manual scrape row 240,
SHA-256
`4273709131573261c2c6e86f9f7c8a4c5f3e415d2f882f8f7aef59cd4556f966`.
Both captures identify the shell by English label and art.
Neither gives its native item reference or a Market offer
serial. A price match alone cannot bind a purchase to an
owned item stack.

A read-only art pass decoded 194 single-image S2 entries from
the current UI_ITEM pack and 67 from UI_ITEM_CHA through the
existing JET index and DataDump I2 decoder. The archived shop
shell shows three blue shell shapes. UI_ITM_62 instead shows
one striped blue shell. The archived Fresh Herb shows a
single upright stem, while UI_ITM_82 is a clustered leaf
sprite. The inspected atlases therefore give no exact icon
join for either 2017 offer. This does not exclude other
packs or earlier art revisions. No thumbnail or item ID
was assigned from those near matches.

The local reference exports contain no original Market offer rows.
The recovered LevelDB table inventory covers 13 tables, including
UI text/XML and skill data, with no shop catalogue. Searches for
joined shop_id and item_list fields in the structured DataDump
exports and server reference data returned no match. This is a
bounded search of those exports, not a claim about every cache.

The native CSRShop::GetInfo(SRSHOP_TYPE) at ELF 0xf10074 scans
the loaded catalogue and returns the first row with matching
type. It does not construct a fixed shop ID from type 3. The
original client can therefore consume a supplied shop ID in a
local preview, but that ID must be labeled local unless an
original catalogue row is recovered. No offer was activated.

An ordinary Market item uses product type 0. The stock parser
asks IsItemData about the supplied item ID and stores its
negated result as the effective product type
(ELF 0xf0ec36–0xf0ec4e). A recognized item stays type 0.
CSRCellShop then uses GetItemData and CSRItemThumb::factory
with that ID (0x88f274–0x88f288, 0x88f620–0x88f624).
Equipment use type 22 has a separate thumbnail factory.
An offer's res_id alone cannot establish an ordinary item
thumbnail or compensate for a missing GetItem row. This
provides a concrete boundary for a locally labeled preview
using an already published item. No Market fixture was
activated in this checkpoint.

A disposable Android preview supplied a local type-3 shop and
one sold-out FC1 row. FC1 served only as the already published
icon control. The client reached Fight Club, and the Market
button opened Midgard Market directly on Fight Chip Shop.
GetShop and GetShopInst returned HTTP 200. The tab showed the
Fight Chip wallet, but its offer area remained empty and the
rotation clock read zero. The tested rows therefore have not
yet been shown to populate native stock. No buy, reset or
refresh request was sent. The trial replica was removed and
both original save hashes matched. Private screenshots and
route trace are in local/fight-chip-preview.MZc7X7.

The empty preview exposed a distinction between catalogue
wire type and scene type. ParseShopInfo subtracts 1 from
the wire `type` and indexes an eight-entry translation
table at ELF 0x1e74fb8, read at 0xf0e282–0xf0e28c.
Wire types 1 through 8 map to internal categories
2, 3, 1, 0, 6, 0, 4 and 5, respectively. Fight Chips
therefore need catalogue wire type 2 to reach internal
category 3. The first preview sent wire type 3, which
registered its row under internal category 1. The
Fight Chip tab looks up the internal category then
uses its catalogue ID to look up stock at
0x1031c80–0x1031c8c. The mismatch explains why that row
was unavailable to the tab.

A second disposable Linux Android replay changed only the
catalogue wire type to 2. The Fight Club Market button
opened the Fight Chip tab, which rendered one disabled
offer card and a nonzero rotation countdown of 00:58:13.
The local control was FC1 with quantity 3, price 25 and
`sold_out: true`. The disabled card was too dim to confirm
an item icon or verify its price visually. This establishes
the catalogue-to-stock join and countdown rendering for
the tested fixture. Original stock, active offers, purchases,
refresh and settlement remain unverified.

The replay called `/reference/GetShop` and
`/lobby/GetShopInst`. The request log contains no buy,
reset or refresh call. The disposable replica was removed,
the normal lab replica restarted, and the original lab and
recovered Server save SHA-256 hashes both matched.
Private screenshots and the route trace are in
`local/fight-chip-type2.6dnsgy`.

## Market refresh and paid reset receipts

The hash-pinned original ARM client has separate request and response paths.
The `/shop/Refresh` builder at ELF 0xf7c280 sends the five standard auth fields
and `shop_id`. Its success callback calls `CSRShop::ParseShopRefresh` at
0xf7c9c2. That parser reads one shop directly under `ret_data`, using
`shop_id`, `refresh_datetime`, `reset_cnt` and `item_list` at
0xf0f06e–0xf0f214. The initial `/lobby/GetShopInst` response uses a list of
shops. The timer refresh parser has its own stock update path.

The `/shop/Reset` builder at 0xf792bc sends the same auth fields plus
`shop_id` and `price`. Its success callback reads `ret_data.achievement`,
`shop_id`, `user.iap.iap_qty`, `user.iap.free_iap_qty`, `item_list` and
`reset_cnt` at 0xf79a32–0xf79b5e. It calls `ResetShopItem` and
`SetShopResetCount` at 0xf79b5a and 0xf79bb2. The receipt fields support a
Manda balance update for reset. They do not establish the original reset cost,
daily limit, rotation schedule, or whether every shop allowed paid resets.
The current Server still refuses both routes.

Both paths replace stock wholesale, but at different levels. Timer refresh
builds a fresh offer vector and removes the existing instance for the returned
`shop_id` before inserting its replacement (ELF 0xf0f5f8–0xf0f67c). Paid reset
looks up an existing instance, clears its offer vector and fills it from the
returned `item_list` (0xf0f96c–0xf0f9ee). An empty paid-reset list therefore
clears stock. A paid-reset reply for an unknown shop ID cannot populate an
instance through this callback.

Timer refresh reads each offer's `sold_out` field at 0xf0f43a–0xf0f486.
Paid reset reads the same field at 0xf0fbc0–0xf0fbf8. Omitting the flag
defaults to false in both paths. A server reply that returns an already
purchased offer as part of a stock replacement must explicitly send
`sold_out: true` if the offer should remain unavailable. For ordinary Fight
Chip purchases, the purchase callback takes the separate path of marking a
matching serial in the existing vector (0xf0feba–0xf0fef2). These findings
come from the original ARM binary and do not determine when the server should
issue fresh stock.

### Countdown-triggered refresh

`CSRTableShop::SwitchTab` stores the selected shop's deadline and category at
scene offsets +0x668 and +0x66c (ELF 0x1031d10 and 0x1031d1e).
`OnRefresh` skips a zero deadline. For a nonzero deadline it calls
`CGMTime::GetCurServerTime` at 0x10341cc, displays the remaining interval while
the deadline is in the future, and calls `CSRTableShop::ShopReset` when server
time reaches or passes that deadline (0x10341d0–0x1034222). Despite the method
name, that expiry path calls `RequestShopRefresh` at 0x10344ee, which posts
`/shop/Refresh`. It checks and sets the scene's +0x670 request guard at
0x103436e–0x1034374 and 0x10343f0–0x10343f4. An Android timer test can thus
enter the tab with a short future `refresh_datetime` and capture the natural
request as the clock expires. A zero timestamp would skip the branch.

The disposable Linux Android replay exercised that branch with a 55-second
initial fixture interval. The native Fight Chip tab showed quantity 3 and
00:00:25 before expiry. With the tab open and no further input, the client
sent exactly one `POST /shop/Refresh`. The trial route checked the expected
local shop ID and returned HTTP 200 with one replacement offer, changing
serial 1 to serial 2 and quantity 3 to 7 while retaining `sold_out: true`.
The client displayed the disabled quantity-7 offer and a fresh 00:09:53
countdown. That confirms the single-shop receipt updates visible stock and
rearms the timer. Both intervals and stock rows were authored test data.

The trace has no BuyItem or Reset calls. The trial container was removed and
the regular lab replica restored. Both original save SHA-256 hashes matched.
Private screenshots and the trace are in `local/fight-chip-timer.xFi9un`.

### Fight Chip purchase eligibility

The original `CSRTableShop::ButtonEventOnBuy` selects a wallet using the
scene's internal shop category. Category 3 dispatches to ELF 0x103330a and
reads honor from PlayData +0x148 at 0x1033312. The shared unsigned comparison
at 0x1033406–0x103340a gates the purchase popup on that balance meeting the
selected offer's price at row +0x10. A sufficient Fight Chip balance opens
`CSRPopUpShopBuy::InitShop` with the internal category and full offer row
(0x10334ec–0x10334f6). The popup's `SetPriceForShop` places category 3's
quoted price in the honor argument to `SetPrice` (0xd33e6c–0xd33e94).
The recovered gating and popup currency therefore come from category 3.
They do not establish the original catalogue's `price_type` value.

The earlier disabled fixture had zero honor. An active-offer replay needs an
isolated guest with enough honor to reach confirmation, with the offer price
and quantity independently distinguishable. No active offer or purchase
settlement was exercised in this checkpoint.

The active-offer Linux replay used FC1 as a display control and seeded 40
honor only in the selected Development guest's disposable save copy.
The market rendered the Fight Chip icon, quantity 3 and price 25. The
confirmation displayed all three values distinctly. One tap on Purchase
sent `shop_id=local_fc_preview, serial=1, item_id=FC1, price=25, cnt=1`.
The decoded form values were strings. In this one-bundle confirmation, the
request count is 1 even though the stock row advertises three units. The
existing application refusal returned over HTTP 200. The client returned
to the market with balance 40 and the offer still active.

The trial saw a transient native startup SIGSEGV before reaching the
market. Relaunch succeeded. The trial replica was removed, the regular
replica restarted, and both original save hashes matched. Private images
and trace are in `local/fight-chip-active.gplYsV`. The control establishes
the native request but does not identify a historically sold item or
verify a successful settlement receipt.

### Purchase success and replay semantics

In the original ARM callback, `user.honor.cur` is written directly to
PlayData +0x148 at ELF 0xf78224. In the same callback, each
`add_result.item[]` row's `inst_id`, `ref_id` and `added` feed the
uint64-keyed `CSRInventory::AddItem` overload at 0xf786f2. That overload
looks up the full instance ID and increments the existing quantity
(0xadc5be–0xadc5c2), or inserts a new instance with the supplied delta
(0xadc56a–0xadc5aa). This differs from an absolute inventory sync. Replaying
the same success receipt against a client that already applied it increments
the stack again even if the absolute honor balance remains correct. The
callback marks the returned serial sold out only later, at 0xf78eaa.

A successful fixture should use a published ordinary inventory item.
The FC1 control is explicitly a display-only wallet reference in
`src/arena-honor-reference.ts`. Awarding it to inventory would introduce
a second representation of the currency without evidence that stock or
wallet logic consumes such a stack. The current purchase route still
refuses and the successful native receipt remains untested.

The successful Linux Android replay used a local fixture offering three
Helium Capsules (`AIRSHIP_TICKET`) for 25 chips to a disposable guest with
40 chips and zero capsules. One native BuyItem confirmed the offer. The
fixture persisted the balance and new item instance, then returned absolute
honor 15 and an `added: 3` item delta. The native market showed 15 chips and
disabled the offer. Opening its item detail in the same session showed
Current Amount 3. The disposable save contained one capsule stack of 3.
The request trace contains one BuyItem and no Refresh or Reset.

The item, price and offer ID were chosen for the test. This verifies receipt
application for an ordinary item. Original stock and prices, duplicate
purchase behavior in the native UI, and production routing remain open.
The trial container was removed, the normal lab replica restored, and both
original save hashes matched. Private evidence is in
`local/fight-chip-settle.DqgvTb`.

### September 29, 2017 rotation

The original screenshot `Screenshot_20170929-170358-a72044d3d33cd731.png`
in DataDump's manual scrape (row 2289, SHA-256
`2a03f29e640bac51643e36e78ecdcdcb71044d74760f2f9ea311704d3b2ef882`)
shows all nine quantities and prices legibly.

| Offer | Units | Fight Chips |
| --- | ---: | ---: |
| Lantern's Trace | 2 | 150 |
| Akasha's Trace | 4 | 300 |
| Sharp Metal Piece | 3 | 25 |
| Unscathed Shell | 3 | 25 |
| Scorching Flamestone | 3 | 75 |
| Fruit-Bearing Herb | 3 | 75 |
| Mowgli's Trace | 2 | 75 |
| Riko's Trace | 2 | 75 |
| Metron Crystal | 1 | 1000 |

Lantern's bundle matches August 28. Akasha's four-unit bundle is twice the
quantity and price shown on August 28. Unscathed Shell matches both earlier
rotations. The screenshot shows 06:56:02 remaining, which supplies a lower
bound on that rotation's duration. Neither those matches nor the countdown
establish a pricing formula or rotation interval.

The four trace names identify Hunters, but current collectible trace
settlement uses `HUNTER_TRACE_ITEMS`, which binds only Gerard and Sylvester.
The other local library trace rows provide navigation and do not qualify for
exchange in `src/trace-exchange.ts`. Connecting a shop to those rows would
grant stacks without their expected redemption path. The five material
labels still need exact item metadata or a separately documented local
projection. No archived row was activated.

### Metron Crystal art and item-ID boundary

The September Fight Club offer and the already audited Secret Shop image
show the same blue faceted Metron Crystal art. The original UI_ITEM pack
binds that image to `UI_ITM_41` (image record `_4ZGBH`). A scan of the raw
recovered LevelDB table rows found two references to the sprite.
`KO/EVENT/EV_MOUSE` draws it directly in the first event information slot.
`KO/SR_FRIENDS/FR_RECO2` draws it directly in the six-referral reward cell
and hardcodes a display quantity of 10. Neither XML record resolves the
sprite through an inventory reference. The E02_S07 story title also names
the Crystal, but that story's EP_0604A entry has no reward attached in the
recovered episode index. These paths corroborate the art and identify a
referral display to investigate. They supply no GetItem ID or settlement
rule. See also [the Secret Shop art comparison](episode-reward-item-join-boundary-2026-10-23.md).

The original referral UI does initiate a server read.
`RecommendFriendRewardItemList` calls
`RequestRecommendRewardRef` at ELF 0xc1d38e. The request sends
`app_code`, `app_ver`, `market`, `platform`, `pvid` and `otp`
to `/relation/GetRecommendRewardRefList` (0x810558–0x8107e0).
Its callback at 0x810b98 reads `result_code` and reports completion
through an integer callback. It does not consume a reward catalogue
from `ret_data` or call inventory settlement. The neighboring
`/relation/GetRecommendInfo` callback does consume data, but as referral
status (`recommend_info.target_pvid` and `recommender_cnt`,
0x811f6c–0x811f98). `/relation/RequestRecommend` sends a
`target_nickname` and has a status callback of its own. This rules out
the inspected reward-reference callback as the client-side Metron
Crystal ID source. Original server reply captures or a separately bound
inventory path would still be needed.

### Trace redemption evidence from the same archive

Mowgli (002) has a 40-trace threshold in the existing pinned projection
and an ordinary recruitment birth rank of 2. Its September shop bundle
contains two traces for 75 chips. At that observed price, 20 bundles
would supply 40 traces for 1,500 chips. Availability across rotations
and any purchase cap remain unknown. This is the best-supported first
candidate for a local end-to-end trace projection because its threshold
and the server's birth rank already have independent evidence.

The manual-scrape transcriptions also show Akasha (008) at 67/80 in
rows 441 and 480 and 54/80 in row 1554. Base Hard-Knock Life Riko (024)
appears at 112/40 in row 197, 23/40 in row 1906, and 36/40 in row 2704.
Halloween Witch Riko (034) is a separate row and must stay separate
even where it shows the same denominator. These are additional
transcription leads. They are outside the current hash-pinned threshold
projection. Lantern (001) remains unresolved because the existing
audit records conflicting denominators of 80 and 20.

The source exchange handler still admits only Gerard and Sylvester
through `HUNTER_TRACE_ITEMS`. Mowgli's existing library row can display
40 under the historical threshold profile, but that value alone does
not authorize exchanging or selling a purchased trace stack.

The local exchange prototype is gated by
`BLUSTONE_LOCAL_MOWGLI_TRACE_EXCHANGE=1`, the materials card reference
profile and the archived trace threshold profile. It reuses the published
`local_library_trace_002` identity and the existing atomic exchange
handler. Forty owned, unlocked traces yield one rank-2 Mowgli. The build
and compiled trial checked the 40-trace published threshold, failed-write
rollback, exact receipt, rank and refusal after the stack was exhausted.
The ordinary trace exchange and historical library regressions also passed.
No source of Mowgli traces is enabled by this option. Shop publication and
purchase settlement for historical stock still require their own policy
and native verification.

A compiled routing trial then exercised `/shop/PieceExchange` with a
registered disposable guest and 82 seeded Mowgli traces. One exchange
persisted a rank-2 Mowgli and left 42 traces. A separate process with
the exchange option off restored both, refused a second exchange despite
sufficient inventory, and left the save byte-for-byte unchanged. The
recovered Server save hash also matched. This trial called the normal
route dispatcher directly. Native redemption and the stock source remain
open.

### Mowgli trace thumbnail

The ordinary Market item tile resolves the item reference's own
`thumbnail_id` through `CSRItemThumb::LoadRes` (ELF
0xae7506–0xae7528). The existing Mowgli library trace reference has an
empty thumbnail. Its `effect: "002"` binds the character but supplies
no Market sprite.

The superficially matching `IT_CHA_002` is a false lead. The original
`UI_ITEM_CHA.jet` (292,960 bytes, exact EOF and SHA-256
`9164870036cee01fdaacbee2ab1796cd03aff1da37c6f0c299cbb222c93af614`)
maps it directly to I2 record `H4FMBM`. Decoding with the DataDump
I2 reader yields a 92 × 101 image of a purple headpiece with a green
jewel. The archived shop shows Mowgli's face on a wanted poster.
`C002_Q.jet` also has ordinary portrait chains
`C002_TH → C002_THN → S0Z872` and
`C002_STH → C002_STHN → 1DDFHOO`. These confirm available character
art and provide no evidence of the wanted-poster sprite binding.
The item catalogue and offer publication were left as before.

A visual census of the 14 decoded I2 records in the original
`C002_Q.jet` (49,298 bytes, SHA-256
`978711f8e135b03c771835f159fb2be8d63b7778a815c0fbaa065199d2aef9b9`)
found both Mowgli portraits, but neither includes the archived paper frame.
The apparent native poster lead `SPR_WANTED` resolves to `SE_WANTED`
in `KO/SEARCH/MAIN_EV_C`. That XML places it in the bottom information
panel of the Search event cell. The actual character portrait is a
separate `CHA_IMG` node. `SEARCH.jet` resolves `SE_WANTED` to image
record `14P7MDA`. This is a Search UI binding and supplies neither a
Mowgli-specific image nor the Market thumbnail ID. The original trace
art remains open beyond the inspected packs.

### Native trace exchange selects a single stack

`CSRPopUpShardExchangeConfirm::Init` uses the Hunter's bound trace
reference to find an inventory instance at ELF 0xcd11be. It looks up the
owned count through `GetInstItemCnt` at 0xcd1214, caches the instance's
full ID at 0xcd124e, and divides the owned count by the threshold at
0xcd1252–0xcd125c. For an ordinary trace reference, `GetInstItemCnt`
returns the quantity of the first matching inventory row at 0xadcf42.
It does not sum matching rows. `GetItemInst` also stops at the first
matching reference. The final confirmation passes the cached instance
and selected Hunter count to `RequestShardExchange` at 0xcd2462.

Consequently a Market implementation should credit repeat Mowgli offers
to the same canonical stack. Twenty separate two-unit instances could
show only two traces to this popup and prevent native redemption even
though the account owns forty in total. This client boundary follows
from the inspected original ARM paths. Market stacking and native
redemption still need an end-to-end run.

### Opt-in local Market settlement

`BLUSTONE_LOCAL_FIGHT_CHIP_MARKET=1` enables the Mowgli bundle with a
persistent save and the existing Mowgli exchange opt-in. The observed
September quote is two traces for 75 chips. The shop ID, one purchase
per UTC day, daily serial and refresh deadline are local policy.
The item thumbnail uses original portrait sprite `C002_THN` as a local
substitute for the unrecovered wanted-poster binding.

A successful purchase persists the honor debit, credit to one canonical
trace instance, allocator and last purchased serial in one write.
Duplicate and stale serials refuse without reissuing the additive
inventory receipt. The compiled route trial spent 150 chips across two
rotations, recovered sold-out state after restart, and ended with one
stack of four. The original rotation law, native rendering of this
particular thumbnail and the complete native buy-to-redemption sequence
remain to be verified.

The compiled Market rendered in the Linux Android lab. The disposable guest
started with 100 chips and 38 seeded traces on one instance. The native
confirmation rendered the local Mowgli portrait and two traces for 75
chips. One BuyItem succeeded, and the item detail immediately showed 40.
The trial save confirmed 25 chips, 40 traces on the original instance and
the purchased serial. The first fixture boot required raising the item
allocator above the seeded instance ID to satisfy the existing save guard.

Opening Hunter Library from the Village then returned the client to the
Android launcher after a brief loading screen. The trace contains no
PieceExchange request. The cause of the exit is unverified, and native
redemption remains open. The trial replica was removed, the regular replica
restored and both original save hashes matched. Private evidence is in
`local/mowgli-native.pgOs5r`.

The Android main log subsequently identified the Library exit as a native
SIGSEGV in the instrumented client. Thread 3889 faulted at address zero,
with PC at ELF 0x7661d8 in `CMTimerMgr::Refresh`. In the hash-pinned
original binary, the same PC dereferences a timer pointer loaded from
the current 0x28-byte entry at 0x7661d6. The preceding loop test
compares the entry cursor to the end, and there is no null-pointer
check before this load. This is a different crash site from the
earlier empty-role `CSRCardBookPageDraw::SetRole` fault at 0x8630b4.
The timer entry's producer and the circumstances that left it null
are still unknown. The sanitized main-log lines are in the private
trial directory as `library-arm-crash.log`.

The original timer registry narrows the suspected lifetime issue.
`RemoveTimerPtr` compacts its 0x28-byte entries by moving the shared
timer pointer and control block from source offset +0x18. At ELF
0x765a6e it zeroes those fields in the source before writing the
destination at 0x765a74. The vector's end pointer is updated later
at 0x765b04. `Refresh` takes a begin/end snapshot at 0x7661bc and
dereferences each entry's timer, with no synchronization visible in
the inspected loop. The separate reconstructed
`libnative_core/UpdatableTimerRegistry.hpp` likewise models pointer
lookup and removal without specifying a thread scheduler.

This establishes a concrete way a moved-from entry can temporarily
contain null during normal compaction. Concurrent or reentrant
observation is a candidate explanation, not yet a diagnosis of the
Library exit. The crash capture lacks the removal call stack and
thread timeline, so it cannot establish overlap or identify which
scene owns the entry. No crash workaround was applied.

A bounded scan for direct Thumb calls to the original timer methods
located `Refresh` in `CMFramework::Init` (ELF 0x70027e) and the
ordinary `CMFramework::Refresh` frame path (0x700322). Direct timer
removal occurs in the `CMMotion` destructor (0x71cd7a),
`CMUpdatable::Reset` (0x776bde), and two branches of the
`InvalidateAll` traversal (0x77abfe and 0x77adc2). These are general
engine lifecycle paths. The inspected Hunter Library tab's
`OnKillAll` explicitly clears a view cache and saves scroll position
(0xf98ab0 and 0xf98ad2). It contains no direct timer removal call.
The branch scan does not cover indirect or transitive callers.
The crash capture establishes the frame-side fault, while the possible
motion or scene teardown that overlapped it remains unidentified.

The curated trace test suite now runs the Market through its route dispatcher
with two disposable accounts. A real blocked temporary-write path verifies
the original wallet, inventory array, allocator, purchase marker and save
bytes survive a failed purchase. The test then verifies successful retry,
duplicate refusal, peer isolation, restored sold-out stock after restart,
and credit to the identical instance on the next UTC day. The Market marker
now promotes only saves containing purchase history to schema 21. Earlier
readers accept versions through 20 and reject the new version before
restoring game rows. The current reader preserves the marker with Market
disabled and upgrades pre-versioned trial saves containing it. Saves
without the marker keep their existing version selection. The compiled
trace and Guild Fuel state regressions passed, including byte-exact
mode-off reload of a Market save.

### Search redemption entry

A bounded direct Thumb call scan found another constructor path for
`CSRPopUpShardExchangeConfirm`. `CSRPopUpFindShardConfirm::OnButtonClick`
copies the selected string from +4 of its referenced object and calls
the popup factory at ELF 0xbd596c. That factory invokes the same exchange
popup constructor at 0xbd889e. Confirmation still uses the existing
`RequestShardExchange` path at 0xcd2462. This is a native Search entry
that can reach the exchange popup without first opening the Library.
The scan found no direct Inventory constructor call. It does not cover
indirect dispatch, so it cannot rule Inventory out completely.

The current Search fixture is Sylvester-specific. The Search constructor
call alone does not establish a normal Mowgli Search source. The object
and button binding for this branch would need to be confirmed before
using it as a native Mowgli redemption test.

### Item detail source link

The original Item Detail type-2 source uses the Honor Shop title
(`명예 상점`, literal at ELF 0x1d7332e) and pushes Market scene 0x96
at 0xcb6880–0xcb6bc8. The visibility/activation path tests the native
tutorial achievement enum 14 at 0xcb7bc0–0xcb7c40. The opt-in Market
now publishes one type-2 source row for Mowgli traces, using the local
shop ID and the existing Fight Chip icon. It is absent with the Market
disabled. The focused regression checks the published row in both modes.
Native visibility and the tab selected by this shortcut remain pending.

The type-2 gate is an earned stage achievement. The enum-14 overload
of `GetStageAchieveCnt` calls `CSRStaticData::GetStageID` at ELF
0x83e8a4 and then the string-based stage count at 0x83e8ac.
The enum-14 table entry resolves through 0xf32892 to `n_03_01`.
The stage count sums the native achievement flags. Skipping tutorial
dialogs alone cannot satisfy this gate. The disposable Development
guest used in the previous Market replay already had all three
`n_03_01` achievements, so the same fixture can exercise the link
without adding a tutorial or stage grant. This is a host check of
saved state and original code. Android shortcut behavior remains open.

The Android shortcut replay used a copy of the completed Market purchase
save. After retrying a transient PV_UNKNOWN startup dialog, the client
opened the sold-out offer's item detail and displayed Fight Chip Shop
under Areas Available with an active Move button. The source icon circle
rendered black, although the item portrait rendered normally. Tapping
Move closed the detail and displayed Midgard Market on the Fight Chip
tab with the same sold-out offer. This was a same-tab origin, so the
result does not establish cross-tab selection. The trace had no Market
mutation or PieceExchange requests. The trial save retained 25 chips and
40 traces in schema 21. Both original save hashes matched after restoring
the regular lab replica. Private evidence is in `local/mowgli-link.ccBYaw`.

The source icon uses a different renderer from the offer icon.
`CSRPopUpItemDetail::SetThumbnail` takes the source's nonempty
`thumb_id` at TRACE_INFO +0x14, creates a `CSRThumb`, then calls
`CSRThumb::LoadThumbnail` at ELF 0xcb8b86. That loader recognizes
the `_TH` naming convention (0x1053e5a and 0x105403a).
The supplied `IT_BT_S` and the larger `IT_BT` are both direct
S2 entries in original UI_ITEM.jet. That pack contains no matching
Fight Chip thumbnail under the `_TH` name. The earlier replay already
verified that the same icon family renders on the Market wallet.
Treating that wallet sprite as a source thumbnail was therefore an
unverified asset binding. An original compatible source thumbnail
or a separately documented local mapping remains to be qualified.

The thumbnail loader's resource lookup is specifically
`CSRUIImageNode::LoadAnim` at ELF 0x1054162. When the input lacks the
expected thumbnail naming pattern, the path calls `SRGetResThmID`
at 0x105408c. This explains why an existing direct S2 wallet icon
does not suffice. A targeted index of UI_SHOP, UI_ITEM, UI_BATTLE,
UI_BATTLE2, MAIN_ICON and SEARCH found no compatible Fight Chip
source animation. The tempting `BT_TH_TEMP` entry in UI_BATTLE is
an S2 itself, and decoding its `WUROS3` image gives Akasha's
portrait rather than a currency or destination icon. The lookup and
decoded image help rule out using that entry as a fallback. The
functional Move link remains available with its observed black icon.

The `SRGetResThmID` normalizer supplies the literal `_TH` to the
string builder at ELF 0x109d65c. For the supplied wallet sprite name,
the derived animation lookup is `IT_BT_S_TH`. A read-only header
census of all 787 runtime files ending in .jet walked 786 resource
streams to exact EOF; the remaining file was UI_XML_RO.db.jet,
outside this resource header format. The census found `IT_BT`,
`IT_BT_M` and `IT_BT_S` only as S2 entries in UI_ITEM.jet. It found
no header with `IT_BT_S_TH`, `IT_BT_M_TH`, `IT_BT_TH`,
`BT_TH`, `SHOP_TH`, `FC_TH` or `FC1_TH`. This rules out those
exact resource names in the inspected runtime streams, while a
differently named original animation remains possible.

A reverse-reference scan inflated every AT and S2 record in the 786
readable runtime streams using the bounded JET inflater. Among 7,931
S2 records, only the three known Fight Chip sprites referenced their
three encoded I2 image names. None of the 2,322 AT payloads contained
the encoded name of any of those sprites. This rules out an animation
reusing these specific assets under another resource name. It does
not rule out a separate drawing or a duplicate image under a different
I2 ID. No alias or new resource was published.

A follow-up AT name scan found no Fight Club or Market destination
animation among candidate BT, FC, Shop and Midgard names. The opt-in
Mowgli source row now uses `C002_TH` as local artwork for the offered
Hunter. Its one-frame AT links to `C002_THN` and the original Mowgli
portrait in `C002_Q.jet`, already selected by the Linux lab profile.
The destination label and link type are unchanged. The source-row
regression and build passed. Rendering this animation in the shortcut
cell still needs Android verification.

A fresh Linux Android replay entered Inventory → Hunter Traces and
opened the 40-unit Mowgli stack's details. The source row rendered
the `C002_TH` portrait beside Fight Chip Shop. Its Move button took
the client from Inventory directly to Midgard Market with the
Fight Chip tab selected, balance 25 and the existing sold-out offer.
This confirms cross-scene navigation and the local portrait binding.
The route log contains no BuyItem, PieceExchange, Reset or Refresh.
Both original save hashes matched after restoring the regular
replica. Private evidence is in `local/mowgli-portrait.svcAb1`.

### Native Mowgli redemption

A cold launch of the compiled opt-in lab server opened Hunter Library
directly from Village, before entering Market. The disposable save was
copied from the earlier purchase replay and held 40 traces on the same
instance (38 seeded and 2 purchased). The Library showed Mowgli 40/40
with Recruit enabled. Confirmation showed one recruit for 40 traces.
The deduction graphic was a purple headpiece, consistent with the
separate native trace-confirmation art path and the decoded IT_CHA_002
asset. Market offer and source portraits remained separate.

One tap sent one PieceExchange request. The native result displayed
Recruited, Mowgli, two stars and level 1. Dismissing it returned to the
Library with the funded Mowgli row gone. The disposable save contained
one recruited rank-2 Mowgli, zero traces on the original stack and the
prior 25 chips. The earlier timer fault did not recur on this route.
This verifies native redemption across two lab sessions and leaves the
cause of the earlier Market-to-Library timer crash open. Both original
save hashes matched after restoring the normal replica. Private evidence
is in `local/mowgli-library.sRvjGt`.

The deduction icon is generated from the Hunter ID by the ordinary native
exchange popup. It calls `SRGetResTempleTraceID` at ELF 0xcd1594.
The helper at 0x109d640 supplies the prefix `IT_CHA_`, and the popup
loads the result directly as a sprite at 0xcd15b0. The native XML's
`IT_CHA` node is a rectangle for the rendered sprite. For Hunter 002
this resolves to the decoded purple headpiece `IT_CHA_002`, matching
the successful Android replay. It is independent of both server
`thumbnail_id` on the Market item and `thumb_id` on the source row.
The observed deduction art can therefore coexist with a correct
Market portrait and successful settlement. No resource replacement
was introduced.

### Base Riko offer qualification

The original June 30 screenshot (manual scrape row 197, SHA-256
`a39bfd8cafac7f7a3d17d217dccc8f3a592f0964738e1c73fdd17698cdf1dc94`)
visually confirms Hard-Knock Life Riko at 112/40 with Recruit enabled.
The July 15 screenshot (row 1906, SHA-256
`7b3dfb30b474895079b6d267a3e2d59431a01366f0e1449e92b38da8a74efc2f`)
shows the same title and portrait at 23/40 with Items Collected.
The portrait agrees with the September two-for-75 shop tile. Together
these show the base 024 identity and both sides of its historical
40-trace threshold. Halloween Witch 034 is a separate identity.

The Linux lab profile already contains C024_Q.jet, which indexes
`C024_TH` as AT and `C024_THN` as S2 (pack SHA-256
`8844c8bab64bf437bcde06023fe7f0358046cb397e100a795f90610e5d2b420b`).
These provide candidates for the local portrait bindings used by the
verified Mowgli workflow. Base Riko is outside the active exchange
whitelist. Its historical denominator still needs to enter the pinned
projection before a Riko offer can settle consistently with the
published Library row.

Base Riko 024 now projects 40 in the historical threshold profile.
The pinned manifest retains both exact TSV rows and source file digests.
A focused test loads the expanded resource profile and checks exactly
one use-type-3 item binding to base Riko with count 40. Current Mowgli
Market and redemption tests still pass. This change publishes the
historical threshold for display. It establishes no Riko stock,
exchange admission or grant.

Base Riko redemption is now separately opt-in via
`BLUSTONE_LOCAL_RIKO_TRACE_EXCHANGE=1`. The server requires the historical
threshold profile, materials reference profile and a published ordinary
024 reference whose first stat row is rank 2. The existing exchange
settlement consumes 40 owned traces with reference
`local_library_trace_024` for one base rank-2 Riko. The compiled check
refused 39 and settled exactly 40. No Riko stock is published by the
exchange option. Acquisition, native redemption, and the scope of the
historical price across rotations remain open.

When both exchange options and the persistent Market are enabled, the
local UTC rotation now alternates Mowgli on even epoch days and base
Riko on odd epoch days. Each offer uses the archived two-for-75 quote
and its recovered Hunter portrait for both the item tile and source
link. The shop ID and one-purchase-per-day marker remain the same.
Mowgli-only mode retains its daily Mowgli offer. A compiled three-day
trial verified Mowgli/Riko/Mowgli stock, same-day refusal and separate
canonical stacks ending at four Mowgli traces and two Riko traces.
This alternation is local policy. Native Riko purchase and redemption
remain pending.

The Linux Android replay on odd UTC day 20777 used 100 seeded chips and
38 seeded Riko traces in a disposable copy. Inventory → Hunter Traces →
Move opened the Fight Chip tab, which rendered two Riko traces for 75.
One native BuyItem raised the original stack to 40. After cold app
relaunch, the Defense tab showed Riko 40/40 with Recruit enabled. One
native PieceExchange showed Hard-Knock Life Riko, two stars and level 1.
The saved state had 25 chips, zero Riko traces and one new rank-2 Riko.
The trace has one BuyItem and one PieceExchange. The game clock was
unchanged. This verifies the Riko flow across two Android sessions.

The disposable server initially refused boot with stale evidence bytes
in the image, then rejected a trial schema downgrade that would have
masked existing Fishing journals. Matching the new pinned evidence and
retaining schema 21 with a prior-day Market marker resolved both fixture
issues. Both original save hashes matched after restoring the regular
replica. Private evidence is in `local/riko-native.EPf8ug`.

### Base Akasha threshold

Archive rows 441 and 1554 visually show base Akasha at 67/80 and
54/80. The first image uses Maiden of Tree and the second uses Maiden
of Gods. Their matching portrait and name identify the same Hunter
008 shown in the Market. Original screenshot SHA-256 values are
`287b5be6708a9623842a5c1a0ed95776266b6a36064c26fc7bf927cfeaeca2ad`
and `03a557976820c2e9f98a4386ef97ad99a14287f9801faf07d51abaaff7a83720`.
The historical threshold manifest now pins both observations and
publishes 80 for Akasha in the expanded materials profile.

The current expanded lab profile's first Akasha stat rank remains 1,
while the community catalogue birth projection gives grade 3. That
difference needs a compatible opt-in birth policy before offering
Akasha exchange. The two historical bundles (two for 150 and four
for 300) remain documented options. No new offer or exchange was enabled.

Akasha trace exchange is opt-in through
`BLUSTONE_LOCAL_AKASHA_TRACE_EXCHANGE=1`, the historical threshold,
and a published rank-3 ordinary Akasha reference. The optional
`fight-chip-catalogue-birth-rank-projection` extends the expanded
birth profile with Akasha's community catalogue grade 3. It filters
only her ordinary lower stat rows relative to that profile and relies
on the existing save compatibility guard for already owned Hunters.
The compiled check refused 79 traces and redeemed 80 for a rank-3
Akasha. The expanded birth, historical threshold and Mowgli Market
regressions passed. Akasha stock and Android redemption are pending.

With Akasha exchange enabled, the persistent Market includes her
September four-for-300 bundle in the local daily rotation. The ordered
list is Mowgli, optional Riko, then optional Akasha. The current UTC
epoch day selects its index modulo the list length. Purchases use the
price and quantity of the selected offer for validation, wallet debit,
stack capacity and award. A compiled three-day trial settled all three
quotes for 450 chips total, and rejected a 75-chip quote for Akasha.
Her source and item art use the original C008_TH → C008_THN chain
as local portrait bindings. This verifies server settlement. The
three-Hunter rotation rule and portrait assignments are local choices,
and native Akasha purchase and redemption remain pending.

The Linux Android Akasha replay used the third offer on UTC day
20777, without clock changes. A disposable save started with 350
chips and 76 seeded traces. Inventory's source link opened the
Fight Chip tab, which showed four Akasha traces for 300 chips.
One BuyItem raised the stack to 80. After cold app relaunch, Hunter
Library's Support tab showed 80/80. One PieceExchange presented
Maiden of Gods Akasha, three stars and level 1. The saved result
was one rank-3 Akasha, zero traces and 50 chips. The regular lab
replica was restored and both original save hashes matched.

Private evidence is in `local/akasha-native.LsJgsV`.

The three-offer server regression now starts its disposable wallet at
zero and funds it with 45 accepted local Arena wins through BattleStart
and BattleComplete. The test advances a simulated clock for BP recovery
and submits authored battle metrics. The resulting 450 chips settle
the three daily offers exactly. It restarts the server, verifies the
purchased item stacks, then tops up those test stacks for the Riko and
Akasha redemption checks. This closes the server-side earned-currency
join. The Android replays used seeded starting balances and still do
not qualify a native earned-chip run.

### Weekly Fight Club reward boundary

The original `CSRSyncFC::RequestReward` sends `app_code`, `market`,
`pvid` and `otp` to `/arena/WeeklyReward` (ELF
0xf522c8–0xf524ba). The inspected form has no season or rank selector.
On success the callback reads `ret_data.achievement` and passes
`ret_data.user.reward` to `CSRFCPlayData::ParseReward` at 0xf52908.
That parser reads `league_level`, `ranking`, `season_no` and
`rating_point`, together with prev/cur pairs for exp, gold, honor,
free_iap and iap, and item rows with ref_id, inst_id and added.

This is a distinct server-selected settlement from per-battle honor
or Market debit. The current local Arena marks weekly reward
availability as zero and publishes zero-valued reference rows.
The original request and success shape are now identified, while
the season payout schedule, amounts and once-only eligibility
remain unqualified. No weekly reward was enabled.

The registered weekly claim route now authenticates and returns
result code 2001 before loading game state. Previously it reached the
generic success mock, even though Enter advertised no claim. The
signed HTTP regression verifies the refusal while an imported prior
standing exists and checks exact save bytes.
The refusal uses the existing read-only account resolver. It does
not bind a transport session or create a game record.

#### Archived weekly rank brackets

Direct review of the English Fight Club Rewards table (scrape row 894,
SHA-256 `d900cc467aacf74228d4d806d321cd8f2c5c217ad5c5bd631c17bd888c26cd94`)
shows these fully visible brackets:

| Rank | Fight Chips | Green currency icon |
| --- | ---: | ---: |
| 11–20 | 2100 | 500 |
| 21–30 | 2000 | 475 |
| 31–50 | 1900 | 450 |
| 51–70 | 1800 | 425 |
| 71–100 | 1700 | 400 |
| 101–130 | 1600 | 375 |
| 131–180 | 1500 | 350 |

The Previous League Results receipt (row 910, SHA-256
`fee71c2f9293d99cc7844e0157f374f60f63bbe2ecfe4e06fa42fef3e37cf741`)
confirms the 101–130 bracket at rank 102, showing 1600 chips and 375
with that same green icon. The cropped table bottom also shows
1400 and 325 but does not fully show the range, so it is excluded
from the visual table above. A separate May 6 change notice
(row 3620, SHA-256
`6b4efa142ca299a5fd745a198082002b19d3bc3573cd6e467c9654b9dc293a34`)
says weekly ranking rewards would stop including Hunter traces and
would adjust top and middle awards. It gives no year or numeric
schedule in that crop. Keep these observations separate from the
2017 trace-bearing reward notice and from the later Manda/Rupee table.

Waiting Room screenshot row 908 (`image0-dfced887095b6932.png`,
SHA-256 `7117e09f9afbba424c189bfa7d38323b60890137f2d0ccba5ef56fc6d1530c99`)
independently previews 1400 Fight Chips and 325 Free Manda at current
rank 205. The original image shows 6 days 04:14:16 remaining, so
this observation is a preview before close. It agrees with the
cropped English row and contradicts the 320 Free Manda transcribed
for ranks 181–240 in DataDump's community-source
`fc-economy-2026-10-05.md`. The seven fully visible rows agree
with that transcription, but this discrepancy prevents adopting
its remaining brackets as the same schedule without direct evidence.

Four more directly inspected Previous League Results screens say the
reward was received. They corroborate two more brackets at settlement,
giving receipt evidence for three of the seven fully visible brackets.
The rows below refer to DataDump's October 14 manual scrape.

| Scrape row | Rank | Fight Chips | Free Manda | SHA-256 |
| --- | ---: | ---: | ---: | --- |
| 671 | 78 | 1700 | 400 | `7f74993c31c93088ea05b9b8c8a575eaa4cfb2919a47250ae9c49e22355def8a` |
| 937 | 91 | 1700 | 400 | `4ac6f8b8ecf36528f755f7251ab4d13a132a829f19b30f31436c2a1f5d4ea04e` |
| 777 | 175 | 1500 | 350 | `075ecfd6d17834d370aa2a0b2728c47716474579bfcf0cd2cdd2a408c04d6e0a` |
| 805 | 179 | 1500 | 350 | `e4016ea866c91f0a6fde3d4c70fbea1a3ee727eebe5efca580b1cfeeb29662aa` |

All four show Mandarin Tier, as does row 910. The set establishes
the listed rank and payout pairs. Eligibility across other tiers,
the minimum participation requirement, and claim expiry remain open.

#### Native Free Manda receipt binding

The original ARM client binds the green Fight Club results payout to Free
Manda. `CSRFCPlayData::ParseReward` reads `free_iap.prev` and
`free_iap.cur` and writes the pair at object offsets +0x1c0 and +0x1c8
(ELF 0x937198 and 0x93719c). The nonzero current-value branch copies the
low 32 bits to `CPVDataMgr` +0xa0 (0x9371a0–0x9371aa).

Both results-popup setup paths copy 0x68 bytes from `CSRFCPlayData::get()`
+0x188 to popup +0xa8 (0xbff024–0xbff040 and 0xfe82d6–0xfe82f2).
This puts the two `free_iap` values at popup +0xe0 and +0xe8.
`CSRPopupFCLeagueReward::Reset` checks the current value and passes the
balance difference as the amount with item ID `FMD1` to
`AddRewadItem` (0xc094ba–0xc094ee). The original shop art binding
for Free Manda is documented in
[Episode wallet receipts](episode-wallet-receipt-fix-2026-10-13.md).

The archived rank-102 receipt therefore supports a 375 Free Manda award
for that observed payout table. In a success response the client expects
`free_iap.prev` and `free_iap.cur` to be the balances before and after
settlement. The displayed award is their difference. Full bracket
coverage, season eligibility, and once-only settlement still require
evidence. The Arena regression passes with weekly payouts disabled.

#### Native Fight Chip receipt binding

The weekly receipt's `honor.prev` and `honor.cur` land at
`CSRFCPlayData` +0x190 and +0x198 (ELF 0x936e10 and 0x936e14).
If the low 32 bits of the current value are nonzero, the parser
writes them to `CSRDataMgr::GetPlayData()` +0x148
(0x936e18–0x936e26), the Fight Chip balance used by the shop.
The results popup copies this pair to +0xb0/+0xb8 and formats
the absolute difference (0xc09646–0xc0966c). For example, the
rank-102 receipt's 1600 chips require a 1600 difference between
the pre-settlement and post-settlement balances. Returning a
reward quantity as `honor.cur` would overwrite the client's
balance. This static evidence complements the Free Manda join
and does not establish a weekly payout implementation.

The server's detached archived reward calculation shares the seven
verified currency brackets with the preview. It takes a caller-supplied
closing rank, season, league, rating and current wallet balances, then
builds the two native prev/cur pairs. Missing brackets, invalid counters
and either uint32 wallet overflow are refused before a receipt is built.
The regression checks a nonzero starting wallet and the exact native
capacity boundary. No claim route uses this calculation yet. Finalized
standings, eligibility and atomic settlement still need implementation.

The same receipt parser stores `season_no`, `league_level`, `ranking`
and `rating_point` at +0x1d0, +0x1d8, +0x1e0 and +0x1e8
(ELF 0x936b3c, 0x936a9c, 0x936aec and 0x936b8c). The existing
popup copy places them at +0xf0, +0xf8, +0x100 and +0x108.
`Reset` uses +0xf8 to resolve the tier description and badge
(0xc09540–0xc0954a and 0xc096b6–0xc096ce), and +0x100 for the
displayed rank (0xc09588–0xc095e4). A weekly receipt should carry
these values from the closing snapshot. The detached calculation
now accepts league levels 1–6, matching the replica's Arena state,
and has a regression rejecting level 7.

#### Currency-only receipt and client state

A second inspection of the original ARM library (SHA-256
`c4646ac3817b0008b6ea387fde9c8279fd439343ccc272acdc5883fab9d00eec`)
corroborates the recovered `BattleRewardParser.cpp`. The claim callback
passes the response into the existing Fight Club singleton at
0xf528e4–0xf52908 without a receipt reset on that path. Inside
`ParseReward`, an absent or null `exp` skips the cached pair at
0x936b9e and an absent or null `gold` skips its pair at 0x936c6e.
Explicit zero pairs overwrite those receipt fields at
0x936c3a–0x936c3e and 0x936d0c–0x936d10. The zero-current branches at
0x936c42 and 0x936d14 bypass the actual experience and gold balance
writes. The detached currency-only planner now sends those zero pairs
to clear prior receipt values. It still supplies absolute before and
after balances for Fight Chips and Free Manda. The omitted paid
currency field bypasses the paid balance write at 0x9371c6.

The claim item loop starts at 0x936e48 and appends to the receipt
vector at +0x1f0. Each row also reaches the inventory update call
at 0x9370a6. An empty array takes no iterations and does not actively
clear that vector. The popup renders its copy of the item rows at
0xc09506–0xc0952c. A future item-bearing claim needs native verification
of repeated claims in one session and of the scope of any other client
reset path. The detached planner has no item reward, and the server
claim route remains unavailable while closing and eligibility are open.

#### Native claim availability

`CSRFCPlayData::ParseEnter` reads `ret_data.user.is_weekly_reward`
and stores its low byte at +0x20c (ELF 0x932d78–0x932dc0).
`CSRPopUpFC::Reward` tests that byte for nonzero before sending the
request (0xbfc41e–0xbfc428, request at 0xbfc54c).
`CSRTableFC::Reward` requires the byte to equal exactly 1
(0xfe36e2–0xfe36ec, request at 0xfe3738). Integer 1 is therefore
the available value shared by both UI paths. The replica currently
returns integer 0 from Enter.

The recovered `FcRewardResponseHandler.cpp` applies the receipt on
`result_code == 1` and invokes the caller's callback. The popup and
table callbacks each test for result code 1 (ELF 0xbfedb2–0xbfedb6
and 0xfe7fd0–0xfe7fd4). Both results-popup setup paths call virtual
`Init` (0xbff054–0xbff05c and 0xfe8306–0xfe830e, slot +8 of the
address point in the vtable at virtual address 0x215af90).
`CSRPopupFCLeagueReward::Init` gets the Fight Club singleton and
explicitly writes zero to +0x20c (ELF 0xc09284–0xc0928c).
Initializing the results popup therefore clears the in-memory claim
gate. This client action leaves eligibility and durable once-only
settlement to the server. Exit and re-entry behavior still needs a
native replay with a qualified weekly payout.

#### Previous season ranking is a separate read

In the original client, `CSRSyncFC::RequestPrevRank` posts to
`/arena/PrevSeasonRanking` (ELF 0xf51446). The recovered request
builder supplies `pvid`, `app_ver`, `otp`, `market` and `app_code`.
The success callback passes `ret_data` directly to `ParsePrevRanking`
(0xf5188e–0xf5189a). Each row has `country`, `nick`, `point`,
`msg`, `img` and `pvid` (0x936678–0x93683c). The parser assigns
consecutive ranks from 1 in response order and saves the serialized
list under USER.db option `arena_prev_ranking` (0x9368c2).
`CSRTableFCRank::ReqPrevRanking` has both the request and cached
reparse paths (0xfea6da and 0xfea740–0xfea7a2).

The cached list has no season or week ID, payout amounts, or claim
record. Treat its response order as presentation ranking. For a
server-side payout, the closing rank must come from a finalized
server snapshot of the applicable period. The replica now supports
the authenticated previous-season read. It defaults to `ret_data: []`
even when current standings exist. For isolated testing,
`BLUSTONE_LAB_ARENA_PREVIOUS_STANDINGS_JSON` accepts a preordered
snapshot with `server_id`, `season_no` and `rows`. Rows carry the six
native fields above. The snapshot's realm receives its season number
plus one in Arena Enter and current ranking profiles. The previous
ranking response still carries only rows. This lets the client derive
its cache key from Enter without a compiled overlay. The startup
parser refuses a closing season whose successor would overflow uint32.
Other realms and an unconfigured replica keep season 1.
An Android replay mounted the standard compiled Server with authored
season 44 standings for three lab guests. Android entered season 45,
sent an encrypted Previous Ranking request, and rendered all three
configured cards in order. No weekly claim was sent. Private capture
`previous-configured.png` is in `local/arena-season-config.oBd13o`.
The regular replica was restored and both original save hashes matched.
Rows must refer to accounts in the viewer's realm. If any row is missing
or blocked, the server returns an empty array because filtering would
renumber all later ranks in the native UI. The imported snapshot never
drives payout eligibility or writes a save. The signed HTTP regression
checks supplied order, block handling, the bare array
and exact save preservation. An Android replay on a disposable copy
opened Previous Ranking from Beckhen's menu. The selected tab displayed
no rows. Switching to Overall Ranking made an encrypted
`GetGlobalRankList` call, but opening or reselecting Previous Ranking
sent no `PrevSeasonRanking` request. The UI replay thus verifies the
empty tab, while the encrypted HTTP test verifies the endpoint.

`ReqPrevRanking` compares the current season string to USER.db
option `arena_season_no` (ELF 0xfea4f4–0xfea57c). A nonempty
matching key branches to the cached path at 0xfea734. A mismatch
stores the new key before dispatching the request (0xfea580–0xfea59a,
request call 0xfea6da). This gives a mechanism for the observed lack
of a request. The replay did not read the saved option or force a
season change. The regular replica was restored and both original
save hashes matched.

For an earned-ratings replay, build the Server and export from a disposable
lab save after finishing any active Arena attempts. The exporter refuses a
realm with an active attempt. Pass the closing season explicitly.

```sh
npm run build
export LAB_ARENA_PREVIOUS_STANDINGS_JSON="$(
  node dist/scripts/export-arena-standings.js /path/to/disposable/state.json 1 44
)"
```

Supply the variable when creating the development replica. The local replay
includes accounts in the selected realm with at least one settled win or loss.
It orders saved rating descending with ascending player ID for ties, and copies
the saved nickname and profile status. Country and image are empty. Export
reads the save and writes JSON to stdout. The season label is operator-supplied
and forms no payout entitlement. The HTTP regression exports a disposable
realm with accepted wins and checks that the new replica returns those exact
rows over the encrypted endpoint while preserving the source save bytes.

A disposable Podman launch using the actual Linux lab launcher loaded an
export at season 76 with saved ratings of 30 and 10. The lower rating includes
the native win documented in the Arena entry trial above. The copied save
required the lab's Fishing restore configuration and its existing tutorial
owner. With those settings carried over, the new replica reached health on
resource stamp 1634696 and its running Server process received the exact
export. The temporary container was removed after verification. The copied
save and the recovered source save matched their pre-launch hashes. The
Android client was not connected to this temporary replica.

A second disposable launch completed the signed P-384/AES HTTP flow
using the same export. Arena Enter advertised season 77 and weekly
claim availability zero. Previous Ranking returned both exported rows
exactly in rank order. The brief-profile query resolved both identities,
and the returned fallback path served a 100×100 PNG. Those standings
and portrait reads preserved the disposable save bytes captured after
Enter. The original trial fixture and recovered source save matched
their pre-run hashes. The temporary replica was removed. Private
summary evidence is in `local/arena-earned-wire.WbS31i/result.json`.
This exercises the actual launcher and encrypted wire flow. Android UI
rendering still needs a replay.

An Android replay then connected the existing Fishing Sale QA lab guest
to a fresh disposable replica loaded with the same two earned rows.
From Beckhen's menu it opened Previous Ranking. The replica recorded
encrypted Arena Enter and Previous Ranking responses. The client
displayed the 30- and 10-point rows in order, with both names, comments
and fallback portraits visible. The capture does not establish a cold
portrait download. The unmodified podium also reproduced its known
unbound third card with the template's 15545-point text. The exported
list contained two rows. Private screen and replica log evidence are
in `local/arena-earned-android.h4BTR6`.

The 30-point row was read from a recovered identity's isolated lab
copy. The replay authenticated only as the development guest,
and sent no Arena battle or weekly claim. The game was stopped and
the regular replica restored. The regular lab save and recovered
source save both matched their baseline hashes. The development
guest's native season cache was exercised by normal UI navigation.

Previous Ranking now authenticates without binding a fresh transport
session. The native request includes its own pvid and OTP. The
encrypted regression calls it as the first request after key exchange,
refuses missing credentials and a mismatched pvid, then forces a
subsequent save to verify the original transport remains unbound.
Existing bound sessions continue to work.

#### Previous Ranking portrait lookup

In the original ARM client, the podium and ordinary row binders both
construct a `CSRUserProfileDraw` and pass the row's pvid to `SetPVID`
(ELF 0xfedcb6–0xfedcba and 0xfee6a0–0xfee6a4). The binder copies a
separate row string into cell storage before creating the draw object.
The portrait lookup takes the player ID and obtains a target user via
`CSRUserPool::Get` (0x109a816–0x109a850). The saved standings export
can leave `img` empty without losing that lookup. The current server
brief-profile response gives eligible same-realm IDs the existing
local fallback avatar through `profile_url`.

The encrypted HTTP regression follows the exported row IDs through
the brief-profile batch endpoint and fetches the 100×100 PNG. It
checks the exact save bytes after both reads. This covers a fresh portrait fetch over HTTP. The Android replay
above separately verifies that the portraits display.

The client caches the season marker before the ranking request
completes. The response callback skips the ranking parser on a
transport failure (0xf517d4–0xf517de) or a non-success result
(0xf5187a–0xf5189a). On a matching-season menu reopen, the cached
path reads the list, reparses it if nonempty, and calls CreatePrevRank
(0xfea740–0xfea7aa). The request's byte argument does not bypass
this season comparison. The marker and list can therefore diverge
if the first fetch fails after the marker is written. A history
snapshot should be available before publishing a new season number.
Manual tab switching is unqualified as a recovery path. This result
comes from the static callback trace; no failed-network replay was
injected.

A separate Android replay used an authored season number of 42 in the
temporary compiled replica's Arena season and profile responses. On
selecting Previous Ranking, the client sent an encrypted
`/arena/PrevSeasonRanking` request and displayed
“There is no ranking information.” after the successful empty response.
The captured screenshot is `previous-fresh-empty.png` in
`local/arena-prev-fresh.JBIJcd`. The experiment changed the native lab
guest's cached season through normal UI use. The regular replica and
recovered source save hashes matched after restoration.

A populated replay supplied two authored development-guest rows
for previous season 42 and served current season 43 from a temporary
compiled overlay. Android made the encrypted request and showed the
two submitted nicknames, flags, scores and comments as ranks 1 and 2.
The screen also displayed a third podium slot with unrelated Korean
text and 15545 points. The response supplied exactly two rows, so the
third entry came from the client. The recovered UI_XML_RO table's
`KO/BATTLE/BT_RANK_CELL` document contains the exact placeholder
nickname and comment as numeric XML entities, and `WINPOINT` is
initialized to 15545 in `CELL0`, `CELL1` and `CELL2`. The parent
`PA_RANKER` starts hidden, but each podium button has no initial
visibility override. That accounts for the unchanged third card
once the populated podium is shown. Hiding only unbound podium
buttons is the client behavior needed for one- and two-row histories.
This finding provides no basis for padding the server response.

In the original ARM client, `SetPrevRankerData` shows the podium
parent at 0xfed908 and hides the ordinary row panel at 0xfed960.
After resolving the indexed `CELL` button, it explicitly calls
`CMUpdatable::SetVisible(1)` on that button at 0xfeda34–0xfeda36
before writing its data. `CreatePrevRank` stops binding podium
entries at the list end or after three entries (0xfeb26e–0xfeb27c).
This confirms that hidden-by-default child buttons can be revealed
on the Previous Ranking bind path. The shared template also serves
other rankings. The inspected `SetDefaultRankerData` function has
no direct call to the same visibility setter, so a shared XML
change still needs verification of the other population paths
before adoption.

The follow-up binding trace distinguishes the current-ranking paths.
`SetDefaultRankerData` resolves `BT_LIST`, `TX_NICK_N` and
`TX_SC_NM` (0xfebfe4–0xfec0e6). The ordinary `SetCellData` path
hides the podium and shows `CELL_ETC` (0xfee394–0xfee442).
Instrumented's experimental `tools/build-arena-podium-ui-delta.py`
copies an offline seed and changes only the default visibility of
`CELL0`, `CELL1` and `CELL2` in each matching rank-cell record.
Against the recovered original XML, reversing those three attribute
insertions yielded byte-identical input. The default host Python
could not build plyvel without g++. A separate Python 3.12 environment
with the `plyvel-ci` wheel built the disposable database successfully.
All 611 logical records matched the baseline except
`KO/BATTLE/BT_RANK_CELL`, which differed by the three visibility
attributes. All original seed file hashes matched. The verified
output is under `local/arena-podium-seed.7hRKZV/patched`.
Android replay of that database remains unverified.

The lab's active database differs from that offline seed. Its stopped-app
archive contained 688 logical records, including English and Korean
`BATTLE/BT_RANK_CELL` entries. The copied database was patched and its
logical diff contained exactly those two records. A cold launch with the
copy staged still showed the third placeholder. After stopping the app,
both active records lacked the staged attributes. The Instrumented
bootstrap's `Telemetry.restoreSeededUiXml` clears the live tree and
reinstalls the embedded Episode UI seed before native database open.
The staged filesystem swap therefore did not exercise the patch.
The original Android UI archive was restored byte for byte, and both
original Server save hashes matched. An isolated APK with the patched
embedded seed is needed to validate the visibility behavior at launch.

A private lab APK was assembled from the verified +15 release by
replacing the embedded Episode UI LevelDB with its patched copy.
The packaged database reopened with both English and Korean podium
records patched. All 1,679 non-seed and non-signature ZIP entries
matched the release by SHA-256. Android build tools verified alignment
and the temporary certificate's v1, v2 and v3 signatures. The artifact
is `local/arena-podium-apk.FnP89M/podium-lab.apk`. It shares the
installed release's package name and uses a different signer. Native
validation needs a separate emulator installation. The regular APK
and its installed data were left in place.

The private APK installed successfully in the separate
`blustone-podium-android` AVD and named volume. Available memory
was low, so the regular emulator and its sidecars were stopped
during the install. The regular stack was then restored. Its
bridge needed a restart after Android reported boot complete,
and the viewer subsequently reported ready with the app stopped.
Both original Server save hashes matched. The test AVD is stopped
with its independent installation intact. Gameplay and the podium
rendering check remain pending on that AVD.

The first cold launch of that APK reached the guest login screen
against an empty disposable replica and created one new test guest.
After accepting the resource download prompt, the process exited
with a null-address SIGSEGV in an anonymous mapping on Thread-9.
The stopped-app database from this installation retained all three
visibility attributes in both localized records. Thus the patched
embedded seed survives bootstrap, which the filesystem swap did
not achieve. No ranking screen was reached. Evidence is in
`local/arena-podium-apk.FnP89M/runtime-db`; the separate AVD and
disposable guest state remain available for a preseeded-resource
replay.

The resource-preload replay verified all 280 selected JET hashes on
the test emulator before launch. The first-run manifest still prompted
for the 345 MB resource download. This time the client completed the
download and preparation, fetched encrypted GetBattle and Lobby Enter,
and reached the village as the fresh guest. Fight Club was visibly
locked at zero cleared stages. The capture is `preseeded-village.png`
in the same lab artifact directory. No podium assertion was made from
this replay. The regular lab restart encountered a transient ADB
port collision, then a stale container X11 lock and socket. Moving the
stale markers aside with no X or QEMU process running allowed a clean
restart. The regular viewer reported ready with the game stopped, and
both original server save hashes matched.

The isolated guest then received the existing development unlock
preset. The test replica served current season 2 and one authored
preceding-season row. The patched APK fetched Previous Ranking over
the encrypted session and rendered exactly one podium card, with
the other two slots hidden. On the same build, Overall Ranking and
Friend Ranking both rendered the ordinary current-standing row.
Captures `one-row-previous.png`, `one-row-overall.png` and
`one-row-friend.png` are in the private lab APK directory.
The same APK subsequently fetched two authored rows at current
season 3 and three authored rows at current season 4. The two-row
screen left the third slot empty, correcting the phantom 15545-point
card. The three-row screen populated all slots with their supplied
names, flags, points and comments in order. Both requests used the
encrypted session. The extra identities were newly registered on
the disposable replica. Captures are `two-row-previous.png` and
`three-row-previous.png`. These snapshots are lab data. Weekly
claims and automatic season closure remain separate work.

The visibility change is now available in Instrumented's APK builder as
`--arena-podium-visibility`. Run the builder with a Python environment
that provides plyvel. The flag builds into the separate local
`arena-podium-visibility` output directory and replaces only the
embedded Episode UI seed tree with a patched build-time copy.
The normal APK build retains the original seed. The assembly check
used the current seed, reopened both packaged LevelDB trees and
verified that only the two localized rank-cell records changed.
All other archive entries and the source seed matched exactly.
The check exercised archive assembly with fixture APK inputs.
Full signing and Android replay of the new builder output are pending.
The private build described above provides the existing native evidence
for the same visibility change.

The Linux build can also use
`Blustone-Instrumented/tools/repack-arena-podium-apk.py RELEASE.apk UNSIGNED.apk`
with plyvel available. It checks the preserved +15 release hash, patches
its embedded seed, and publishes a new unsigned file for local alignment
and signing. This path uses the released client code and does not require
the Windows rebuild toolchain. The verified private output is
`local/arena-podium-linux.QDc3mZ/podium-lab.apk`. Android build tools
36.0.0 verified ZIP alignment and v1, v2 and v3 signatures under a
local lab certificate. The archive audit matched all 1,679 non-seed,
non-signature entries by hash and found exactly the two intended
localized changes among 688 logical seed records. The preserved
release hash matched. This newly generated APK was not installed.

A direct comparison against the earlier APK that passed the one-, two-
and three-row Android replays found identical values for all 688 logical
seed records and identical payload hashes and compression methods for
all 1,679 other entries outside the signature. This establishes content
equivalence to the replayed build. The new signing identity still
requires a separate install to qualify the exact signed artifact.

The exact Linux-signed artifact installed successfully on a fresh
`blustone-podium-linux-verify` AVD with its own named volume. The
package was absent before installation. The SHA-256 reported by
Android for the installed `base.apk` matched the signed artifact.
The test AVD was then stopped with the installation retained. No game
launch or account registration was needed for this install check.
A gameplay replay of this exact signed artifact remains open.

The Linux repacker now checks and opens the source from the same file
handle. A replacement of the path between hashing and packaging can no
longer redirect the archive read. Local tests repacked the preserved
release, refused an incorrect source without creating an output, and
refused replacement while preserving the existing output hash.




The replica's
season and week numbers are fixed at 1, while its displayed weekly
timestamps move in seven-day steps from the Unix epoch. These
display fixtures do not establish when the original service closed
or settled a week.

#### Historical ranking cutoff and payout window

The shipped ranking-reward notice in the DataDump
`sources/client-tables/recovered-data/leveldb-tables/all-tables.json`
(lines 132204–132348) describes ranking at the end of Sunday and
reward distribution by Monday at 06:00. The Korean, Japanese, and
both Chinese title rows all specify Sunday **night** at 12, which
resolves the ambiguous English “Sunday 12 A.M.” to the midnight
at the Sunday-to-Monday boundary. The Korean body repeats that
schedule. The wording distinguishes the rank cutoff from payout.

The notice supplies no timezone, server-region mapping, start date,
or exact eligibility condition. Its deployment era is unverified
against the archived rank-102 receipt. Another shipped notice
describes Wednesday ranking announcements (lines 45024–45074);
the two strings have no recovered shared clock binding. Keep the
historical notice separate from the replica's epoch-aligned display
fixture and from the server's future claim rules.

#### Reward preview selection and item-list parser

`CSRPopUpFC::SetCurSeasonReward` accepts an unsigned rank and scans
the weekly reference vector in order, advancing by 0x4c bytes per row.
It uses the first row whose lower and upper ranks both include the
argument (ELF 0xbfcf3c–0xbfcf6c). The preview is therefore a
reference-table lookup. It offers no independent eligibility evidence.
Overlapping reference rows would make the displayed reward depend on
their order.

The recovered `BattleWeeklyRewards.cpp` models a native item-list
indexing error, confirmed in ARM `CSRFCInfo::ParseBattleWeeklyRwd`.
For a JSON item array, the inner bound compares the **outer** row
index in r8 to the item count (0x938c3e–0x938c4e). The lookup
instead uses fp as the index (0x938c6a–0x938c6e), and the loop
increments fp (0x938c16). A nonempty list can therefore be skipped
or indexed past its end. Empty arrays avoid this path, as in the
replica's current weekly reference. Publishing item-bearing brackets
requires separate native compatibility verification. This finding
concerns reference parsing, while the claim receipt has its own parser.

`BLUSTONE_LAB_ARENA_WEEKLY_PREVIEW=1` exposes the seven fully visible
currency brackets to `/reference/GetBattle` for isolated client testing.
The preview omits ranks outside those verified brackets.
The flag leaves Enter's claim availability at zero and changes
only the reference response. The compiled Arena regression checks
both response modes, empty item arrays, and exact save bytes. Native
preview rendering and reference cache refresh remain unverified.

The loopback P-384/AES HTTP regression also checks signed responses
for default and opt-in `GetBattle`, the exact 101–130 row, identical
league rows, and save byte preservation across both requests.

The Linux lab startup adapter was exercised in a temporary rootless
Podman replica on a separate loopback port. It used the current compiled
Server, read-only resources, the later-episodes-skills profile and a
tmpfs save directory. The actual launcher returned nine rows, including
1600 Fight Chips and 375 Free Manda for ranks 101–130. The running
Android lab still served the default reference during this check.
The rank-specific Waiting Room preview requires a guest inside one of
the seven verified brackets. The full Fight Club Rewards table provides
a separate native rendering check without a seeded rank.

`CSRTableFCSeasonReward::OnInit` reads the weekly catalogue directly
via `GetBattleWeeklyInfo` (ELF 0xff07a6–0xff07ae). It takes both ends
of the source vector and uses 0x4c-byte rows. The table's
`GetContentItemCount` derives the row count from the bounds of its
own row vector (0xff0bee–0xff0c04). This path starts from the catalogue
instead of the single current-rank bracket used by
`CSRPopUpFC::SetCurSeasonReward`. Scrolling the full table on a
disposable guest can test the archived rows and icons before any
rank-specific Waiting Room check.

The table's row renderer calls `CSRItemThumb::GetItemThumbList`
(ELF 0xff0f1a), the same helper used by the Waiting Room preview.
It constructs `FC1` for Fight Chips and `FMD1` for Free Manda
(0xaea59e and 0xaea67c). The existing item reference serves FC1.
At startup the lab preview flag now also enables the existing
display-only FMD1 fallback in GetItem, using original shop art
`IT_FMD_S`. Existing FMD1 metadata takes precedence. This changes
reference data only. The Arena regression checks the fallback row,
and Android rendering of both currencies remains to be verified.

The replica captures the preview flag when constructing its ServerState.
GetBattle and GetItem share that setting. The signed HTTP regression
restarts with the preview off and on, then clears the process flag
before reading the opt-in responses. The new replica still returns
both the archived bracket and the FMD1 artwork row. Existing sessions
survive the restart and the reference reads preserve exact save bytes.

The first Android attempt used the existing Fishing Sale QA guest
against a disposable copy of the lab save. Loading that copy required
carrying over the lab's configured Fishing and Dispatch policies.
With those settings, the preview replica booted with nine weekly rows.
Android logged in, fetched GetExtra, GetArea, GetStage and GetBattle,
then the game process exited during startup with a null-address SIGSEGV
on Thread-9. The crash frame was in an anonymous mapping. Neither the
reward table nor GetItem rendering was observed, and request order
alone does not identify the faulting code. The regular replica was
restored, and the lab and recovered Server save SHA-256 checks passed.

A follow-up Android control used the same compiled Server, lab profile,
Fishing and Dispatch policies, guest, and matching initial server-save
hash, with the weekly preview flag absent. It passed GetBattle and
reached Lobby, inventory and Fishing requests. The app was still
running at the 23-second capture, which showed a loading indicator.
The opt-in attempt exited after encrypted GetBattle and before those
later requests. This narrows the first comparison to the opt-in
configuration and startup timing. The configuration changes both
weekly reference rows and the FMD1 reference fallback, so the
comparison does not isolate a specific input or faulting code.
The regular replica was restored again with both original save hashes
verified. The control did not reach the Fight Club Rewards screen.

A third launch used a disposable compiled overlay that disabled only
the Arena-triggered FMD1 fallback. A loopback check confirmed that
GetItem had no FMD1 row and that GetBattle still had all nine weekly
rows. Android fetched both references over its encrypted session,
reached Lobby and subsequent Fishing and world requests, and was
still running at 24 seconds. The nine-row payload is therefore
compatible with startup in this run. Testing the full configuration
again is needed to distinguish an intermittent startup failure from
a reference interaction. No Fight Club screen was opened during this
run. The temporary replica was stopped and both original save hashes
matched after restoring the regular replica.

A full-config Android retry reached the village after using the
startup screen's Try Again button once. The disposable guest opened
Fight Club → Waiting Room → Season Rank Reward at rank 3. All seven
archived rows rendered both amounts and both icons, including 1600/375
and 1500/350 near the bottom. The green icon displayed smaller than
the chip icon with the existing shop sprite fallback. The two all-zero
placeholder brackets each displayed a spurious rank 1 row with two
3000 amounts. The opt-in payload now omits those placeholders. The
default reference retains its existing row. The seven-row payload
with the placeholders removed was replayed on the same lab guest
against a fresh disposable copy of the save. The app reached the
village on this launch. The Waiting Room at rank 3 left the reward
area empty. Season Rank Reward showed all seven brackets with both
icons, starting at 11–20 and ending at 131–180. The two spurious
rank 1 rows were absent. Private captures are `seven-top.png` and
`seven-bottom.png` in `local/arena-preview.9bFzgp`. The regular
replica was restored and both original save hashes matched.

The lab-only Arena fallback now selects `IT_FMD` from the same
original UI_ITEM.jet. The local pack matches DataDump's pinned
SHA-256 `4b4350559330947254764f795902b2f66ea48826290316b9eb2bd295bd446eda`.
DataDump's sprite graph resolves `IT_FMD` to an original 150×150
image, the same texture dimensions as the selected Fight Chip
thumbnail. The previous `IT_FMD_S` is 31×33. The larger variant is
a local artwork choice. Existing FMD1 metadata still wins, and the
Episode-only fallback still selects `IT_FMD_S`. The Arena regressions cover the GetItem binding. A fresh disposable
lab save copy was used for the native visual comparison.
Android fetched GetItem and GetBattle over the encrypted session and
rendered all seven Season Rank Reward rows. The green icon is now
comparable in size to the Fight Chip icon, and the amounts and bracket
boundaries still match. Private before and after captures are
`seven-top.png` and `full-icon-top.png` in `local/arena-preview.9bFzgp`.
The regular replica was restored and both original save hashes matched.

### Full Server regression after the Arena and Fishing/Search changes

The Arena HTTP regression launches the standings exporter in both the
source test runner and the compiled runner. It selects the matching
entry point and inherits the parent's Node preload arguments. The
initial full run found that the source test had been looking for a
compiled sibling that does not exist in the source tree.

After the correction, all 262 npm test programs and all 13 resource
profile checks passed. The focused Arena suite also passed from the
compiled build. The recovered save checksum matched before and after.
This checkpoint verifies host regression coverage and does not add a
new Android gameplay result.
