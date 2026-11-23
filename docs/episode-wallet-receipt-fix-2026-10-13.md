# Episode reward wallet preservation

The exact RequestReward callback is bound via RTTI1e0e94a/vtable21531b0 to
Gb20680. It selects ret_data atGb206e0 and calls CSRMEpisode.ParseReward
Gb1ca7c atGb206fa. ParseReward synchronizes item atGb1cada, selects user at
Gb1cb00 and calls generic CSRPlayData.SyncUser Gb7047c atGb1cb0e.

SyncUser unconditionally reads user.iap_qty atGb7094a and stores paid Manda
atExchangeMgr+9c/Gb70996; free_iap_qty atGb709a0 overwrites+a0/Gb709ec. Missing
nonnull-user scalar fields default0 even after wallet delta pairs were parsed.
Earlier Episode currency receipts supplied pairs alone and could therefore
zero client quantities until an authoritative refresh. Server wallets were
already correct; this fix supplies both coherent scalar snapshots as well.

Before currency settlement, paid/free values and the planned reward quantity
are checked against native uint32 capacity. E02 includes the updated free
scalar and untouched paid scalar; E18 echoes both untouched Manda scalars with
its gold pair. Validation happens before changing wallet/claim markers, and
storage failure retains prior rollback behavior. No original quantities or
currency mappings changed; other currencies/items/owners remain intact.

Null/missing user is a distinct safe path: SyncUser tests its JSON tag at
Gb704ae/b0; tag0 branches viaGb704b2 toGb70d0a epilogue. Existing settled and
item-only user:null replies retain that early return without currency reset.
An empty object would be unsafe and is not substituted for null.

```powershell
npm run build
node scripts/verify-independent.mjs --fixture --exercise-episode-wallet
```

Disposable encrypted proof preloads authored clear flags, claims the original
E02 quantity30(20→50free/55paid unchanged) and E18 quantity100000(100→100100gold),
checks scalar/pair coherence and null-user replay, and preserves exact other
gameplay across restart except normal lobby clocks. Clear flags are fixture
admission, not native battle proof. Focused tests also cover oversized paid
wallet refusal without consuming a reward, rollback and owner isolation.

Original ARM SHA256 remains
c4646ac3817b0008b6ea387fde9c8279fd439343ccc272acdc5883fab9d00eec.
No live claim/save/profile/client/input change or APK build occurred.

## Native E18 popup mismatch on Linux (2026-11-19)

On the development guest with preset E18 clears, the native chapter
entry issued Reward and durably credited 100,000 gold. The Story All
Clear popup showed a blank icon and 99,994. Read-only replica state
confirmed that 99,994 was the guest's unchanged free Manda balance.
Paid Manda was 300,000 and the gold wallet after the claim was 1,100,180.

Installed +15 ELF virtual addresses establish the mismatch:

- CSRPlayData::SyncUser writes the gold wallet at 0xb6072a and
  the gold delta to SRREWARD_INFO +0x0c at 0xb60730.
- The same parser initially writes the free Manda delta to reward
  +0x1c at 0xb60864. The later scalar free_iap_qty path writes the
  absolute balance both to ExchangeMgr +0xa0 at 0xb609ec and to
  reward +0x1c at 0xb609f0. ParseReward merges this reward object
  into its return value via 0xdd7e60, which adds both scalar fields.
- CSRPopupEpisodeReward::SetData constructs literal FMD1 and
  reads reward +0x1c at 0xceb1c0. It always submits that slot to
  SetItemData, which skips zero but otherwise sets the number as
  an owned-count label. The only other tiles come from the
  returned item vector. This popup never reads the gold-delta
  slot at +0x0c, so its single displayed tile for this claim was
  the FMD1 path and its quantity was the account balance. The
  exact asset/metadata reason for the missing FMD1 icon is open.

Removing or zeroing the scalar would clobber the live Manda balance.
Returning a synthetic RP1 additive item would run SyncItem and create
an ordinary inventory stack. The presentation fix should consume gold
delta +0x0c and the actual free Manda delta while keeping the wallet
snapshots and item receipts intact. The state regression now exercises
a 100,000-gold E18 claim with the observed 99,994 free and 300,000 paid
Manda balances, and verifies both survive cold restore. No native patch
or runtime policy was changed during this trace.

### Episode display candidate

Instrumented's `tools/patch-episode-reward-display.py` builds a separate
release +15 copy. At SyncUser's absolute free-Manda write, its first
guard keeps the ExchangeMgr +0xa0 write. It suppresses overwriting the
already-computed reward delta only for the direct ParseReward call
(saved Thumb return address 0xb0cb13). Other callers retain the
original reward-field write. The second guard passes a positive gold
word at reward +0x0c as an RP1 display row to the original SetItemData
and resumes the original item loop. The existing FMD1 row then reads
the preserved free-Manda delta. Neither display row modifies inventory.

The two hooks and guard have SHA-256-pinned input, exact displaced
instructions, and zero executable padding checks. The source branch
scan found no jumps to the overwritten interiors or guard. Fourteen
relocated Thumb cases exercised distinct Episode/other callers,
absolute wallet writes, a zero and a positive Manda delta, a zero and
a positive gold delta, and empty and populated item vectors.
The SetItemData body was stubbed to verify its arguments and control
flow. Candidate SHA-256:
`9593ba371e17e9c253965e046d7731664882adab0ff0ed6f9d5d864615742a85`.
This standalone candidate uses the original +15 RX padding and does
not compose directly with the fishing test libraries.

### Native E18 qualification

The lab cold-launched the candidate using a temporary library mount and
verified its mapped digest. On the isolated Development guest (1000004)
with preset clears and an unclaimed E18, Airport > missions > Epilogue
triggered the existing chapter claim. The popup displayed the gold coin
icon and 100000. Okay returned to the Season 1 list.

The durable wallet moved from 1,001,010 to 1,101,010 gold. Free Manda
stayed at 99,988, paid Manda stayed at 300,000, and the entire item list
and peer game records matched their pre-claim digests. E18 was the only
new reward marker. This was a claim against development clear flags,
not an earned E18 clear. Capture: e18-popup-patched-settled.png in
Instrumented local/android-lab. The original ELF and recovered source
save digests were verified after removing the mount. Native E02/FMD1
icon and rendering remain untested.

### Native E02 qualification and missing icon

The same pinned candidate cold-launched on the isolated Fishing Sale QA
guest (1000009), whose E02 clear flags were supplied by the development
preset and whose reward was unclaimed. Airport > missions > Blue of
Victory triggered the native claim. Story All Clear showed a single
tile labeled **30**, with its icon still blank. Okay returned to the
Season 1 list. Capture: e02-popup-patched-award.png.

Free Manda moved from 99,994 to 100,024. Gold remained 1,100,180 and
paid Manda remained 300,000. The item list and peer game digests were
exact, and E02 was the only added reward marker. The original ELF
and source save digest were verified after removing the mount.

FMD1 is absent from the current GetItem reference producers. In contrast,
the existing RP1 preview row binds IT_CO. The installed UI_ITEM.jet
matches the original artifact with the FMD sprites (SHA-256
`4b4350559330947254764f795902b2f66ea48826290316b9eb2bd295bd446eda`).
The recovered libnative_core PackageShopMandaMerchandise implementation
chooses IT_FMD_S for free IAP bonuses, corroborated by the literal at
+15 ELF 0xebd9b0 in SetMandaMerchandise. This establishes an original
free-Manda sprite use in a different scene, but does not recover the
original FMD1 item row or its Episode thumbnail binding. The Episode
display amount is qualified; the icon remains open.

### Opt-in FMD1 display fallback

Setting `LAB_EPISODE_MANDA_DISPLAY=1` when creating a Linux lab replica
with development shortcuts exposes one neutral FMD1 row in
`/reference/GetItem`. The launcher translates this into
`BLUSTONE_LAB_EPISODE_MANDA_DISPLAY=1` for the server process.
The row uses the original package shop's IT_FMD_S free-Manda sprite.
Its use in the Episode thumbnail and the row's remaining metadata are
local display choices. A supplied FMD1 reference, if present, takes
precedence.

The fallback is appended only at the reference response boundary. The
item lookup used for inventory validation and settlement still uses
the same ordinary rows. The public profiles and default reference
response are unchanged. The focused route test compares the complete
opt-in response with the default after removing the one row and
checks that the ordinary item lookup excludes it. Native icon
rendering with this opt-in still needs verification.

### Native FMD1 fallback qualification

A temporary 280-pack lab replica ran the compiled opt-in code and
returned the one FMD1/IT_FMD_S row from GetItem. The client fetched its
references over the normal encrypted connection. With the Episode
display candidate mounted, the Development guest's unclaimed E02
showed the green free-Manda sprite on the Blue of Victory chapter
tile. Opening the chapter triggered its preset-qualified claim. The
Story All Clear popup rendered the same sprite and the quantity 30.
The small sprite is the package shop's original variant. Captures:
e02-icon-chapter-row.png and e02-icon-award.png.

The durable free wallet changed from 99,988 to 100,018. Gold remained
1,101,010 and paid Manda 300,000. Inventory and peer game digests
matched before and after. E02 was the only added reward marker.
Okay returned to the chapter list. The stock +15 library and the
original lab replica were restored, and the recovered save checksum
matched. This qualifies the opt-in approximation, not the historical
FMD1 thumbnail binding or an earned E02 clear.
