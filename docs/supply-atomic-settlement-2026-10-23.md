# Atomic Special and Activity Supply settlement

Special Supply and the local daily Activity Supply now restore in-memory state
when persistence fails. Previously each could mark a reward claimed and increase
its wallet before an unsuccessful write or rename, leaving the live process
ahead of the saved file. The repair changes no reward amount, source, schedule,
request identity or native receipt shape.

Special single and Collect All settlement restore the previous gold balance
and only the newly claimed row flags on failure. Already claimed rows remain
claimed; nested arrays and row objects keep their identities. A retry pays only
fresh rows, including mixed lists containing earlier claims. A fully settled
repeat returns its existing ID acknowledgement without another write or award.

Activity validates the native activity ID, clock and prior cycle before touching
an existing game's resource clocks. Regeneration is planned on a detached
shallow model. Its AP reward, naturally elapsed AP/BP recovery, both regeneration
anchors and daily claim marker are committed in one persistence operation.
Failure restores all five scalar fields on the same game object. Invalid or
already received requests cannot cause a preliminary gameFor regeneration/write.

The result must fit native uint32 AP and AP charge-time fields. Legitimate AP
above max_ap remains preserved within that range; a JS-safe value above
0xffffffff is refused before mutation. The existing LOCAL10 AP award and UTC
cycle are unchanged and are not claimed as recovered original balance.
Special first-clear10-gold bonuses likewise remain the existing local rule.

## Native counterproof and wire contract

The companion `supply-reward-receipt-boundaries-native-2026-10-23.md` establishes
that neither callback uses generic SyncUser. Special has independent optional
wallet branches, so a gold-only user object does not zero Manda. Activity reads
nested user.ap.cur and user.ap.ap_charge_time; it does not require ap.prev.
The suspected generic wallet-reset issue was disproved, and no unnecessary
Manda scalar fields were added. Login Bonus remains a separate settlement.

## Verification

The new state test uses three disposable accounts and real temporary-write and
rename failures. It checks exact nested references, all gameplay/account/save
bytes, due AP/BP recovery and residual anchors, current/future-cycle refusal,
invalid clocks and native capacity limits, peers, Manda, retry and cold restart.
The new signed P384/AES HTTP test earns two Special bonuses through actual local
mission model transitions, then exercises individual and mixed Collect All
requests, both disk failures as HTTP500, no success receipt on failure, and
once-only retry. These are test fixture completions, not native battle proof.
Activity also passes over encrypted HTTP with due recovery and disk failures.

```text
npm run test:supply-atomic
npm test
```

The server build, focused state/HTTP tests and existing Special/Activity programs
pass. Full suite status is recorded in AGENTS.md and
`local/supply-atomic-full-tests-20261023.log`; focused output is
`local/supply-atomic-focused-20261023.log`. No save schema changes are needed.
No live claim, account mutation, server restart, game input, APK build/install,
original/DataDump edit or release occurred. Native validation remains pending.

Full `npm test` passed252 programs (250 previous plus two new). The final
compiled state test also verifies the last valid uint32 AP balance succeeds,
while larger balances and charge deadlines refuse without mutation.

### Linux native list checkpoint (2026-11-18)

On the isolated Development guest in the Linux Android lab, the released +15
client opened Schumann's dialogue from Village, then Hunter Supply Depot via
“Let me take a look at my supplies.” The replica decoded the encrypted
`POST /supply/RefreshSpecialList` and returned HTTP 200. The loaded native
screen showed Current: 0, “No Items to Collect,” and a disabled Collect All.
The client received the Home tap afterward. Capture:
Instrumented `local/android-lab/supply-settled.png`.

The current checkout also passed `npm run test:supply-atomic`, including the
compiled state, encrypted HTTP and existing Supply regressions. The recovered
Server save retained its migration SHA-256. This checkpoint verifies native
empty-list loading; native populated-list rendering, individual and batch
claims, and Activity Supply remain pending.

A separate Linux lab guest, **Supply QA**, was created for the populated-list
test. The Development preset fills every published campaign clear flag.
Replaying those stages on Development cannot earn the local first-clear
bonus: the server adds a row only for an accepted normal victory on a first
clear. Use Supply QA without the unlock preset, earn a normal first clear,
and then open the depot. The account manager completed guest creation and
reloaded the client. The native client displayed its initial data prompt,
accepted confirmation, and began onboarding downloads. A native win and
claim are still pending; no reward was seeded for this checkpoint.

Supply QA completed native resource onboarding against the Linux replica and
entered Village at 0 campaign stars. Airport → Cruise → Snowfield → First
Expedition produced a native three-star victory with the unboosted level-1
starter team. The replica logged HTTP 200 for both Mission Start and Complete.
Village then showed three campaign stars and the Supply NPC appeared. The
Airport tutorial pointer remained active, and two Supply NPC taps did not
open the depot. The populated-list and native claim checks remain pending.
Evidence: Instrumented `local/android-lab/supply-qa-hit2.png` and
`local/android-lab/supply-qa-home.png`.
A read of the lab replica's persisted guest record confirmed clear
`n_01_01` and one unclaimed Special Supply row (ID 1, local 10 gold).
The recovered source save still matched its migration SHA-256.

The next native pass reproduced the Airport pointer and Supply tap behavior
with the NPC visibly under the tap. The Snowfield map showed three stars on
stage 1 and a gray stage 2. Tapping stage 2 opened the First Expedition
preparation screen again. No replay was started. An app-only cold relaunch
returned to Village with three stars and the same Airport pointer, so a
client reload alone does not resolve the gate. The Linux replica launcher
already sets both tutorial skip flags. Evidence: Instrumented
`local/android-lab/supply-qa-stage2-map.png`,
`local/android-lab/supply-qa-stage2-try.png`, and
`local/android-lab/supply-qa-reloaded.png`.

The native source audit distinguishes three paths. DataDump's
`ghidra-supply-village-visibility.txt` shows Village checks stage-achievement
count in `CheckSupplyNoti` before hiding the Supply tag, consistent with
Schumann appearing after the win. The reconstructed
`MissionCompletePresentation.cpp` shows completion updates the local
`star_action` and `mission_auto` markers when area stars increase. Separately,
`CSRTutorialMStageMap::OnInit` reads `tuto_gacha` and branches on values 6
and 7. The original ELF literal at file offset 0x1d774ae and DataDump's
`ghidra-fishing-tutorial-wait-keys.txt` agree on that key. The lobby skip
flags populate type/step tutorial rows. These sources give a separate
client marker to trace for the forced stage selection, but do not yet
identify its writer or prove the marker value in Supply QA.

The Village guide has an independent achievement gate. In DataDump's
`ghidra-gym-village-training-entry.txt`, `ResumeTutorials` calls
`ShowFingerIndicator(this, 5, 0x83)` when tutorial (1,0) is advanced but
the combination of advanced tutorial (1,3) and a nonzero stage-achievement
count for tutorial type 10 is absent. `libnative_core/CSRGameStage.cpp`
maps type 10 to `n_01_03`. By comparison, Supply visibility uses type 13,
which maps to `n_01_01`. This accounts for why the Supply NPC can be visible
while the Airport guide continues, even when the server sends cleared
tutorial rows. The persisted guest currently has achievements only for
`n_01_01`, and its Supply reward is still pending. This gate explains the
pointer under the cleared-row configuration. The separate reason the map
routes a stage 2 tap back to stage 1 still needs verification.

### Native Special Supply claims verified (2026-11-18)

Correction to the earlier stage-2 observation: “First Expedition” is shared
fixture display text. The replica returned `n_01_02_M001` for that tap.
On the next run Supply QA completed stages 2 and 3 through the client with
the level-1 starter team. The persisted clear IDs were `n_01_01`,
`n_01_02`, and `n_01_03`. Village showed nine stars and the Airport pointer
disappeared. Schumann then opened Hunter Supply Depot normally.

The depot rendered all three earned local rewards with their stage IDs and
10 Rupees each. Collect on the first row showed a native Received popup for
10 and persisted only row 1 as claimed (gold 10030 → 10040). Collect All
showed 20, persisted rows 2 and 3 as claimed (gold 10040 → 10060), and
returned to Current: 0 with Collect All disabled. The row timer displays
9999Days under the local unlimited-expiry policy despite the stock header
mentioning seven days. Original expiry and reward balance remain unknown.
Captures in Instrumented: `local/android-lab/supply-qa-populated.png`,
`supply-qa-single.png`, `supply-qa-batch2.png`, and
`supply-qa-empty-after.png` in the same directory. Activity Supply remains
pending. The recovered source save still matched its migration checksum.

### Native Activity Supply claim verified (2026-11-18)

The Village input handler in DataDump's `ghidra-village-search-input.txt`
constructs and reloads `CSRPopUpSupplyFuel` for button hash 0x18b8c16a.
CRC32 of the native string `BT_ACTIVE` matches that value; the button is
the bear and fuel icon at the bottom right of Village. The icon was
available on the isolated Development guest after switching profiles.
Schumann, the AP purchase popup, and Daily Sign In Supply are separate
flows. The precise visibility prerequisite for a fresh guest is open.

The Activity Supply panel displayed the local 00:00–23:59 slot with 10 Fuel.
Tapping the card artwork sent `POST /supply/ActivityReward`, received HTTP
200, and changed the cell to Received. The persisted Development record
advanced from 9999 to 10009 AP and stored the UTC claim day. This verifies
the native claim with over-cap AP under the local daily rule. Captures:
Instrumented `local/android-lab/activity-dev-panel.png` and
`local/android-lab/activity-dev-card.png`.

An app-only cold relaunch restored the Received stamp from the server.
Tapping the card again displayed “It's a reward already obtained.” The
replica logged a fresh `/lobby/V2_GetSupplyInst` but no second ActivityReward
request during the reload and repeat tap. Persisted AP stayed at 10009 and
the UTC claim day stayed at 20775. Evidence: Instrumented
`local/android-lab/activity-dev-reload-received.png`.

For a development replica, set `BLUSTONE_LABEL_FIXTURE_STAGES=1` before
launch to distinguish the fixture stage titles by ID (for example,
“Local stage n_01_02”). DataDump's recovered campaign CSV supplies IDs,
area, serial and external identifiers, but contains no titles. The labels
are diagnostic text. The compiled reference catalog check confirmed 50
unique full-campaign titles under the switch and identical other fields.
The default remains “First Expedition” and the running lab has not yet
loaded the opt-in catalog.

The Instrumented lab launcher now enables the label switch with
`LAB_DEV_SHORTCUTS=1`. The rebuilt Podman lab server image was checked
in a network-disabled disposable container and returned ID-based titles
for all 50 stages. Launcher syntax and Linux launcher tests passed.
The running lab still uses its previous container image.

The rebuilt server image is now running in the isolated Linux lab. After a
cold client launch, Supply QA opened Snowfield stages 2 and 3 and Prepare for
Battle displayed `Local stage n_01_02` and `Local stage n_01_03` respectively.
The existing lab volume retained all three clears, Supply claims and the Mail
deletion record. No battle was started. The recovered source checksum matched.
Captures: Instrumented `local/android-lab/stage-label-native-{2,3}.png`.

### Login Bonus gold receipt capacity

The recovered ParseLoginBonusReward decompilation at Gf4a438 reads
reward.user.gold.cur and writes a 32-bit unsigned word to PlayData
+0x154 before Gf4a6a6. The replica now rejects invalid source balances
and awards that would exceed that field's capacity. A settlement
exactly at UINT32_MAX succeeds. Failed persistence restores gold,
Veteran EXP and the claim marker in the original claim array.

The TypeScript build, Login Bonus and User Details regressions passed.
Both baseline save checksums matched. The change has been tested on
disposable saves and awaits a lab replica reload.

### Login Bonus calendar visit persistence

An authenticated V2_GetSupplyInst visit advances the local calendar before
persisting the offer. If that write fails, the handler now rolls back the
visit day and eligibility on the same calendar object. The existing
calendar and activity availability calculations use one timestamp for the
response. A blocked temporary-save path verified that a failed first visit
cannot open a claim and leaves saved bytes intact. The same-day retry
opened the first offer and a fresh state instance read it back.
TypeScript build, Login Bonus and User Details passed.

### Lazy resource recovery persistence

Account access through gameFor now restores Fuel, Battle Chips and both
recovery timestamps if saving the regenerated state fails. It retains
the pending migration marker until the write succeeds. A blocked
temporary-save path verified rollback on the live game object, unchanged
saved bytes and successful same-process retry at the same clock tick.
A fresh state instance then read back the recovered Fuel. The TypeScript
build, Resource Recovery and Login Bonus regressions passed.

The recovery regression also blocks the first save of a legacy game
with missing clock anchors. Retrying on the same server instance
writes both migrated anchors, and a cold reload resumes recovery.
All 262 server test programs and the resource-profile suite passed.
The normal lab replica continued to serve the manifest with HTTP 200.

### Signed HTTP calendar and recovery regression

The encrypted Supply regression now forces temporary-write and
rename failures through V2_GetSupplyInst, both with a calendar
visit alone and with Fuel and Battle Chip recovery due. Each
HTTP 500 preserves the game, calendar and claim-array references,
and leaves the save bytes intact. A claim after each failed visit
refuses. A successful retry recovers both resources and opens the
day. The same two faults during LoginBonusReward preserve both
balances and the offer. A retry settles the original gold and
Veteran EXP receipt once, including after a cold reopen.

TypeScript build and the compiled signed P-384/AES HTTP regression
passed. The normal lab and recovered save hashes matched.

### Native calendar claim with due resource recovery

Ran the current compiled server in the disposable 280-pack Android
replica. The replay guest started with an authored prior-day calendar
timestamp, 40/50 Fuel, 5/10 Battle Chips and 30 minutes 30 seconds
elapsed on both clocks. Android showed the day-four offer and 46/50
Fuel and 6/10 Battle Chips. Tapping the offer paid 100 gold and 20
Veteran EXP, and only claim four was added. The receipt's Veteran
EXP slot showed a tiny teal glyph in the full-resolution capture. The client showed a startup
network error on both launches and reached the lobby on Try Again.

A full replica restart and Android relaunch kept the resource
balances and the single payout. The second Supply refresh logged
HTTP 200 without a second reward request. All peer game objects
matched. The normal replica was restored, both baseline save hashes
matched, and the manifest returned HTTP 200. Instrumented local
captures are calendar-day4-offer.png and calendar-day4-receipt.png.
Write-failure and balance-cap verification remain covered by the
disposable signed HTTP and state regressions.

### Reproducible Veteran ladder archive extraction

DataDump's login-bonus-veteran-2026-10-09.py now accepts an archive
path and defaults to the preserved copy in its own checkout. Both
invocations were verified from Linux, including the default from
outside the repository. The two local Veteran_Status HTML files have
identical SHA-256 92c5802311e0b7f4f0894e67ea330d4710d9d625a433f19d7c55daf4202e2979
and report the same 2017 revision 6054. They count as one source.
The table leaves the three Guru point cells empty, and only its prose
gives the 40,960 Guru 3 figure. DataDump's later 67,520 forum report
still conflicts with it. The local server thresholds remain provisional.

### Supply visit and resource recovery share a save

V2_GetSupplyInst now commits due Fuel and Battle Chip recovery and the
calendar offer in one write. Both use the same sampled time. A failed
save restores the previous recovery fields and calendar eligibility.
The signed HTTP regression checks the single persisted snapshot
contains both recovered balances and the new offer, and exercises
temporary-write and rename failures. TypeScript build, Resource Recovery,
Login Bonus and signed Supply HTTP verification passed. Both baseline
save hashes matched. This combined-write revision awaits Android retest.

The compiled signed HTTP regression also issues two overlapping
Supply visits with recovery due. Both responses report the same
offer, and only one write records it and the recovered balances.
Two overlapping claims then settle exactly once, with a cold
reopen refusing the same claim. The activity-only Supply refresh
returns no calendar offer and does not advance eligibility.

### Android retest of the combined Supply write

The current compiled build booted on the disposable 280-pack replica.
A fixture replay set the guest's last calendar visit to the preceding
UTC day and started with 40 Fuel, 5 Battle Chips and due recovery.
Android showed 46 Fuel, 6 Battle Chips and the day-four offer. The
snapshot taken before tapping the reward contained those balances
and the offer, with no gold, Veteran EXP or claim added. Tapping the
offer added 100 gold, 20 Veteran EXP and claim four. Peer game objects
and Episode progress matched. The signed HTTP regression separately
verifies the single write when recovery is due during the Supply request.

The normal replica resumed and returned HTTP 200 for the resource
manifest. Both baseline save hashes matched. Instrumented local
captures are calendar-combined-offer.png and calendar-combined-receipt.png.
Resource Recovery and compiled Signed Supply HTTP passed.

### Native Supply deadline range

Original CSRSyncSupply::Refresh (Gf90710) reads GetCurServerTime
(G797628), compares it against PlayData +0x260 at Gf90798 and takes
the signed BLE branch at Gf9079a. The refresh callback writes the
response's activity_refresh_utc into that 32-bit field at Gf98f0e.
The local daily schedule therefore refuses a next midnight beyond
INT32_MAX, before recovering resources or opening a calendar offer.
2038-01-19 00:00 UTC is the last encodable midnight under this schedule.
The boundary regression checks that all three affected Supply routes
refuse an unencodable cycle with unchanged game and save. Build and
Supply state and signed HTTP regressions passed.
