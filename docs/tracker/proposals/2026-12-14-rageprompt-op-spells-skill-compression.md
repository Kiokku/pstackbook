# [P1] Rageprompting、“OP Spells” 领域词表与技能压缩

- **来源链接**：
  - 主帖（Rageprompting）：`https://x.com/poteto/status/2131783153215766591`（含自回复 `https://x.com/poteto/status/2131849254553747496`）
  - 联动帖（Learn More Words）：`https://x.com/poteto/status/2132279637657235527`（含自回复 `2132279889122476512`、`2132284698831507849`）
  - 联动引用帖（Skill Compression）：`https://x.com/poteto/status/2131814953074192871`（引用 `https://x.com/poteto/status/2108697834581340358`）
- **发布时间**：`2026-12-13` ~ `2026-12-14`
- **Tweet IDs**：`2131783153215766591`、`2131849254553747496`、`2131814953074192871`、`2132279637657235527`、`2132279889122476512`、`2132284698831507849`
- **建议评级**：`P1`（高密度方法论演进与实战案例，强衔接现有核心章节）
- **建议落位章节**：第 04 章（`ch04-poteto-mode` · Delusional Prompts & `/reframe`）、第 11 章（高压缩方向盘与词表杠杆），可选呼应第 01 章（信任阶梯与新世代 Builder）
- **是否涉及图谱/术语/实验**：建议在术语表（Glossary）评估新增 `Rageprompting` / `Skill Compression`，`src/atlasData.js` 可不强改或仅补充到 Delusional Prompts 关联说明

## 1. 核心摘要（中文）

1. **从 Delusional Prompts 进化到 Swarm 级 Rageprompting**：`@poteto` 在 12 月 13 日给出 7 条面向大规模 Agent 集群的“霸主式”提示范例——5 版本并行赛马取最优、10,000 个无头 Bot 暴力破坏地图并将每次崩溃存为回放种子直到全通过、1,000 局“老六式”对抗压测挖畸形策略、形式化证明核心不变量、Bug 永久化为属性测试、200 辆爆炸车 120fps 性能剖析后无损删半数代码，以及拒绝口头 `"it works"`、强制启动实测。
2. **“OP Spells（超模法术）”与 28 个专业术语清单**：她在帖尾列出 28 个成熟游戏工程术语（如 `coyote time`、`input buffering`、`favor the shooter`、`diegetic UI`、`AI director` 等），并在 4 小时后补评：“我们应该把 prompt 改名叫 `op spells`”。
3. **`learn more words` 底层原理补完**：12 月 14 日（与 `@trq212`、`@xQc` 在 Twitch 直播用 Agent 造游戏之后），她直白点出这套打法的本质——**“知道更多精准词汇 / 概念 / 心智模型 = 你能把愿景描述得更清晰”**，并推荐文章 *You Are NOT Dumb, You Just Lack the Prerequisites*。
4. **Skill Compression（技能压缩）正在发生**：12 月 13 日她翻出自己 10 月的旧帖并配文 `we are seeing this happen in real time`，用“第一代 iPhone 打破专业摄影器材壁垒”类比软件工程——底层器材与语法细节退居幕后，核心工艺转向创意与直觉驱动，没写过一行代码的新一代 Builder 正在造出惊人作品。

## 2. 入书理由与现有内容对照

- **关系类型**：已有概念演进 + 实战案例补充
- **对照说明**：
  - `src/chapters.js` 第 04 章已于 `2f406a3` 写入「深入研讨：Delusional Prompts（许愿式编程）」（约第 449 行）并在第 444 行解释了 `/reframe`（借用相邻领域专家术语提升模型准度）。
  - 本次 12 月 13–14 日的连环帖子正好构成了 **Delusional Prompts 的下一阶段实战形态**（从单次高上限提示 → 多 Agent Swarm 并行对抗 + 崩溃回放种子 + 领域术语法术词表），并且用 **`learn more words`** 精准打通了第 04 章 `/reframe` 与第 11 章（第 1256 行）“把 24 条原则词表长在嘴边，撞见 Agent 干蠢事时喊出最贴切的名字”的底层逻辑。
  - 同时，“Skill Compression” 视角可作为第 01 章/第 04 章的注脚，解释为什么当底层实现被压缩后，**品味、专业词汇量与验收标准**反而成为区分平庸与顶尖的杠杆。

## 3. 建议改动方案

1. **`docs/research-sources.md`**：
   - 在 `2.2 关键短帖与演进里程碑` 表格末尾新增 `2026-12-13`（Rageprompting & OP Spells + Skill Compression 复盘）与 `2026-12-14`（`learn more words`）两行记录，并更新第四节「核心心智模型 × 章节映射矩阵」中的第 04、11 章来源。
2. **`src/chapters.js`**：
   - **第 04 章（`ch04-poteto-mode`）**：在「深入研讨：Delusional Prompts（许愿式编程）」末尾新增一个短小节或案例卡片——《进阶形态：Swarm 级 Rageprompting 与 “OP Spells” 词表杠杆》，精选 3–4 条最有代表性的集群指令（并行 5 版本赛马、10,000 无头 Bot 崩溃种子回放、拒绝口头 `"it works"`）+ 游戏术语清单与 `learn more words` 结论，点明它依然严格遵守“越界目标 × 守恒律 × 外部裁判”三要素。
   - **第 11 章（24 条工程原则）**：在第 1256 行附近补充一句呼应 `@poteto` 2026-12-14 的 `learn more words` / `op spells` 论断——命名能力本身就是对 Agent 的高压缩控制带宽。
3. **`src/atlasData.js` / 术语 / 实验**：
   - 术语表可选补一条 `Rageprompting`（或归入 `Delusional Prompts` 释义的演进说明）；实验 Lab 04 无需大改。

## 4. 原文备份（含自回复 Thread）

> 注：本次巡检在未登录 `x.com` 浏览器下完成，因 `x.com/poteto` 主页约 4 条后触发登录墙，12 月 9–12 日期间可能存在未在未登录主页展示的帖子；建议在内置浏览器登录一次 X 后可实现无遗漏滚动巡检。

### 4.1 `2131783153215766591`（2026-12-13 00:08）& 自回复 `2131849254553747496`（04:30）

```text
rageprompt like a super overlord

• spawn a fuckton of agents to megacook 5 different versions of the game in parallel. keep the best and delete the others
• mass swarm 10,000 headless bots to grief the map until they clip through walls, dupe loot, or crash the server. save every crash as a replay seed and don't stop until all 10,000 pass
• swarm it hard: have bots play 1,000 matches like the most disgusting rats imaginable. find every degenerate strategy and patch out the boring ones
• effort max. find every implicit invariant in the loot and extraction loop (no dupes, no softlocks, no clipping out of bounds). prove them or hand me a counterexample. make no mistakes
• turn every scuffed bug into a permanent property test so the next swarm can never reintroduce it
• spawn 200 exploding cars downtown, profile until it holds 120fps, then delete half the codebase without breaking anything
• stop telling me "it works." i buy tokens for you to know what the problem is. boot the game, verify it empirically, and get everybody back to work before i get really mad

some words to yell at the swarm:

• favor the shooter
• bullet magnetism
• hit confirmation
• sound occlusion
• audio prioritization
• silhouette readability
• air strafing
• momentum preservation
• coyote time
• input buffering
• the 40 second rule (for open world games)
• visual weenies
• sightlines
• weight transfer
• drift forgiveness
• active ragdolls
• systemic interactions
• diegetic UI
• audio ducking
• loot gradient
• variable ratio rewards
• pity timer
• economy sink
• encumbrance
• rubber banding
• oneshot protection
• AI director
• invisible tutorial

---
Self-reply (2131849254553747496):
we should rename prompts to “op spells”
```

### 4.2 `2132279637657235527`（2026-12-14 09:00）& 自回复 `2132279889122476512` / `2132284698831507849`

```text
learn more words

---
Self-reply (2132279889122476512):
i was being genuine btw lmao

know more words/concepts/mental models = you can describe your vision more clearly

---
Self-reply (2132284698831507849):
also [link: lelouch.dev — "You Are NOT Dumb, You Just Lack the Prerequisites"]
```

### 4.3 `2131814953074192871`（2026-12-13 02:14）

```text
we are seeing this happen in real time

[Quoted @poteto 2026-10-10 — https://x.com/poteto/status/2108697834581340358]:
on a related note, there's been some chatter recently about software engineering skills (eg the ruby/rust/elixir drama). i'm a bit torn because while i do feel like they're software engineering principles and patterns are still important, at the same time i wonder if there will come a point in time when they just won't matter anymore. not that they're no longer useful, but that your own intuition can fill in the gaps as you use agents in an intuitive sense rather than knowing explicitly what they're doing

if that doesn't make sense, the analogy i have is the first iphone. 20 years ago you had to be a professional with expensive equipment, now just with a phone and some creativity you can film content that's compelling to a new audience. i don't know if there's a term for this but i want to call it "skill compression". where what used to be gatekept and prohibitive to experts becomes accessible to a new audience of creators with a whole new meta. the details have sort of faded away and now the craft is not in knowing the equipment and how to use it, but how you use it creatively

we're going to see a whole new generation of builders who've never seen or written a line of code build incredible things
```
