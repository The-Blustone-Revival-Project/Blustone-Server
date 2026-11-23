# Fishing first-catch restoration

Status: implemented for explicit LOCAL policies; pure, state, encrypted HTTP and schema16-to17 coexistence checks pass. Native settlement and rendering remain unverified. Default disabled. No live save or app change has been made for this provider. BlueStacks activation failed after fresh selection and one retry; taskbar restoration is pending.

## Recovered native contract

Source: original libnative_core.so SHA256 c4646ac3817b0008b6ea387fde9c8279fd439343ccc272acdc5883fab9d00eec; Ghidra addresses below are ELF offsets plus0x10000.

CSRSceneMgr::ApplyScene scene0x46 checks Fishing's record-loaded flag (GEA84FA), IsRecord (GEA850A), and GetState(27,2) (GEA854E). Loaded, no-record accounts with state<=1 enter the tutorial. Clearing27/0 alone does not skip this guide. Do not fabricate a record or preclear27/2.

The guide constructs TutorialThrow via scene0x4d, selecting LU003 through SetLure(1) atGEA8702/Gb2f064, then TutorialWait through scene0x4e. No ordinary Begin or source bait debit was recovered in these tutorial bodies. Selection does not establish consumption.

TutorialHook success case-3 calls RequestTutorialEnd(1,callback,1) atGef279a. RequestTutorialEnd atGb28864 resets fishing and sends five auth fields plus log_id:-1/is_win:1 to /fishing/EndWithSell. It supplies no fish identity, lure, place, distance, or inventory binding. Successful callbackGef3764 and animation completion precede the native RequestClear27/2 atGef28b0. The server must not advance that flag from End itself.

## Explicit LOCAL provider

Enable BLUSTONE_FISHING_TUTORIAL_MODE=local-first-catch with BLUSTONE_FISHING_TUTORIAL_POLICY_JSON loaded from config/policies/fishing-practice-tutorial.json. Supply the separate practice items/catalogue JSON and publish LU003 metadata through the archived bait-shop provider. No owned bait or invented bait debit is required for this tutorial. Ordinary casts remain a separate opt-in feature with positive log IDs and earned/purchased bait.

The practice policy awards LOCAL_PRACTICE_FISH, bronze, length10000, automatically selling for authored10gold. The fish's actual identity, original first-catch reward, length, and original sale prices remain unknown. FS001 and FS001_V are original art; the local item ID to those resources is an authored association, not recovered species identification. The player-facing label is Practice Fish.

Schema17 records one journal per account: policy, full fish metadata/grade-price reference hash, generated item instance ID, and settlement time. It retains the sold quantity0 stack and allocator. Records remain available after sale or disabling the provider. Later ordinary record lengths replace it only if strictly longer.

Pending ordinary casts block tutorial responses before duplicate handling, because the shared native callback removes the current consume marker. A successful tutorial is never replayed: terminal duplicates return the existing LOCAL10203 cleanup response. This prevents additive cached item/count duplication; it does not prove hot-cache recovery after a lost reply. Cold reload publishes the earned record and permits ordinary scene selection even if native27/2 acknowledgment was missed.

Both failed temporary writes and failed renames roll back inventory, owned fish, gold, allocator, and journal. The provider refuses a first award after actual27/2 completion, an ordinary successful catch, or positive fish ownership. Invalid producer fields are refused rather than accepted as a fish/reward choice.

## Native validation procedure

Use a fresh visible safe Village and preserve a private preflight snapshot. Configure the complete recipe and restart only the task-owned server, retaining current profile, Mirage policy/quota, team progression, Rupee settings and account state. Do not patch the live save or clear app storage.

Follow Airport's fishing choice and the native guide. Tutorial Hook needs paired DOWN/UP taps at intervals of at least0.1seconds. Tap promptly during the normal phase until70. At70, the guide pauses input for comments. Stop tapping, dismiss the fury explanation, and leave it alone during the scripted1.5second fury phase. Resume only after the instruction that it is no longer in fury mode; reach100. Observe actual EndWithSell(-1,1), result artwork, sale receipt and native Clear27/2 before claiming the tutorial works.

For ordinary fishing, purchase bait through the real six-Manda-for-ten-LU003 action. Cast through the observed UI and tap BT_LOOTING once at NOW_CATCH, not before or after its escape window. Normal hook left/right buttons select directions2/3; matching current direction scales gain0.6 and opposite1.2. Keep input prompt. Do not leave a timed wait/hook idle while inspecting source or logs.

Use npm run test:fishing-tutorial and npm run resources:verify-fishing-art for host checks. Native completion is a separate requirement; passing tests do not establish it.

## Local activation settings (pending native validation)

Preserve all existing launch settings described in AGENTS.md. Add these settings before starting the server; they do not grant bait or preclear tutorial flags:

```powershell
$env:BLUSTONE_BAIT_SHOP_MODE='archive-2018-projection'
$env:BLUSTONE_BAIT_SHOP_DAILY_LIMIT='3'
$env:BLUSTONE_FISHING_ITEMS_JSON=Get-Content -Raw config/policies/fishing-practice-items.json
$env:BLUSTONE_FISHING_CATALOGUE_JSON=Get-Content -Raw config/policies/fishing-practice-catalogue.json
$env:BLUSTONE_FISHING_TUTORIAL_MODE='local-first-catch'
$env:BLUSTONE_FISHING_TUTORIAL_POLICY_JSON=Get-Content -Raw config/policies/fishing-practice-tutorial.json
$env:BLUSTONE_FISHING_CAST_MODE='local-configured'
$env:BLUSTONE_FISHING_CAST_POLICY_JSON=Get-Content -Raw config/policies/fishing-practice-casts.json
$env:BLUSTONE_FISHING_SALE_MODE='local-bound'
$env:BLUSTONE_FISHING_SALE_BINDINGS_JSON=Get-Content -Raw config/policies/fishing-practice-sale-bindings.json
```

After successful tutorial settlement, retained item metadata and catalogue must still be supplied on restart even when tutorial mode is disabled (remove its policy JSON environment variable too). Changing a captured fish definition or grade price deliberately refuses startup. Do not retune earned journals or remove the zero-quantity tutorial stack.

Linux preflight (2026-11-18): Supply QA with five earned Snowfield clears
and no Red Rock 7 stars has no Fishing option in the native Airport menu.
This agrees with DataDump's `fishing-airport-earned-gate.md`: the Airport
selects the Fishing dialogue after at least one achievement on `n_03_07`.
Capture: Instrumented `local/android-lab/fishing-qa-locked-airport.png`.
The current checkout passed `test:fishing-tutorial` and
`resources:verify-fishing-art`. The live profile has the fishing packages,
and the first-catch provider has yet to be enabled in the Linux lab.

On the separate Development guest (preset stage achievements), the native
Airport menu offered Fishing. Selecting it rendered the Midgard Ice Fishing
Area, including the shoreline, character sprites and Fishing List button.
Supply QA remains the negative control without the Red Rock achievement.
The Development result verifies access with preset progression. A catch
was not attempted with the provider disabled. Captures: Instrumented
`local/android-lab/fishing-dev-menu.png` and `fishing-dev-entry.png`.

The Linux launcher now accepts `LAB_FISHING_TUTORIAL_PVID` when creating
a development replica. It rejects recovered owners and requires an existing
lab guest and game record. The server restricts tutorial settlement to
that PVID when configured. The lab reference catalogue and bait shop
needed for LU003 are shared within that replica. Ordinary casts and sales
are outside this switch. The focused fishing suite and Linux launcher
tests passed. The running lab has not loaded the new configuration; the
Development client is at the first-time fishing guide.

The rebuilt Linux replica is running with first-catch settlement scoped
to Development and the existing timed Dispatch policy still scoped to
Supply QA. Development cold-booted and reentered Midgard Ice Fishing Area
with zero bait. Fishing bootstrap requests returned HTTP 200. The prior
replica container is retained. No cast or settlement occurred during the
activation check. The recovered save digest still matched.

## Linux native settlement and client exit (2026-11-18)

The Development guest completed the guide through Throw, Pull and the hook
minigame. At 720x1280, paired taps at (360,799) spaced 125 ms advanced the
green gauge. The guide displayed the red fury phase. Dismissing its
explanation and waiting without tapping brought the green gauge back.
Resuming taps sent the native `/fishing/EndWithSell` request at 14:53:05 UTC
(HTTP 200). The replica save contains one tutorial settlement journal,
belonging to Development. Gold moved from 1,000,700 to 1,000,710, stored
fish counts were zero after the automatic sale, and tutorial 27/2 was
persisted as cleared. The recovered source save SHA256 matched the preflight.

Android reported SIGSEGV for the client process at 14:53:06 UTC. The
Instrumented signal trace recorded unresolved ARM PC 0xf82a0010 and an
ARM link register in CRMSceneMgr::RefreshAll at module offset 0x10de477.
The return address identifies a scene refresh on the stack. The faulting
callee and cause are still unknown. The emulator capture after the input
sequence showed the launcher, so rendering and dismissing the success
popup remain unverified. Preserve this settled guest as evidence and use
a fresh eligible test guest for any reproduction. Captures in Instrumented
local/android-lab include fish-fury-next.png, fish-fury-cleared.png and
fish-reel-43.png.

The server also logged the native `/tuto/Clear` request at 14:53:06.246 UTC
with decoded type/step fields and HTTP 200. That route timing corroborates
the durable completion row. The request can be logged after Android reports
the process exit because the server receives and processes it independently.

Disassembly of the installed ARM ELF (Build ID
8f6b5bb51002ac4d88a33e272587238283819b92) resolves the link register to the
instruction immediately after `blx r1` at ELF VA 0x10de474. The preceding
instructions at 0x10de46c through 0x10de472 load the scene pointer, its
virtual table and the method at byte offset 0x10. The signal trace's r1
was 0xf82a0012 and the unresolved fault PC was 0xf82a0010. Together these
point to an invalid indirect scene refresh target. They do not identify
which scene supplied the target or whether the slot was corrupted during
popup construction, a scene transition or elsewhere. This is insufficient
evidence for a server receipt or asset change.

## Post-crash cold reload (2026-11-18)

The three Linux lab containers had stopped. Restarted the existing containers
and volumes with the lab launcher. The replica reloaded the single Development
settlement journal, gold 1,000,710 and cleared tutorial 27/2. The first client
launch after emulator boot ended with SIGSEGV during reference loading,
before entering Fishing. A second launch reached the Village and Airport.

Development reentered Midgard Ice Fishing Area and opened Fishing List.
It displayed the bronze Practice Fish with the original icon. The detail
panel displayed Biggest Size 100.00 cm, Sale Price 0 and no available-area
information. The list and detail panel are reachable after cold reload.
This verifies the catch record in the native client after the automatic
sale. The immediate post-catch popup is still unverified. No new cast was
made. Compared all three recovered account and game records in the replica
with the source and checked the original save digest. All matched.
Captures in Instrumented local/android-lab: fish-retry-list.png and
fish-retry-record.png.

## Village price bootstrap compatibility (2026-11-18)

The installed ARM library directly calls CSRMFishing::RequestPrice
(ELF 0xb1dca0) from both Village initializers. The calls are at
0xd8f648 (CSRPopUpVillage::OnInit) and 0xe93e92
(CSRSceneMainTabUpVillage::Init). Both construct the scalar argument from
the NUL byte at ELF 0x1d52ab4 before passing it in r2. This accounts for
the price bootstrap seen in the logs and identifies a server-side reason
the price map could stay empty. The actual tutorial sale already used the
configured bronze price of 10.

GetPriceRef now publishes the full configured table for the exact empty
string. Nonempty IDs retain their individual lookups and malformed
selectors still refuse. The default without a catalogue remains disabled.
Pure, state-route and encrypted HTTP regression checks exercise the empty
selector. The new response has yet to be observed on the native client.

The isolated Linux replica ran the compiled catalogue fix from its container
writable layer with the prior file backed up. Cold startup got HTTP 200
from GetPriceRef. Development's Fishing List detail then rendered Sale Price
10 ~ 30 and Biggest Size 100.00 cm. The earlier capture showed 0 on the same
record. The test made no cast, confirmed gold 1,000,710 and the sole tutorial
journal, and compared all three recovered account/game records with the
source. The source save SHA256 still matched. The container change persists
across restart of this container. A replacement image needs a source build.
Native capture: Instrumented local/android-lab/fish-price-verified.png.
The immediate catch popup crash and available-area display remain open.

## Fishing detail uses generic item source metadata (2026-11-18)

The installed ARM binary routes a Fishing List click through
CSRTableMFishingInven::OnTableViewButtonClick. It constructs
CSRPopUpItemDetail at ELF 0x101c53e and supplies the selected fish ID.
The same popup reads the record at 0xcb3df8 and the grade prices at
0xcb424e/0xcb425c, which explains why both values render independently.

For Areas Available, CSRPopUpItemDetail::Init calls CreateTraceList at
0xcb3234. Its GetTraceData call at 0xcb6062 uses the item's reference ID
from popup +0xa0. The empty-source branch calls PushEmptyTrace at 0xcb608e.
The generic shortcut widgets are SHORTCUT_LIST_BG and SHORTCUT_LIST,
resolved from the literals at 0x1d731a3 and 0x1d731b4. In contrast,
CSRTableMFishingInven::CreateInfo reads GetBait and GetPool at
0x101aeec/0x101aef6 to build the fishing list itself.

The supplied Practice Fish has pool membership but no generic acquisition
trace. Its observed Areas Available fallback is therefore consistent with
the separate native readers. A fishing pool row alone cannot populate
this panel. A truthful shortcut would still need verification of the
generic trace destination, text, and activation behavior. No source link,
purchase, or ordinary cast availability was added on this evidence.

### Fishing shortcut and its independent unlock

The installed ARM binary's ChangeScene jump table at ELF 0xcb66fa
maps acquisition trace type 6 to 0xcb6884. The permitted path writes
scene 0x46 at 0xcb68ce and reaches PushSceneFadeOutIn at 0xcb6bc8.
This is also the scene selected by the original NPC0005 Airport Fishing
dialogue. The shortcut can refuse while CheckShortcutsScene returns 0x1c.

The activation table at 0xcb7bac maps type 6 to 0xcb7c02. It passes
TU_TYPE 0x0c to GetStageAchieveCnt and treats a nonzero result as active.
The GetStageID table at 0xf3282e resolves 0x0c through 0xf32888 to
n_02_07 (Glacier). The normal Airport path instead passes 0x1c, which the
same table resolves through 0xf328b0 to n_03_07 (Red Rock). Thus adding
the type 6 trace to shared item references could surface its shortcut
earlier than the Airport menu. It would also advertise an acquisition
source for a fish whose only enabled lab settlement is a one-time
tutorial. Keep the reference unchanged pending an ordinary cast
qualification and an explicit decision about the two unlock paths.

## Owner-scoped ordinary cast qualification setup (2026-11-18)

An isolated development replica can opt into the existing local practice
cast policy with LAB_FISHING_CASTS=1 and LAB_FISHING_TUTORIAL_PVID set to
its existing guest owner. The launcher checks the source save for recovered
owners. The start adapter requires development mode and a guest with an
existing replica game. It passes the selected PVID to the server, where
both ordinary Begin and EndWithSell refuse any other authenticated owner.
The existing tutorial path and public/default configuration retain their
prior policies. This enables the existing authored PLC001/LU003 cast
contexts and their automatic sale. Standalone sale remains disabled.

The build, cast state/encrypted HTTP/cohort tests, and launcher tests
passed. A funded peer's Begin is refused in the scoped state test.
The running lab has not been replaced. LAB_FISHING_CASTS is read when
creating the replica container, so restarting the existing container
alone will not enable it. Native ordinary catch and popup behavior remain
unverified.

## First native ordinary casts (2026-11-18)

Rebuilt the lab image and started a new replica container on the existing
volume with ordinary casts scoped to Development. The previous replica
container is retained, stopped. The native Fishing shop completed one
purchase of 10 High-quality Bait for 6 Manda and displayed 2/3 remaining
daily purchases. The ordinary Throw sent Begin and entered the bite
scene. Some misses returned bait with no EndWithSell, retaining the
pending server log. Same-distance retries returned the pending log.
A retry at a different throw distance displayed error 2001 while the
original log was pending.

The capture-only attempt reached the visible Pull phase and timed out
while observing it. Native EndWithSell returned HTTP 200 and log 1
persisted as a loss. Bait decreased from 10 to 9 and gold remained
1,000,710. A later try opened log 2, which remained pending when the UI
reported that bait was returned. A winning ordinary cast and the
immediate catch popup still need verification. Captures in Instrumented
local/android-lab include ordinary-fish-bought.png and
ordinary-wait-contact.jpg. All three recovered account/game records in
the replica matched the source.

### Ordinary Pull timing checkpoint

The native Pull button was visible while the float was still upright.
Retries that tapped after 0.8, 2.1 and 3.25 seconds from button detection
returned bait without an EndWithSell request. The guarded float-color
check also timed out. Screenshots before and after Pull are retained
under Instrumented local/android-lab as ordinary-hook-contact.jpg and
ordinary-last-contact.jpg. Button visibility alone is insufficient as
a reliable hook cue.

In the installed ARM ELF, CSRSceneMFishingWait::OnButtonClick at
0xe61edc hides the matched button and latches the tap at scene +0x6d2.
It chooses mode 7 only when bite flag +0x6d1 equals 1 and current mode
+0x698 equals 6. Otherwise it writes mode 6 and sets +0x6d0.
The refresh handler writes the consume marker at 0xe61446 and raises
the bite flag at 0xe61478. This gives a concrete distinction between
an early click and the qualifying bite state. The visible animation
cue for that state still needs capture. Log 2 remains pending with
9 bait and gold 1,000,710. The recovered save checksum still matches.

## Native ordinary win and automatic sale (2026-11-18)

A 24-frame observation captured the initial splash, float standing
upright, and Pull appearing while the float was upright. Waiting
without input ended in the distinct "You lost your bait" screen.
An attempt 4.7 seconds after detecting the button still returned bait.
In the successful short-distance attempt, a frame captured around
6.8 seconds after detecting the button showed the float nearly
submerged, with the fishing line taut. Tapping Pull (360,790) reached
the hook gauge. After a 650 ms pause, 22 taps (360,799) at 125 ms
intervals completed reeling. The 6.8 seconds is an observed timing
for this attempt, not a general rule for other waits or profiles.

The client displayed Success, Practice Fish, 100.00 cm, 10 gold and
"You have sold your Fish." Okay closed the popup and returned to
Midgard Ice Fishing Area with 6 bait. The replica journal for guest
1000004 contains logs 1 through 3 lost and log 4 won. The persisted
balance rose from 1,000,710 to 1,000,720, and fish counts are zero
after the automatic sale. The sole tutorial journal remains intact.
The three recovered accounts and game records match the source, and
the source save digest matches the preflight.

Captures in Instrumented local/android-lab: ordinary-cue.jpg,
ordinary-6800-contact.jpg, ordinary-winning-result.png and
ordinary-winning-dismissed.png. This closes the ordinary result modal
for one local bronze catch. The separate tutorial transition crash
remains open.

### Repeat win with a visual bite guard

A fixed 6.8-second delay returned bait on the subsequent short cast.
A guarded retry successfully settled the same pending log (5). On the
720x1280 lab display, the sequence dismissed the returned-bait popup,
started Fishing and tapped Throw 125 ms after the first native tap
finished. It first waited for the red Pull button at (100,790),
RGB (241,56,90), tolerance 15. It then checked that the button stayed
red and the water covered the upper float pixels (367,425) and
(370,460), RGB (120,167,208) and (122,168,209), tolerance 19.
That second checkpoint polled at 100 ms with a 10-second timeout.
Once matched, the sequence tapped (360,790), waited 650 ms, and sent
22 taps at (360,799) 125 ms apart. Capture after Pull and after reeling
confirmed that the native scene reached the hook and catch transitions.

The popup showed silver Practice Fish, 120.00 cm, NEW RECORD, and 20
gold from the automatic sale. In the same client session the Fishing
List displayed a silver medal and the detail panel showed Biggest
Size 120.00 cm. The replica now has logs 4 and 5 won, gold 1,000,740,
and 5 bait. The recovered records and source digest matched again.
Captures: Instrumented local/android-lab/ordinary-repeat-guarded.png
and ordinary-repeat-best-record.png. The pixel values are calibrated
to this emulator display and short-cast scene.

### Gold-grade repeat and full short-cast outcome cycle

Starting from the idle fishing shore, the same two-stage visual bite guard
and 22-tap reeling sequence worked again. Log 6 settled as a win. The
native popup rendered gold-grade Practice Fish, 150.00 cm, NEW RECORD,
and a 30-gold automatic sale. After dismissing the result, the detail
panel displayed 150.00 cm and the gold medal in the same client session.
Development now has 4 bait and 1,000,770 gold. Logs 4 through 6 are won
and the three earlier losses remain intact. All three recovered accounts
and games compared equal with the original save again, and its checksum
matched. Captures: Instrumented local/android-lab/ordinary-gold-popup.png
and ordinary-gold-record.png. This verifies the configured short-cast
bronze, silver and gold outcome cycle. Other distances, standalone
sales and the tutorial-specific crash remain separate gaps.

A fourth winning short cast verified the cycle wrap and record retention.
The visual bite guard reached the hook again. Log 7 showed a 100.00 cm
bronze fish and a 10-gold automatic sale, with no New Record banner.
Reopening the native detail panel still showed the gold medal and
150.00 cm. The replica persisted 1,000,780 gold and 3 bait. All three
recovered accounts and games compared equal with the original save.
Captures: ordinary-wrap-payout.png and ordinary-wrap-record.png.

### Long-distance casts and independent outcome sequence

Waiting 450 ms after the first native tap before Throw produced distance 3
on log 8. The same visual bite guard and reeling sequence won; the native
popup showed a 100.00 cm fish automatically sold for 10 gold. The journal
used context index 2 and its first outcome. A 265 ms attempt still
selected distance 1 (log 9, silver and 20 gold). A subsequent 345 ms
attempt selected distance 3 again and settled log 10 for 20 gold, showing
that the long context advanced independently. These measured delays are
specific to this run and do not establish exact meter cutoffs. Distance 2
remains unqualified. Final persisted gold was 1,000,830 and the original
10-bait purchase was exhausted. All recovered accounts and games matched
the original save again. Capture: ordinary-distance-popup.png.

### Distance 2 selector boundary

After a second native purchase of 10 bait, controlled Throw delays of
300, 322, 333, 338 and 335 ms produced distances 1, 1, 1, 3 and 1
respectively. All five casts won using the guarded bite sequence. The
replica ended with 1,000,950 gold and 5 bait. Delay alone did not
reliably sample a different cast distance near the transition.

The installed ARM StartFishing code at 0xde234e reads the current meter
and truncates it to a signed integer at 0xde2356. The comparisons at
0xde2368 and 0xde23a6 choose distance 1 for meter below threshold 1,
distance 2 for threshold 1 <= meter < threshold 2, and the following
branch chooses distance 3 for meter <= threshold 3. GetThrowDistance
at 0xb1f126 reads the thresholds from the cached place record as integer
fields. These are meter thresholds, not time thresholds. The effective
PLC001 threshold values and whether the meter advances across the middle
band on a displayed frame remain unverified. Distance 2 still needs a
native result. No settings or public policy were changed.

### Archived thresholds explain the missing middle band

The replica's LEVELING.jet SHA256 matches the DataDump provenance for
the original FISHING_SETTINGS export. Its common1 record sets
short_ratio, middle_ratio and long_ratio to the string "100". PLC001
supplies NPC data and contains no ratio values.

The native loader consumes short_ratio and middle_ratio as integers
at ELF 0xf2d2e2 and 0xf2d32e. The parsed results are r6 and r4,
stored at stack offsets 0xfc and 0x100 by 0xf2d966 and 0xf2d962.
The 0x6c-byte common record copied at 0xf2d9e0 starts at stack offset
0xcc, so those are record offsets +0x30 and +0x34, exactly the two
fields used by GetThrowDistance for distances 1 and 2. The place
lookup fallback literal at 0x1d6aecf is common1. ChangePlace copies
the selected common record before the throw reads it.

With that archived common record the distance-2 predicate is
100 <= meter < 100. No integer meter value satisfies it. This
explains why timing-only attempts jumped from 1 to 3. Verification
here is against the archived values and native selection code;
effective live memory was not sampled. Keep the supplied table
intact. Native distance 2 requires evidence for a different original
threshold configuration or a separately scoped experimental override.

## Integrated regression checkpoint (2026-11-19)

The current Server worktree passed all 262 programs via npm test,
including the Fishing catalogue, tutorial, casts and cohort checks.
The Linux launcher, macro runner, control socket and saved-account
tests passed all 28 selected cases. The live replica still has one
owner journal for tutorial settlement and one for ordinary casts.
All three recovered account and game records were compared directly
and match the source, whose SHA256 still matches the migration pin.

GitHub organization search surfaced the existing Server, Instrumented,
DataDump and Maintenance checkouts. Maintenance implements a distinct
launcher result 1002 with a localized maintenance URL. It provides a
launcher compatibility reference and no Fishing gameplay tables.
This checkpoint made no live client inputs or deployments.
Remaining Fishing gaps include the tutorial result transition,
standalone sales, and an original threshold configuration that
admits medium casts.

## Repeatable Linux short-cast sequence (2026-11-19)

Instrumented android-lab/examples/fishing-short-cast.json contains the
verified shore, Throw and bite checks. An initial timing-only Throw tap
arrived before the Throw control became active. Waiting for the visible
button edge resolved that after cold launch. The final example ran from
idle through the result popup, with 25 native taps and saved hook/result
captures. The replica recorded distance 1, log 17 won, a silver 120.00 cm
catch and 20 gold. Development finished with 1,000,980 gold and 3 bait,
including the preceding log 16 win used to finish the interrupted throw.
Running the example against the open result popup refused before any tap.
All three recovered accounts and games still match the source.

## Tutorial crash reproduced on Fishing Sale QA (2026-11-19)

A fresh managed guest with the authored lab progression preset completed
the native tutorial through Pull, Fury and reeling. The local replica
returned HTTP 200 for EndWithSell and /tuto/Clear. It persisted gold
1,000,010 and the cleared 27/2 row for this guest. As on Development,
the client exited to the launcher. ARM signal 11 code 2 reported
fault/PC 0xf82a0010, r1 0xf82a0012 and LR at CRMSceneMgr::RefreshAll
offset 0x10de477, reproducing the same invalid dispatch on a second
guest. The ordinary auto-sale history and every other game object
matched the pre-preset snapshot. Relaunched the QA client to continue
with the settled tutorial. Keep-mode ordinary catch and native Shop
sale still need verification.
