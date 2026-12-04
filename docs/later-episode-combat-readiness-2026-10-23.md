# E11–E18 original combat readiness (2026-10-23)

Source-only audit against `current-e10-expanded-character-progression`(210 packages). No profile, copied asset, native execution, reward, ownership or progression change. Dialogue/cut-in/gallery readiness is a separate lane. Full body/Q/EFT/SND bundles are a conservative completeness bundle for fixed actors and their ordinary reference metadata, not proof every pack is consumed by every battle.

## Exact combat graph bindings

Zero-based STAT array indices below. Each used full actor ID resolves to exactly ONE retained row; same-ref variants are not collapsed or chosen by prefix. Empty slots remain dynamic.

E11: 8 stories, direct combat links: CB1101=E11_S03, CB1102=E11_S08.

- `CB1101` (E11_S03); environment `99`→`STI099`/`ST099.jet`; left [dynamic; dynamic; dynamic; dynamic; 75:CB1101_011_1→C011/ref011] | right [76:CB1101_043_1→C043/ref043; 77:CB1101_003_1→C003/ref003; 78:CB1101_028_1→C028/ref028; 79:CB1101_014_1→C014/ref014; 81:CB1101_001_1→C001/ref001]. JSON SHA256 `cd6a420218af96c618cdc5ec6eed1c4cd03684468905bc0ce0f7e9819e1cd154`.
- `CB1102` (E11_S08); environment `99`→`STI099`/`ST099.jet`; left [dynamic; dynamic; dynamic; dynamic; dynamic] | right [82:CB1102_011→C011/ref011; 83:CB1102_018→C018/ref018; 84:CB1102_019→C019/ref019; 86:CB1102_006→C006/ref006; 87:CB1102_008→C008/ref008]. JSON SHA256 `062346909cdf91ab448f10c1372cc0ff8b8f3d22bd2616f0f58d556dd049e9d5`.

E12: 7 stories, direct combat links: CB1201=E12_S02, CB1202=E12_S04.

- `CB1201` (E12_S02); environment `7`→`STI001`/`ST001.jet`; left [dynamic; dynamic; dynamic; dynamic; 118:CB1201_C054→C054/ref054] | right [124:CB1201_M1→M041; 125:CB1201_M2→M040; 126:CB1201_M3→M042; 124:CB1201_M1→M041; 122:CB1201_BOSS→M100]. JSON SHA256 `4e07208c10e7a03a38a7acfce16f42fb49606cef5bddd0fe89a713699bbf99e3`.
- `CB1202` (E12_S04); environment `7`→`STI001`/`ST001.jet`; left [dynamic; dynamic; dynamic; dynamic; 118:CB1201_C054→C054/ref054] | right [114:CB1202_C036→C036/ref036; 115:CB1202_C040→C040/ref040; 116:CB1202_C057→C057/ref057]. JSON SHA256 `6ba874e61ceaeecc002668abf7beb0f2ff8a57a752daebf1dd1548226fb8848e`.

E13: 8 stories, direct combat links: CB1301=E13_S01, CB1302=E13_S02, CB1303=E13_S07.

- `CB1301` (E13_S01); environment `3`→`STI003`/`ST003.jet`; left [dynamic; dynamic; dynamic; dynamic; dynamic] | right [111:CB1301_M1→M035; 112:CB1301_M2→M036; 111:CB1301_M1→M035; 112:CB1301_M2→M036; 113:CB1301_M3→M034]. JSON SHA256 `a97cb7e13c82d0d2a7b67eb233048eaf1689aaeea8f2c91037fe9ab473637afb`.
- `CB1302` (E13_S02); environment `7`→`STI001`/`ST001.jet`; left [58:CB1302_C009→C009/ref009] | right [132:CB1302_C010→C010/ref010]. JSON SHA256 `237e9011e9d1f5fda0ae89796717b5e5707e9c86650e62a11d8f9530fa259c2c`.
- `CB1303` (E13_S07); environment `7`→`STI001`/`ST001.jet`; left [58:CB1302_C009→C009/ref009] | right [145:CB1303_C012→C012/ref012]. JSON SHA256 `c8847777e5596cd47f7dc99ffe27595b845fb3d9a014658ff2465463cf9a610f`.
- `CB1304` (TRANSITIVELY reachable via dialogue outcome scripts; not directly linked by S01); environment `7`→`STI001`/`ST001.jet`; left [58:CB1302_C009→C009/ref009] | right [145:CB1303_C012→C012/ref012]. JSON SHA256 `56d7d61fbbc50f1ed8ef36d8addd0a6195efb1840a65f37799e45f4e11a8c142`.
- `CB1305` (TRANSITIVELY reachable via dialogue outcome scripts; not directly linked by S01); environment `7`→`STI001`/`ST001.jet`; left [58:CB1302_C009→C009/ref009] | right [132:CB1302_C010→C010/ref010]. JSON SHA256 `3ada756484919a9604376ff7b0bb24199a04a72ffb10ab99e32a3f5a06dd1693`.

E14: 7 stories, direct combat links: CB1401=E14_S03, CB1402=E14_S05.

- `CB1401` (E14_S03); environment `7`→`STI001`/`ST001.jet`; left [dynamic; dynamic; dynamic; dynamic; dynamic] | right [124:CB1201_M1→M041; 126:CB1201_M3→M042; 124:CB1201_M1→M041; 126:CB1201_M3→M042; 123:CB1401_BOSS→M100]. JSON SHA256 `c9c2fc51d7faa5a54684f79aa584f3e3cdac1b09bdac3ef86224b733a7accb84`.
- `CB1402` (E14_S05); environment `7`→`STI001`/`ST001.jet`; left [dynamic; dynamic; dynamic; dynamic; dynamic] | right [39:CB1402_C046→C046/ref046; 40:CB1402_C056→C056/ref056; 42:CB1402_C064→C064/ref064; 44:CB1402_C068→C068/ref068]. JSON SHA256 `d83e2575ef4e459709a457a8e27f168046e736b4871edaeef00b456f15ed06b2`.

E15: 8 stories, direct combat links: CB1501=E15_S02, CB1502=E15_S05.

- `CB1501` (E15_S02); environment `901`→`STI901`/`ST901.jet`; left [dynamic; dynamic; dynamic; dynamic; dynamic] | right [35:CB1501_M1→M034; 36:CB1501_M2→M035; 35:CB1501_M1→M034; 36:CB1501_M2→M035; 37:CB1501_C041→C041/ref041]. JSON SHA256 `9c51e45aee7013b863a5a19a305294fb264662a3b1440e4e7d4a474d98907774`.
- `CB1502` (E15_S05); environment `901`→`STI901`/`ST901.jet`; left [dynamic; dynamic; dynamic; dynamic; dynamic] | right [38:CB1502_071→C071/ref071; 148:CB1502_017→C017/ref017; 92:CB1502_016→C016/ref016; 120:CB1502_054→C054/ref054; 121:CB1502_054_1→C054/ref054]. JSON SHA256 `1f905195762deed4de2653f510339c123d5ea2f74aec183f393ed04531c27e33`.

E16: 9 stories, direct combat links: CB1601=E16_S03, CB1602=E16_S06, CB1603=E16_S07, CB1604=E16_S08.

- `CB1601` (E16_S03); environment `901`→`STI901`/`ST901.jet`; left [59:CB1601_C009→C009/ref009] | right [61:CB1601_C023→C023/ref023]. JSON SHA256 `1366973f9337d499e06bcb7c4e96962befc0806793d683427028ac4ec360d10f`.
- `CB1602` (E16_S06); environment `902`→`STI902`/`ST902.jet`; left [dynamic; dynamic; dynamic; dynamic; 41:CB1602_C056→C056/ref056] | right [61:CB1601_C023→C023/ref023; 119:CB1602_C054→C054/ref054; 46:CB1602_C068→C068/ref068; 43:CB1602_C064→C064/ref064; 129:CB1602_C004→C004/ref004]. JSON SHA256 `018390a7ff0de299b76f172f892ffd56506d312a9bb7f55b05dba105841e48aa`.
- `CB1603` (E16_S07); environment `902`→`STI902`/`ST902.jet`; left [59:CB1601_C009→C009/ref009; 41:CB1602_C056→C056/ref056] | right [133:CB1603_C010→C010/ref010]. JSON SHA256 `3137ece5a7f761fa1ea87b26e0c83044dfc294d4fa1c5868f88a2dd9d10642b3`.
- `CB1604` (E16_S08); environment `902`→`STI902`/`ST902.jet`; left [60:CB1604_C009→C009/ref009] | right [133:CB1603_C010→C010/ref010]. JSON SHA256 `0e9006fe77ba00764fb1f370d69fb896b6b4f542701a9e4b63f3c91e8dc119a2`.

E17: 9 stories, direct combat links: CB1701=E17_S03, CB1702=E17_S04, CB1703=E17_S07, CB1706=E17_S08.

- `CB1701` (E17_S03); environment `901`→`STI901`/`ST901.jet`; left [dynamic; dynamic; dynamic; dynamic; 59:CB1601_C009→C009/ref009] | right [24:CB1701_C510→C510/ref010]. JSON SHA256 `49ed8bc71967fe28feee0bd99bfc02d87235b4f52ef691ba563842d0d1f80432`.
- `CB1702` (E17_S04); environment `901`→`STI901`/`ST901.jet`; left [dynamic; dynamic; dynamic; dynamic; 26:CB1702_C509→C509/ref009] | right [25:CB1702_C510→C510/ref010]. JSON SHA256 `6baea7e99ed21e3a713785b849db8d6ba4e59d175a08335ce8b75a031642f379`.
- `CB1703` (E17_S07); environment `200`→`STI007`/`ST007.jet`; left [59:CB1601_C009→C009/ref009] | right [25:CB1702_C510→C510/ref010]. JSON SHA256 `29a4208344a38f13c844db7e57769a327263321f60bba891940ef5788d891fb3`.
- `CB1704` (TRANSITIVELY reachable via dialogue outcome scripts; not directly linked by S01); environment `200`→`STI007`/`ST007.jet`; left [59:CB1601_C009→C009/ref009] | right [25:CB1702_C510→C510/ref010]. JSON SHA256 `a5be92b49d30cbad3a41ff330d62dbf99c6b4121f74cc7de435f6ea55e3b677a`.
- `CB1705` (TRANSITIVELY reachable via dialogue outcome scripts; not directly linked by S01); environment `200`→`STI007`/`ST007.jet`; left [59:CB1601_C009→C009/ref009] | right [25:CB1702_C510→C510/ref010]. JSON SHA256 `f026181a66dfe6c97171b024df35c1af36abe0a58f1bb0462a02d6eda1ce69ad`.
- `CB1706` (E17_S08); environment `200`→`STI007`/`ST007.jet`; left [27:CB1706_C509→C509/ref009] | right [25:CB1702_C510→C510/ref010]. JSON SHA256 `7536ea0e86c23d85a5e4db6ebd320913793d590dc2b085d18f6105ae3aaac63e`.

E18: 5 stories, direct combat links: NONE.


## Original package closure

51 additional packages relative to210: twelve four-pack Hunter/variant bundles(48), M014/M100(2), ST902(1). All are present as original Server bytes, match allowed DataDump `local/inputs/extracted/assets/` byte-for-byte, and match unique import-ledger destination/length/SHA256. Every package in the full combat closure passed bounded strict JET indexing with exact EOF.

Environment keys are NOT package ordinals: 7→STI001/ST001;99→STI099/ST099;3→STI003/ST003;901→STI901/ST901;902→STI902/ST902;200→STI007/ST007. ST200 is NOT required. All these backdrop packs except ST902 already belong to210.

Original monster aggregate ownership: M012→M034/M035/M036(already selected); M014→M040/M041/M042(new); M100→M100(new). All twelve exact namespace ATs AS1/AS2/AS3/DIE/H1/H2/H3/R1/R2/S/SHADOW/TH are present for each. AT projections resolve to retained sprite names. M012/M014 AT→S2→I2 projections pass. **Bounded decoder limitation:** M100_R1 resolves to M100_R01, whose S2 payload has a nonzero auxiliary/unsupported layout; full atlas projection of that sprite is not claimed. Exact original package/record bytes remain retained; no replacement or alias is proposed.

`name bytes SHA256 recordCount` for all51 additions. Ledger source is original `recovered-assets/phone-2026-09-18/extracted/split_PADResource/assets/{name}` and destination `resources/runtime/assets/{name}`. Import origin is provenance only; no private snapshot was read.

```text
C008.jet 1258251 0e01a954edeb2e33914bc37d8a2be21aab8f383c3bbfef2c564aeca8ee3532c4 6
C008_EFT.jet 3085158 04c2c3c170e203ab45826648dc17fb89bcb883ea3cc34dd3631def339cf969b0 8
C008_Q.jet 51236 30d58a6e7dce79b19d6ed2a01700948d964ac7cae32870246bb2b80022670e0d 39
C008_SND.jet 151464 53d1873c06f7a42a0b0e6989fdc1abb3e876eca64696a8c06c27a51fd584f2a6 5
C019.jet 1006359 9118f0b1985a165a3ce66a4fb771766c204e9a3e935256c27ef12b9c18ef35f0 7
C019_EFT.jet 3639431 4d737840a7e5bfde6aca776e4359ca2ebe0174b81aa4057e541b1418bb1e7dae 10
C019_Q.jet 128378 f9053a5752ccc2a27f8c8b86667ae6760ad65bbc63973af0e9968e232c6413e0 39
C019_SND.jet 84975 fa4dcd9c466137724273496b48ec7f8c35a63890cdc2d4d4bcc5efa72f9ad8db 4
C023.jet 684063 0e0f349e143e91eb4be245f6927f60feb7e0917d80230b5b64dedd2f963c5baa 6
C023_EFT.jet 2684266 cd37f5e43dd2832d3f1e4eae832d3752fb5a59f7a5f00ab48caa23ac453f0aba 12
C023_Q.jet 47846 2dd61442a8b386e7d1bfffaabcdb0264b6d1bc1c36b35cd48f75205857c5f233 39
C023_SND.jet 102529 2d987eb51b35e70caa26041742f06580946db1b8c60b8764007fe40bc992ca3e 4
C028.jet 1590116 b5f14b4710a89bdcd3429e90bb16536f1b9ba54226f02ca8836d67fc51a95ab7 6
C028_EFT.jet 1826648 cc2308c0a575892bd07d5c980b071f7a79707374fc5745376835dee8a25e852b 10
C028_Q.jet 52800 46e516ac0b13341bdbdadac193d69256c972aa679e7c14a21129cee4cf0f4305 39
C028_SND.jet 178664 3e8d2633f67fe363cb5af2c1b4d91882174340650a7696436c9db7de5229fb99 6
C043.jet 1235758 220ccc4a101bebb81ab7ea0958d46698fe1536a5b9985a9e51630204d6576c9d 6
C043_EFT.jet 2041289 db2ac87c4071c3ec007519d58635159ded477ccbad8bb3ec18371bfacd227e2d 14
C043_Q.jet 61861 dbc0420b8e7b1ffe26e99d5049b091f62cee2ca1ffbad9e145682dfcd3cb8edb 39
C043_SND.jet 179928 c56e94e2831b4bad8d7538de8d269bda4de44035db9f7c298beb023e0d55bb60 6
C046.jet 1451563 3a63e61edf8b98f6f40dc90d45bd80b20a6fe57b555080e6bf97e6f764ec02f8 6
C046_EFT.jet 1281233 044804c3558bbe1db5f5e8bf1996d63c21329e3c0895b52df07a33d748ba8242 14
C046_Q.jet 52882 8239162bbbb2d89a6f507980d385a4800c97250009b3161cdb4b32eff294f2e4 39
C046_SND.jet 138450 f09dea34c781eccc6d2889bfec6f95d4e4cc94a3a455577eab638435a7bb2c3b 6
C057.jet 959618 5c3a6d557d1b05a740d14cc59f3487ab70c87a9b618407a12bc6870cb56c2bfa 6
C057_EFT.jet 2405438 b355bb1cb4fb6080243b0b2e9e595007e8a5b3c57b5882d0af5ac5ba0f13cdaf 6
C057_Q.jet 62925 f1d12b9a7b8395d8c28ec8d4965b47462f53b44556acd99839a0c50745fe61bb 39
C057_SND.jet 139216 c10f0e8a4083353aa331c2f6ac29b832db797db87fa7f8ced44ab620d5861d92 2
C064.jet 1565579 059aef498003350ecc16c4f77f55164b3637d4ea64a75d081e52fdce86661155 6
C064_EFT.jet 2850105 762e84a122284a15eb333fcb0d017ee8c974dcc0ee7501782349fdede4a541a7 8
C064_Q.jet 52191 dd1fcba9d964dd020e799a75dc5ce9b86b8c6fe399aaf12fee853ce7daa5a786 36
C064_SND.jet 159958 4ae9008b8553c9f1ea533cd17496a1acf77082d2bd5d7849217d1e7adc306a8a 5
C068.jet 1798531 3c004a974232368e41e83417caf2883fa44c2c45b62fb779a69ffa199d602a3b 6
C068_EFT.jet 4828946 8666e61cdf6ba0bf5e9de5ad75efcd8a38ceac930144db5cc7401021e0c15b68 8
C068_Q.jet 65262 5b2a741fd4dda0975f3785dbed4ba05b6bd4ae42f55565c77553dac0ef008ca9 41
C068_SND.jet 111439 afecb1c0aba992f734392cfdeecf65172108f7d21aff1be0bf2a059b7e6bc40a 3
C071.jet 1785757 583cba6eb9c3d5491aae2548aa789c2c7fd878d345fb89c58f721467b5fba614 7
C071_EFT.jet 4300805 5ac47a90fac591c5234afaf19ca09951097ad7f5787df2c3ee68a8d200659a04 10
C071_Q.jet 63990 f9c18034d6d275da03ea45fef396e34c10ee8826955fee0ab45e60edb624e556 41
C071_SND.jet 254643 0c901457fd32af82c729da1a1715b55727faab5d48e619cdfc5b2590255b1de1 6
C509.jet 2395347 505f30d9ea7b707176b367d0d788c9ad389e96cd6672b8a0fd08e5905eefa640 7
C509_EFT.jet 4150156 be3c73a91e44a89030c41df90a05a13cbef69ac6a10b5c1d5b36861c1635f1c4 10
C509_Q.jet 53690 6d7d594b114a0c235310232854f73471d705752c600fafdac64b2c9653fbc8fb 39
C509_SND.jet 138833 97b77db66f802cad33198c01b76712cd878c3c6a6ae08bcb9f47f9f976465f22 4
C510.jet 2359538 ca9219d813c730a0e6978f606bd3bfec102d838635d3e7e1dae5c914f4e387dd 7
C510_EFT.jet 4569329 46ec03599acbb9f1e3eb6f734eb39550b89b880432f16282f3435e53c521bad0 10
C510_Q.jet 50438 e2db31a85d49a7c5e18c239dff18a4512500f00af906427ecc967b6c727e6d10 39
C510_SND.jet 74241 2df88d2f990e5a4764bbc1721f536dc23c05a5f0dc4453ce40d636b4d5f7e808 3
M014.jet 1557994 d4c6aafef0fcf31511312da39e19320c84d9dad0d60b891dd4ce7a5410855225 135
M100.jet 584684 f133b1aec0d04c67e524abe97b795565c439b803ba5175f56d76fdc641283243 39
ST902.jet 1673990 40bfd2d1a5c86d36bf0b4846d1f51eac71224cc4a343bd9768d47f6e71f46455 29
```

## Reference pins

- `resources/reference/episodes/EPISODE_S01.json` SHA256 `c5d70b11fbbc5c38ba608bfd73f45a50213ca7686aa8d0f32ab96a25e66f4bb0`.
- `resources/reference/episodes/EPISODE_STAT_ACTORS.json` SHA256 `f3b8cb90372c89490467e75ed0564bfc3f8a4d094370264caa2c821b0eb13b56`.
- `resources/reference/recovered-data/environments.csv` SHA256 `0c9e214daae929e264083329dc8fdd7f0b02b4f438ec159080a82d6264da1b4c`.
- `resources/reference/monster-art-namespaces.json` SHA256 `9abd70a09ce9341b0ad67b9226b532536f4a964819f6ec0dc01c64ba9082aa58`.

## Admission boundaries

E11 adds008/019/028/043; E12 adds057/M014/M100; E13 uses existing combat art; E14 adds046/064/068; E15 adds071; E16 adds023/ST902; E17 addsC509/C510 variant art while ordinary refIDs remain009/010. Distinct CB1604_C009 attr1 and earlier009 attr3 remain source graphs, not ordinary rebalance data. E18 has five stories and no retained CB18 graph; do not invent a final battle. CB1304/1305 and CB1704/1705 lack S01 direct links but ARE transitively reachable through original outcome dialogue scripts (EP_2007C/D and EP_2407C/D). Root's expanded closure verified84 entry/outcome XMLs/2027 reachable nodes/23 combat graphs, plus shared EP_0000A/B (28/22 nodes). All win/lose/lose2 paths were traversed; some E13 losing paths intentionally select win-labelled EP_2007B and continue into CB1304. This is original graph behavior, not permission to force a victory. The four additional XMLs add no literal owner beyond the reviewed70-pack union.

Next step is an inactive original-resource ordered union after independent dialogue/cut-in/map closure, preserving prior210 settings and references. This audit does not prove native gameplay, complete ordinary Hunter metadata or chapter reward item support.

## E15 native confirmation deck and Begin guard

Both original E15 descriptors contain five empty left slots. The
+15 Episode confirmation reads the local USER.db deck named
`episode` through `CSRUserDB::GetDeck` at 0xce7418. For dynamic
slots it uses the local Hunter instance IDs for thumbnail creation
and combat-point display at 0xce7742 and 0xce7922. This is distinct
from hard-coded actor slots, which use the ACTOR overload at
0xce75b0. A server campaign deck alone is insufficient proof
that this native confirmation has a selected Episode party.

`LoadCombat` initializes the populated-slot count at `this+0x798`
to zero at 0xce73f8. It increments the count for fixed and dynamic
entries at 0xce766a and 0xce7912. `BT_NEXT` reads that count at
0xce72d0, shows the localized select-a-Hunter toast if it is zero,
and otherwise transitions to scene type 0x37. This button branch
does not compare the displayed 115000 or 120000 power values to
the chosen party. Other combat and dialogue conditions are separate.

The graph regression now pins both E15 descriptor hashes, the
five dynamic slots, power values and original win/loss routes.
It passed. Entry, combat and outcome handling still require
native runs of S02 and S05.

### S02 native entry observed, battle still pending

A disposable +15 run removed only S02's read and clear flags from
the prepared Fishing Sale QA copy. Run Wild opened and rendered its
cut-in and Dino's dialogue. The native Skip control returned to the
chapter screen without opening battle confirmation or recording S02
read or clear. The chapter list temporarily contracted to S01 after
the exit, and re-entering from the season list restored the full rows.
The parent clear marker was retained from the prepared snapshot, so
these observations do not establish the ordinary sequential unlock
behavior.

The original EP_2202A entry XML has a linear chain of 25 nodes,
ending at node 21 after node 24. Node 21 applies a fade and wait before
`combat_goto id:CB1501`. A manual replay through that terminal node
is the next native battle-entry check. No battle outcome was reached.
No E15 marker or coupon appeared, all eight peer records matched, and
the normal replica resumed with its save byte-identical before app
relaunch. The recovered save checksum matched.

A second manual-entry attempt showed that the sparse test save
continues to send the E15 parent clear and S03–S08 clears while S02
is missing. The chapter briefly listed S02, then collapsed to S01
around an automatic reward request. The save retained no S02 or
reward acknowledgment. The first boot also hit a GLThread null
dereference before Episode entry. Relaunch reached the Village.

The sparse fixture is unsuitable for verifying normal story order.
A private replacement snapshot retains S01 as the sole read and
clear in E15–E18 and removes the E15 parent clear and downstream
flags for the same test guest. The compiled Episode normalizer and
GetLog projection accepted the snapshot and emitted only E15_S01
and r_E15_S01 for those chapters. Native battle entry still needs
that sequential fixture. The standard lab resumed with its save
byte-identical before relaunch, and the recovered checksum matched.

### CB1501 native confirmation, combat and loss verified

With the sequential snapshot, the +15 chapter list retained S01
as cleared and S02 as the next available story. Advancing Run Wild
without Skip reached the CB1501 confirmation. It showed the original
five enemy slots and displayed opponent power 115000. The Episode
deck was initially empty. Selecting the two owned Hunters in Build
Team populated the confirmation at 14024 power. Begin Battle
loaded the original cave and first monster, confirming that the
displayed power does not block entry on this path.

The attempt reached the shared EP_0000A loss dialogue. Its first
line matched the original RW payload and the client then offered
General Stages, Recruit and retry. S02 stayed uncleared, and the
replica recorded no E15 claim or GC9. The eight peer records matched
and the normal lab save was byte-identical before relaunch. The
recovered save checksum matched. Native confirmation and loss
captures are Instrumented local/e15-s02-cb1501-{confirm,loss}.png.
Victory, its EP_2202B outcome, and the CB1502 path remain open.

### E15 clear occurs in the victory dialogue

The original entry scripts EP_2202A and EP_2205A contain no
`episode_clear` instruction. Their victory dialogues issue it at
EP_2202B node 21 and EP_2205B node 17, before fading and returning
two scenes. Both shared loss dialogues lack that instruction.
The +15 `CSRDlgScriptPlayer::EpisodeClear` checks whether the ID has
already cleared at 0x8e9c16 and has a direct `RequestClear` call at
0x8e9d1e. The retained network decompilation shows that wrapper
delegating to the regular read-or-clear request. The battle result
popup and the victory script's clear acknowledgment are separate
checkpoints for a native replay.

The existing structural audit now reports explicit clear nodes,
and its graph regression pins these two victory nodes, both entry
scripts and the shared loss scripts. The test passed. No episode
acknowledgment was generated and no live save was touched by this
source audit. Native victories remain pending.

### Episode power comparison feeds the notification badge

The +15 direct-call census found
`SetNeedCombatPointToWinStage` and
`CompareMyVirtualDeckCombatPointToCurStage` called together only
inside `CSRMEpisode::IsNoti` at 0xb06760 and 0xb06766. The only
direct caller found for `IsNoti` was
`CSRStaticData::SetNotiBadgeJson` at 0xf33fb4. This ties the
virtual-deck comparison to the notification path. It gives no
support for using that function to explain the native loss or
for bypassing a supposed power gate to obtain a victory.

CB1501's fixed actors have their own raw Episode stats. M034 and
M035 each carry HP 7000 and ATK 6800, and Edward carries HP 20000
and ATK 1900 plus a distinct cost-4 skill graph. The two monster
actors are each repeated in the right formation. The Server
CB1501/CB1502 and actor table bytes match the independent DataDump
copies. This evidence separates the displayed 115000 power and
notification check from the actual enemy actor inputs. It does
not establish final scaled damage or why the two-Hunter attempt
lost. The original descriptors remain unchanged and the graph
regression passed.

### Higher-rank owned party prepared for CB1501

The two Hunters used in the loss case were already at the local
level-30 EXP threshold, but both were rank 1. The ordinary team
shortcut sets the EXP threshold and preserves rank. Their active
card references publish empty equipment stat arrays, so increasing
equipment levels alone would lack a verified stat basis.

A private variant of the sequential S02 fixture advances only
the two existing Hunters (001 and 002) to ordinary rank 5,
using the published rank-5 and level-30 rows. Card book maxima
follow the two fixture ranks. IDs, roster count, skill levels,
equipment, wallets, decks, Episode progress and all peer records
are preserved. The compiled Server loaded both rows unchanged,
with no save rewrite. The recovered source checksum matched.
The authored fixture is retained as sequential-s02-rank5.json
in the private S02 case directory. Native combat strength and
victory with this variant are still unverified.

### Rank-five CB1501 replay

The native confirmation reused the two selected local Episode
deck instances after a cold start. The rank-five fixture raised
their displayed power from 14024 to 19037 while opponent power
remained 115000. Begin reached the cave's READY screen with the
original first monster. The run then entered the shared loss
dialogue. No combat controls were sent after Begin, so this replay
does not measure what active play can achieve with the same party.

The disposable save recorded no S02 clear, E15 reward, or coupon,
and all eight peer records matched. The normal replica resumed
with its save byte-identical before app relaunch. The recovered
checksum matched. Confirmation and loss captures are Instrumented
local/e15-s02-rank5-{confirm,loss}.png. A controlled combat attempt
and the victory dialogue remain open.

### Rank-five CB1501 manual input reaches live combat

A fresh copy of the rank-five sequential fixture repeated the
19037-versus-115000 confirmation. A bounded lab sequence dispatched
Begin, waited 5.5 seconds, then sent 48 taps at the first opponent's
combat position. At 296.7 seconds remaining the native HUD showed
all five enemy slots, the first opponent at 6212 HP, and the current
ally at 387 HP. This demonstrates a live exchange and reduced enemy
HP during the input sequence. The capture does not attribute each
hit or damage number to a specific tap.

The run still reached the shared loss dialogue. No manual switch
or skill was attempted. S02, the chapter reward, and GC9 remained
unset, and all eight peer records matched. The normal lab save
matched the pretest bytes before app relaunch, and the recovered
source checksum matched. Images are Instrumented
local/e15-s02-active-{combat,progress,outcome}.png. The private
case's active-sequence.json contains the lab input acknowledgments.

### Manual exchange admission

The native release path uses the `DOOR` drawable's open test in
`CSRGameBase::ExchangeActor` (ELF 0x9cb990). The early branch
at 0x9cba02–0x9cba1e requires an open door and two clear fields
on the captured actor. The code closes the door before resolving
and validating the front actor. The front actor must exist and
pass the front-stun and exchange-stop checks. The captured actor
must be waiting and pass its own front-stun check. An accepted
request emits event 0x0e with the captured actor's serial as
`to_runner` and the previous front actor's serial as
`to_waiting` (0x9cbbba–0x9cbc6c).

A replay needs one continuous bench-body drag and verified
front/bench identities immediately afterward. An input
acknowledgment only establishes delivery. The static checks
above do not establish when the door opens during CB1501 or that
a drag was accepted in the Episode HUD.

The move handler gives the replay a concrete target. Capture
scans eligible bench actors with `CanCatch` and tests the press
against `GetFrontBound` (0x9cb6d4–0x9cb6ee).
`CSRGameBase::OnProcessMove` then uses the captured actor’s bounds
against two door regions under `DOOR_ROOT`. While `IsOpened` is
false, overlap with `IN` requests `Open(1.0f)`
(0x9cc050–0x9cc0c8). Once the door is open, the move handler
tests `OUT` and closes the door when the bounds no longer
intersect (0x9cbf12–0x9cbf88). `IsOpened` compares the door's
interpolated position with a threshold (0x9ae692–0x9ae6f8),
so reaching the target and releasing are separate conditions.
A live replay should sample the door during the held drag and
release once it opens, then verify both Hunter identities.

The archived 720×1280 CB1501 opening frame shows the bench
Hunter at lower right and the closed door centered in the
airship. Those are visual landmarks for the replay. The
internal `IN` and `OUT` rectangles and their live pixel bounds
remain unmeasured.

### Archived layout and catch cleanup

DataDump's `findings/hunters/manual-exchange-input-cleanup.md`
records the original KO `INGAME_NM.xml` geometry. The
bottom-centered `DOOR_ROOT` is 148×197 at (0, −81). Its
center-aligned `IN` rect is 126×410 at (2, −240), and
`OUT` is 160×500 at (0, −41). These dimensions are in the
UI layout coordinate space. CB1501's resident screen transform
and the actor-relative drag offset still matter for a replay.

The ELF also separates successful release from catch cleanup.
The UI sender returns success after dispatching event 0x0e,
and `OnProcessPress` skips its failure cleanup on that return.
The model's `OnExchange` has a separate path that calls
`DropActor` at 0x9d2ac0 after issuing event 0x0f. The ordinary
actor path can enter `EnterWaiting` directly or register a
playable finish callback. `EnterWaiting` also reaches
`DropActor` at 0x9d3068 and 0x9d3262. Within `DropActor`,
0x9cb54e explicitly zeros the caught actor and owner pair
after calling `FallTo`. This establishes cleanup sites in
the model. It leaves the timing of the ordinary CB1501
animation and catch release to a live replay.

DataDump's `findings/hunters/exchange-plan-validation.md`
records a prior native switch to Karl with Nene in reserve.
The caught field remained populated at a later sample. A new
replay therefore needs separate observations of front identity
and catch cleanup.

### Lab support for a held drop

Instrumented's Android lab source now accepts optional
`hold_ms` on swipe sequences. Movement reaches the endpoint
on the existing schedule. The same contact then stays down
for up to 1500 ms before release, allowing the native door to
animate while the actor remains over the entry region. The
archived Karl/Nene manual replay used a 2400 ms drag, which
exceeded the lab's 1500 ms movement limit. The new endpoint
hold gives the Linux replay independent control of those two
intervals. Bridge and macro regression suites pass (28 tests).
The running bridge was not restarted and CB1501 was not replayed.

### Held drop verified on the running Linux bridge

Restarted only the bridge with the bind-mounted source, after
confirming the native app displayed an idle Event panel with
no held pointer or sequence in progress. The video control
socket reconnected to the same app PID. A guarded swipe
across the blank body of that panel used 300 ms of movement
and an 800 ms endpoint hold. The sequence completed with one
control in 1101 ms and captured the resulting panel. The lab
replica's state file hash matched before and after. The
recovered source save checksum also matched. This verifies
the timing and transport on the active lab. Switch admission,
catch cleanup, and victory in CB1501 are still pending.

### Two held-drag attempts in CB1501

The disposable rank-five fixture reopened Run Wild with the
same 19037-versus-115000 party. In the first replay, a
450 ms drag and 800 ms hold began 5.25 s after the Begin
tap. The first post-release frame still showed the FIGHT
overlay and the original Hunter positions. Combat then showed
the same front Hunter and the blue-capped reserve.

The second replay waited 7.35 s, then dragged from the
reserve's body at (540,1150) toward (358,1070) over 550 ms
and held for 800 ms. At 297.9 s on the battle clock the
post-release capture showed the reserve nearer the door, with
1821 HP, while the original front Hunter still fought with
731 HP. The door was closed in that frame. The displacement
is consistent with a captured drag or return motion. The
capture does not show whether the door opened during the
hold. The follow-up taps reached combat, then the battle
entered the shared loss dialogue again.

Both gestures were delivered, with no verified manual switch.
The next replay needs a sample during the hold to distinguish
failed door overlap from rejection on release. The disposable
save gained the S02 read flag only within Episode progress.
Clear and reward lists, owned items, and eight peer game
records matched. The normal replica resumed with its file
unchanged before app relaunch. The recovered checksum matched.
Private evidence includes held-sequence.json and
held-armed-sequence.json and Instrumented local/e15-held PNGs.

### Video evidence during a held swipe

Instrumented's `android-lab/record_vp8.py` now records the
already-encoded Linux lab stream to a private IVF file. It
preserves frame timestamps relative to the starting keyframe.
Recording can run beside the battle sequence, so frames
during the endpoint hold are available without inserting
synchronous PNG readbacks into the input schedule. A live
three-second recorder check yielded 116 decodable 720×1280
frames. It ran on the normal lab screen with no input.
CB1501 still needs an instrumented replay with this capture.

### Manual Hunter switch confirmed in CB1501

A recorded replay on the disposable rank-five save confirmed
the door and the Hunter exchange. On the 720×1280 lab display
the sequence dragged (540,1150) to (358,1070) over 550 ms and
held for 800 ms. The bridge recorded the swipe from 7387 to
8738 ms on the sequence clock. The 783-frame VP8 recording
shows the blue-capped Hunter enter the open door while held.
After release the white-haired Hunter returned to the airship
with 1259 HP. At 296.8 s remaining, the blue-capped Hunter
was visibly fighting the original first opponent with 708 HP,
while the white-haired Hunter remained on the bench. This
rules out a switch caused by the original front Hunter dying.

The 40 follow-up taps were delivered and combat continued,
then entered the shared loss dialogue. The recording gives
visual switch evidence. The native caught pointer was not
sampled, and victory remains unverified. The disposable save's
clear and reward lists and all eight peer game records matched.
The normal replica save checksum matched on restoration before
app relaunch, and the recovered source checksum matched.

Evidence under Instrumented local includes
`e15-held-live.ivf`, `e15-held-live-door.png`,
`e15-held-live-confirmed.png`, and `e15-held-live-loss.png`.
The private fixture directory retains `held-video-sequence.json`.

### Five distinct Hunters prepared for the next CB1501 replay

The two-Hunter fixture carried only its original starter
instances and three empty ordinary crew slots. A new private
copy, `sequential-s02-five.json`, fills those slots with
Nene (003, rank 3), Tyltyl (004, rank 1), and Bright (049,
rank 3). Each came from a single call to compiled Server
recruitment under the lab's deterministic draw selection.
The three draws debited 90 free Manda. Their 2900 EXP is
an authored lab boost using the same level-30 threshold as
the starter pair. The existing rank-five starters are intact.

Compiled SetDeck accepted the five distinct owned references
for ordinary type 1, and a cold restore returned the same
list. All account records and all eight peer game objects
matched. The fixture's Episode progress, stage stars, and
items matched the two-Hunter baseline. No live replica used
the copy during preparation. The recovered save checksum
also matched. Native Episode selection of the larger party,
bench healing, and a CB1501 victory are open.

### Five-Hunter native replay reaches Edward

CB1501 initially displayed the old two-Hunter Episode lineup
despite the five-Hunter ordinary deck. The native Build Team
picker listed all five owned instances. Selecting the three
new Hunters raised displayed strength from 19037 to 42047.
The confirmation retained all five against the original
115000 opponent party. The ordinary deck on disk remained
identical after the Episode selection.

A recorded replay used 112 battle-position taps after Begin
and a 7.1 s lead-in. Nene entered the front, followed later
by Bright and Tyltyl. Edward entered from the fifth enemy slot
at about 286.6 s with 20000 HP and the original skill cut-in.
The preceding monster was still shown with 4194 HP before
Edward entered, so this is evidence of reaching the Edward
matchup and his skill, not of defeating the four monsters.
Tyltyl continued against Edward before the shared loss dialogue.
No bench skill was manually cast.

The 752-frame recording, picker and result captures are in
Instrumented local/e15-five-*; the fixture directory retains
five-sequence.json. S02 clear, chapter reward, inventory, and
all eight peer game records matched before and after. The
normal replica resumed with matching save bytes before app
relaunch, and the recovered checksum matched.

### Guarded bench-heal attempt identifies the Rage window

The next disposable replay cold-loaded the five Episode
selections from the native client. The sequence sent 103
battle-position taps and then guarded one skill tap on the
left bench heart and the Hunter beneath it. The guard expired
at 289.8 s remaining with Nene still in front at 915 HP,
both bench Hunters alive, and Rage showing 3. The lab sent
no skill contact. The recording then shows Rage reaching 4
and both bench hearts appearing while Nene is still in
front, before the later Edward transition. The narrow
timeout, rather than demonstrated rejection of a funded
skill, explains why this attempt cannot establish healing.

The compiled 004 active still uses the intact cost-4
STAT[18] graph. The footage establishes the funded visual
window in this fight. Native acceptance, HP application,
and victory remain unverified. The next guard needs to span
the actual Rage transition and should use fresh heart and
bench identity evidence before releasing a tap.

The run ended in the shared loss dialogue. The disposable
clear and reward lists, items and all eight peer games
matched. The normal replica was restored with matching save
bytes before app relaunch, and the recovered checksum matched.
Instrumented local/e15-bench-heal.ivf contains 875 frames;
e15-bench-heal-guard.png records the rejecting frame.

### Bright's bench heal confirmed in CB1501

The disposable five-Hunter replay ran the guard for up to
3.3 s after 104 attacks. At 19.521 s on the sequence clock it
sent one tap to the lit left bench heart. Bright's original
cut-in rendered with skill label “Skill 1.” The visible Rage
counter went from 4 to 0. Nene stayed in front at 484 HP
through the cut-in. The continued fight showed green 157
healing numbers and Nene's displayed HP rise from 484 to
539, then from 437 to 594. Combat overlapped these samples.
This verifies HP application and continuity through the
manual bench cast, with no claim of an isolated total heal.

The party again reached Edward and then lost. The replay
preserved inventory, saved decks, clear and reward lists,
and all eight peer games. The normal replica matched its
pretest save bytes before relaunch, and the recovered source
checksum matched. The 1041-frame recording and the HP strip
are Instrumented local/e15-bench-heal2.ivf and
e15-bench-heal2-hp.png. The disposable case retains
heal2-sequence.json.


### Bench identity and periodic heal cross-check

The cast replay originally labelled the left bench Hunter
Tyltyl and the front Hunter Bright. The compiled reference
and replay agree on different identities. Bright's archived
HP is 1710 and the recorded bench cap is 2010. Tyltyl's
archived HP is 1467 and the other bench cap is 1767. Both
increments match the level-30 lab projection. Nene is the
Ice Defense Hunter shown with the shield skill icon in front.

The skill label “Skill 1” and repeating green 157 numbers
also match Bright's adopted CB0202_049_1 graph. The compiled
reference advertises 20% source DEF with duration 4100 ms
and 1000 ms intervals. The projected DEF is 755 plus 30
under the lab growth convention, making 157 compatible
with the observed integer. The frame sequence establishes
recipient HP increases during combat. It does not isolate
every tick or resolve the actual float modifiers. Tyltyl's
right bench heart uses a separate direct 150% source-DEF
graph with zero interval. Both adopted active coefficients
have zero skill-level growth. The CB1501 replay verifies
Bright's activation and healing. Tyltyl's cast in CB1501
is still open.

### Edward transition and the automatic exchange HP gate

The public organization listing contains Server, Instrumented,
DataDump, and Maintenance. All four are available in the
workspace. The separate local libnative_core checkout
(97ce763) supplies reconstructed exchange candidate code.
Maintenance (562bd5e) documents a Platform-V compatibility
shim. The combat data search found the original CB1501 table
in DataDump, byte-identical to the Server copy.

The original ELF's `CSRGameActorHunterAuto::OnUpdateExchange`
checks the current runner's HP divided by max HP. At
0x97f59e–0x97f5c4 it exits above 0.45, with role 2
also required to be at or below 0.35. Eligibility, cooldown,
and candidate selection impose additional conditions.
The literal floats are at ELF 0x97f820 and 0x97f824.

In the five-Hunter recording, the first monster's last
sample before Edward showed 4194 displayed HP against its
7000 original table HP. If those values were also the
decision-time native HP and max HP, the ratio would be
about 0.60, outside the inspected branch. The actual
decision-time actor state and callback are still open.
Use the recorded Edward matchup as evidence of his entry,
rather than counting it as four monster defeats or attributing
it to the generic low-HP exchange branch.

The later Episode graph and resource closure test passed for
61 stories and 23 structural battles.

### An automatic skill can bring Edward forward

The original CB1501 formation gives all four monsters zero
skill flags. Edward is the only right-side Hunter with an
active skill enabled. His fixed actor has Defense role 2,
a cost-4 active and an 8000 ms skill cooldown.

Original Thumb shows a separate route from low-HP switching.
In `CSRGameActorHunterAuto::OnUpdateSkill`, the selected
operator's serial populates `who` at ELF 0x981d6a–0x981d82.
For role 1 or 2 with a different current runner, the route
checks the runner's `CanExchange` and writes the runner's
serial into `exchange` at 0x981e12–0x981e38. It emits the
skill event at 0x981e6a. Both key literals were resolved in
the original ELF. The downstream `OnProcSkillReserve`
processes the exchange before reserving the active skill,
as independently traced in DataDump's
`findings/hunters/reserve-skill-main-actor-contract.md`.

This supplies a native mechanism consistent with a living
monster leaving the front just before Edward's cut-in.
The recording shows that order of events, while the exact
runtime payload was not sampled. Keep the original formation,
skill flags, and stats as the reference for the victory
replay. The later Episode graph regression passed again.

### Edward's effect labels and fixed actor payload

The five-Hunter recording shows the original Edward cut-in
followed by a Defense decrease callout, then the combined
“Invincible” and “Attack Speed” increase callout. Damage
numbers of zero appear over Edward in the same segment.
The cropped sequence is Instrumented local
`e15-edward-status-strip.png`.

DataDump's `catalog/legacy-catalogue-data/skill-effect.tsv`
contains those exact labels for 041 slots 2 and 4. Its
recovered `skill-ref.tsv` describes both invincibility and
attack speed in ordinary slot 4. The fixed CB1501 actor's
slot 2 has enemy stat 4 with raw −50 for 5000 ms. The local
libnative_core reconstruction and DataDump's original native
audit map stat 4 to the defense multiplier. The fixed
slot 4 has a single self-target stat 16 effect with raw +1
for 3000 ms, which maps to the invincibility counter.
The active also has enemy stat 16 with raw −3 for 10000 ms.

The combined slot-4 label includes Attack Speed, but the
original fixed actor row has no separate attack-speed effect.
The video establishes the label and zero damage presentation.
Actual counter values, attack cadence changes, and the exact
branch responsible for each individual damage number remain
unmeasured. The original payload stays intact.

### Run Wild clear is required for the isolated coupon claim

The compiled, encrypted HTTP regression now sets all other
E15 clears and only the read flag for Run Wild. The configured
guest's GC9 claim refuses and preserves the save bytes in
that state. The test then submits the bare Run Wild clear ID
and exercises the existing owner isolation, failed-write
rollback, one-item receipt, and cold-retry checks. This uses
a disposable save and authored client acknowledgments.
Native victory and the resulting acknowledgment are separate
from this server regression. `npm run test:quick-advancement`
passed with the added case.

### S05 fixed enemy roster and skill admission inputs

The CB1502 descriptor matches DataDump's original bytes. All
five allied slots are dynamic. The enemy order binds the
fixed STAT rows for Anemone, Lapis, Bruce Bang, and two
Dinos. The second Dino has its own row and zero skill
flags, despite sharing C054 art and the first Dino's
7500 HP, 2700 ATK, and 210 DEF. A roster keyed by the
ordinary Hunter reference would lose that distinction.

Anemone's encounter row uses role 1 while the ordinary
catalogue describes a Defense Hunter. The encounter's
fifth skill flag is set, but its STAT row contains only
skills 1, 2 and 4. The regression now explicitly checks
that mismatch, the distinct Dino rows, and the other
enemy bindings. The win graph reaches the Episode-clear
command at EP_2205B node 17. Shared loss graphs have no
clear node. The later Episode graph test passed. S05
entry, effect execution and victory remain native gaps.

### Missing fifth skill is skipped by the passive loader

In the retained Episode decompilation, `ParseActor` inserts
definitions from the fixed actor's STAT skill array, and
`MakeStageInst` copies the descriptor's skill-level map
separately. In original Thumb, `MakeBackEndActor` requests
skill type 5 through `FindSkillInfo` at ELF 0x99dbdc.
It jumps over the entire fifth-slot effect construction at
0x99dbe4 when the returned reference is null. It also skips
a present definition if the rank requirement fails. Only
after those checks does it access the actor's skill-level
map. Anemone's enabled flag therefore cannot supply a
missing fifth passive definition on this path.

The evidence covers the type-5 loader. It does not
qualify CB1502 entry or the separate active-skill setup for
the second Dino. The Episode graph regression passed with
the original flags and actor rows retained.

### Second Dino's empty active enters default attack setup

The original Hunter constructor `MakeBackEndActor` looks up
type 1 at ELF 0x99cf12. A null result branches at
0x99cf1a to the guarded passive lookups, leaving the
authored active unregistered. The constructor then
loads the actor and calls `RegistDefaultSkill` at
0x99de68. The retained decompilation of this function
shows it building the ordinary dash action from
`CSRLevelData::GetDashRef` and the actor's attack speed.
The absence of a STAT skill vector therefore has a
defined initialization path for the second Dino. It
does not require borrowing the first Dino's active or
creating a dummy card reference.

The later Episode graph regression passed on the
original actor rows. Native CB1502 loading and execution
of the second Dino's ordinary attack remain unverified.

### Two Dinos native entry, Anemone cast, and loss verified

A disposable variant of the five-Hunter save marks E15 S02
through S04 read and clear solely to expose S05. The native
chapter list showed those prerequisite clears and Story 05
“Two Dinos” as next. The original dialogue opened, then
confirmation displayed the five owned selections at 42047
against the original 120000 lineup with both Dino portraits.
Combat loaded the cave and Anemone at 14000 HP.

A bounded sequence sent Begin and 82 battle-position taps.
The 643-frame recording shows live attacks and Anemone's
original Skill 1 cut-in. A later cut-in was also captured,
and the run ended in the shared loss dialogue. Both Dino
slots were visible. This run did not independently observe
the second Dino attacking or verify any victory.

S05 was recorded as read. Clear and reward lists, items,
decks and all eight peer game objects matched the disposable
baseline. The normal replica was restored and its save hash
matched before relaunch. The recovered checksum matched.
Instrumented local/e15-s05-* retains the confirmation,
video, cut-in and loss. The fixture and sequence receipt
are in the private E15 case directory.

### Anemone's first cast shows control effects and a concurrent defeat

The CB1502 recording at 292.7–291.4 s remaining shows
Anemone's cut-in, the “Force Switch,” “Stun,” and “REMOVE
Harmful Effect (4 sec)” callout, star animations on the two
allied reserves still visible, and Nene entering the front.
The preceding blue-capped front Hunter showed 594 HP.
The 854 damage number at resolution exceeds that displayed
HP. These frames therefore cannot isolate a successful
forced exchange from an ordinary successor entering after
a defeat.

Original STAT row 38 sends raw +1 to stat 20 in Skill 1.
The libnative_core reconstruction dispatches that stat to
`applyExchange`. The same active has a separate stat-15
row with raw +4 and 1000 ms duration. The video confirms
the reserve status animation, while exact stun timer and
recipient set require native state samples. Slot 2 separately
carries stat 19 with 3000 ms in this encounter. The 4-second
callout is display text and does not establish the fixed
actor's effect duration. The original rows remain intact.

Instrumented local/e15-s05-force-switch.png preserves the
ordered frame samples. The later Episode graph test passed.

### Anemone's switch command selects the first eligible alternative

DataDump's stat-20 trace and libnative_core's
`ExchangeApplication` agree on a positive raw magnitude,
a MonsterGroupID exclusion, and a scan of the target's own
actor group. It selects the first actor that passes
`CanRun` and has a different serial from the active target.
The reconstructed sender uses the selected serial as
`to_runner`, the target as `to_waiting`, and `force` equal
to 1 in event 14. Original `CSRGameNet::OnProcExchange`
references the same three literals at ELF 0x9ffc1e,
0x9ffc6a, and 0x9ffd0c. Its flag-1 route uses the forced
exchange branch instead of the manual exchange admission.

Because the first CB1502 sample loses the outgoing Hunter,
the visible arrival of Nene still cannot distinguish that
forced command from a death replacement. A qualifying
replay needs a clearly surviving outgoing Hunter and evidence
of the new front and old front on the bench after the cast.

### Forced exchange still requires both group memberships

Original `CSRGameActorGroup::ExchangeForced` searches for
the incoming serial in the reserve list at ELF
0x993712–0x993746 and the outgoing serial in the front
list at 0x99374c–0x993776. Either failed lookup exits
before list mutation. With both entries present, it
changes their list membership and counts, places the
incoming actor at the original front position, and starts
it running. It applies the outgoing actor's stat-30
cooldown effect using `GetExchangeCool`, then moves that
actor offscreen and idles it. The inspected group body
does not run the normal manual `CanExchange` or stun
checks. The producer's earlier `CanRun` candidate check
and the group recipient's membership checks still apply.

This matters when reading the Anemone clip: whether the
outgoing serial remained in the front list at event
handling time decides whether the forced group path can
act. The lethal hit and new runner frames do not expose
that ordering or the event result. A surviving outgoing
Hunter on the bench would distinguish the paths visually.
The Episode graph regression passed on the original data.

### Anemone's stun targets the opposing front and reserves

The original `FindSkillTargetActors` subtracts one from
the selector before the jump table at ELF 0x9d773a.
Selector 5 lands at 0x9d7b02. The branch compares the
candidate group's camp to the caster's at
0x9d7b44–0x9d7b54, skips matching camps, and constructs
a concatenated iterator from the opposing group's front
and reserve lists at 0x9d7b56–0x9d7b7e. It is broader
than the front-only selector used by Anemone's damage
and switch rows.

The retained `ApplySkill` decompilation builds the target
lists before applying the effects and calls `CanRunning`
on each recipient immediately before `AddBuf`. This
explains why the recording can show stun stars over
multiple reserves. It leaves the exact admitted actors,
counter values, and duration in this run unobserved.
The original graph regression passed on the unchanged
skill and actor data.

### Forced switch resolves after damage and stun

The original `CSRGameBase::ApplySkill` scans its effect
list for stat 20 at ELF 0x9d6fe2–0x9d6fec. The stores
at 0x9d6ffc–0x9d700e unlink matching nodes and append them
to a temporary list. At 0x9d7024–0x9d7038 the function
splices that list at the tail of the effects to apply.
Thus Anemone's original input order (damage, force switch,
stun) becomes damage, stun, then force switch in this
application path. Preserve the original input order.

The client snapshots target lists before applying that
queue. Immediately before dispatching each effect it
checks `CanRunning` at 0x9d7190. That getter compares
the recipient's current HP to zero at 0x98ac38–0x98ac4e.
If the 854 hit left the original target at zero HP, the
queued switch would skip that target instead of acquiring
the replacement runner. This supports ordinary defeat
replacement as an explanation for the recording. The clip
does not include the exact HP field or switch event, so
native forced-switch acceptance remains open.

### Offensive lineup prepared for a second S05 replay

The active compiled reference supplies Vincent with a
cost-3, −2000 source-ATK direct effect and Gullveig with
a cost-4, −2500 source-ATK direct effect. Their projected
base ATK values are 1032 and 1021. These inputs make them
candidates for deliberate active-skill use. They do not
predict final damage against Anemone or any other target.

A disposable copy of the sequential S05 save recruited
Vincent (010, rank 4) and Gullveig (039, rank 3) through
two compiled deterministic draws, debiting 60 free Manda.
Both received the existing lab-only 2900 EXP boost.
Compiled SetDeck accepted Nene, Vincent, the starter
Captain, Gullveig and Tyltyl as the ordinary lineup.
The cold restore returned the same lineup. Prior owned
Hunters remain available, and all account rows, eight
peer games, Episode progress, items and stage stars matched.
The fixture is `sequential-s05-offense.json` in the private
E15 case directory. Native Episode selection is independent
of this ordinary deck and remains to be performed.

The expanded material progression suite passed.
The recovered source checksum matched.

### Two Dinos accepts Vincent and Gullveig in the native party

Cold entry into S05 initially retained the earlier 42047
Episode lineup. Build Team listed all seven owned Hunters.
The picker removed Mowgli and Bright and accepted Vincent
and Gullveig. Confirmation settled at 44495 versus 120000
with the starter Captain first, then Vincent, Nene,
Gullveig and Tyltyl. This is the native order, distinct
from the ordinary deck persisted in the fixture.

The recorded control run delivered Begin and 95 attack
taps. After the starter's defeat Vincent visibly entered
and attacked. Gullveig appeared in reserve. Anemone
again used Skill 1, and the party reached the shared
loss dialogue. No player skill tap was sent. The clip
locates the new lineup's skill indicators for a targeted
cast replay, but it does not verify Vincent's or
Gullveig's active execution or an S05 victory.

All eight peer game objects and the test guest's items,
decks, recruited cards, and clear and reward lists
matched. The normal lab save matched before relaunch,
and the recovered source checksum matched.
Instrumented local/e15-offense-* retains the picker,
confirmation, 706-frame recording, and loss capture.

### Vincent's first observed active-skill window

Frame-by-frame review of the offensive-lineup recording
shows Vincent in front with the sword-and-3 skill bubble
while the player Rage counter reads 3. At 294.1 s on the
battle clock Vincent has 1105 HP and Anemone has 12623.
On the 720×1280 capture, Vincent's bubble is near
(195,325), separate from Nene's shield bubble near
(365,912). Sampled clip times 15.0, 15.2 and 15.4 s show
the front skill bubble before it disappears. At 293.7 s
the HUD shows Vincent at 935 HP and Anemone's cut-in
begins. The clip and input receipt use separate clocks.

The subsecond visible window and variation in individual
sampled pixels make a delayed fixed-point tap unreliable.
A qualifying replay must capture the current bubble and
dispatch while Vincent is still the front Hunter and the
cost is funded. The reviewed run sent combat-position
attacks only, so it establishes a visual opportunity and
no accepted Vincent skill. Instrumented
local/e15-vincent-funded.png and e15-vincent-window.png
preserve the source frames.

### Vincent's guarded cast did not register in the replay

The native confirmation retained the 44495 lineup. The
sequence sent 75 attacks, waited for the two-pixel skill
and Rage guard, then delivered one tap at (202,322) at
15.726 s on the sequence clock. The 835-frame video shows
Vincent's funded icon briefly, followed by Anemone's
cut-in. Player Rage remains 3 through that exchange,
with no Vincent cut-in or observable cost debit. The two
clocks were not synchronized. The sampled pixel match
does not identify the live native skill bounds or prove
that the tap preceded Anemone's activation gate.

Follow-up attacks continued until the shared loss dialogue.
The replay leaves Vincent's skill application open and
shows that a two-pixel match alone is insufficient for this
short moving target. All eight peer games and the test
guest's items, decks, clear and reward lists matched. The
normal replica save matched before relaunch, and the
recovered source checksum matched. Evidence is
Instrumented local/e15-vincent-cast* and the private
fixture's vincent-sequence.json.

### Lab timing for short skill windows

Macro results now include the monotonic start time used
to compute per-control offsets. The VP8 recorder's
`--timing` option preserves clip PTS, source PTS, and
host receipt time per frame. On this Linux setup the host
and bridge share the same time namespace. The host receipt
clock can therefore be compared with the bridge's control
send window. The Android source PTS uses a different
epoch on this backend, and receipt includes buffering.
These fields can bound the sequence of delivered input and
received footage. Exact native touch dispatch requires
additional evidence.

After confirming the lab was idle, restarted only the
bridge and verified the existing Android PID. A wait-only
macro and a short live recording yielded a valid macro
start timestamp and 53 frame timing rows. All 28 bridge
and macro tests passed. No game input or new Vincent
replay was part of this timing check.

### Timed Vincent replay bounds a missed visual guard

A second S05 attempt used the same lineup, 66 attack taps,
and a two-pixel guard for Vincent's sword bubble and the
Rage numeral. The guard expired without sending a skill tap.
The video independently shows Vincent in front at 1087 HP,
with the sword-and-3 bubble and 3 Rage at 294.1 s
remaining. The frame nearest clip PTS 14.8 s arrived
15.154 s after macro start, within the guard interval.
The last attack ended at 13.358 s and the guard sequence
terminated at 15.847 s. The timing excludes the guard
ending before the recorded opportunity reached the host.
It does not show when the PNG guard sampled each frame
or which pixel rejected it.

The native clip therefore points to visual sampling or
predicate sensitivity as a concrete lab limitation.
It does not test Vincent's skill application. Anemone
cast again and the party lost. No clear or reward was
recorded, all eight peer games matched, and the normal
lab and recovered saves passed checksum checks. The
790-frame recording, timing CSV and funded frame are
Instrumented local/e15-vincent2-*. The private
fixture retains vincent2-sequence.json.

### The Vincent guard matches footage faster than PNG polling

Replayed the exact two RGB predicates against decoded
720×1280 frames sampled at 30 fps. Both passed on nine
consecutive samples in the offensive baseline (clip
14.833–15.100 s) and on seven in the timed retry
(14.533–14.733 s). This shows the predicates can match
in both recordings. It does not establish pixel parity
between the VP8 decoder and native PNG readback.

The live VP8 bridge uses ADB screencap for PNG checks.
Ten idle Event-panel frame requests took 218–288 ms each
(median 250 ms), before the macro's additional 100 ms
poll delay. That sampling cadence can miss the recorded
window altogether. A continuous video-based check is
needed to prove reliable capture of the narrow cue.
The idle probe sent no game inputs. The recovered save
checksum matched.

### Existing continuous stream can sample the short cue

The running VP8 bridge's compatibility MJPEG stream supplied
75 full-resolution frames during an idle Event-panel probe.
The client decoded each image and sampled both guard pixels.
Inter-frame receipt and sampling gaps were 20.3 ms median,
40.3 ms p95, and 47.8 ms maximum, compared with the roughly
200 ms matched Vincent window. These are cadence measurements
on the idle scene, not source-to-host latency under combat.

An offline FFmpeg VP8-to-MJPEG conversion at the bridge's
quality setting preserved the exact guard match samples in
both archived clips (nine baseline samples and seven retry
samples at 30 fps). This qualifies the existing stream as a
candidate for a continuous guard without adding another
decoder to the lab. A combat replay still needs a fresh
stream subscription, timely acceptance, and visible cost or
effect confirmation. The probe sent no game input and the
recovered save checksum matched.

### Continuous visual guard available in the Linux lab

Scrcpy sequences can now set `check_source: "stream"`, with
the existing pixel predicates, on a tap or `wait_for`.
The sequence holds an MJPEG subscription from the start
and evaluates frames received after the guarded step begins.
It releases the subscription at termination. A guarded tap
requires a matched frame before its deadline. The sequence
still owns input and rechecks cancellation before sending.

The bridge, macro and video suites passed 30 tests. On the
running lab, a wait-only Event-panel check matched with zero
controls and the subscription count returned to zero. It
took 2.943 s cold, including encoder startup. This reinforces
starting the subscription before combat instead of opening it
inside Vincent's skill window. The Android PID stayed the
same across the bridge restart. A live combat cast remains
pending.

### Vincent's active fires with the continuous guard

The disposable S05 replay kept the 44495 lineup and opened
the MJPEG subscription at sequence start. After 66 combat
taps, the continuous guard matched the sword bubble and
Rage pixels. Its single skill tap was delivered at
14.826–14.862 s on the macro clock. A VP8 frame arrived
8.5 ms after the send window began, which aligns the
recording with the input without establishing native
dispatch time.

The recording shows Vincent's Skill 1 cut-in with the
player Rage counter dropping from 3 to 0. It then shows
Vincent continuing at the front and Anemone's displayed
HP decreasing before her own cut-in. Attacks were running
alongside the cast, so the net HP change is not an isolated
damage measurement. The party later lost. Gullveig's
active and S05 victory remain unverified.

The disposable clear and reward lists, items, decks and
all eight peer game records matched. The normal lab save
hash matched on restoration before relaunch, and the
recovered source checksum matched. Instrumented local
e15-stream-cast.ivf, its timing CSV and the two frame strips
retain the evidence. The private case has stream-sequence.json.

### Vincent's impact separates the skill hit from the following attack

A frame strip around the accepted Vincent cast shows Anemone
at 12394 HP before impact. The red 384 appears as her HP
changes to 12010. The following white 49 appears as it
changes again to 11961. Vincent remains at 1015 while a
zero damage number appears on his side. This isolates the
displayed 384 change from the later 49 in this replay. It
does not recover the underlying floating-point calculation.

The compiled 010 reference before this checkpoint contains
a direct HP effect and a 10000 ms enemy stat-16 effect in
slot 1, a positive 2000 ms self stat-16 effect in slot 2,
and a separate stat-5 effect in slot 4. The original 010
callout combines “Invincible DISABLED(10 sec)” and
“Invincible.” The displayed zero and callout are consistent
with self-invincibility. Recipient counter values and actual
status lifetimes were not sampled. The source frame strip is
Instrumented local/e15-vincent-impact-detail.png.

### Vincent's disable effect subtracts from a signed counter

The retained stat-16 application selects the sign from
the applied value and the magnitude from the raw integer.
Original `AddBuffInvincible` at ELF 0x98b634–0x98b642
adds the signed delta directly to buff state +0x9c.
`IsInvincible` at 0x98abc4 reports true only when that
counter is positive. `Damage` at 0x98aa72–0x98aa8a checks
the same positive threshold before suppressing positive
incoming damage. This agrees with the libnative_core
counter and damage reconstruction.

Vincent's enemy stat-16 row supplies −3 and the self
follow-up supplies +1 for different recipients. The
negative row is an additive disable, so it can offset
other positive contributions while active. It does not
establish that the direct hit removes every invincibility
source, or that Anemone had protection when Vincent hit
her. The observed zero on Vincent's side is consistent
with the positive branch. Counter values and lifetimes
remain unmeasured in this replay.

### Anemone's forced switch confirmed against a surviving Vincent

Reviewing the later continuous-guard recording through
Anemone's response closes the ambiguity in the first S05
attempt. After Vincent's active, Anemone casts at 293.7 s
remaining. The native HUD displays Force Switch and a zero
damage number over Vincent. He leaves the front with 1015 HP
and reappears in the airship with 1015 HP. Nene enters and
continues fighting while Vincent remains visible in reserve.
The replay sequence contains no manual drag. The surviving
outgoing Hunter and new runner distinguish this change from
the defeat replacement in the earlier footage.

Stun stars appear on Vincent and the other visible player
reserves during the swap. Later bench footage shows Vincent's
HP increasing while he remains alive in reserve. The exact
status counters and event payload were not sampled. The
recording also shows Gullveig alive in reserve, but the
player gauge remains below Gullveig's cost of 4 throughout
the reviewed late segment. Her activation is still open.

Evidence is Instrumented local/e15-anemone-survivor-switch.png
and e15-gullveig-bench-window.png, both extracted from the
recorded e15-stream-cast.ivf. This checkpoint used archived
frames and did not change either save.

### Gullveig's cost-four cue appears in the no-cast control

The earlier offensive lineup conserved Rage. Near clip PTS
22.35 s (289.0 s left in battle), Nene is in front at 695 HP
and Anemone is at 13348. Gullveig is alive on the bench at
1821 HP with Tyltyl at 1767 to the right. The Rage display
has just reached 4 and Gullveig's left reserve bubble is
fading in near (500,970) in the 720×1280 capture. Tyltyl's
heart is higher and farther right. This gives the continuous
guard a distinct target and a visible maturity check. The
recording ends around that transition, so it does not yield
a stable opaque sample or the full window duration.

The compiled C039 active costs 4 and carries the
source-ATK direct effect and a short enemy stat-16
disable. Its type-2 effect is a separate stat-21 row
with 2500 ms duration. The owned test Hunter is rank 3;
a replay must keep any claims about rank-4 and rank-5
effects separate. This is a cue calibration from
Instrumented local/e15-gullveig-funded-full.png and
e15-gullveig-funded-window.png. No cast or gameplay
change was made while extracting these frames.

### Gullveig's bench active verified in Two Dinos

The 44495 disposable lineup conserved Rage through 138
attack taps. The stream guard matched the left reserve
bubble, hair and Rage check. One tap at (500,972) was
delivered at 22.244 s on the macro clock. The 1000-frame
clip shows Gullveig's native Skill 1 cut-in, player Rage
dropping from 4 to 0, and Nene continuing as front Hunter.
Anemone's HP fell and the “Penetrate Invincible” and
“Attack DISABLED” callouts appeared. The cast and cost
are verified. Concurrent attacks and the lack of sampled
recipient counters limit damage and status attribution.

The first startup for this replay hit a native null
dereference on Thread-9 before navigation. One ordinary
relaunch recovered. The battle ended in the shared loss
dialogue. Clear and reward lists, items, decks and all
eight peer games matched. The normal replica save hash
matched before relaunch, and the recovered source
checksum matched. Instrumented local/e15-gull-cast*
and the private sequence and crash logs retain evidence.

### Gullveig's displayed hit and the attack-admission counter

The impact strip isolates an Anemone HP transition from
11165 to 10749 as the red 416 appears. The later 37s are
visible alongside separate decrements. This pins the
displayed change in this replay without inferring the
underlying floating-point result or attributing every
subsequent hit to Gullveig.

Original ELF `AddBuffHoldAttack` at 0x98b55e adds the
signed delta to actor buff state +0x98. `IsHoldAttack`
at 0x98b17a checks whether it is positive. Both the
manual dash gate at 0x97655e and the automatic dash gate
at 0x9765a4 call that predicate and reject the attack
when it is true. This gives Gullveig's stat-21 follow-up
a concrete native meaning. The observed “SPEED DOWN”
presentation and “Attack DISABLED” callout do not measure
the counter, its expiration, or all skill admission paths.

Instrumented local/e15-gull-impact-detail.png retains
the ordered samples. The expanded material skills
regression passed with the adopted source data intact.

### Cold-start crash characterized before Episode navigation

The Android DropBox entry retained the full system
tombstone for the first Gullveig replay startup. It
identifies the instrumented app, Thread-9, x86 execution,
and a null memory read in an anonymous executable region.
The bytes at the reported instruction decode as
`movsd xmm7, qword ptr [edi]`, with EDI zero. Other
retained Thread-9 crashes in this lab also report nearby
offsets in the same anonymous region. These are translated
addresses and cannot be used as original ARM ELF offsets.

The crash occurred at 05:28:16.389 UTC. No Episode route
appears around it in the disposable replica log. The
ordinary retry's reference requests begin at 05:28:18.934
UTC, before the successful S05 navigation. This locates
the failure before gameplay navigation. It does not
identify the guest ARM caller or establish an audio,
graphics, translation, or data root cause. The private
case retains gull-system-tombstone.txt. The recovered save
checksum matched after this read-only check.

### Episode 16 Story 06 preserves its fixed Tyltyl variant

Added focused checks for the byte-verified CB1602 descriptor
and its fixed Tyltyl STAT row. Four allied slots are dynamic
and slot five is fixed Genovia. The opposing lineup uses the
previous CB1601 Hermes row, then distinct Dino, Selene,
Geranium and Tyltyl rows. The win dialogue EP_2306B clears
the story at node 24.

Fixed Tyltyl's direct heal uses raw 160, the type-2 effect
uses stat 6 at raw 30 for 4500 ms, and type 4 contains
stat 19 for 4000 ms and a raw 24 direct heal. These differ
from the adopted ordinary Tyltyl row. The descriptor's
fifth flag is set although this fixed row has no type-5
definition. The regression preserves both facts, and the
original Episode graph test passed. Native S06 entry and
execution remain unverified.

### Sequential Episode 16 Story 06 fixture prepared

The private E15 case now holds `sequential-e16-s06.json`
derived from the offensive replay fixture. Only the
isolated guest's Episode progress changed. E15 and all
its stories are seeded read and clear. Within E16 only
S01–S05 are seeded, leaving S06 as the next story and
withholding the E16 parent clear and all later flags.
Neither chapter reward is seeded. These prerequisites
are authored lab inputs rather than recorded battle wins.
If the lab automatically requests the earlier E15 reward
during navigation, it must be accounted for separately
from the S06 result.

The compiled Episode normalizer and GetLog projection
accepted the fixture and emitted exactly the five E16
read/clear pairs. All other fixture fields, including
roster, items, accounts and eight peer games, matched.
The Episode progress regression passed and the recovered
checksum matched. The fixture has not been loaded into
the Android lab yet.

### Reason to Fight loads fixed Genovia and the original opponents

On the disposable sequential fixture, Episode 16 opened
as NEW and Story 06 “Reason to Fight” followed the five
seeded prerequisite clears. The native confirmation showed
four owned Hunters and the fixed Genovia in slot five.
The lineup displayed 68543 against 130000, with Hermes,
Dino, Selene, Geranium and Tyltyl in the original order.

Begin loaded the original lava cave and Hermes at the
front. Genovia appeared on the allied bench. The 937-frame
recording shows Hermes's Skill 1 cut-in and the battle
continued through 150 requested attack taps. It ended in
shared loss. The recording establishes fixed Genovia's
presence and Hermes's cast, while Genovia's and the
opposing Tyltyl's active execution remain unverified.

Only the S06 read flag was confirmed for the new story.
The fixture's pre-existing reward markers, inventory,
decks and owned cards matched after the run. All eight
peer games matched. The normal lab and recovered saves
passed checksum verification. Instrumented local/e16-s06-*
contains the list, confirmation, recording and loss.

Review of the recording shows the shared Rage counter at 3 and a
cost-3 attack icon above Genovia in the rightmost bench position.
The icon is visible before and after Hermes's cut-in. This gives a
visible cue for a future controlled cast. No Genovia input or effect
was confirmed in this recording.

A six-pixel candidate guard for the tap at (640, 965) combines the
attack bubble, Genovia's green HP bar and a lit Rage glyph. At 20 Hz
it matched 15 of 574 sampled VP8 frames, in two windows at clip times
14.35–15.55 s and 18.20–18.85 s. The first match aligns to 15.11 s
after Begin on the macro clock using the recording's host-receipt
timestamps. The later bubble moves vertically as the bench layout
changes, so a replay should arm the guard for the first window.
The candidate is saved in Server `local/e15-s02-T4Fxc9/e16-genovia-guard-candidate.json`.
Live stream RGB tolerance and native input delivery still need checking.

The live replay reached S06 through Airport → Missions on the isolated
guest. After Begin and 82 delivered attack taps, the guard stopped the
sequence at step 4 without sending the bench tap. The 1029-frame VP8
recording shows why the fixed-coordinate guard is fragile. In the funded
frame at clip 15.35 s the bubble is centered near (629, 949), and the HP
bar is near y=1021, versus the candidate's HP sample at y=1049. A fresh
frontline capture was already past the ally's defeat when the later
manual tap was sent. The encounter ended in shared loss with Genovia's
cast still unverified. A replay needs either multiple calibrated guards
for the moving bubble or a visual matcher that tracks its position.

Only the read list changed within Episode progress, adding `E16` and
`E16_S06`. The guest's
tutorial and resource-clock fields also differed. All eight peer games
matched and no active battle remained. The normal lab save was restored
byte-for-byte before launching the app, and the recovered save checksum
matched. Instrumented `local/e16-genovia-live-*` contains the recording
and sequence result.

Both recordings now have a shared three-pixel guard for a tap at
(637, 960). It samples two points inside the area covered by the
attack icon in both recordings and one point on the lit Rage glyph.
It drops the HP-bar pixel, which moved with the bench layout. In the
tested clip interval from 14.00 to 17.40 s at 20 Hz, all eight matches
in the first recording and all three in the live replay fell within
the visible funded window. Re-encoding both recordings as MJPEG at the
bridge's quality setting reproduced the same matches. The running
bridge accepted the step schema and passed its 12 macro tests.

The guard and offline checks are retained as Instrumented
`local/e16-genovia-shared-guard.json`, `local/e16-derive-shared-guard.py`
and `local/e16-validate-shared-guard.py`. This calibration uses the two
recordings. A live guarded tap and the cast still need confirmation.

The next live replay tested that three-pixel guard against a third
run. Begin and 82 attack taps were sent. The guard cancelled at step 4
and withheld the skill tap. The 1130-frame VP8 recording shows the
cost-3 icon near (631, 951) at clip 14.2 s with 3 Rage available.
Sampling the armed interval at 30 Hz also produced zero matches in
the decoded VP8 footage, so the miss is reproducible independently
of the live MJPEG stream. The funded icon shifts within the small
bench region and the sword crosses the selected pixels. This third
recording is a separate validation case for a matcher that searches
that region for the sword and cost glyph together. Evidence is in
Instrumented `local/e16-shared-*`.

The run ended in shared loss. Episode progress added the two read IDs
`E16` and `E16_S06`. All eight peer games matched, and the post-run
save had no active battle. The normal replica was restored byte for
byte before relaunch, and the recovered save checksum matched.

An offline region matcher now searches the rightmost bench slot for
the sword and cost glyph together. It uses a stencil derived from the
second recording and returns the detected screen coordinates. At
20 Hz it found 4, 12 and 3 matches in the three recordings from clip
13.00 to 17.40 s, respectively, with zero earlier matches. The third
recording first matched at 14.05 s near (645, 962), where the prior
fixed-pixel guard missed. Instrumented `local/e16_genovia_region.py`
reproduces the results. The clip times are relative to each recorder.

The read-only observer in `local/e16-genovia-observe.py` connected to
the running bridge's MJPEG feed and processed 259 idle-scene frames in
8.01 s with zero matches. JPEG decode, crop and search took 7.96 ms
median and 21.30 ms maximum after host receipt. Early rejection made
the search faster and reproduced all 19 matches across the three
archived recordings. The observer's timing covers processing after
receipt. Combat-frame delivery latency, guarded input timing and the
cast were then tested in a live combat run.

The live matcher found the fixed Genovia icon at (631, 983), 14.997 s
after sequence submission. It sent one tap 10.4 ms after host frame
receipt, following completion of the attack sequence. The recording
shows Genovia's Skill 1 cut-in, her move from the bench to the front,
and shared Rage dropping from 3 to 0. Hermes displayed 2453 HP during
the cut-in and 1825 during the following exchange, with a visible 559
and overlapping smaller damage numbers. The cast and cost are native
verified. The observed HP change includes concurrent attacks and does
not establish the isolated skill formula. Evidence is in Instrumented
`local/e16-region-combat.ivf` and `local/e16-region-tap.jsonl`.

The run ended in shared loss. Only `E16` and `E16_S06` read IDs were
added to Episode progress, and all eight peer games matched. The normal
lab save was restored byte for byte before relaunch, and the recovered
save checksum matched.

The fixed encounter uses STAT index 41 (`CB1602_C056`). Its source
lists 3400 HP, a Rage cost of 3, and a 5000 ms cooldown. The ordinary
Hunter projection uses index 135 (`CB0802_056_1`), which shares the
cost and cooldown. The fixed type-4 graph applies a stat-10 effect
at raw −100 for 100 ms before the raw −1800 HP effect. The projected
type-4 graph has a single raw −1500 HP effect. These are source values.
The owned Hunter's cast needs its own native check.

### Owned Genovia fixture for Two Dinos

A disposable copy of the S05 offensive lineup now has one ordinary
Genovia (`056`, instance 1000008). A compiled deterministic paid draw
created her at rank 4 and debited 30 free Manda. The lab fixture gives
her 2900 EXP, and compiled SetDeck put her in slot five of the ordinary
lineup. Cold restore accepted the deck without rewriting the save.
All eight peer games, all account rows, prior owned cards and Episode
progress matched. The guest's AP and BP clock anchors also advanced.

The private fixture is `local/e15-s02-T4Fxc9/sequential-s05-owned-genovia.json`.
The expanded progression suite passed, including the encrypted paid
Genovia draw and restart checks. The recovered save checksum matched.
The native Build Team screen loaded rank-4 Genovia at 477 strength.
It displayed four selected Hunters and showed “The team is full”
when tapping her with all four visible slots occupied. Removing the
fourth Hunter let Genovia take that slot. The client showed 30834
team strength and saved the type-1 deck as
`[1000003, 1000006, 1000001, 1000008, 0]`. The initial saved fifth
slot is accepted by Server, while this native screen exposed four
slots on this test guest. Evidence is in Instrumented
`local/e15-owned-genovia-{roster,fourth}.png`.

All eight peer games matched. The normal lab save was restored byte
for byte before relaunch and the recovered checksum matched. Two
Dinos uses its own party picker. Its admission and the ordinary
Genovia cast remain open.

The four-slot result follows the original `CSRPlayData::ParseDeckSetting`
case check. Both response branches read the fifth instance field only
when `(type | 1) == 5`, which selects deck cases 4 and 5. The retained
DataDump decompilation and libnative_core `PlayDeckSettingParser.cpp`
agree. A fifth populated field on case 1 can survive Server storage
and be visible through User Details, while this parser consumes only
the first four. The Episode picker builds its party from encounter
descriptors and can expose five dynamic slots. The compiled Deck and
User Details state regressions passed with the existing wire and storage
contracts.

### Genovia damage trace inputs

Both Genovia type-1 active rows use an instantaneous negative HP
effect with source ATK as the reference. The parser normalizes the
fixed row's raw −1800 to −18 and the owned projection's raw −1500
to −15. The recovered `ActorBuffInfo::ApplyBuff` first divides the
truncated live reference ATK by truncated destination DEF using
signed integer division, then multiplies by the coefficient and
application count. The negative direct-HP branch subsequently
applies attribute and block adjustments and a minimum-damage clamp.

The fixed Genovia and Hermes source rows list 1800 ATK and 1100 DEF.
These table values are distinct from the combat getters. The original
getters multiply their constructed base fields by a buff factor clamped
to 0.4–3.0, with a final minimum of 1 for ATK. Fixed actor construction
can also apply separate ATK and DEF multipliers, as documented in
DataDump `findings/hunters/fixed-actor-skill-scalar-contract.md`.

A 20 Hz crop of the archived cast resolves Hermes's first visible HP
step after the cut-in. It falls from 2453 to 1894, exactly 559, as the
559 callout first appears. Subsequent samples show 1860 and then 1825
with separate smaller callouts. This isolates the first displayed HP
transition from those later hits. It does not expose the internal
effect event or establish the general skill formula. The crop is in
Instrumented `local/e16-region-impact-timeline.png`.

A formula attribution needs the live
ATK and DEF getter outputs, selected effect slot and count, and
attribute/block values at application. Genovia's fixed type-4 stat-10
row is a temporary block-damage modifier. It supplies a separate
mechanism to track if that follow-up activates. The ordinary owned
projection uses its own actor stats and lacks that type-4 modifier.
The compiled expanded-material skill regression passed with both
the adopted raw graph and its rank gates intact.

The original fixed-actor loader supplies a further reason to keep the
table values separate from live getter output. `CB1602` binds Genovia
and Hermes to fixed Hunter descriptors, each with thumb level 30,
rank 5, and hyper 2. The recovered fixed-data `CSRCardAnalyzer::Load`
overload sets rank from the explicit CardInfo's last STAT vector entry.
Both selected rows carry rank 5. Hunter construction writes the
analyzer's calculated attack into the default actor state before
applying ACTOR_INFO multipliers. The native attack-scale helper uses
`8 + 2 * rank`, which is 18 at rank 5. Applying that helper directly
to the raw JSON ATK would skip the analyzer and other construction
inputs. The replay still lacks live getter inputs for the 559 event.
The original graph regression passed against the selected 280 packages.

The organization repository search returned the Server, Instrumented,
DataDump and Maintenance checkouts. Maintenance contains the notice
site and its backing functions. The combat evidence for this checkpoint
comes from the local libnative_core checkout and DataDump's original
fixed-actor rank and scalar exports.

The graph regression now pins fixed Genovia's CB1602 descriptor,
STAT row 41, cost and ordered follow-up. The compiled ordinary-skill
regression separately pins donor row 135 and its single −1500 HP
follow-up, so the fixed block-damage modifier cannot silently carry
over to the owned projection. The later-Episode graph test and the
expanded-material skill suite, including encrypted HTTP, passed.

### Owned Genovia in an ordinary Glacier expedition

The native preparation screen for `n_02_10` showed owned rank-4
Genovia in slot four at 477 strength. The accepted `/mission/Start`
receipt listed instance 1000008 as the fourth of four ordered IDs.
The client drew her on the right bench with 1300 HP and showed her
again in the three-star Victory lineup. This verifies ordinary
campaign actor loading and mission settlement. The local one-enemy
fixture ended before Genovia acquired a funded skill window.

Three pending Glacier area claims credited 600 Rupees before the
mission. The Victory screen showed zero mission Rupees and one item.
The guest had no active battle at the end and all eight peer games
matched. The normal lab save was restored byte for byte and the
recovered checksum matched. Captures are retained in Instrumented
`local/owned-genovia-expedition-{confirm,bench,win}.png`.

The campaign stage scan found that ordinary stage IDs share the local
compatibility encounter construction. Picking another published ID
alone offers no source-backed route to a longer fight. The scan did
expose a mission roster mismatch. When Start lacks explicit Hunter
IDs, the Server fallback now reads only the first four case-1 positions
before removing empty slots. A populated fifth field can remain in a
saved deck and the lobby response without becoming a battle participant
or receiving mission EXP through the fallback. The regression covers
a sparse saved deck, cold reload and explicit native roster precedence.
Build, Deck, Mission Start, Hunter EXP and User Details checks passed.

### Glacier campaign lineup provenance

A bounded JET payload scan covered `LEVELING`, `VD_MISSION`,
`MAP_ZONE_1`, `LOCAL_MAP`, `M001`, `EPISODE` and `R_EPISODE`.
It checked chunk bounds, part order and decoded sizes before searching
the assembled records. The `n_02_10` hit in `LEVELING/ADJUST` is an
analytics event key. The inspected payloads had no `wave_list`,
`next_spawn_ms` or `show_thumbnail` literals. The Episode control
found `CB1602` in the expected `R_EPISODE` season, STAT and encounter
records. This scan covers that resource selection and those encodings.

DataDump's campaign enumeration supplies the stage ID and order.
Its native stage-monster export identifies the separately fetched
stage link and monster reference contract. The lab currently fills
that link with one local `M001` wave. Original `n_02_10` enemy IDs,
wave counts and timings remain open. Two Dinos already has its
original longer lineup and a dynamic picker for testing owned Genovia.

### Owned Genovia casts in Two Dinos

The native Episode picker replaced Tyltyl with the owned rank-4
Genovia in slot five. Confirmation showed 39420 versus 120000.
After 74 requested attacks, the live region matcher found Genovia's
bench icon at (638, 945) and the bridge accepted one tap 14.6 ms after
host frame receipt. The recording shows her Skill 1 cut-in, move to
the front line, and shared Rage dropping from 3 to 0. The impact
sequence displays Block Beneficial Effect, Damage Reduction and
overlapping damage numbers. These observations verify execution of
the ordinary owned active in a dynamic Episode slot. Individual
status attribution and the damage formula still need event-level
evidence. Instrumented `local/e15-genovia-dinos*` retains the video,
confirmation, tap receipt and loss.

The run ended in shared loss. Only `E15` and `E15_S05` were added
within Episode progress. All eight peer games matched. The normal lab
save was restored byte for byte, and the recovered checksum matched.

In the 20 Hz impact crop, Anemone holds at 12248 HP before the
first visible transition to 12111, a drop of 137. Later samples
show 12104, 12097 and 12087. The impact animation overlaps other
callouts, and the recording does not independently establish a
single 137-point effect event. At the first transition the full
frame displays Block Beneficial Effect (4 sec) and Damage Reduction
alongside Extra Damage and Replace Disabled. The first two labels
align with the owned donor's type-2 stat-18 and stat-10 effects,
both authored at 4000 ms. The recovered client dispatch maps stat
18 to beneficial-effect cleanup and immunity, and stat 10 to the
block-damage modifier. The recording does not identify each label's
recipient, source instance or removal count. Instrumented
`local/e15-genovia-dinos-impact-{timeline,status}.png` retains the
frame evidence. The compiled material-skill graph regression passed.

### Very Little shares its outcome dialogue across battle results

Episode 16 Story 07 opens CB1603 from `EP_2307A`. The descriptor
supplies fixed actors `CB1601_C009` and `CB1602_C056` with an initial
HP ratio of 0.4, against fixed Vincent `CB1603_C010`. There are no
dynamic slots. Vincent's active costs 3 Rage with a 5000 ms cooldown
and carries a raw −2600 HP effect and a stat-16 effect. The graph
regression pins the descriptor, party and initial HP ratios.

Victory and both defeat fields all select `EP_2307B`. Its node 24
contains `episode_clear`. A defeat followed by a full outcome dialogue
is therefore a separate native story-clear case to verify. A test
should record the battle result and clear request independently. The
offline graph test passed. No native S07 result or clear was exercised.

The isolated `local/e15-s02-T4Fxc9/sequential-e16-s07.json` fixture
adds only the S06 read and clear to the sequential S06 baseline.
The compiled log projection returned the six expected E16 read/clear
pairs, with S07 still unread and uncleared and no E16 parent clear or
E15/E16 reward marker. All other fixture fields matched, including
the eight peer games. The source-mode Episode Progress and Episode
Complete suites passed. The recovered save checksum matched. The
seeded S06 clear is a lab prerequisite, and the fixture has not yet
been loaded for a native S07 attempt.

### Very Little records a story clear after native defeat

The isolated replay opened CB1603 with the two fixed allies and
Vincent. After Begin, no combat taps were sent. Both allies fell
while Vincent remained on the field with HP, then the client
entered the shared `EP_2307B` dialogue. The save at dialogue entry
contained the S07 read flag and no S07 clear. Advancing the dialogue
returned to the chapter map at marker 08. The save then contained
exactly one new clear, `E16_S07`. No parent clear, reward marker or
active battle remained. All eight peer games matched.

The 1803-frame recording and before/after captures are in Instrumented
`local/e16-s07-*`. The normal lab save was restored byte for byte and
the recovered checksum matched.

### Unknown Strength requires the victory path

Story 08 enters CB1604, a fixed one-on-one fight against the same
Vincent used in S07. Its allied C009 uses STAT row 60, Fire, with
an initial HP ratio of 0.3. S07 uses STAT row 59, Lightning, with the
same art and Hunter reference. The original descriptor and both
actor bindings are pinned by the graph regression. Victory selects
`EP_2308B`, whose node 24 clears the story. Defeat selects the shared
loss scripts, which contain no clear instruction.

The disposable `local/e15-s02-T4Fxc9/sequential-e16-s08.json` fixture
copies the Episode progress observed after the native S07 run onto
the clean S07 baseline. The compiled log projection verifies that
S08 and S09 are unread and uncleared and that the E16 parent clear
and reward marker are absent. Earlier prerequisites include the
authored S06 clear. The original graph regression passed. Native
S08 entry, fight outcome and story clear still need verification.

The native replay reached the fixed one-on-one confirmation at 31244
versus 54000 and loaded the Fire ally and Vincent. The first readable
HP frame showed 1640 and 4000. The opening also shows a green 440
callout, so the earliest readable value does not independently measure
the configured 0.3 starting ratio. The ally reached 3 Rage and displayed
a shield-shaped skill icon. The sword matcher missed it and withheld
the tap. A shield stencil from clip 11.7 s matched 210 sampled frames
offline, with the first at (194, 336). It has yet to send a live input.

The battle ended in the shared loss dialogue. Only `E16_S08` was
added to the read list, with no new clear or reward. All eight peer
games matched. The lab save was restored byte for byte, and the
recovered checksum matched. Instrumented `local/e16-s08-*` retains
the 1365-frame recording, shield capture and loss evidence.

The private `local/e16-s08-front-tap.py` replay now uses the shield
stencil. Its `--verify` mode reproduced 210 matches in the S08
recording at 20 Hz, from 11.70 through 28.55 s. The same matcher
returned zero matches between 11 and 24 s in each of three other
Episode recordings. This verifies the bounded window used for the
next replay. The separate live mode requires S08 confirmation and
the isolated guest, waits for the attack sequence to complete, and
allows one tap from a recent matching frame. Live cast and victory
remain unverified.

### Unknown Strength victory and the Episode 16 finale

The shield matcher found the funded Fire ally icon at (193, 336).
The bridge accepted a single tap about 10 ms after host frame receipt.
The 1371-frame recording shows the ally's Skill 1 cut-in and Rage
dropping from 3 to 0. After the tap, an additional 150 attack inputs
were delivered. The client reached the original `EP_2308B` victory
dialogue and returned to marker 09 after the dialogue advanced.

Completing Worst Scenario added `E16_S09` and the `E16` parent clear
alongside the new `E16_S08` clear. The native client requested
`/episode/Reward`, and the save contained no new reward marker or item.
The dialogue macro had extra taps and reopened S09 after completion.
The snapshot still showed exactly the intended new clear IDs, no active
battle, and all eight peer games matching. The earlier S06 prerequisite
was authored in the isolated fixture. The normal lab save was restored
byte for byte and the recovered checksum matched. Evidence is retained
in Instrumented `local/e16-s08-shield-*`, `local/e16-s08-clear.png`
and `local/e16-s09-native-dialog.json`.

### Episode 17 handoff from the observed Episode 16 clear

The isolated `local/e15-s02-T4Fxc9/sequential-e17-entry.json` carries
forward the native S08, S09 and E16 clear flags on the clean fixture.
The compiled log projection shows no E17 progress and no E16 or E17
reward marker. Earlier prerequisites still include the authored S06
clear. All eight peer games match the native run's snapshot.

The original graph clears Dangerous Warmth and The Very Person in
dialogue at node 24. Original Sin is the first fight, CB1701, with
four dynamic slots and one fixed Lightning `CB1601_C009` against
`CB1701_C510`. All three battle outcomes select `EP_2403B`, which
contains its own story-clear instruction at node 24. The graph test
pins those opening routes and passed. Native Episode 17 entry and
outcome remain unverified.

The isolated Android run showed Episode 16 marked CLEAR, Episode 17
marked NEW and Episode 18 still locked. Dangerous Warmth and The Very
Person cleared through dialogue, opening Original Sin. CB1701 loaded
four owned Hunters and the fixed Lightning ally against the C510
Vincent variant, with confirmation strength 63395 versus 150000.
The 3123-frame recording shows the opponent's cut-in and the allied
lineup falling. No combat input followed Begin. Completing the shared
outcome dialogue marked S03 clear and advanced the map to Story 04.

The save added the three story clears and their read flags plus the
E17 read flag. Inventory, reward markers and all eight peer games
matched. No active battle remained. The normal lab save was restored
byte for byte and the recovered checksum matched. Evidence is in
Instrumented `local/e17-unlocked.png` and `local/e17-s0[123]-*`.

### Unavoidable Fate preserves the awakened encounter variants

S04 enters CB1702 with four dynamic allies and fixed Fire C509 against
fixed Ice C510. Their ordinary reference IDs are `009` and `010`.
The C510 opponent uses STAT index 25. Its type-5 Rage row has raw
−0.1 versus −0.4 on S03's index 24, despite matching base HP, ATK and
DEF. Victory selects `EP_2404B`, whose node 24 clears S04. Defeat
selects `EP_0000A` or `EP_0000B`. The graph regression pins the actor
bindings, Rage coefficients and outcome routes.

The isolated `local/e15-s02-T4Fxc9/sequential-e17-s04.json` carries
the three observed native E17 story clears onto the clean fixture.
The compiled log projection confirms S04 is unread and uncleared.
All eight peer games and reward markers match. The graph test passed,
and the recovered checksum matched. The fixture awaits native S04 entry.

The native S04 replay reached confirmation at 72191 versus 150000
and loaded both fixed variants. The recording shows C510's Skill 1
cut-in and an ice animation, then C509 entering the front line after
the other allies fell. The bench shield matcher did not send a tap.
The later footage shows a funded frontline icon before C509 fell,
giving a separate window for a frontline replay. The battle reached
shared loss and added only the S04 read flag. No item, clear, reward
or active battle changed. All eight peer games matched, the normal
lab save was restored byte for byte, and the recovered checksum
matched. Instrumented `local/e17-s04-*` retains the 3087-frame run.

Reusing the separately captured S08 shield stencil in the front-line
region found 44 matches in the S04 recording at 20 Hz. The first
appears at clip 28.80 s at (194, 331), about 28.63 s after sequence
submission by host receipt. The last is at clip 44.00 s. The first
cluster already shows Fire C509 on the front line, an empty bench
and 3 Rage. `local/e17-s04-front-tap.py --verify` reproduces the
scan. Its live mode looks only in the front-line region from 25 to
47 s after submission and permits one recent-frame tap after the
attack sequence completes. Matching the icon and time window is
not an independent actor identity check. The live cast remains open.

The live frontline replay exposed that ambiguity. At 25.00 s after
submission the matcher found a shield at (194, 333). The tap spent
3 Rage and triggered Nene's Frontline Strike. The recording still
shows C509 on the bench. The attempt verifies that an elapsed-time
gate and a shield glyph alone cannot distinguish these two actors.
A C509-specific replay needs evidence of the empty bench or an
independent check of the actor on the front line before sending input.

The attempt ended in shared loss and added only `E17_S04` to the
read list. Inventory and all eight peer games matched. The normal
lab save was restored byte for byte, and the recovered checksum
matched. Instrumented `local/e17-s04-front-*` retains the control
receipt and the cut-in evidence.

The replay now requires both the frontline shield and a matching
empty bench in the same received frame. The bench check samples
225 pixels across all three reserve positions and allows a mean
grayscale difference of 5 from the empty reference. Offline, it
retained all 44 shield matches in the first recording. The bench
frame near the Nene tap had a difference of 28.86 and fails the new
check. The exact live JPEG match was not reproduced from the archived
VP8 stream. This is an offline check with the confirmed lineup and
camera. Live C509 cast and victory are pending.

The live empty-bench replay sent its tap at (193, 334) 28.56 s after
submission. The 3050-frame recording shows the sole remaining ally
C509's Skill 1 cut-in, Fire follow-up animation and Rage dropping
from 3 to 0. This verifies the fixed awakened ally's cast. Vincent
still had 2745 HP after C509 fell, and the battle took the shared loss
route. The clip contains overlapping effects, so separate damage and
status attribution remains open.

The run recorded only the S04 read flag. Inventory, clears, rewards
and all eight peer games matched. The normal lab save was restored
byte for byte, and the recovered checksum matched. Instrumented
`local/e17-s04-empty-*` retains the clip, tap and cast timeline.

C509 also has a funded bench window before the final ally falls.
The original run shows the rightmost shield at 3 Rage while Nene
and the other reserves are still present. The reused shield stencil
found this earlier window in all three recordings. First detections
were at clip 13.25–14.05 s and aligned to 13.33–13.87 s after sequence
submission. The previous 74-attack sequence still owned input during
those first detections. `local/e17-s04-bench-tap.py --verify` confirms
34, 10 and 32 matches respectively across the recordings. Its live
mode now ends the attack sequence after 61 taps and looks only in the
rightmost bench region. Native early-cast timing and any change to the
battle result remain open.

The earlier native replay tapped the rightmost bench icon at (640,
946), 13.76 s after submission. C509 entered the front line and
performed Skill 1, spending 3 Rage with three reserves still alive.
The 3080-frame recording shows the Fire follow-up and later allied
defeat. Vincent displayed 3081 HP as the last ally fell, compared
with 2745 in the last-ally cast run. Those are separate runs with
different attack timing and combat events. Both took shared loss.

The save added only the S04 read flag. Inventory, clears, rewards
and all eight peer games matched. The normal lab save was restored
byte for byte, and the recovered checksum matched. Evidence is in
Instrumented `local/e17-s04-early-*`. The graph regression passed.

The 150-tap follow-up began immediately after the C509 skill tap.
Aligning each delivery timestamp to the nearest VP8 host-receipt
timestamp places the burst at clip 13.72–25.42 s. Of those taps,
103 align to 15.00–23.75 s, spanning C509's cut-in and scripted Fire
animation. The ordinary cave view returns around 23.75 s, with
16 taps aligning between then and 25.00 s. Vincent's next cinematic
starts around 25 s, and regular combat is visible again around
35 s, after the burst had ended. The recording therefore establishes
input delivery across the cinematic, while the accepted attack count
remains unknown. A sustained-attack comparison needs taps after
both transitions. The corresponding strips are Instrumented
`local/e17-s04-early-{postcast-timeline,combat-return}.png`.

The sustained replay cast C509 from the right bench at 13.68 s after
submission. The next sequence delivered 420 taps, continuing after
Vincent's cinematics. The native gauge reached ULTRA during resumed
combat. Vincent remained standing at 3051 HP when the allies fell,
and the client entered shared loss. Extending the burst demonstrated
attacks after the cinematic but did not produce a clear with this
lineup. The 3093-frame recording and input receipts are in Instrumented
`local/e17-s04-sustained-*`.

The save added only the S04 read flag. Inventory, clears, rewards and
all eight peer games matched. The normal lab save was restored byte
for byte and the recovered checksum matched.

The CB1702 source rows explain which state a cast-order comparison
needs to capture. Both C509 and Vincent place their direct HP effect
before the negative stat-16 row in the authored active list. Vincent
also has a separate positive self stat-16 row in type 2 with a
4000 ms duration. The client dispatches stat 16 to the Invincible
counter and suppresses positive HP damage when that counter is above
zero at application. An icon or the list order alone cannot establish
the counter value at the first damage event. The updated graph test
pins both active sequences and Vincent's type-2 pair, and it passed.

In the sustained replay, Vincent's displayed HP fell from 4690 to
4393 during ordinary combat around clip 24 s before his next Skill 1
cut-in. That window shows he can take damage between cinematics. It
does not resolve C509's first hit or identify the counter on that hit.

### Whirlpool advances through three fights on either result

Episode 17 Story 07 starts CB1703 from `EP_2407A`. Each of the three
fight descriptors selects the same outcome dialogue for victory and
both defeats. `EP_2407B` starts CB1704, `EP_2407C` starts CB1705,
and only `EP_2407D` has the story-clear instruction at node 24.
All three fights use fixed Lightning C009 against awakened C510.
The second and third descriptors configure C009 to start at 70%
and 40% HP respectively. The first leaves the ratio implicit.

The graph regression pins all three links, both actors and the HP
ratios, and passed. Native testing needs to observe each fight and
check that the clear appears only after the final dialogue. The
sequential lab state has yet to clear S04.

A separate private fixture, `local/e15-s02-T4Fxc9/sequential-e17-s05.json`,
adds only an authored S04 read and clear to the isolated guest. It
preserves the observed S01–S03 clears and leaves S05–S09 unread and
uncleared. This lets the lab run Flame to Burn Up the World and
Vicious Heat before starting Whirlpool. Both prerequisite dialogues
have a clear instruction at node 24 and no combat link.

The compiled log emitted only the expected E17 chapter read and
four story read/clear pairs. Reward markers, all eight peer games and
the rest of the baseline matched. Episode Progress and the graph
regression passed. The recovered checksum matched. This fixture has
yet to be loaded into Android and supplies no evidence of an S04 win.

The subsequent native run recorded the S05 and S06 dialogue clears
and read flags. Extra S05 taps reopened an earlier cleared dialogue,
which was exited before opening S06. Inventory, reward markers and
all eight peer games matched. No battle was opened. The private
`local/e15-s02-T4Fxc9/sequential-e17-s07.json` fixture retains both
observed clears and leaves Whirlpool unread and uncleared. Its S04
prerequisite remains authored. The normal lab save was restored byte
for byte and the recovered checksum matched. Instrumented
`local/e17-s05-*` and `local/e17-s06-*` retain the dialogue evidence.

### Whirlpool clears after all three native defeats

The isolated Android replay opened CB1703, CB1704 and CB1705 in
order. Each confirmation showed the fixed ally against awakened
Vincent at 24452 versus 150000. No combat taps followed Begin in
any fight. Each recording shows Vincent still standing after the
ally fell. The first two outcome dialogues routed into another
confirmation. The third entered `EP_2407D`.

The saved progress after each of the three fights contained the
S07 read flag and no S07 clear. Finishing the final dialogue added
exactly `E17_S07` to clears and advanced the chapter map to marker
08. The authored S04 prerequisite stayed confined to the fixture.
Items, reward markers and all eight peer games matched. The normal
lab save was restored byte for byte and the recovered checksum
matched. Instrumented `local/e17-s07-cb170[345]*` and the after-fight
progress captures retain the evidence.

### Eternal Flame uses a fixed one-on-one rematch

S08 enters CB1706 with fixed Fire `CB1706_C509` against the same
awakened Ice Vincent as S04. There are no dynamic slots and no
initial HP ratio override. The allied STAT row 27 lists 5000 HP,
1400 ATK and 2100 DEF. Victory routes to `EP_2408B` and its story
clear at node 24. Both defeat routes use the shared loss dialogues.
S09 then has a dialogue clear and no combat link. The original graph
regression now pins these routes and passed.

The private `local/e15-s02-T4Fxc9/sequential-e17-s08.json` fixture
carries the native Whirlpool clear onto the clean baseline. Its log
has no S08, S09 or chapter clear. Rewards and all eight peer games
match, and the recovered save checksum matched. The earlier S04
prerequisite is still authored. Native S08 and S09 remain open.

The isolated native S08 run loaded the one-on-one matchup at 38892
versus 150000. The frontline shield tap at (193, 336) triggered
C509's Skill 1 and Fire follow-up, spending 3 Rage. The 3084-frame
recording and 420 follow-up input receipts are in Instrumented
`local/e17-s08-*`. The fight took the shared loss route. Only the
S08 read flag was added, with no clear, reward, item or active
battle. All eight peer games matched and the normal lab save was
restored byte for byte. The recovered checksum matched. S08 victory
and native S09 entry remain open.

### Epilogue validation fixture

The private fixture `local/e15-s02-T4Fxc9/sequential-e18-entry.json`
carries forward the observed Whirlpool clear and adds authored S08
and S09 read/clear pairs and the E17 parent clear for entry testing.
S04 was already authored in this branch. E18 remains unread and
uncleared. The compiled progress projection confirms all nine E17
story clears and no new reward markers. All other fixture fields
match the S08 baseline, including all eight peer games.

The graph regression now pins each of the five E18 dialogue clear
instructions and the absence of any combat edges. Episode Progress
and the graph regression passed. Native E18 entry, dialogue completion
and the RP1 chapter reward remain open. The recovered checksum matched.

### Native Epilogue entry and Sleep Talking clear

The Linux Android client opened Episode 18 from Missions with the
authored E17 prerequisites above. It loaded Story 01, Sleep Talking,
and returned to the episode map with Story 01 marked CLEAR and
Story 02, The Hero Who Saved the World, visible. The isolated save
added read IDs E18 and E18_S01 and clear ID E18_S01. Reward markers,
items, wallet and all eight peer games matched the fixture. The
guest's recovery timestamps and tutorial state also advanced.

Instrumented `local/e18-entry-*.png` records the native screens.
The normal lab save was restored byte for byte and the recovered
save checksum matched. Stories 02–05 and the chapter reward remain
unverified in Android.

### Native Epilogue completion and reward settlement

Resumed from the archived native Story 01 clear on the same isolated
guest. Android played and cleared Stories 02–05 in sequence. After
Story 04 an extra tap reopened Story 01 on a briefly stale chapter
view. Exiting and reopening the chapter exposed Story 05. The final
view marked all five stories CLEAR and the chapter list marked E18
CLEAR. The original graph regression, TypeScript build, Episode
Progress and Episode Reward tests passed.

The native completion recorded the four remaining story clears and
the E18 parent clear and added one E18 reward marker. Gold rose from
1,100,280 to 1,200,280. Inventory, both Manda balances, and all eight
peer games matched the baseline. Reopening the chapter produced no
second popup or credit. The unpatched popup reproduced the display
bug in the wallet receipt note, showing the unchanged free Manda
balance of 99,874 instead of the 100,000 gold award.

Instrumented `local/e18-all-stories-clear.png`,
`local/e18-reward-popup.png` and `local/e18-reward-reopen.png` retain
the screens. The lab baseline was restored byte for byte and the
recovered save checksum matched. E17 prerequisites in this run
included authored clears.

### Story 04 unlock retest

On a cold start with the previously observed native Story 01–03
clear IDs replayed on the same isolated guest, the client cleared
True Hero. After the scripted fade and a three-second pause, the
same chapter view showed Story 04 CLEAR and offered New Starting
Line. A tap entered Story 05 without leaving or reopening the
chapter. Instrumented captures `local/e18-s04-retest-unlocked.png`
and `local/e18-s05-retest-entered.png` show the transition.

The original `DIAL-EN.jet` entry `EP_2504A` ends at node 24 with
`episode_clear`, a one-second fade, and a one-second wait. It shares
that terminal script with Story 03. In the original ARM library,
`RequestReadOrClear` references `/episode/Read` and the separate
`RequestLog` references `/episode/GetLog`. The clear was durable
before Story 05 entry, and the replica logged successful Read
responses during the transition without a fresh GetLog. The earlier
stale-map observation did not reproduce when inputs paused near the
dialogue exit. Its exact trigger remains unverified.

The graph and Episode Progress regressions passed. At the clear
checkpoint the wallet, items, reward markers and all eight peer
games matched. The lab save was restored byte for byte and the
recovered save checksum matched.

### Episode 6 combat linkage checkpoint

The graph regression now checks the original E06 S02 and S04 links.
S04 enters EP_1204A and links to CB0602 even though the combat's
display label is E05_S05_TITLE. Its victory goes to EP_1204B and its
losses use the shared loss dialogues. It has four dynamic player
slots, fixed Karl, four M024 monster slots and fixed C040. The
source actor table retains both Karl rows in order, including the
first row's 550 defense and 5000 ms cooldown. DataDump's
`episode06-entry-materials.md` and `episode06-stat-duplicate-contract.md`
provide the original join and native first-insertion evidence.
The graph and Episode Progress regressions passed. Native S04 combat
remains pending.

The shipped English dialogue pack confirms the S04 result boundary.
EP_1204A reaches CB0602 with no clear command. EP_1204B issues
episode_clear at node 23 after victory. Neither shared loss script
issues a clear or starts another battle. The regression now walks
all 74 nodes across these four graphs. This verifies the shipped
script structure. Native combat and outcome execution remain open.

The running Linux replica's 280-package manifest at stamp 1634696
listed the checked S04 resources. Direct GETs for 18 groups matched
the pinned original byte lengths and SHA-256 digests, including
R_EPISODE, DIAL-EN, the two dialogue background owners, SND1,
ST001, the M024 aggregate M008, and the complete Karl and Bibi
pack families. This was a read-only CDN check. Client residency,
rendering and native S04 combat remain open.

### Native Episode 6 Story 04 loss

Replayed a disposable guest's saved progress through E06 S03 and
removed S04 and later chapter flags in the copy for entry testing.
The released Android client opened Yet Another Encounter, rendered
the original introduction, and reached the 26,000-power preparation
screen. The native lineup showed four M024 enemies, Bibi and fixed
Karl with one occupied dynamic player slot. Begin entered combat on
the snowy background. The fight reached Bibi and then opened the
shared loss choices. Captures are in Instrumented
`local/e06-s04-native/`.

The replica recorded read IDs E06 and E06_S04. Clear and reward
markers, wallet, inventory and all peer games matched the starting
fixture. No campaign battle reservation remained. The normal
replica was restored, both baseline save checksums matched, and the
manifest returned HTTP 200. Native S04 victory and OV1 settlement
remain unverified. This run did not earn the replayed prerequisites.

### Native Episode 6 Story 04 victory

Replayed the same S03 prerequisites using the larger owned roster
from the earlier disposable Episode fixture. The native preparation
screen showed four occupied player slots plus fixed Karl, at 44,663
against the unchanged 26,000 opponent power. The original combat
defeated all four M024 enemies and Bibi. After the victory dialogue,
the same chapter screen marked Yet Another Encounter CLEAR and
offered Story 05, Where the Truth is Hidden. Captures are
`strong-party.png`, `victory-dialogue.png` and `victory-clear.png`
under Instrumented's `local/e06-s04-native/`.

The saved clear delta was exactly E06_S04. The fixture's wallets,
inventory, reward markers and ordinary decks matched. One peer in
the archived fixture gained the existing Search clear backfill
from its retained full 017 victory when loaded by the newer
replica. The seven other peer game objects matched. This fixture
migration did not reach either baseline save. The normal replica
resumed, both baseline hashes matched and the resource manifest
returned HTTP 200. The graph regression passed. The replay used
previously prepared local Hunters and prerequisites. The remaining
E06 stories and the OV1 reward were outside this run.

### Native Episode 6 chapter completion and reward boundary

Resumed from the recorded S04 victory in the disposable guest.
Android cleared Stories 05–07 and recorded the E06 parent clear.
The Story 06 exit briefly showed an older story list while the map
already showed Story 07. Closing and reopening the chapter exposed
the correct row. Story 07 rendered Dino, returned to the chapter
with its CLEAR badge and triggered /episode/Reward. The HTTP 200
response did not settle OV1: the reward marker, items and wallet
matched the baseline. The chapter still displayed a wait overlay
at the final capture. Its eventual dismissal and native E07 entry
were outside this run. All peer games matched.

Captures s05-clear.png, s06-clear.png, s07-dino.png and
s07-clear-reward-wait.png are in Instrumented's
`local/e06-s04-native/`. The Episode Reward regression passed.
The normal replica was restored, both baseline saves matched and
the resource manifest returned HTTP 200.

### Native Episode 7 entry and Story 01

Cold-started the instrumented client from the recorded E06 completion
in a disposable guest save. Airport Missions showed E06 CLEAR and
E07 NEW with OV1 still unclaimed. Fallen Schumann rendered its opening
dialogue. Advancing the dialogue and using Skip returned to the chapter
with Story 01 marked CLEAR and Story 02 Take Away the Guitar! available.
The saved read delta was E07 and E07_S01, and the only new clear was
E07_S01. Reward markers, wallet balances, inventory and all peer game
objects matched the starting fixture. The guest's AP and BP clock
timestamps advanced during the run.

Captures e07-unlocked.png, e07-s01.png and e07-s01-clear.png are in
Instrumented's `local/e06-s04-native/`. The original save and normal
lab save matched their baseline hashes, and the restored lab replica
served the resource manifest with HTTP 200. The later-episode graph
regression passed. Story 02 combat and OV1 settlement remain open.

### Native Episode 7 Story 02 victory

Replayed the disposable guest's recorded Story 01 clear. The first
cold launch hit a Thread-9 null-read SIGSEGV in anonymous x86 code
before Episode navigation. One ordinary relaunch reached Airport
Missions. Take Away the Guitar! rendered Schumann's opening, then
CB0701 preparation displayed four owned allies against four level-20
opponents at 38,943 versus the original 25,000 power. Begin Battle
loaded the native arena and manual attack input produced visible damage
and knockouts. The outcome dialogue ran, and using Skip recorded Story
02 as cleared. The saved read and clear deltas were both E07_S02 only.
This run covers the victory path.

The only other changes to the guest game object were AP and BP clock
timestamps. Reward markers, balances, inventory and peer games matched.
The normal replica resumed, both baseline save hashes matched, and its
manifest returned HTTP 200. The Episode graph and progress regressions
passed. Captures e07-s02-opening.png, e07-s02-prepare.png,
e07-s02-combat.png and e07-s02-outcome.png are in Instrumented's
`local/e06-s04-native/`. Story 03, CB0702 and CERUM01 settlement remain
open.

### Native Episode 7 chapter completion and Episode 8 unlock

Cold-started from the disposable guest's recorded Story 02 clear.
Story 03 rendered its opening and cleared via Skip. Story 04 entered
CB0702 with four owned allies against four original M020 actors and
Vincent at 38,943 versus 33,000. The native fight rendered the ST901
cavern. Manual attack taps defeated the opposing lineup and opened
Vincent's original EP_1404B victory dialogue. Using Skip settled the
Story 04 clear. Reopening the chapter exposed Story 05, An Encore.
Its clear marked all five stories CLEAR and the chapter list showed
Episode 07 CLEAR and Episode 08 Finding Hermes NEW.

The saved read delta was E07_S03 through E07_S05. The clear delta was
those three stories and E07. The client posted /episode/Reward and
received HTTP 200. The fixture gained no reward marker, wallet balance
or inventory item. CERUM01 ×20 settlement remains open. Only the
guest's Episode progress and AP/BP clock timestamps changed among the
game objects. The normal replica resumed, both baseline saves matched
and the manifest returned HTTP 200. The E7 resource preparation and
Episode Reward regressions passed.

Instrumented's `local/e06-s04-native/` retains e07-s03-clear.png,
e07-s04-prepare.png, e07-s04-combat.png, e07-s04-victory.png,
e07-all-stories-clear.png and e08-unlocked.png. Episode 08 was visible
and unlocked. Its stories and combat were outside this run.

### Managed guest E06 S04 entry and defeat (2026-11-20)

The Linux Android lab's managed Campaign E6 gate guest used an authored
Episode prefix through E06 S03 and the Airport Missions Expedition prerequisite
through `n_02_03`. It finished the native Search tutorial, earned 10 Sylvester
traces, and used Request to recruit Sylvester. Search Complete showed a blank
reward icon and 0/10 traces, then Collect Traces showed 10/10 and recruitment
succeeded. The saved roster contained the recruited Sylvester (`006`).

Airport Missions opened Episode 6. During the first list transition, a tap
positioned for Story 04 opened Story 01. After reopening the chapter and
waiting for the list to settle, the top visible row opened Yet Another
Encounter. Mowgli, Captain, and Sylvester joined fixed Karl for 18,186 power
against 26,000. Begin Battle rendered the original snowy arena and Bibi's
skill cut-in. The level-one party lost, and the native retry menu appeared.
The replica recorded E06 S04 read, with no S04 clear or E06 reward. The
recovered source hash and peer game objects matched the baseline at inspection.

A lab-only team-level boost was applied to the same guest for the next replay.
This restarted the replica and client. The boost did not grant a story clear.

The first cold launch after the level boost hit a null-address SIGSEGV on
Thread-9 in an anonymous mapping. A plain relaunch reached the village on
the same save. The E06 S04 preparation screen still contained the three
selected Hunters, including Sylvester, and displayed their boosted levels.
The rank-preserving boost raised party power to 20,017. The replay still
ended in the native loss menu. The remaining retry needs a stronger roster,
starting with the open fourth slot. The win, Story 05 unlock, and chapter
completion reward remain open for this guest.

The loss-menu option Find some new teammates returned to the village. A
native Recruit draw spent 30 Green Manda and added Tyltyl (004). After
reapplying the lab level boost and restarting, the game offered Tyltyl in
the Episode team builder at 5,552 power. The managed guest entered with all
four dynamic slots occupied and fixed Karl (25,569 combined). A bench cast
spent four Rage, and Captain's visible HP rose from 399 to 1,197 during
continued combat. The fight still returned to the loss menu. The save kept
both recruits and the Manda debit with no S04 clear. The recovered source
hash and peer game objects matched. Inputs were released.

### Managed guest E06 victory and cold E07 entry (2026-11-20)

The lab-only `team-rank-five` fixture promoted the same four owned Hunters
and their Hunter Book maxima. Native preparation showed 32,795 vs 26,000.
Manual attacks and Tyltyl's bench heal took all four M024 enemies and Bibi
out of combat. The victory dialogue led to Story 04 CLEAR, then native
play cleared Stories 05, 06 and 07. No story clear was authored by the rank
fixture. The prerequisite clears through Story 03 were authored earlier.

Story 07 completion invoked the native Episode reward route. The persisted
save contained neither an OV1 item nor an E06 reward marker. The recovered
Episode graph specifies 10 OV1, while the exact client item definition
and display binding remain missing. The current route refuses this material.

A cold launch hit a Thread-9 null-address SIGSEGV in an anonymous mapping.
Relaunch reached the village on the same save. Airport Missions showed E06
CLEAR and E07 NEW. Fallen Schumann cleared in Android and exposed Story 02,
Take Away the Guitar! The save delta was exactly E06 S04–07 and E07 S01.
Peer game objects and the recovered save hash matched. The lab shortcut
checks, Server build, Episode reward test, and later-Episode graph test passed.

### Managed guest Episode 7 completion and Episode 8 entry (2026-11-20)

The same rank-five development guest entered Take Away the Guitar! at
27,075 against 25,000 and won the native fight after manual attacks and
a Tyltyl bench heal. The same roster cleared CB0702 at 27,075 against
33,000. The cavern fight rendered Vincent and four M020 opponents, and
Vincent's outcome dialogue led back to all five stories marked CLEAR.
The saved delta included E07 S02–05 and E07. Airport Missions showed
Finding Hermes NEW. The guest entered and cleared The To-Do List,
exposing The Eyes of Pandahawk. The replica recorded E08 S01.

The E07 completion request reached /episode/Reward, with no CERUM01
inventory or E07 reward marker persisted. The original reference
specifies 20 CERUM01. The native goods sort associates that exact ID
with an ordinal but gives no item definition or thumbnail binding.
This iteration confirmed the reward failure on the managed guest.
The recovered save checksum and peer game records matched. Input
sequences ended, and the save showed no active campaign battle.

### Managed guest Episode 8 cold entry and Windblade defeat (2026-11-20)

After force-stop and cold launch, Finding Hermes still showed The To-Do
List CLEAR and The Eyes of Pandahawk available. The managed guest then
cleared Stories 02 and 03 through their native dialogue and opened
Windblade's Token of Appreciation. No additional fixture edits were used.

Begin Battle went into CB0801 at 27,075 versus Windblade's 38,000. Native
combat rendered the snowy arena and damage, and Tyltyl's support cast
displayed Continuous Recovery and removal of harmful effects. The fight
still ended in the shared defeat dialogue, with Windblade last observed
at 2,974 HP. The replica retained E08 S01–03 clears and recorded S04
as read. The save had no active campaign battle, all peer game objects
matched and the recovered source hash matched. The input sequence was
released. S04 victory and the Story 05 unlock remain the next check.

### Managed guest Windblade victory and Genovia defeat (2026-11-20)

Under the capped Linux lab, a native 10+1 draw charged 300 Green Manda
and recruited ten Tyltyls plus guaranteed rank-three Nene. After applying
the existing lab-only rank-five shortcut and restarting, replacing
Sylvester with Nene raised preparation power from 27,075 to 37,070.
Manual attacks and Tyltyl's Healing Support won against Windblade.
Android marked Story 04 CLEAR and exposed A New Clue. Clearing it
opened Story 06, whose 44,000-power Genovia battle rendered in the
original ice cavern. The team fell with Genovia at 1,214 HP, and a
remaining tap sequence navigated away before the loss menu was captured.
The sequence was released. The save persisted E08 S04–05 and the
S06 read, with no S06 clear. Peer games and the recovered source hash
matched their baselines.

The 37,070-power managed team retried Genovia with Tyltyl's healing timed
earlier. The original lineup lost. Reordering the same four Hunters in
native Build Team to Nene, Mowgli, Captain, and Tyltyl triggered a visible
Healing Support cast and brought Genovia down to the last observed
531 HP before defeat. The replica still records S06 as uncleared, peer
games matched, and the input sequence was released. Next replay needs
more damage or sustain to reach the victory terminal.

Further S06 attempts tested offensive taps and an isolated rank-five
Gullveig (039) fixture created with the published Hunter factory.
The Android cold launch after the fixture hit the known Thread-9
null-address crash once and a relaunch reached the same guest. Native
Build Team accepted her in Captain's place, bringing the lineup to
37,222. Both Gullveig attempts lost, including with Gullveig leading
and Genovia at 1,776 HP on the final combat capture. The original
37,070 team with Nene leading remains the closest managed attempt
observed so far (531 HP). S06 remains uncleared, with no battle
reservation, and peer games and recovered source hash matched.

The managed replay fixture added missing published Vincent (010) at
rank five. At 42,173 power, Mowgli, Vincent, Nene and Gullveig lost
twice, with Genovia at 102 HP on the closest capture. Replacing
Gullveig with Tyltyl reduced nominal strength to 40,182, but native
bench-heal inputs and repeated attacks won against the same 44,000
opponent. The victory dialogue led to S06 CLEAR and The Lucky Charm.
Clearing S07 marked E08 CLEAR and E09 NEW. The managed guest entered
E09 and cleared Reminder, exposing Locke and Cash. E08's reward
request still produced neither a CERUM02 item nor a reward marker.
The recovered source checksum and all peer game objects matched.

### Managed guest Episode 9 Story 03 entry (2026-11-20)

Locke and Cash cleared in Android and opened The Battle of Locke and
Cash. The Genovia-winning lineup entered CB0901 at 40,182 against the
original 52,000 four-Hunter lineup. Begin Battle rendered the arena,
and manual attacks produced visible damage. The shared defeat dialogue
followed. The replica persisted E09 S02 and the S03 read with no S03
clear or active battle. Peer games and the recovered source hash
matched. The later Episode graph regression passed under the CPU cap.

The same managed guest retried CB0901 with Gullveig replacing
Tyltyl, raising displayed strength from 40,182 to 42,173. Attack
bursts and active-skill taps reached Rebecca and enemy Gullveig
but ended at the shared defeat dialogue. S03 is still available
and uncleared, with no active campaign reservation. This replay
helps distinguish running combat from an unlock or settlement
failure. The source hash matched and inputs were released.

A targeted CB0901 retry led with Vincent and restored Tyltyl's support
in a 39,262-power lineup. The four preserved enemy STAT rows total
15,500 starting HP (5,000/4,100/3,200/3,200), each with a cost-three
active. Native damage lowered Rebecca to an observed 1,577 HP, but
the result was defeat and S03 remained uncleared. Peer records and
the recovered source hash matched. Further retries should test an
actual progression upgrade or a different Hunter combination.

### Managed guest Skill Training crashes before the request (2026-11-20)

To prepare for CB0901, opened Gym, selected an owned Hunter, opened
Skill Training, and tapped the visible 200-gold button for slot 1.
Both rank-five Tyltyl and rank-five Vincent rendered their 1/50 pages,
then crashed on that action. Tyltyl showed Healing Support; Vincent
showed an ATK preview of 0 to 0. Android recorded a low-address
Thread-9 SIGSEGV on the Tyltyl attempt. Neither attempt reached
/gym/SkillUp or /gym/MultiSkillUp in replica logs. Gold stayed at
10,100 and slot 1 stayed at level 1. Episode 9 S03 did not clear.

The compiled Skill Training settlement test passes. DataDump's +7
rank-one Tyltyl control reached MultiSkillUp and persisted a level
increase. The current evidence isolates the reproducible player action
to the +15 client before the request. A +15 unboosted-rank control
and a mapped native crash frame are still needed to distinguish the
rank/state and client-version paths from a shared resource dependency.

The +15 rank-one control used a fresh Tyltyl from a native 30-Manda
draw. The Gym's Recently sort exposed the new level-one Hunter and
the Train screen showed slot 1 at 1/10. The same visible Skill
Training action crashed before either Gym skill endpoint. The
replica retained rank 1, zero EXP, slot 1 level 1, and 10,100 gold.
The Android DropBox tombstone confirms a Thread-9 x86 null-pointer
read at address 0xc and anonymous PC offset 0x79a65, matching the
earlier Vincent crash. Rank-five state is therefore unnecessary
for reproduction. The anonymous translated PC has no ARM symbol
mapping in this capture. The next comparison is the client-side
pre-request path against the archived +7 successful control.

### Skill Training pre-request native trace

Read-only Thumb decoding of the original ARM library identifies
two calls in `CSRPopUpSkillUp::OnButtonClick`: `SimulateSkillUp` at
Ghidra 0xd58252 and `RequestMultiSkillUp` at 0xd5834c. The simulation
calls the local inventory skill setter at 0xd58cb8, calculates the
before/after values, and calls `ActionStart` at 0xd58da8. This supplies
a client-side path that can fail before network dispatch even when the
server's destination price and settlement are valid.

The popup loads `SR_ENHANCE/7_SR_EN_SK/1_UI_EN_SK_N`. At 0xd5e532,
`ActionStart` looks up `SPR_SPARK`, extracts its returned pointer,
and calls SetVisible and FindComponentForce without an intervening
null branch. It then invokes the frame controller's `skill_up` group.
The later `PA_LVL_TXT` and `PA_SKILL_SPEC_BEFORE` casts are additional
lookups. These are candidates, not mapped fault frames. SetVisible's
first object-field access is +625, so a null there would not directly
explain the observed +0xc fault.

The original and local +15 native library bytes match across the
button handler, simulation, initial animation path, price getter, and
multi-skill request writer. The +7 and +15 repository tags point to the
same commit and do not supply a valid binary-to-binary comparison. The
flat JET index found no standalone named record for the cast or layout.
A successful archived +7 transaction and the repeated +15 crash still
need comparison at the loaded scene/cast boundary. No native guard or
server price change is justified by this static trace alone.

The crashed guest's Android UI cache was copied read-only while the app
was stopped. Both the EN and KO Skill Training layout records match the
original packaged UI database log byte-for-byte. The EN layout declares
`SPR_SPARK` as an Animation using `SK_ANI_2` with a `skill_up`
comp-frame group. It also contains `PA_LVL_TXT` and
`PA_SKILL_SPEC_BEFORE` with the matching motion group. The flat JET
census locates `SK_ANI_2` in `UI_ENHANCE_NEW.jet`. The packaged
and recovered copies match, and the bounded decoder resolves all 19
animation sprite references. The installed APK hash matches the local
+15 release. The evidence rules out absent layout definitions and an
absent bundled animation. Instantiation and live cast/component lookup
are still unobserved. No asset change was applied.

A cold strict-graphics control repeated the 200-gold tap on the same
fresh rank-one Tyltyl. It rendered the 1/10 Healing Support page and
crashed again before either skill route, at fault address 0xc on
Thread-9. Gold remained 10,100 and slot 1 stayed level 1. The fast
graphics preset and its diagnostic suppression are unnecessary for
reproduction. Static inspection also shows FindComponentForce can
construct and attach the frame controller when its instance is absent.
The frame controller's OnPlay guards its owner cast and one animation
resource pointer. No ARM location has yet been assigned to the x86
anonymous crash frame, so the preview, animation and dispatch-side
candidates remain open.

### Managed guest Equipment entry assertion (2026-11-20)

The independent upgrade check opened Gym, Vincent's Train screen, then
Equipment. The native client immediately showed `[AST] [FindEquipLevelUpPrice]`
before a quote or purchase. Startup had fetched both equipment price
references. The running profile publishes no configured equipment pricing.
That matches the recovered missing-level assertion in the exact-level
lookup. The guest retained 10,100 gold and all three equipment levels at 1.
The source hash and peer game objects matched. The configured equipment
settlement regression passed.

DataDump's preserved Vincent armor image documents a level-49 to 50
quote (50,000 gold, 320 toolboxes, 27 advanced toolboxes, DEF 101 to
102). It does not supply the next quote for this level-one loadout or
the matching per-slot stat coefficients and material IDs. Those remain
the missing data needed for an original-data upgrade replay. The Skill
Training crash remains a separate pre-request failure.

### Managed guest Transcendence entry failure (2026-11-20)

Gym → max-level rank-five Tyltyl → Transcendence exited to Android
before the source picker. Logcat recorded Thread-9 SIGSEGV at address
0x44 with anonymous x86 PC offset 0x36ea2. Startup fetched GetCardOvercome
but the lab has no configured ordinary Overcome policy. No purchase
or source-selection request occurred. All 18 Hunters, the 10,100 gold
balance and Tyltyl's zero Transcendence counters persisted.

The native source picker and gold lookup consume an exact recipe for
the Hunter reference's birth grade and next count. That makes recipe
lookup a candidate for the failure, but the translated frame does not
identify the missing pointer. Both configured Overcome regression
programs passed. Recovered help and screenshot observations specify
parts of the recipe, including a grade-three first-transcendence quote,
but do not establish all required item IDs, the full low-grade recipe,
or the faulting member. No policy or counter was authored.

The live unconfigured reference returned generic mock fields with no
`effect` or `src` keys. The Server source now emits native-shaped empty
arrays for this mode. The compiled HTTP regression checks that read
and unchanged save bytes, then verifies actual configured settlement
and retention of captured recipes when the mutation mode is disabled.

The original missing-recipe branch emits the GetOvercomeSrc diagnostic
and returns the map sentinel plus 24. It does not directly return a
null pointer. The picker consumes a field at returned +8, so an absent
recipe is still invalid input for that screen, but this does not map
the observed null +0x44 to the getter. The response correction is
verified on a disposable replica. The lab is still running its prior
image, and native Transcendence still needs a valid recipe and replay.

The single compiled GetCardOvercome response correction was applied to
the isolated replica's container layer with a private copy of the prior
module. The live endpoint returned effect/src empty arrays, and Android
fetched the updated response on startup. The same Tyltyl Transcendence
tap still exited before a purchase request. This time the x86 tombstone
identified libc memmove_generic and a fault at 0x3. The empty-array
control rules out the old generic response shape as the sole cause.
It does not validate operating the popup without recipes. The guest's
18 Hunters, gold and E09 S03 status, all peer game objects, and the
recovered save hash matched. All three lab CPU quotas remained in force.


December 4 follow-up. The indexer now resolves M100_R01 through its image and rectangle records. [Original rectangle layout](mirage-native-jet-name-index-2026-10-16.md)
