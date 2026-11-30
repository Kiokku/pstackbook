# `pstack` 仓库深度分析报告

- **上游仓库**：`https://github.com/cursor/plugins/tree/main/pstack`
- **分析快照**：`v0.15.49` · commit `4d5593ed7f5d978ab643800443aad3d8c131d289`
- **作者**：Lauren Tan（`@poteto`，曾任 Meta React Core Team / Netflix / Cursor，现任 SpaceX AI Principal Engineer，负责 Grok Bot）
- **许可协议**：MIT
- **分析日期**：2026-11-30

---

## 1. 一句话定位：它不是“Prompt 合集”，而是一套 Agent 工程操作系统

与 `emilkowalski/skills`（聚焦前端 UI 与动效设计单一领域、19 个各自独立的长篇技能）完全不同，**`pstack` 是一套面向 AI Coding Agent 的高严谨度软件工程操作系统**。

它的核心主张不是让 AI 更快地生成更多代码（LOC），而是：**“If you want to go fast, go deep first.”**（想要快，先做深）。当单个 Agent 能在严格约束和真实证据下闭环工作时，你才拥有“无畏并行（Fearless Parallelism）”的底气——可以同时拉起多个 Agent、多个项目甚至过夜自动循环，而不会把代码库变成“Slop 垃圾场”。

### 与 `emilkowalski/skills`（`ui-motion-book`）的结构对比

| 维度 | `emilkowalski/skills` | `cursor/plugins/pstack` | 对电子书架构的影响 |
|---|---|---|---|
| **领域属性** | 垂直领域（UI 工艺、动效曲线、组件手感） | 横向方法论（软件工程全生命周期 + Agent 协作与组织架构） | 读者需要的不仅是技巧，更是“为什么这样管理 Agent”的心智模型 |
| **资产规模** | 19 个较长 `SKILL.md`（单篇 100–300 行） | **59 个 `SKILL.md`**（总计仅 2,045 行，其中 28 个在 7–21 行）+ **22 个 Playbook** + **2 个 Agent** + **10 篇 Guide** + **1 套 Automation（Benny）** + **6 组可执行脚本** | **绝不能照搬“一 Skill 一章”**（否则会拆成 59 个极碎的短章），必须按**心智模型 + 工作流阶段 + 可组合技能簇**组织 |
| **交互关系** | 技能间相对独立，按主题查阅 | **强路由、强编排、强依赖**：1 个主路由 `/poteto-mode` 动态调度 22 个 Playbook、35 个操作技能、24 条原则和 2 个 Subagent | 电子书必须可视化展示“路由—剧本—技能—原则—子 Agent”的联动关系 |
| **知识完备性** | `SKILL.md` 自身信息密度极高，基本自洽 | `SKILL.md` 刻意压缩得极短（Lauren 认为强模型时代 Skill 应越写越短，只留流程与判断点），**背后的哲学、隐喻与血泪教训藏在作者的 X 长文、演讲和访谈里** | 电子书必须把“仓库原文”与“作者访谈/长文心智模型”双轨编织，同时严格区分“仓库规则”与“作者观点/外部解读” |
| **交互实验形式** | 物理直觉实验（缓动曲线、弹簧拖拽、裁切、帧预算） | **工程决策与工作流沙盒**（路由决策器、纠错层级天平、信任阶梯演进、验证闭环模拟器、多模型 Arena/Interrogate 机制图、状态机反例路径演示、去 AI 味对照器等） | 交互实验要从“手感实验室”升级为“工程判断与 Agent 协作推演室” |

---

## 2. 仓库四层架构全景

```mermaid
flowchart TB
    subgraph L1["Layer 1: 入口与配置 (Front Door & Harness)"]
        PM["/poteto-mode<br/>主路由 · 非妥协规则 · 原则索引 · 模型策略"]
        SP["/setup-pstack<br/>模型角色映射与推理预算"]
        PH["/poteto-help<br/>问答路由与提示词模板"]
        CC["docs/harness/claude-code.md<br/>跨宿主映射表 (Cursor ↔ Claude Code)"]
    end

    subgraph L2["Layer 2: 知识与编排库 (Playbooks · Skills · Principles)"]
        PB["22 个 Task Playbooks<br/>调研/修复/功能/重构/性能/爬山/交付/过夜"]
        SK["35 个操作与元技能<br/>理解 · 设计 · 构建 · 验证 · 净化 · 元进化"]
        PR["24 条 Principle Skills<br/>Core(10) · Arch(6) · Verify(5) · Delegate(2) · Meta(1)"]
    end

    subgraph L3["Layer 3: 执行运行时与工具杠杆 (Execution & Levers)"]
        AG["2 个专职 Agent<br/>poteto-agent · comment-sicko"]
        WK["worker.md<br/>所有子 Agent 的铁律契约"]
        SC["可执行脚本杠杆<br/>statechart (TLA+/Lean4) · watch-pr · worktree-audit · log.sh"]
    end

    subgraph L4["Layer 4: 外环自动化与产品扩展 (Outer Loop)"]
        BN["automations/benny/<br/>Slack Issue 分诊 → 复现 → 草案修复"]
        MB["/make-bot-ui<br/>通过 Webhook 唤醒 Grok Bot 的控制面板"]
    end

    L1 --> L2
    L2 --> L3
    L4 -.-> L1
```

### 关键架构设计洞察

1. **“一个入口管全部”的渐进披露设计**
   - 正常使用不需要记住 59 个技能名：用户只输入 `/poteto-mode <目标 + 验收标准>`，主路由负责匹配 22 个 Playbook 之一，把步骤写入 TodoList，并在对应步骤按需加载子技能与叶子原则（`principle-*` 设置了 `disable-model-invocation: true`，平时不乱触发，只在主路由命中条件时“按需整篇精读”，避免上下文污染）。
   - 每一条被应用的原则，Agent 都必须在回复中显式说明“这条原则改变了哪一个具体决策”——防止口号式引用。
2. **`worker.md`：解决“子 Agent 失忆与越权”的统一契约**
   - `poteto-mode` 强制要求启动任何子 Agent 或 Project Worker 时，首行必须是 `Read <path>/worker.md before anything else.`。
   - 原因非常工程化：Slash Command 加载的规则不会自动继承给子 Agent。`worker.md` 规定了子 Agent 的底线：以 kickoff 的标准为完整标准（不私自加戏）、不问人类可逆决定、PR 直接 Ready for Review 且正文不超过 40 行、证据放文件或评论里。
3. **默认“全新子 Agent”（Fresh Subagents by Default）与多模型协同（Multi-Model Panels）**
   - 返工、重试、修 Bug 默认拉起**全新子 Agent**（带原始 Brief + 之前报告），而不是在污染的上下文里反复 Resume；只有在需要保留昂贵的本地状态（未提交更改、运行中的进程）时才 Resume。
   - 默认角色路由：代码/文档/判断用 `Opus 5.5 xhigh-fast`；机械批处理与独立验证用 `Opus 5.5 high-fast`；对抗评审（`/interrogate`）与设计竞技场（`/arena`）采用跨厂商三模型评审团（`Fable 5.2` + `Opus 5.5` + `Gemini 4 Neon`），防止单一模型盲区。
4. **“没有 Planning Skill”的反共识立场**
   - README 明确写着：**“personally, i don't believe in planning. the best spec is code.”**
   - 这不是反对思考，而是反对“没有证据支撑的纸上长篇计划（给人进步的错觉）”。`pstack` 的替代路径是：**先理解（`/how` `/why` `/in-your-own-words`）→ 写 README/原型探路（`/architect` `/arena` `prototype`）→ 等设计在代码里尘埃落定后，才生成可逐项勾选验收的 `multi-phase-plan`**，落地后即删。
5. **“作者不能当自己的验收者”的独立验证制度**
   - 在 `shipping` 和 `autopilot-full` 剧本里，明确规定：**写代码的 Agent 的自测不算 Verdict**，绿色的 CI 和普通 Bot Review 也不算 Verdict。必须由**没有写过这段代码的独立云端验证 Agent** 带着 `control-ui`/`control-cli` 按真实用户视角跑一遍，给出 `PASS / PASS+NOTES / FAIL`，且使用 `git patch-id` 跟踪补丁一致性。
6. **把形式化验证（TLA+ / Lean 4）拉进日常开发流**
   - 这是 `pstack` 最硬核的新演进：`/create-formal-verification-skill` + `/maintain-formal-verification-skill` + `/statechart`（内置完整 TypeScript 编译器、TLC 模型检查器封装与 Lean 4 证明树提取器，总计 40+ 源码文件与测试语料库），专门用来捕捉单元测试覆盖不到的并发、状态机顺序与不变量 Bug，并把最短反例路径画成人类可读的 Mermaid 状态图。
7. **自带完整官方指南（10 篇 `docs/guide/`）与跨宿主适配（Claude Code）**
   - `pstack` 仓库本身已经包含 10 篇高质量英文指南（`01-setup.md` 到 `10-recipes-and-pitfalls.md`，带 6 张概念插画），以及 `docs/harness/claude-code.md`（把 Cursor 工具名、模型 slug、subagent 参数精确映射到 Claude Code）。
   - 同时显式声明了**“未打包依赖”**：`/deslop`、`control-ui`、`control-cli` 来自同仓库另一插件 `cursor-team-kit`；`/loop`、`/create-skill` 是 Cursor 内置能力。电子书必须讲清楚这些边界，否则读者照抄命令会踩坑。

---

## 3. 仓库资产完整清单

### 3.1 35 个操作与元技能（按功能域聚类）

| 功能域 | 技能名 | 行数 | 核心职责 | 关键依赖 / 联动 |
|---|---|---:|---|---|
| **一、入口、配置与帮助 (3)** | `poteto-mode` | 110 | 核心路由、非妥协纪律、24 原则触发索引、多模型与子 Agent 调度 | 调度全部 22 Playbooks & `worker.md` |
| | `setup-pstack` | 80 | 检测可用模型，配置预算与角色映射表（`pstack-models.mdc`） | 被全部路由/评审技能读取 |
| | `poteto-help` | 163 | 只回答用法并给可直接发送的提示词，绝不偷跑消耗 Token | 引用 `prompting.md` & `recipes.md` |
| **二、对齐与理解代码 (7)** | `in-your-own-words` | 7 | 用大白话复述用户目标与根问题，写代码前拦截误解 | 被 `interrogate` 等调用 |
| | `sharpen` | 16 | 把需求变深而非变大，重写提示词 | 独立使用 |
| | `reframe` | 16 | 借用相邻领域成熟术语重述问题（找专家词汇） | 独立使用 |
| | `how` | 21 | 只读探索子系统运行机制，产出给资深工程师看的心智模型 | 派发只读 Subagent |
| | `why` | 9 | 从 Git 历史/PR/讨论（而非仅代码）考证“为何如此设计”，标注推断 | 可调 `how` |
| | `teach` | 21 | 融合 `how` + `why` + `unslop`，把机制与权衡真正讲懂 | `how`, `why`, `unslop` |
| | `recall` | 35 | 从本机历史聊天转录 + 共享记录（Issue/回滚/事故）重建工作上下文 | `why`；区分 `session-pickup` |
| **三、架构、探索与并行 (5)** | `architect` | 11 | 先画 2 套类型/签名/边界方案，择优（单所有权、单做法、调用方知晓最少） | 大改动升级至 `arena` |
| | `arena` | 48 | 多模型并行竞标（Frame → Fan out → Cross-judge → Pick → Graft → Verify），取优嫁接 | 多模型评审团 |
| | `swarm` | 41 | N 个并行 Worker 切片覆盖 / 竞速 / 模糊测试（Fuzzing），聚合单一报告 | `swarm workers` 模型 |
| | `interrogate` | 31 | 跨模型对抗性评审，只保留**有运行证明**的缺陷发现，只报告不修改 | `in-your-own-words`, `arena` 评审团 |
| | `figure-it-out` | 52 | 无现成剧本时的“元剧本设计器”：定可证伪验收、分阶段、挂决策日志 | `architect`, `arena`, `show-me-your-work` |
| **四、构建、测试与风控 (4)** | `tdd` | 42 | 仅在测试路径廉价清晰时，先写必败回归测试再修复；不教条强推 | `bug-fix` 剧本 |
| | `typescript-best-practices` | 31 | 辨别联合、品牌类型、构造式建模，让非法状态不可编译 | `principle-type-system-discipline` |
| | `blast-radius` | 50 | 超越 diff 范围寻找改动可能击穿的远端调用点，运行真实代码证明安全 | `how`, `why`, `arena` |
| | `benchmark-checklist` | 39 | 性能数字审查清单（瓶颈、调优、上限、误差、可复现性、真实做功） | `principle-explain-the-number` |
| **五、验证基础设施与形式化验证 (5)** | `create-verification-skill` | 44 | 访谈代码库，为项目生成“手和眼”（CLI 驱动器 + Feature Map） | `references/feature-map-example/` |
| | `maintain-verification-skill` | 39 | 定期把 Feature Map 与源码/真实应用核对，区分文档漂移与产品回归 | 只改验证技能，不改业务代码 |
| | `create-formal-verification-skill` | 43 | 针对测试难触达的高危属性（并发/状态序），生成 TLA+/Lean4 等形式化验证技能 | 默认联用 `statechart` |
| | `maintain-formal-verification-skill` | 58 | 同步代码变更与形式化模型，防止“模型过时但检查仍绿”的假证明 | 输出 `in sync / updated / bug / blocked` |
| | `statechart` | 138 | 运行 TLC 检查 TLA+ 或提取 Lean 4 证明树，渲染为 Mermaid 状态图与最短反例路径 | `scripts/statechart.ts` 等 40+ 文件 |
| **六、代码洁癖、沟通与审计 (6)** | `no-comments` | 24 | 召唤 `comment-sicko` 清除赘余注释与凑合代码（Workaround），把真约束编码进结构 | `comment-sicko`, `architect`, `how`, `why` |
| | `unslop` | 40 | 剔除文本中的 AI 腔（破折号连接、空洞套话、虚假对称等） | 应用于所有回复与文档 |
| | `technical-writing` | 70 | 分层技术写作标准：Diátaxis 四象限 + Google 风格 + STE 规则 + 全球英语 | `how`, `unslop` |
| | `bro` | 7 | 把上一条回复去掉行话，说人话 | 读取上条回复 |
| | `ketchup` | 43 | 快速让离开一段时间的你赶上进度：变了什么 + 哪些决策在等你拍板 | 只读，采用 `bro` 口吻 |
| | `ketchup-video` | 29 | 在 `ketchup` 基础上生成带字幕的短视频幻灯片汇报 | `ketchup` |
| | `show-me-your-work` | 82 | 面向长耗时/无人值守任务的 TSV 决策日志（what/why/evidence/result） | `scripts/log.sh` + 模板 |
| **七、系统进化、个性定制与外环 (4)** | `correct` | 32 | 扫描历史提交/回滚/评论，归类重复犯错，按**架构→类型→Lint→测试→文档**层级根除 | `principle-encode-lessons-in-structure` |
| | `reflect` | 17 | 复盘当前会话转录，由三模型评审员将教训精准路由到现有 Skill 的具体修改 | 三模型评审 |
| | `automate-me` | 104 | 挖掘你近期聊天记录中的工作习惯，生成专属 `<your-name>-mode` 技能并开 PR | `create-skill`, `unslop` |
| | `make-bot-ui` | 115 | 构建带 Webhook 唤醒 Grok Bot 的定制控制面板（可选 Tailscale 暴露） | 衔接外环 Grok Bot 生态 |

> 注：按表中七大类合计为 `3 + 7 + 5 + 4 + 5 + 7 + 4 = 35` 个操作与元技能（其中沟通与审计类含 `show-me-your-work` 共 7 个）。

### 3.2 24 条工程原则（Principles）

| 类别 | 数量 | 原则列表 |
|---|---:|---|
| **Core（核心思考与取舍）** | 10 | `laziness-protocol`（懒惰协议：偏删不偏加）、`foundational-thinking`（底层数据结构先于逻辑）、`redesign-from-first-principles`（第一性原理重设计）、`attack-the-premise`（两次同门失败即质疑前提）、`subtract-before-you-add`（先减后加）、`minimize-reader-load`（最小化读者认知负荷）、`outcome-oriented-execution`（终态导向，不留过渡兼容层）、`experience-first`（体验优先于实现便利）、`exhaust-the-design-space`（无先例则穷举 2–3 套原型）、`build-the-lever`（造杠杆工具而非手搓） |
| **Architecture（架构纪律）** | 6 | `model-the-domain`（领域建模取代散落分支）、`boundary-discipline`（边界设防，内部信任类型）、`type-system-discipline`（让非法状态不可表示）、`make-operations-idempotent`（操作幂等，抗崩溃重试）、`migrate-callers-then-delete-legacy-apis`（同波次迁移并删除旧 API）、`separate-before-serializing-shared-state`（先隔离共享状态，万不得已再加锁） |
| **Verification（验证纪律）** | 5 | `prove-it-works`（对真实产物验真，拒绝“能编译”）、`fix-root-causes`（治本不贴创可贴）、`sequence-verifiable-units`（拆成逐个可验小的单元）、`test-behavior-not-implementation`（测可观察行为而非内部实现）、`explain-the-number`（解释每一个测量数字的瓶颈与真实性） |
| **Delegation（委派与协作）** | 2 | `guard-the-context-window`（保护主上下文窗口，重活丢给子 Agent）、`never-block-on-the-human`（可逆决策直接做再汇报，不为小事卡住人类） |
| **Meta（系统进化）** | 1 | `encode-lessons-in-structure`（第二次写同一条提示时，改写成 Lint/类型/脚本） |

### 3.3 22 个任务剧本（Task Playbooks）

按工作流自然阶段归为 6 组：
1. **调研与取证 (3)**：`investigation`（只读调查）、`runtime-forensics`（活体进程插桩诊断）、`trace-forensics`（离线 Trace/Profile 静态分析）
2. **设计与规划 (3)**：`prototype`（多方案原型对照）、`multi-phase-plan`（设计落定后的分阶段验收清单）、`visual-parity`（像素级基线视觉对齐，严禁篡改基线）
3. **日常构建与优化 (4)**：`bug-fix`（科学复现→根因→最小修复）、`feature`（追踪→架构→实现→验证）、`refactoring`（先钉死行为基线再动结构）、`perf-issue`（基于基线的性能定点优化）
4. **持续寻优与评估 (2)**：`hillclimb`（单变量改动→单次测量→保留或回滚的爬山循环）、`eval`（盲测实验设计，评估 Skill 改动是否真有效）
5. **交付、看护与全自动合入 (5)**：`opening-a-pr`（规范开 PR）、`babysit`（盯住 PR/CI/Review 直到可合并，含 `drive/threads-only/check` 三模式与 `bugbot-triage.md`）、`shipping`（独立云端验证 + 从根部连续合入已验栈）、`autopilot-stack`（自动跑栈但停在人工确认前）、`autopilot-full`（含独立验证 Swarm 的全自动合入）
6. **长程运行、接力与后勤 (5)**：`autonomous-run`（定义终态谓词 + `/loop` 持续推进）、`pause-safely`（安全断点提交与交接便签）、`session-pickup`（冷启动接管先前会话与分支）、`authoring-a-skill`（编写/校验新 Skill）、`worktree-cleanup`（借助 `worktree-audit.sh` 审计并安全清理 Git Worktree）

### 3.4 专职 Agent 与外环自动化

- **`agents/poteto-agent.md`**：标准代码与任务执行 Worker，强制后台运行，必须先完整阅读 `poteto-mode/SKILL.md` 及内联原则索引；防止误用 `generalPurpose` 导致风格漂移。
- **`agents/comment-sicko.md`**：人设极其鲜明的“注释痛恨者”（开场台词固定为 `Yes... Ha ha ha... Yes!`），专杀叙事注释、分隔线横幅、注释掉的死代码和为 Workaround 辩解的“布道词”，并把本该靠重命名/类型/重构解决的意外行为标为 `MUST KILL`。
- **`automations/benny/`**：休眠态的 Cursor Automation 自动化包（仅支持 Cursor），包含两套联动流程：自动分诊 Slack 用户反馈 → 用项目验证技能自动复现确认的 Bug 并尝试开出受限的修复草案 PR。

---

## 4. 为什么光看 Repo 读不懂 `pstack`？

如果一个不熟悉 Agent Engineering 的工程师直接打开 `cursor/plugins/pstack`，会迅速撞上四堵墙：
1. **极度压缩的“结论体”**：24 条原则每条只有 10 来行，`/no-comments`、`/correct`、`/poteto-mode` 里充满不容置疑的强硬规定，却不解释**作者踩过什么坑才逼出这条规则**（比如为什么她称自己曾是“Meat Proxy 肉身代理”，为什么她宁愿删注释也不愿留说明）。
2. **看不见“外环”**：Repo 主体聚焦在 Cursor 内的**内环（Inner Loop）**，但 Lauren 实现月均 2,500 PR 的关键在于**内外双环耦合**（Grok Bot 连接 Slack/Linear/X 负责“第一英里”上下文采集，Cursor Cloud Agent 负责“最后一英里”复现、修复、Fuzzing 与自动合入）。
3. **缺少“成熟度阶梯”**：Repo 直接把 `/loop`、`autopilot-full`、形式化验证摆在面前，新手极易跳过基础验证直接开全自动循环——而 Lauren 反复警告：**信任阶梯不能跳级，没有验证闭环的并发只是更快地制造垃圾。**
4. **“先造工具，再写代码”的范式翻转**：从“我手写代码 / 我逐行审 AI 代码”转向“我当米其林主厨和代码库园丁，靠架构、类型、Lint、验证 CLI 和抽样巡检来治理系统”，需要一整套心智模型转换，而不是背诵命令表。
