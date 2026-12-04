# Blustone 2 balance settings

Run `npm start -- --profile current-snowfields --state-file local/balance-playtest.json` to select the mode. The profile publishes 40 ordinary Hunters. Estimates below are revival choices. The reference measurements and timestamps are in [DataDump’s November release](https://github.com/The-Blustone-Revival-Project/Blustone-DataDump/releases/tag/2026-11-23.2).

## Hunters

| Hunter | Rank and level | HP / ATK / DEF in the trial | Basis |
| --- | --- | --- | --- |
| Starting Captain | ★1 Lv1 | 173 / 154 / 113 | Measured party HP. Estimated ATK and DEF. |
| Tyltyl | ★1 Lv1 | 156 / 108 / 111 | Measured party HP. Estimated ATK and DEF. |
| Akasha | ★3 Lv1 | 543 / 362 / 372 | Japanese launch-period detail panel, speed 7. |
| Hermes | ★3 Lv1 | 637 / 507 / 358 | April 2019 detail panel, speed 8. |

For ranks one and two, we scale Akasha’s measured ATK and DEF in proportion to the existing HP targets of 182 and 314. The resulting neutral targets are 182/121/125 and 314/209/215. Individual Hunters use bounded archive ratios or the existing role estimates. Hermes uses his measured proportions relative to Akasha. Applying those proportions to his other ranks is an estimate. The five-star Hermes footage includes equipment bonuses.

The integer growth term gives the level-25/26 Captain 221/223 HP before bonuses, one below the recorded 222/224 at both levels. Tyltyl matches the sampled 180/181. The available Strength readings do not uniquely determine starter ATK or DEF. The Blustone 1 Tyltyl panel has all three stats at 147. It belongs to an earlier balance era. [Hunter footage and archive limits](https://github.com/The-Blustone-Revival-Project/Blustone-DataDump/blob/2026-11-23.2/findings/balance-research-2026-11-23.md)

## Midgard Snowfields

The `current-snowfields` profile adds the original `M002`, `M004` and `M007` packs to the 280-package later Episode profile (283 packages, resource stamp 1634802). Five ordinary fights now use separate preparation portraits and a five-actor combat sequence. Area 1 keeps the compatibility encounter. Area 5 uses Lapis at Strength 1,140 and 2,700 HP across ten health pages on both attempts. A defeat opens the one-time Area 4 training Dispatch.

Areas 2, 3, 4, 6 and 7 use opponent Strength 650, 800, 950, 1,300 and 1,450 respectively. The last two are readings from the footage. The first three are estimates. Early boss HP starts at the visible 450. Remaining combat values, level assignments and stage multipliers are provisional. The Area 7 preview in the footage shows a level-20 owl. The Server currently sends level 10 for the shared owl. In the Area 2 lab preview the client displayed level 1 on all three opponents despite receiving level 10. [Footage and artwork](https://github.com/The-Blustone-Revival-Project/Blustone-DataDump/blob/main/datasets/campaign/README.md#snowfields-opponents)

| Stages | Fuel per start | First victory, Rupees | Subsequent victory, Rupees | Participating Hunter XP per win |
| --- | ---: | --- | ---: | ---: |
| 1–4 | 6 | 56, 54, 54, 54 | 55 | 100 |
| 5–7 | 6 | 56, 52, 52 | 55 | 67 |

One first-clear playthrough yielded those seven Rupee amounts. Twenty guided Area 4 dispatches yielded 1,098 Rupees. Using their rounded average for ordinary manual repeats across the opening seven stages is a local economy choice. The Server’s 100-XP level steps make the first four wins worth one level each, then roughly two more levels per three wins. Later footage shows levels 25 through 27 during that three-stage stretch. Original raw XP and individual replay payouts remain unknown. Explicit timed-dispatch reward settings continue to come from the operator’s dispatch policy.

A new Start reserves the Fuel charge and victory terms. A matching loss refunds the recorded Fuel. A repeated completion cannot pay a second time. Pending attempts from the November version retain their original Fuel, first-clear gold, ten Hunter XP and zero replay gold. A restart or balance-mode change also preserves terms on new pending attempts. The historical guided free Dispatch and Skip All are tutorial-specific. [Area 4 dispatch](https://www.youtube.com/watch?v=gMKUEl3xf-k&t=408s)


Fresh games start at 60/60 Fuel. First clears award 100, 30, 30, 40, 30, 30 and 40 team XP under the local 100-point curve. The observed crossings on Areas 1, 4 and 7 each award 60 Fuel and increase capacity by one. Fuel above capacity remains spendable. Existing guests keep their wallets. The free guided Dispatch awards 1,500 XP to the participating two-star tutorial Scar and 2,000 to each other participant. It pays zero team XP and 1,098 Rupees. The local distribution uses two 54-Rupee runs and eighteen 55-Rupee runs. [Android results](gameplay-coverage.md#lapis-dispatch-and-level-up-fuel)
