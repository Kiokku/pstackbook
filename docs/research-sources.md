# `pstack` 背景资料与访谈语料库

本文件汇总电子书策划阶段从 **本地 Cubby 收藏库**、**`@poteto` 本人 X 长文/帖子**、**其他技术博主 X 解读** 与 **公开深度长文/访谈** 中收集到的全部核心资料，并标明每份资料在全书章节中的映射位置，确保后续编写时严格区分**仓库规则**、**作者本人观点**与**社区二手解读**。

---

## 一、本地 Cubby 仓库收集（已归档全文至 `docs/sources/`）

通过 `cubby` CLI 检索（`pstack` / `poteto` / `土豆姐` / `Lauren Tan` / `Grok Bot` / `statechart` 等）并扫描近期 X/微博收藏，共精准命中并导出 4 条一手/译文核心资料：

| 本地归档 | 来源平台与日期 | 标题 / 主题 | 核心价值 | 映射到电子书 |
|---|---|---|---|---|
| [cubby-poteto-guide-pt1.md](./sources/cubby-poteto-guide-pt1.md) | `x:2094457600259842065`<br/>2026-08-31 (`@lauren` 原文全文 18.6KB) | **The Complete Guide to pstack Pt. 1** (*Verification is all you need*) | 详述月合 2,000+ PR 的底气来源、Grok Bot 园丁角色、验证基础设施三件套（Verify Skill + 小 CLI + Feature Map）、CDP/Simulator 技术栈优势、`/swarm` 压测与每日 `/maintain-verification-skill` | 第 01、02、08 章 |
| [cubby-poteto-automate-everything-grok-bot.md](./sources/cubby-poteto-automate-everything-grok-bot.md) | `weibo:5367038013866910`<br/>2026-11-19 (`@蚁工厂` 译文全文 12.2KB) | **用 Grok Bot 自动化一切**（对应 `x.com/poteto/article/2123159537016533493`） | 拆解自动化底层心法：**目标 vs 流程**（不要把流程误当目标）、教会 Bot 像你一样思考（反问隐含判断）、数据数字化与跨系统唯一 ID、事件/定时 Routines | 第 10 章（外环） |
| [cubby-poteto-short-posts.md](./sources/cubby-poteto-short-posts.md) | `x:2102050467505430555`<br/>2026-09-21 (`@lauren`) | **How I shipped 2,500 PRs last month to production** | 原定 Cursor Compile London 演讲，公开于 X，引入信任阶梯与高吞吐质量闭环 | 序章、第 01 章 |
| [cubby-poteto-short-posts.md](./sources/cubby-poteto-short-posts.md) | `x:2113398433977659654`<br/>2026-10-22 (`@lauren`) | **`/statechart` 伴生技能预告** | 说明如何用 Pele 渲染状态图并与 `/create-formal-verification-skill` 的规范做核对 | 第 09 章 |

---

## 二、`@poteto`（Lauren Tan）本人 X 长文、演讲与核心帖时间线

> 访问说明：通过浏览器实测，`x.com/poteto` 主页与各独立 `/status/...`、`/article/...` 均可直接访问；X 的 Articles 标签页和站内搜索触发登录墙（未绕过），具体文章链接结合检索与书目验证后逐一在 `x.com` 上核实。

### 2.1 六篇核心长文与演讲

1. **How I Use Cursor**（2026-05-26 · 570K 浏览）· `https://x.com/poteto/article/2058975157503570132`
   - 对比纯 CLI（Claude Code）与 Cursor 3 Agents Window：多模型对抗评审（Opus 写前端 + Codex 做系统 + 多模型 Subagents）、快速上下文压缩、GUI/Design Mode 优势；阐释 `pstack` 诞生前的演进背景。
2. **Loops You Can Trust**（2026-06-25 · 200K 浏览）· `https://x.com/poteto/article/2069824386283319343`
   - **`pstack` 起源故事**：为了解决 Cursor Agents Window（代号 `glass`）的 Electron 4GB 内存崩溃，借用 Andy Grove《格鲁夫给经理人的第一课》里的“三分钟鸡蛋”瓶颈理论与“管理杠杆”概念，打造了第一个验证技能 `/control-glass`（CDP + 截图/视频/CPU & Heap Trace）。
   - 金句：没有验证闭环的并行只会制造 *“compounding slop and more work for humans”*；*“start with nothing... codify failure modes into skills when they repeat.”*
3. **The Complete Guide to pstack Pt. 1**（2026-08-31）· `https://x.com/poteto/article/2094457600259842065`（Cubby 已存全文）
   - 核心主题：**Verification is all you need**（手、眼与物化记忆 Feature Map）。
4. **The Complete Guide to pstack Pt. 2**（2026-09-10 · 770K 浏览）· `https://x.com/poteto/article/2097732320606507506`
   - 披露 8 月实际向生产环境合入 **2,462 个 PR**。
   - 核心主题：**The art of supervising someone smarter than you**（写代码前的上半场）：间接提示与 `/in-your-own-words`（防止把自己的猜测塞进 Prompt）、`/teach` + `/how` + `/why` + `/recall` 构建心智模型、反向工作法（以 SpaceXSI 内部桌面框架 **Dune** 为例先写 README/教程再倒推代码，结合 Diátaxis 四象限与 `/unslop`）、原型探路与 `/architect`。
5. **Coding is dead, long live Coding**（2026-09-26 · 190K 浏览）· `https://x.com/poteto/article/2103571281014861957`
   - 引用 Thorsten Ball，反思软件工程重心从“手写代码工艺”转向“用自然语言、上下文、架构约束与验证系统表达意图”。
6. **All Code Is Slop (Except Mine)**（AI Engineer 演讲，2026-11-15 置顶帖）· `https://x.com/poteto/status/2121673563489140863`
   - 提炼出极具传播力的视觉口号：**“Review Proof, Not Code”** 与 **“The Poteto Pyramid”**（结构硬约束金字塔）。

### 2.2 关键短帖与演进里程碑（按时间序）

| 日期 | 主题 | URL | 核心观点 / 对应技能 |
|---|---|---|---|
| 2026-07-19 | **Organic architecture** | `https://x.com/poteto/status/2078527882499150286` | “无限只拿键盘的猴子”淘汰了靠 Code Review 维持代码规范的时代；强类型与编译器报错胜过更多 `AGENTS.md`（*“the best rules are in your code”*） |
| 2026-08-17 | **Correction hierarchy** | `https://x.com/poteto/status/2089067865098113024` | 纠错杠杆四级排序：① 架构与数据结构彻底消除 → ② Lint/测试进 CI → ③ Skill/Rule 文本 → ④ 人工 Review 兜底（标注 `ngmi`） |
| 2026-08-21 | **Every team needs a gardener** | `https://x.com/poteto/status/2090546476464451907` | 盯住 PR 流里的代码坏味道（一周第三个 `isRecord`、像藤蔓一样蔓延的 lint ignore）；*“every weed you pull becomes a rule, so it can't grow back”* |
| 2026-09-12 | **Evals** | `https://x.com/poteto/status/2098641104480678281` | 改进 `pstack` 靠 `eval` 盲测剧本，而非主观感觉 |
| 2026-10-04 | **`/correct` & `/benchmark-checklist`** | `https://x.com/poteto/status/2106542593656111276` | `pstack 0.15.9` 引入 `/correct` 与借鉴 Brendan Gregg 的 `/benchmark-checklist`；把高频 Commit 比作盆景，必须用约束修剪 |
| 2026-10-07 | **First mile & Last mile / Sandcastle** | `https://x.com/poteto/status/2107510472601985336` & `2107527180263829827` | 外环分工：Grok Bot（连接器 + Routines）决定做什么，Cursor Cloud Agent + `pstack` 复现/修复/Fuzz/自动合入；展示发布机器人 `Sandcastle`（仓库中对应 `benny`） |
| 2026-10-09 | **Volume does matter（回应 `@emilkowalski`）** | `https://x.com/poteto/status/2108290818746528017` | **直接回应《感知之书》原技能作者 Emil Kowalski**：前沿模型让每个工程师都能成为“Coding Machine”；工程师的工作不再只是写软件，而是**打造制造软件的机器** |
| 2026-10-14 | **`/in-your-own-words`** | `https://x.com/poteto/status/2110047236369547621` | 把“用你自己的话复述目标与问题”固化为独立 Skill |
| 2026-10-15 | **10 秒快速上手** | `https://x.com/poteto/status/2110757066709356851` | 三步入门：`/setup-pstack` → `/poteto-mode` → `/poteto-help` |
| 2026-10-19 | **形式化验证** | `https://x.com/poteto/status/2111926622278521253` | 发布 `/create-formal-verification-skill`（支持 TLA+、Rust Kani、Bend 等），已用 TLA+ 抓出真实线上 Bug |
| 2026-10-30 & 11-09 | **`/statechart` 与隐式状态机** | `https://x.com/poteto/status/2115880102601101414` & `2119521036660314339` | TLC → IR → Mermaid 状态图编译器（配 `pele.run` 样式），开发自身时就抓出 2 个真 Bug；联用策略：先找代码里所有隐式状态机，按子系统生成形式化验证技能并出图 |
| 2026-11-29/30 | **Delusional Prompts（许愿式编程）** | `https://x.com/poteto/status/2126754224843473374` | 479 万浏览爆款帖（获 `@elonmusk`、`@DanielMiessler` 转评）：提出 4 条高上限目标提示词（提速 100 倍 / 无损删掉一半代码 / 历史 Bug 全转属性测试 / 找出并形式化证明所有隐式不变量）；热评翻车案例印证“目标可以异想天开，验证绝不能糊弄” |
| 2026-12-01 | **Cursor 更名 Grok Build 与 `dune` 6 周重写** | `https://x.com/poteto/status/2127474814063645003` | `@paulr_co` 先用 Agent Swarm 做出 PoC，复用 Grok Bot 同一套 `dune` 桌面框架，团队通过 multiplayer Projects 约 6 周从零重写到全功能对齐，速度提升 3–10 倍、内存更低 |
| 2026-12-04 | **`pstack v0.15.51`：`/no-prose` 与 `eval.md` 升级** | `https://github.com/cursor/plugins/pull/1422` (`aa9d1dfe`) | 新增第 60 个技能 `/no-prose`（审计 `AGENTS.md`/规则/技能文本，能硬编码的先下沉，剩余散文跑 3 组盲测消融、不达标硬删）；`eval.md` 升级为预注册、负对照、留一消融、互换顺序防位置与长度偏见、`k >= 2` 重复实验与转录本防污染审计 |
| 2026-12-06 | **发布园丁 Bot `samwise`（底层基于 `pstack`）** | `https://x.com/poteto/status/2129302748898484386` · `https://x.ai/bot/XVhPCRTLUKviN4Lr4-AlP` | 一键可装的“代码库园丁” Grok Bot Routine，巡检新进 PR 与仓库杂草并固化为规则，保持代码库确定、可验证且省 Token；评论区 `@MxSchleper` 晒 91% 周额度提醒落地须权衡 Token 预算 |
| 2026-12-06 | **集中式软件工厂 = 计划经济（与 Zach Lloyd 交锋）** | `https://x.com/poteto/status/2129382835240710394` & `2129627282386071756` | 驳斥管理层自上而下管死工作流的“集中式软件工厂”；回应 Warp CEO `@zachlloydtweets` 时精准界定：核心基建应由一线工程师而非 CTO/VPE 定义；避免多 Bot 撞车靠沟通而非审批官僚；“未来的模型不需要集中式工厂” |
| 2026-12-06 | **转赞 `@Ibelick` 的 `extract-taste` 技能** | `https://x.com/poteto/status/2129499522242146793` | 认可从视觉参考自动提取排版、组件、布局与动效设计语言的社区技能思路 |
| 2026-12-08 | **“软件工厂”收官长帖：7 层确定性软件工程清单** | `https://x.com/poteto/status/2130046873268334977` & `2130048297712636033` | 34.9 万浏览、6,902 收藏：称“software factory”已被稀释成空话，从 AIE 演讲提炼 7 层确定性技术全景（代码库形状 / 静态分析 / 少单测多集成与变异差分测试 / 形式化方法 / 运行时与 DST / 密封构建反馈闭环 / 极小切片且必经 Eval 的 Agent 判断），强调不锁厂商、用自己的代码造工厂；自评“Always has been”宇航员梗图点破“软件工厂其实就是扎实的软件工程” |
| 2026-12-09 ~ 12-11 | **五层工程师杠杆模型与“编程语言即 Agent Harness”** | `https://x.com/poteto/status/2130810986537885779` · `2130820658011517434` · `2131223616629191101` · `2130416612415328414` | 发布 5 层依赖图：下两层（`consumer with taste` / `product engineer`）因“人人都能造东西”正在融合，工程师须上移至上三层（`framework author` / `library maintainer` / `language designer`）获取更高杠杆；宣布自研新语言（4 万票投票中 `potetolang` 占 42%），点破“the language you choose is a form of agent harness”；自评“turns out computer science is not dead after all”，并以 Uber 内部 `Vibe` 平台（2.5 万用户造出 3 万+ AI 应用）作现实印证 |

---

## 三、深度访谈与第三方技术博主解读

### 3.1 长访谈（YouTube / 播客）
- **Matt Pocock × Lauren Tan (`@poteto`)** — *LIVE: Poteto (creator of pstack) on shipping 1,000's of PR's a month at SpaceX*（2026-10-03）· `https://www.youtube.com/watch?v=MN9dGgmLyso`
  - 最系统的一次口述访谈：完整展开**信任阶梯（5 级）**、**米其林后厨（4 阶段）**、**内外双环（借用 Netflix“给上下文少微操”管理原则）**、**抽样审查替代全量 Review**，以及 **“模型越强，Skill 应该越写越短”**（把命令下沉进 CLI，Skill 只留步骤与判断点）。
- **Latent Space × Lauren Tan (`@poteto`) & Matt Palmer (`@mattyp`)** — *Deep Dive on Grok Bot 1.0*（2026-12-04 · 63 分钟）· `https://x.com/poteto/status/2128726142148628828`
  - 披露 10 月团队合入约 **11,000 个 PR**，且拆出真实构成：**新功能不到 20%，约 80% 是 Bug 修复、体验打磨、可靠性与性能提速**；展示 Bot-to-Bot 外环协作（`@poteto` 的 Bot 与同事的 Bot 在 Slack 中直接对话产出 PR、Bot 旁听会议主动提出性能优化建议、移交云端 Projects Agent）。

### 3.2 深度技术长文与 X 博主解读

| 作者 / 平台 | 标题 / 链接 | 核心贡献与独特视角 |
|---|---|---|
| **Barnaby Robson**（个人博客，2026-10-05，11-21 更新） | *On pstack: the skills behind 2,500 PRs a month, and the mental models behind the skills*<br/>`https://barnabyrobson.org/on-pstack/` | **目前质量最高的英文系统综述**：将 Lauren 散落的访谈与 X 帖子归纳为 **6 大心智模型**（米其林后厨、信任阶梯、内外双环、园丁、手眼与地图、百次测量一次切割），并做了完整包资产与依赖关系盘点 |
| **Flavio Copes**（个人博客，2026-09-29） | *A deep dive into pstack*<br/>`https://flaviocopes.com/pstack/` | 偏实战工程师入门视角：解释为什么 `poteto-mode` 是路由器、为什么它在 Cursor 内部一周运行超 9,000 次，以及跨宿主迁移到 Claude Code / Codex 的实践 |
| **Matt Van Horn (`@mvanhorn`)**（X Article，2026-10-17） | *Who Is Lauren Tan, aka Poteto?*<br/>`https://x.com/mvanhorn/article/2111481455906103390` | 人物与背景脉络最完整：点出 `pstack` 名字是对 Garry Tan `gstack` 与“土豆袋（potato sack）”的双关；同时给出了很有价值的**批判对比**——为什么 Lauren 能“不写 `plan.md`”，前提是她的 **Dune** 架构已把非法状态锁死，普通烂代码库盲学“不做计划”反而会翻车 |
| **蓝哥AI (`@0xlangeai`)**（X 长文上下篇，2026-09-11 & 09-15） | 上篇：`https://x.com/0xlangeai/status/2097839261039153381`<br/>下篇：`https://x.com/0xlangeai/article/2099696775263396192` | 极佳的中文语境解读：将 `pstack` 定位为“Agent 之上的软件工程操作系统”，用清晰公式点破“无验证并行 = 10 倍人工 QA 积压”，并深度拆解 Pt. 2 的原型探路与间接提示 |
| **klöss (`@kloss_xyz`)**（X，2026-11-01） | *5-step pstack quickstart*<br/>`https://x.com/kloss_xyz/status/2116801916172914906` | 5 步极简落地清单（安装 → setup → `AGENTS.md` → `create-verification-skill` → `/poteto-mode` + `/verify-app`） |
| **nogu (`@_nogu66`)**（X，2026-08-30） | `https://x.com/_nogu66/status/2094075342663381344` | 冷静提醒：`pstack` 的威力源于作者深厚的软件工程判断力，而不是魔法 Prompt；盲目照搬不建立自己的工程标准无法复现效果 |
| **Eric Litman (`@ericlitman`) & Bessi S (`@LLMpsycho`)**（X，2026-10） | `open-pstack` (`2109351456159494631`) & `pstack-claude` (`2110637801272439262`) | 印证 `pstack` 的跨生态影响力与社区对 Claude Code / Codex / OpenCode 适配的强烈需求（目前上游官方已直接内置 `harness/pstack/`） |

---

## 四、核心心智模型 × 章节映射矩阵

| 心智模型 / 主题 | 主要来源 | 重点落位章节 |
|---|---|---|
| **米其林后厨（4 阶段）& 信任阶梯（5 级）& 三分钟鸡蛋 & 软件工厂之争 & 五层杠杆模型** | Matt Pocock 访谈 + *Loops You Can Trust* + *2,500 PRs* + *Planned Economies* 交锋 + Latent Space *11,000 PRs* + 五层工程师杠杆图与 Uber `Vibe` 案例 | 第 01 章 |
| **园丁思维 & `samwise` & 有机架构 & 纠错金字塔 & 编程语言即 Harness & `/no-prose`** | *Every team needs a gardener* + `samwise` + *Organic architecture* + *Correction hierarchy* + *All Code Is Slop* + PR #1422 + *Language as Agent Harness* (`potetolang`) | 第 02 章 |
| **单入口路由 & Delusional Prompts & 跨宿主生态（含 Grok Build 更名）** | *How I Use Cursor* + *10-second tutorial* + *Delusional Prompts* + *Grok Build `dune` 重写* + `docs/harness/claude-code.md` | 第 03、04 章 |
| **监督比你更聪明的人（先理解、间接提示、README 驱动、代码即 Spec）** | *Complete Guide Pt. 2* + `@mvanhorn` 批判对照 + `@0xlangeai` 下篇 | 第 05、06 章 |
| **反 Slop 洁癖 & 注释治理 & 工程底线** | `comment-sicko` + `/unslop` + `/blast-radius` + `/benchmark-checklist` (Brendan Gregg) | 第 07 章 |
| **手、眼与物化记忆（Verification is all you need）** | *Complete Guide Pt. 1* (Cubby 全文) + *Loops You Can Trust* + *Review Proof, Not Code* | 第 08 章 |
| **当测试够不到：形式化验证（TLA+/Lean 4）与状态图可视化** | `@poteto` 10-19 / 10-22 / 10-30 / 11-09 帖 + `statechart` 源码 | 第 09 章 |
| **内外双环（First/Last Mile）& Bot-to-Bot & `samwise` / `benny`** | *用 Grok Bot 自动化一切* (Cubby 全文) + *First/Last mile* + Latent Space + `samwise` + `automations/benny` | 第 10 章 |
| **高压缩方向盘（24 原则）& `/no-prose` 消融减法 & 科研级盲测 Eval** | Matt Pocock 访谈 (`1:03:47`) + PR #1422 (`/no-prose` & `eval.md`) + `docs/guide/08-09` | 第 11、12 章 |
