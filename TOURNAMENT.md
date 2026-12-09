# TOURNAMENT.md — 候选池淘汰赛记录（A Dog's One-Line Yelp Review）

评委 brief 顺位（RULES.txt 原文）：1 在题狗写 Yelp 评价 → 2 狗逻辑驱动 verdict（气味/零食/松鼠/门铃/揉肚子，零人类优先级）→ 3 最后一行落地 punchline，重读整句更妙 → 4 一行无废 clause → 5 星数本身是笑点。
判定规则：按顺位找第一个有差异的准则定胜负，除非后一准则差异大得多。
字符/词数全部由 node 脚本实测（`candidates-measure.mjs` 输出），非眼估；全部 18 条均在 1–200 字符门内、单行。

## 候选池（18 条）

| # | 字符 | 词 | 候选行 |
|---|---|---|---|
| 1 | 128 | 26 | One star. The vet sniffed my butt, poked my belly, then charged my human for the privilege. The treat was a bribe and I took it. |
| 2 | 124 | 25 | One star. The vacuum roars, eats my fur, and chases me into the corner. I barked at it for an hour. It has never apologized. |
| 3 | 129 | 22 | Five stars. The mailman comes every day, smells like adventure, and never once brings me the package. I will bark again tomorrow. |
| 4 | 120 | 22 | One star. Bath time smells like betrayal, tastes like soap, and ends with a towel prison. I shook on everyone. Worth it. |
| 5 | 125 | 24 | Five stars. A piece of cheese fell on the floor and nobody claimed it for a full three seconds. Best restaurant in the house. |
| 6 | 120 | 21 | Five stars. The doorbell rang, I barked, and a stranger left. My security system works perfectly and I take full credit. |
| 7 | 125 | 23 | Two stars. The vet has great treats and terrible hands. I forgave him for the thermometer, but I will never forget the smell. |
| 8 | 115 | 23 | One star. The vacuum ate my favorite sock, my dignity, and one entire biscuit. I peed on its cord. We are even now. |
| 9 | 129 | 24 | Five stars. The squirrel lives in the tree, taunts me daily, and has never once come down to fight. Ten out of ten entertainment. |
| 10 | 123 | 22 | One star. They lured me with peanut butter, then water happened. I have filed a formal complaint with the cat. She laughed. |
| 11 | 119 | 21 | Five stars. Dropped cheese, floor flavor, zero waiting time. I would give six stars if the rules allowed dogs to count. |
| 12 | 127 | 22 | One star. The mailman visits daily, teases me through the window, and leaves without a single treat. I barked. He smiled. Rude. |
| 13 | 127 | 25 | One star. The vet said 'good boy' while doing something very bad to my back end. The cookie afterward was hush money. I ate it. |
| 14 | 126 | 23 | Five stars. The doorbell is my favorite song. I sing along every time, loudly, in the key of emergency. The neighbors love it. |
| 15 | 134 | 23 | One star. The bath smelled like lavender and lies. I emerged damp, betrayed, and smelling like a candle. Never again. See you Tuesday. |
| 16 | 130 | 24 | Five stars. The vacuum is my nemesis, my rival, my cardio. I chased it for twenty minutes and it never once caught me. Undefeated. |
| 17 | 131 | 24 | Five stars. The mailman brings the smells of the whole world to my door and never asks for anything. A true professional. I barked. |
| 18 | 126 | 26 | One star. The cheese fell, I ate it in 0.4 seconds, and then they had the nerve to call it 'dropped.' It was delivered. To me. |

## 第 1 轮：准则 3（结尾落地）—— 淘汰 6 条，剩 12 条

- #2 OUT：结尾 "It has never apologized" 是平铺陈述，无反转、无重读，准则 3。
- #6 OUT：结尾 "I take full credit" 是自夸陈述，笑点在前半句已耗尽，准则 3。
- #9 OUT：结尾 "Ten out of ten entertainment" 是总结标签，且与五星制数字打架，准则 3/5。
- #14 OUT：结尾 "The neighbors love it" 是通用反讽，无重读，准则 3。
- #16 OUT：结尾 "Undefeated" 是一词标签，笑点在追逐本身而非落点，准则 3。
- #17 OUT：结尾 "I barked" 是平铺动作标签，前半句铺垫白费，准则 3。

剩：#1, #3, #4, #5, #7, #8, #10, #11, #12, #13, #15, #18。

## 第 2 轮：捉对，按 brief 顺位 —— 淘汰 6 条，剩 6 条

- #1 vs #7：准则 3——#1 的 "The treat was a bribe and I took it" 把零食重读为贿赂；#7 的 "never forget the smell" 是平铺誓言。#1 胜，#7 OUT。
- #3 vs #12：准则 3——#3 的 "I will bark again tomorrow" 只是例行公事；#12 的 "He smiled. Rude." 两拍反转（邮递员享受被吠）。#12 胜，#3 OUT。
- #4 vs #10：准则 3——#4 的 "I shook on everyone. Worth it." 报复后自认值得，重读整场洗澡；#10 的 "She laughed" 是第二笑点但投诉对象是猫、偏离主题。#4 胜，#10 OUT。
- #5 vs #11：准则 3——#5 的 "Best restaurant in the house" 把地板重读为餐厅；#11 的 "if the rules allowed dogs to count" 是元规则玩笑，重读弱。#5 胜，#11 OUT。
- #8 vs #18：准则 3——#8 的 "We are even now" 是报复结算；#18 的 "It was delivered. To me." 把 "dropped" 整个词重读为专人配送。#18 胜，#8 OUT。
- #13 vs #15：准则 3——#13 的 "hush money. I ate it" 只重读饼干；#15 的 "Never again. See you Tuesday." 重读整条评价（抗议是表演性的，每周都回去）。#15 胜，#13 OUT（#13 随后在决赛圈外复活为亚军候选，见下）。

剩：#1, #4, #5, #12, #15, #18。

## 第 3 轮：捉对 —— 淘汰 3 条，剩 3 条

- #1 vs #12：准则 3——#1 的贿赂自白重读整场看诊交易（收了贿赂仍给一星）；#12 的 "He smiled" 只反转邮递员一人。#1 胜，#12 OUT。
- #4 vs #5：准则 3——#4 的 "Worth it" 是报复结算；#5 的 "Best restaurant in the house" 把地板重读为餐厅，反转面更广。#5 胜，#4 OUT。
- #18 vs #15：准则 3——#18 只重读 "dropped" 一词；#15 的 "See you Tuesday" 重读整条评价（"Never again" 当场作废）。#15 胜，#18 OUT。

剩：#1, #5, #15。

## 决赛：#1 vs #5 vs #15

- #5 vs #1：准则 3——#1 的贿赂自白（收了贿赂仍打一星）比 #5 的餐厅标签反转更深；准则 5——#1 的一星与贿赂并存，星数本身就是笑点。#1 胜 #5。
- #1 vs #15：准则 1/2 平（都在题，全程狗逻辑）；准则 3——#15 胜出且差距明显：#1 的 "I took it" 只重读饼干，#15 的 "Never again. See you Tuesday." 重读整条评价——每一句控诉都是表演性的，狗每周二准时回去洗澡；准则 5——#15 的一星给一个每周都回去的地方，星数与行为表面矛盾、狗逻辑自洽，星数本身即笑点。**#15 胜 #1**。

## 冠军行

> One star. The bath smelled like lavender and lies. I emerged damp, betrayed, and smelling like a candle. Never again. See you Tuesday.

- 字符数（脚本实测）：134 字符，门内（1–200）。
- 词数（脚本实测）：23 词。
- 逐条覆盖核查：准则 1——狗写的一星 Yelp 评价，主题 bath time（甲方点名场景之一）✓；准则 2——气味（lavender/soap/candle）、背叛感、每周二回去，全程狗逻辑，零人类优先级 ✓；准则 3——结尾 "Never again. See you Tuesday." 让整条评价重读时更好笑（抗议是表演）✓；准则 4——一行 134 字符，铺垫即交付，无废 clause ✓；准则 5——一星给每周都回去的地方，星数本身即笑点 ✓。
- 亚军：#1 "One star. The vet sniffed my butt, poked my belly, then charged my human for the privilege. The treat was a bribe and I took it."（128 字符）
- 季军候选：#13 "One star. The vet said 'good boy' while doing something very bad to my back end. The cookie afterward was hush money. I ate it."（127 字符）——第 2 轮惜败于冠军，准则 3 只差一档。
