# Explicit local Hunter sale workflow

`/shop/SellCard` now has an authenticated, persisted local implementation. It is enabled only by explicitly supplied profit rows; the default publishes `card_sell_profit:[]` and refuses sales with non-success code 2001. No original prices were recovered and no live sale or live profile change was performed.

Supply `BLUSTONE_CARD_SELL_PROFIT_JSON` with an array matching the recovered GetExtra grammar: `{rank,profit_type,profit_target,profit_qty}`. Alternatively, a disposable server fixture can use `new ServerState(baseUrl, filename, {hunterSaleProfits: rows})`. Type 2 credits gold; type 5 credits an item whose exact identity exists in the currently published item reference. Constructor options override the environment. Explicit malformed data fails construction; an explicit empty array disables selling. Rows are copied, validated and frozen once, so changing environment variables or a returned GetExtra object cannot silently change the server's settlement prices.

These quantities are supplied **local economic policy/data**, not recovered original prices. No shipped launch profile enables this option. A type-5 row must not invent a Chu-Coin identity from a screenshot or text label. Unknown reward identities refuse settlement.

The original parser and body evidence is recorded in [hunter-sale-and-growth-contract-2026-10-11.md](hunter-sale-and-growth-contract-2026-10-11.md): RequestSellCard Gf8df98 sends numeric `inst_id_list` serialized as one JSON form string; ParseSellCard Gf8ed98 consumes absolute `user.gold.cur` and additive `item[{inst_id,ref_id,added}]`, then removes its captured request vector only after success. No invented removed-list receipt is emitted. Sale rows select the **minimum published reference stat rank**, never the owned rank, birth rarity or GetLevel sell-price fixture.

The handler protects the leader, all saved decks, active ordinary/arena/search decks, locks and unresolved Mirage carry. Production uses the collision-free owned Hunter namespace and refuses low/reserved IDs; the pre-existing explicit legacy-ID fixture option is available only for historical tests. Unknown, duplicate or already removed sources refuse the entire request. A replay after a successful sale cannot credit again because those exact owned IDs no longer exist; no original native transaction nonce was recovered.

The planner validates ownership, every selected profit rank, item identities, inventory IDs/quantities, gold and allocation overflow before mutation. Selected removals, reward balances and the item allocator persist in one snapshot. A persistence failure restores the original roster arrays, wallet, item array and allocator before propagating the error. Card-book history, decks, progression, unaffected accounts and the monotone Hunter allocator are preserved. Sold starters are not replaced or granted again by this handler.

Validation: `npx tsx tests/hunter-sale.ts`, `npx tsx tests/hunter-sale-state.ts`, and `npm run build` pass. The state test uses authored gold17/item3 prices, disposable account files and real production Hunter IDs. It checks detached price publication, auth/cross-account ownership, rank selection, source replay, locks/commitments, reserved IDs, overflow, missing-row/unknown-item refusal, original book/allocator preservation, gold/item receipts, item-ID reuse and lock preservation, restart, and induced persistence failure with unchanged prior save bytes. Native sale UI and a complete original release economy remain unverified.

The full71-check suite and final build pass. Compiled encrypted disposable verification (`node scripts/verify-independent.mjs --fixture --profile current-e6-materials --exercise-sale`) publishes its authored gold13 profit row, refuses a protected main Hunter, sells exactly two seeded sources for gold26, rejects replay without another credit, and preserves the precise remaining game state after restart. One source has owned rank5 while its published reference minimum remains1. The fixture includes the matching previously-earned rank5 card-book entry before launch; sale neither creates nor removes that history. Unaffected fixture accounts stay exact. This CLI refuses preserved/private-state transaction exercises and cannot be combined with bulk promotion in the same run.

## Configured item catalogue compatibility

Hunter release now validates explicitly configured item profits against
the replica's assembled inventory item catalogue. This includes items
published by enabled providers as well as base items. Display-only
Episode rows remain outside that catalogue. A disposable regression
configured a local AP coupon as the release profit, verified the exact
item credit, and reloaded the save to confirm both the credit and Hunter
removal persisted. The original release profit schedule remains missing,
and the default profit table stays empty.

## Native Android gold release

A disposable Linux replica published an explicit rank-one gold
profit of 13. The isolated guest copy added one unlocked rank-one
002 instance. In the lower Village, Recruit dialogue offered
“I want to release a teammate...”, which opened Release Hunter.
Selecting the authored Hunter showed one release and a preview of
13 gold. Confirming sent one signed SellCard request. The selected
Hunter disappeared immediately and the client displayed “Hunter
has been released.”

The save gained exactly 13 gold and removed only the selected
instance. Starter roster, decks, items, book, Hunter allocator and
all other games matched the input. The compiled Hunter sale planner
and state regressions passed. This tests the local gold settlement.
The original profit table, native item-profit rendering and cold UI
re-entry are outside the run.

The app was stopped and the normal lab restored. Both baseline
server saves and normal UserDB matched their recorded checksums, and
the standard manifest returned HTTP 200. The sale fixture's explicit
profit policy was confined to its disposable replica.

## Native Android configured item release

On a separate disposable replica, an explicit rank-one type-5 profit
credited three AIRSHIP_TICKET items. This is an already-published
Helium Capsule identity and an authored release reward. The native
confirmation showed three beside its release-currency icon and zero
gold. After one signed SellCard request, the selected Hunter vanished
and the release-currency balance on the screen remained zero.

A guarded read of the client's owned-item tree found a new
AIRSHIP_TICKET instance with quantity three immediately after the
callback. The replica save contained the same stack, gained exactly
three items, left gold unchanged and removed only the selected
Hunter. Other items, decks, book, allocator and peer games matched
the input. The compiled planner and state regressions passed.

This verifies native application of the additive item receipt. The
confirmation's generic release-currency preview did not identify
the configured Helium Capsules, so the successful callback does not
qualify that configuration as a faithful native display or establish
the original currency identity. The normal lab was restored with
UserDB, both server save checksums and the standard manifest verified.

## Release-currency identity and preview boundary

The release balance is specifically `LCOIN`. The original
CSRPopUpCardSell::UpdatePrice resolves literal G1d7d02e at Gb98800
and calls GetInstItemCnt at Gb9880c. The roster's OnReset uses the
same literal at G1021e34 and count getter at G1021e40. The currency
button's IT_RC_S art and the archived rank-three Chu-coin example
are recorded in the [Episode item audit](episode-reward-item-join-boundary-2026-10-23.md).

The confirmation builds totals separately. SetCardList calls
FindCardSellProfit at Gb9947e, checks profit type 2 or 5 at
Gb99484 and Gb99488, and adds the quantity to the corresponding
accumulator. This summation does not read profit_target. It explains
why the authored AIRSHIP_TICKET sale displayed three beside the
release-currency icon yet left the LCOIN balance at zero after
success. The callback uses the item identity in the receipt.

This closes the native UI reference identity. The final-version
profit amounts, original LCOIN GetItem metadata and Secret Shop
settlement still need their own evidence. The existing lab-only
LCOIN display row is not admitted to the sellCards inventory
catalogue. No release profit or item reference was enabled by this
audit.

## Secret Shop navigation and currency detail on Android

A disposable Android replica enabled the existing lab currency
display projection and retained the empty shop references and
instances. Release Hunter's currency info button rendered
“Lottery Mouse Coins,” the coin sprite and Current Amount 0.
The Secret Shop button opened the selected Secret Shop tab in
Midgard Market. Once the transition finished, the balance was zero
and the offer area empty. Its currency info button opened the same
named and illustrated detail panel.

The signed startup recorded one GetShop and one GetShopInst.
No BuyItem, Reset, Refresh or SellCard was sent. Inventory, gold,
rosters, decks and all peer games matched the input fixture. The
compiled resource-shop HTTP regression also passed. This verifies
empty-shop navigation and the local LCOIN detail display. Original
offer records, spending, refresh and reset remain unverified.

The app was stopped and the standard lab restored. The normal
manifest returned HTTP 200 and the normal UserDB and both baseline
server saves matched their recorded checksums.
