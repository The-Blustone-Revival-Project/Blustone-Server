# Blustone 2 game balance

A normal server start loads the same resources and rules for every account. The resource manifest is [game-data.json](../config/game-data.json), with 777 original packages at stamp 1634804. The [runtime tables](../resources/reference/balance/) ship with the Server. The DataDump records the evidence, era, estimates and substitutions for each dataset. Historical manifests under tests/fixtures/historical-game-data are inputs for reproducing old captures.

| System | Gameplay terms |
| --- | --- |
| Hunters | 98 base identities and 15 awakened identities, with separate training and ticket partners. The 1-star Captain starts at 173 HP, Tyltyl at 156 and the guided 2-star Scar at 298. Existing owners keep their instance IDs, ranks and equipment. |
| Recruitment | 30 Manda for one draw or 300 for 11. Standard grade weights are 60/30/9/1. The last bundle position is 95/5 for grades 3/4. The hundredth paid position without a 4-star guarantees one. The guided draw and coupon draws have separate accounting. |
| Expedition | The first seven victories pay 378 base Rupees, plus any daily bounties. Regional Fuel prices range from 6 to 12. Repeat income ranges from 55 to 660 Rupees. The finales at Areas 170, 180 and 190 award Scar, Acerola and Acerola traces respectively. Areas 8–190 use interpolated mob and boss stats. Area 115 restores the four enemy portraits, levels and elements from the 2018 preparation screen. Ordinary clears and Dispatch on that stage each earn one Metron Fragment and one Gerard Trace per run. New team levels 2–4 grant 60 Fuel each, levels 5–40 grant 30, and levels 41–100 grant 10. Fuel capacity grows by one through level 40. After all 50 first clears, the sixth win of a UTC day earns 50 team XP. Daily bounties, regional materials, boss hearts and Workshop grants settle with the completed battle. |
| Markets and Search | 58 offers across Rupee, Fight Chip, Manda, Mirage, Secret and Medal shelves. Prices apply per lot. Stock, resets and shared limits use account-owned counters. Targeted Search consumes earned capsules and pays one box for each of four completed waves. Lower-grade material boxes supply Metron Fragments. Lily & Lyla give four single traces, and Mary alternates a five-trace clear with a photographed 30-fragment and one-trace clear. One Trace Magnifier redeems for one chosen recruitable Hunter trace. Inventory uses the original trace sprite when available and its Hunter portrait otherwise. |
| Gym and Forge | The first Gym visit supplies two Trainers and charges zero Rupees to train and advance the Captain. Ordinary level training costs 100/200/400/800/1,600 Rupees per partner by rank. Promotion costs 1,000/1,500/4,000/15,000 per partner. A 49-to-50 equipment upgrade costs 50,000 Rupees, 320 basic toolboxes and 27 advanced. After three ordinary Transcendence tiers and Awakening, three further tiers add 5%, 10% or 15% cumulatively to HP, ATK and DEF. Each requires one matching unawakened partner, 5/10/15 crystals and 5,000/10,000/15,000 Rupees. Four limited Hunters substitute extra crystals for the partner. |
| Episodes | All 18 original chapter reward definitions retain their item IDs and quantities. E02 and E18 credit the wallet. For the ten opaque reward IDs, My Info offers the authored exchange against one owned item at a time. GC3/4 use an ordinary draw, CERUM tiers yield 1/2/3 advanced toolboxes and each SK voucher offers a choice among four materials. |
| Side income | Login, Supply, Guild support, Mirage and Jewel Mine feed their corresponding currencies or upgrade materials. The three-peer weekly social objective delivers a ticket through Mail. Collecting it in My Info funds a 20 Veteran EXP gift to another player. Competitive Fight Club matches use other players' defenses. Five completed ranked matches against two distinct rivals qualify for the weekly settlement. On a small server the top quarter earns 200 Chips and 30 Manda, the other qualifiers earn 100 and 15. Practice grants zero Chips. |
| Cosmetics and events | The Boutique has 50 original art sets. Its purchases and draws use My Info, and the native skin inventory supports equip and seen actions. The revival Expedition Festival pays 10 tokens for the first win on up to five distinct stages per UTC day. The weekly selection offers five featured traces for 50 tokens or a costume for 200. |

The runtime uses Blustone 2-era evidence for the opening and Markets. The growth curves, late stage difficulty, unidentified reward redemptions, Festival, and weekly co-op rewards include authored values. Ten My Traces redeem for Beckhen or a one-star Captain. The historical screenshot described a chicken and showed no result identity. Both rewards are explicit revival choices.

## Verification

Run from the Server checkout with an installed resource bundle.

```sh
npm run build
node scripts/verify-independent.mjs
node dist/tests/economy-integration.js
node dist/tests/economy-weekly.js
node scripts/balance/verify-data.mjs ../Blustone-DataDump
```

The installation check uses a temporary account, the normal executable, signed and encrypted client requests and an actual ranged CDN download. These checks cover server behavior. Android visual and pacing qualification for the expanded catalogue, new Markets, late stages and side modes requires separate sessions. The Guild War season finalizer and Android verification of the Awakened Transcendence picker and stat increase remain open.
