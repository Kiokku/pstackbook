# `pstack` 交互式电子书规划方案

> **暂定书名候选**（待确认）：
> 1. **《先深后快 · pstack 工程协作读本》**（贴合核心格言 *"If you want to go fast, go deep first"*）
> 2. **《信任之梯 · 与 Agent 协作的工程系统》**（贴合核心心智模型 *The Trust Ladder*）
> 3. **《后厨之艺 · pstack 交互式读本》**（呼应《感知之书》的“工艺”气质与 *Michelin Kitchen* 隐喻）

---

## 1. 产品定位与设计哲学

### 目标读者
- **核心读者 1（快速上手型工程师）**：听说过 `pstack` / 土豆姐（`@poteto`），想在 **10–15 分钟内** 搞清楚这 59 个 Skill + 22 个 Playbook 的全貌、如何装进 Cursor / Claude Code、日常怎么用。
- **核心读者 2（深度进阶型工程师 / Tech Lead）**：不满足于抄 Prompt，想系统理解“为什么单兵深度决定并行上限”“如何搭项目验证基础设施”“如何把纠错下沉到架构与 Lint”“如何把 Agent 协作从手工作坊升维到内外双环自动化”。

### 相对 `ui-motion-book`（《感知之书》）的继承与升级

我们保留《感知之书》最受好评的工程底座，同时直接解决前期评估中发现的 6 个核心痛点：

| 维度 | 继承自 `ui-motion-book` | 本书针对 `pstack` 的关键升级 |
|---|---|---|
| **信息架构** | 清晰的分篇结构、固定版本原文快照、离线单文件 HTML 导出、本地笔记与间隔复习 | **打破“一 Skill 一章”**：把 59 个高度碎片化的 Skill + 22 个 Playbook 重组为 **序章 + 4 篇 12 章**；每章按“心智模型 → 机制拆解 → 互动推演 → 实战提示词 → 回忆检验”组织 |
| **首屏与速览** | 封面带真实交互实验 | **首屏双入口**：左侧直接提供 **“5 分钟全景速览”** 与 **“按章精读”**；封面交互实验改为 **“`/poteto-mode` 路由分诊台”**，选一个真实任务立刻看见整个系统的联动 |
| **可检索性** | 侧栏章节导航 + 搜索框 | **侧栏常驻显示 `/skill` 标识** + **`Cmd+K` 五维速查图谱**（按场景 / 59 Skill / 22 Playbook / 24 Principle / 6 心智模型瞬间跳转） |
| **阅读密度与节奏** | 极高严谨度，区分作者主张与教学模型 | **“速览 / 精读”双深度模式** + **轻量来源徽章**（`[仓库规范]` / `[作者访谈]` / `[教学推演]`），彻底去掉反复打断正文的免责套话；正文严格遵循 `pstack` 自身的 `/unslop` 与 `/technical-writing` 写作纪律 |
| **右侧原文面板** | 宽屏右侧锁定 `SKILL.md` 跟随高亮与行号 | **升级为多文件标签页原文抽屉（Multi-File Source Inspector）**：一章涉及多个关联文件（如 `poteto-mode/SKILL.md` + `worker.md` + `bug-fix.md`）时，支持顶部 Tab 切换并随正文锚点高亮 |
| **新手与工具门槛** | 词典页 + 折叠速查代码 | **术语首次出现即支持内联悬浮释义**；**真实 Prompt 与产物样例默认可见且一键复制**；**专设第 3 章完整交代 Cursor / Claude Code 安装、模型配置与 `cursor-team-kit` 外部依赖边界** |

---

## 2. 视觉与交互设计方向（初稿）

- **视觉定位**：**“精密工程工作室（Precision Engineering Studio）”**
  - 延续《感知之书》克制、高信噪比的浅色长文阅读体验（白纸底 + 宋体标题 + 清晰中文黑体与本地英文字体 + 等宽代码/读数），避免重阴影、霓虹色和卡片堆砌。
  - 色彩语汇微调以区分两本书气质：主色采用沉稳的**工程靛蓝 / 墨青**，辅色采用**验证绿（PASS）**、**警示琥珀（Drift/Warning）**与**反例红（FAIL/Slop）**——所有状态同时用文字、标签和结构表达，不单靠颜色。
- **交互实验总原则**：
  - `ui-motion-book` 的实验训练“视觉与物理手感”，本书的实验训练**“Agent 协作判断力与工程决策直觉”**。
  - 全部 12+1 个实验遵循同一闭环：**先预测 / 选择 → 触发推演 → 看前后对比与因果解释**，支持键盘操作与减少动态效果（Reduced Motion）。

---

## 3. 全书章节规划（序章 + 4 篇 12 章，100% 覆盖全部资产）

> **预计阅读时长**：
> - **速览模式**（仅看序章 + 每章 30 秒行动卡 + 速查图谱）：约 **25–30 分钟**
> - **完整精读 + 全实验 + 回忆练习**：约 **4–5 小时**（单章控制在 15–25 分钟，避免单章 70 分钟的阅读疲劳）

### 封面与序章：5 分钟看懂 `pstack` 全景
- **封面交互实验（Lab 00 · 路由分诊台）**：在 5 个典型开发场景（查 Bug / 加功能 / 性能卡顿 / 审别人 PR / 睡前过夜迁移）之间切换，可视化展示 `/poteto-mode` 如何匹配 Playbook、调用哪些 Skill、加载哪些 Principle、分配哪些模型角色。
- **序章正文**：
  1. 谁是 Lauren Tan（`@poteto` / 土豆姐）？名字里的双关（回应 Garry Tan 的 `gstack` + “potato sack”），以及从 Cursor `glass` 4GB 内存崩溃到 SpaceXSI Grok Bot **8 月合入 2,462 个 PR** 的真实演进——为什么她说 *"All Code Is Slop (Except Mine)"*、*"Review Proof, Not Code"*，以及她与 Emil Kowalski（《感知之书》原技能作者）在 *Volume Does Matter* 里的理念碰撞。
  2. `pstack` 的四层架构全景图（入口路由 / 知识编排库 / 执行与杠杆 / 外环自动化）。
  3. 给三类读者的阅读路线图（急着装起来用的 / 想理解哲学与设计的 / 准备在团队落地的）。
  4. 本书资料来源说明：明确区分上游固定快照（`cursor/plugins/pstack@4d5593ed`）、作者公开文章/访谈（Cubby + X + YouTube）与社区解读（并点明“不写 plan”的适用前提——需要硬约束代码库打底，而非盲目照搬）。

---

### 第一篇：建立心智模型（Why `pstack` works）
> 先把人机协作的底层账算清楚，再谈具体命令。本篇深度整合 Lauren Tan 的 X 长文、Matt Pocock 访谈与 *All Code Is Slop* 核心思想。

#### 第 01 章 · 米其林后厨与信任阶梯
- **覆盖心智模型**：*The Michelin Kitchen*、*The Trust Ladder*、*Loops You Can Trust*（Andy Grove 三分钟鸡蛋瓶颈）、*Volume Does Matter*
- **对应资产**：贯通全库的设计哲学（前置总纲）
- **核心小节**：
  1. 为什么拒绝“软件工厂”隐喻：米其林后厨四阶段（家庭厨师→家人挤厨房→主厨→餐饮集团）
  2. 告别 “Meat Proxy（肉身代理）”：你为什么成了 AI 工作流里最慢的那颗三分钟鸡蛋
  3. 信任阶梯的 5 级演进：从逐行微操，到让 Agent 独立验证并自己合 PR
  4. 两条生死红线：不能跳级攀爬；不可验证领域目前没有银弹
- **交互实验（Lab 01 · 信任阶梯与并发收益模拟器）**：拖动“验证完备度 / 代码库约束强度 / 并发 Agent 数量”三个滑块，观察有效合并吞吐 vs. 返工审查负债的非线性拐点（直观呈现“低信任下开并发 = 垃圾倍增器”）。

#### 第 02 章 · 代码库即记忆：园丁思维与纠错五层金字塔
- **覆盖心智模型**：*The Gardener*、*Organic Architecture*、*Correction Hierarchy*、*All Code Is Slop (Except Mine)*
- **对应资产**：`/correct`、`principle-encode-lessons-in-structure` + 6 条架构原则（`model-the-domain`、`boundary-discipline`、`type-system-discipline`、`make-operations-idempotent`、`migrate-callers-then-delete-legacy-apis`、`separate-before-serializing-shared-state`）
- **核心小节**：
  1. “所有代码都是 Slop（除了我的）”：AI 写烂代码往往不是模型笨，而是代码库土壤发霉（Agent 会模仿最近的坏样本）
  2. 每个团队都需要一个“园丁”：监控→入队→归类→抽样巡检→改土壤（而不是逐条救火）
  3. 纠错五层金字塔：架构与数据结构 > 类型与编译器 > Lint 与 CI > Skill/Rule 文本 > 人工审 Diff（“ngmi”）
  4. `/correct` 如何把历史提交、回滚与评论里的重复错误转化为硬约束
- **交互实验（Lab 02 · 纠错层级天平）**：针对 6 个真实重复犯错场景，选择不同层级的修复方案，模拟后续 10 个冷启动 Agent 的犯错复发率与 Token 税。

---

### 第二篇：日常主干工作流（Inner Loop）
> 先把单个 Agent 调教到能独立理解、设计、实现、清洗并交付。

#### 第 03 章 · 上手与配置：把 `pstack` 接进 Cursor 与 Claude Code
- **对应资产**：`/setup-pstack`、`/poteto-help`、`docs/guide/01-setup.md`、`docs/harness/claude-code.md`、外部依赖清单（`cursor-team-kit` & Cursor built-ins）
- **核心小节**：
  1. 两条安装路线：Cursor（`/add-plugin pstack` + `Opt+Enter` 固定为 Custom Mode）与 Claude Code（marketplace 安装 + `/pstack:` 前缀）
  2. `/setup-pstack` 与模型角色分层：预算档位（`large/medium/small`）、推理上限 `xhigh`、三模型评审团、为什么 Fable 5.2 是“异常逃生阀”而非默认主力
  3. 跨宿主适配真相：Cursor 与 Claude Code 在工具名（`Task`↔`Agent`）、子 Agent 隔离（`cloud`↔`worktree`）、规则文件路径上的逐项对照
  4. 别踩“未打包依赖”的坑：哪些要另装 `cursor-team-kit`（`/deslop`、`control-ui`、`control-cli`），哪些是 Cursor 独占（`/loop`、Bugbot、`benny`）
  5. 拿不准该用什么时：先问 `/poteto-help`（只给建议与提示词，不偷跑烧 Token）
- **交互实验（Lab 03 · 模型角色与宿主配置沙盒）**：选择宿主（Cursor / Claude Code）与预算档位，实时生成对应的 `pstack-models` 规则文本，并标出各角色映射与不可用特性降级说明。

#### 第 04 章 · 单入口 `/poteto-mode`：给目标，不给微操
- **对应资产**：`/poteto-mode`、`worker.md`、`agents/poteto-agent.md`、`/sharpen`、`/reframe`、`/in-your-own-words`、`principle-never-block-on-the-human`、`principle-guard-the-context-window`
- **核心小节**：
  1. 一条好 Prompt 的减法哲学：写什么（目标、可判真伪的 Done 条件、证据要求、已知事实、硬约束）vs **不写什么**（手写步骤、指定 Skill 链、提前灌输你的猜测）
  2. 路由器解剖：`/poteto-mode` 如何匹配 22 个 Playbook、写入 TodoList 并触发 Non-negotiables
  3. `worker.md` 与 `poteto-agent`：为什么子 Agent 第一行必须读宪章？为什么返工默认拉起**全新子 Agent** 而非 Resume？
  4. 写代码前的三把“对齐小刀”：`/in-your-own-words`（防理解偏差）、`/sharpen`（变深不变大）、`/reframe`（借用相邻领域专家词）
- **交互实验（Lab 04 · 提示词诊所 & 路由透视镜）**：编辑/勾选 Prompt 中的关键触发信号（症状、`repro first`、`don't change code yet`、验收标准），实时查看 `/poteto-mode` 的路由命中结果与子 Agent 派发结构。

#### 第 05 章 · 动手前先看懂：监督比你更聪明的 Agent
- **覆盖心智模型**：*The Complete Guide to pstack Pt. 2*（“监督比你聪明的人的艺术”、规范难题与格式塔难题）
- **对应资产**：`/how`、`/why`、`/teach`、`/recall`、`playbooks/investigation.md`、`runtime-forensics.md`、`trace-forensics.md`、`session-pickup.md`
- **核心小节**：
  1. 为什么 AI 时代人类最难的是“在没读完十万行代码的情况下做有效监督”
  2. 理解代码的四把钥匙：`/how`（只读机制图谱）、`/why`（考证 Git/PR/事故记录，严禁瞎猜）、`/teach`（融合机制与权衡说服你）、`/recall`（跨历史对话 + 共享事故记录重建现场）
  3. 三种只读取证剧本的分工：`investigation`（问机制）vs `runtime-forensics`（活体插桩）vs `trace-forensics`（离线 Profile/Heap 分析）
  4. 冷启动接力：`session-pickup` 如何从旧决策轨迹接管而不是重头推导
- **交互实验（Lab 05 · 视角对比侦探台）**：面对一段看似多余的 15 行重试逻辑，分别切换“只看源码 / `/how` / `/why` / `/recall`”，看 Agent 如何逐步揭开 3 个月前一次线上事故的真实约束，防止“好心重构把线上搞炸”。

#### 第 06 章 · 用代码做设计：先试出形状，再写计划
- **覆盖心智模型**：*Measure a Hundred Times, Cut Once*、*"I don't believe in planning. The best spec is code."*、*README-Driven Development*
- **对应资产**：`/architect`、`/arena`、`/swarm`、`/interrogate`、`/technical-writing`、`playbooks/prototype.md`、`multi-phase-plan.md`、`visual-parity.md` + `foundational-thinking`、`redesign-from-first-principles`、`exhaust-the-design-space`、`experience-first`
- **核心小节**：
  1. 为什么长篇抽象计划常常制造“进步的幻觉”？何时该直接干、何时画设计、何时做原型
  2. 先写 README / 教程，再倒推实现（融入 `/technical-writing` 的 Diátaxis 四象限）
  3. 设计的三级火力：`/architect`（双方案比对）→ `prototype`（可切换原型实测）→ `/arena`（跨厂商多模型盲评与**优胜嫁接 Graft**）
  4. `/interrogate` 对抗评审的铁律：评审员可以毒舌，但**只有跑出实证的缺陷才算成立**；以及 `/swarm` 的切片覆盖与竞速模型
  5. 真正的 `multi-phase-plan`：只在设计尘埃落定后出现，每步绑定验收标准，合完即删；外加 `visual-parity` 像素级基线防篡改规则
- **交互实验（Lab 06 · Arena 多模型竞标与嫁接演练台）**：为一个真实架构选型模拟 3 个模型独立出方案 → 按 4 项 Rubric 盲审打分 → 选 Base 并从落选方案 Graft 一个关键模块 → 对比单次生成方案的缺陷数。

#### 第 07 章 · 构建、防漂移与反 Slop 洁癖
- **对应资产**：`playbooks/bug-fix.md`、`feature.md`、`refactoring.md`、`perf-issue.md`、`hillclimb.md`、`/tdd`、`/typescript-best-practices`、`/blast-radius`、`/no-comments`、`agents/comment-sicko.md`、`/unslop`、`/bro` + `laziness-protocol`、`subtract-before-you-add`、`minimize-reader-load`、`outcome-oriented-execution`、`attack-the-premise`、`fix-root-causes`
- **核心小节**：
  1. 日常四大构建剧本的科学纪律（Bug 必先复现；Refactor 必先锁基线；Perf 必先测瓶颈；Hillclimb 单变量爬山，错就回滚）
  2. 务实的 `/tdd` 与构造式 TypeScript（辨别联合、品牌类型、边界解析，让非法状态过不了编译）
  3. `/blast-radius`：超越当前 Diff，追踪远端调用方并用真实代码证明安全
  4. **走进 Comment Sicko（`/no-comments`）**：为什么 AI 极其爱写“解释型注释”和“凑合代码布道词”？拆解 5 条生死豁免清单与 `MUST KILL` 倒逼重构机制
  5. 语言卫生：`/unslop`（消灭 AI 写作套话、破折号连接与空洞赞美）与 `/bro`（一键说人话）
- **交互实验（Lab 07 · Comment Sicko 注释审计 & Unslop 净化台）**：提供一段含 6 处注释的 TS 代码 + 一段 AI 腔 PR 说明，让读者逐一判定“删除 / 改写结构消除 / 合法豁免”，运行审计并对比净化前后的代码与文案。

---

### 第三篇：验证基础设施与外环自治（Verification & Outer Loop）
> 这是 `pstack` 从“好用的提示词包”跃升为“月合千级 PR 引擎”的分水岭。

#### 第 08 章 · 验证即基础设施：手、眼与 Feature Map
- **覆盖心智模型**：*The Complete Guide to pstack Pt. 1 (Verification is all you need)*、*Hands, Eyes, and a Map*、*Materialised Memory*
- **对应资产**：`/create-verification-skill`、`/maintain-verification-skill`、`/benchmark-checklist`、`principle-prove-it-works`、`principle-explain-the-number`、`principle-test-behavior-not-implementation`、`principle-build-the-lever`
- **核心小节**：
  1. 为什么 Lauren 说验证技能甚至值得配 On-call 轮值：没有手和眼，Agent 就无法自闭环
  2. 验证基础设施三件套解剖：**Project Verify Skill** + **精简 CLI 杠杆**（`doctor/snapshot/screenshot` 把机械操作固化进代码）+ **Feature Map**（物化记忆，省 Token 且面向真实用户路径）
  3. 技术栈的“不公平优势”：CDP / Simulator / Dev Sidecar 为何决定团队能否让非工程师也能安全发 PR
  4. 对抗文档腐烂：每日 `/maintain-verification-skill` 如何严格区分“文档漂移（改 Map）”与“产品回归（报 Bug，严禁篡改文档掩盖）”
  5. 拒绝假数字：`/benchmark-checklist` 七步盘问性能指标
- **交互实验（Lab 08 · 验证证据分级与真假基准盘问台）**：审阅 4 份不同质量的“验证完成报告”与 2 份有猫腻的 Benchmark 报告（例如没做真实工作或受限在暖机/I/O），找出漏洞并勾选合格的证据组合。

#### 第 09 章 · 当单元测试够不到：形式化验证与 `/statechart`
- **覆盖心智模型**：*When Tests Cannot Reach Every Path*（状态空间穷举 vs. 人工举例）
- **对应资产**：`/create-formal-verification-skill`、`/maintain-formal-verification-skill`、`/statechart`（内置 TLA+/TLC 与 Lean 4 编译器/渲染器）
- **核心小节**：
  1. 单元测试的先天盲区：并发交错、重试乱序、状态机不变量、分布式锁
  2. `pstack` 如何把高冷的形式化方法拉下神坛：`/create-formal-verification-skill` 为代码库里“Bug 代价最高、测试覆盖最弱”的那一小块建立 TLA+ 模型或 Lean 4 证明
  3. `/statechart` 的产品洞察：把机器输出转换成带业务语义的 Mermaid 状态图与**最短反例路径（Shortest Bug Path）**，让人类一分钟看懂模型到底在证明什么、在哪一步违背了不变量
  4. 最危险的绿色：`/maintain-formal-verification-skill` 如何防止代码改了、模型没同步导致的“假证明”
- **交互实验（Lab 09 · 状态机反例路径可视化沙盒）**：以“带重试的任务队列 / 并发状态流转”为例，先运行 3 个常规单元测试（全绿），再点击“TLC 全状态穷举”，在可视化状态图上一步步播放触发不变量违背的最短 4 步反例路径，切换修复后验证 0 违背。

#### 第 10 章 · 独立交付、过夜循环与内外双环自动化
- **覆盖心智模型**：*Inner and Outer Loops*、*First Mile & Last Mile*、*Sandcastle*、*用 Grok Bot 自动化一切（目标 vs 流程 / 数据与唯一 ID / Routines）*
- **对应资产**：`playbooks/opening-a-pr.md`、`babysit.md`、`shipping.md`、`autopilot-stack.md`、`autopilot-full.md`、`autonomous-run.md`、`pause-safely.md`、`worktree-cleanup.md`、`/figure-it-out`、`/show-me-your-work`、`/ketchup`、`/ketchup-video`、`automations/benny/`、`/make-bot-ui`、辅助脚本（`watch-pr`、`worktree-audit.sh`、`log.sh`）
- **核心小节**：
  1. 独立验收法则：为什么 `shipping` 与 `autopilot-full` 规定“写代码的 Agent 绝不能给自己的 PR 打 `PASS`”？解析云端独立验证 Swarm、`git patch-id` 复用与栈底连续合入（Ceiling 规则）
  2. 看护与后勤：`babysit`（含 Bugbot 分诊策略）与 `worktree-cleanup`（为什么已固定会话优先级高于脚本建议）
  3. 过夜循环的安全契约：上车前四道信任检查、Prompt 四要素（目标/终态谓词/Worktree 隔离/逃生口）、`/figure-it-out` 元剧本设计、`/show-me-your-work` 单行 TSV 决策日志、`/pause-safely` 与早起 `/ketchup` 汇报
  4. **走出编辑器——外环自动化**：Grok Bot 自动化思维（分清目标与流程、用唯一 ID 串联跨系统反馈、事件与定时 Routines）；`First Mile` 采集上下文 → `Last Mile` 派发 Cursor Cloud Agent；解剖随库附带的 `benny`（Slack 分诊 + 自动复现）与 `/make-bot-ui`
- **交互实验（Lab 10 · 过夜契约检查器 & PR 栈合入模拟器）**：
  - 上半场：组合一份过夜 Prompt，实时检查是否缺失终态谓词/Worktree 隔离/权限预授权/逃生口，展示缺失后会触发的典型翻车。
  - 下半场：操作 4 层 PR Stack 的状态（PASS / FAIL / rebase 改 patch-id），直观看到 `shipping` 的连续合入边界（Ceiling）与重验规则。

---

### 第四篇：驾驭与进化（Steering & Compounding）
> 学会一句话纠偏，再把这套方法论改造成你自己的系统。

#### 第 11 章 · 24 条工程原则：对话中途的“高压缩方向盘”
- **对应资产**：全部 24 个 `principle-*/SKILL.md`、`docs/guide/08-principles.md`
- **核心小节**：
  1. 原则的正确用法：不是 `/principle-xxx` 调用，而是发现 Agent 跑偏时**直接喊出原则名**，并强制它在回复中交代“改了哪个具体决策”
  2. Core 10 条：控制范围、先减后加、质疑前提、造杠杆
  3. Architecture 6 条：领域建模、边界设防、类型纪律、幂等与去共享
  4. Verification 5 条：验真产物、治本、可验小单元、测行为、解释数字
  5. Delegation 2 条 + Meta 1 条：护住上下文、不卡人类、把教训固化进结构
- **交互实验（Lab 11 · 24 原则实战方向盘）**：8 道真实 Agent 跑偏情景题（展示对话片段与即将写出的坏代码），选择最精准的原则名纠偏，查看纠偏后的执行路径对比与对应 `SKILL.md` 原文。

#### 第 12 章 · 把 `pstack` 变成你的：定制、复盘、盲测与避坑
- **覆盖心智模型**：*Skills Should Get Shorter Over Time*、*Eval-Driven Skill Iteration*
- **对应资产**：`/automate-me`、`/reflect`、`playbooks/authoring-a-skill.md`、`playbooks/eval.md`、`docs/guide/09-make-it-yours.md`、`10-recipes-and-pitfalls.md`
- **核心小节**：
  1. 从小做起：不要第一天就试图背完 59 个 Skill；同一类失败出现两次，才值得沉淀规则
  2. `/automate-me`：从你的历史聊天记录挖掘个人风格，生成 `<your-name>-mode` 并持续增量更新
  3. `/reflect`：会话收尾时，用三模型评审把本次踩坑路由成对现有 Skill 的精确 PR
  4. 为什么好 Skill 会越改越短：把机械命令下沉到脚本 CLI，把硬约束下沉到 Lint/类型，Skill 里只留流程骨架与判断门槛
  5. 用 `eval` 盲测剧本验证 Skill 改动：为什么自己看着顺眼不等于模型表现变好
  6. 全书 10 大高频避坑与可直接复制的实战 Prompt 速查表
- **交互实验（Lab 12 · Skill 瘦身与盲测对比台）**：把一份 60 行啰嗦的自定义 Skill 逐步做减法（把命令抽成 CLI、把规范抽成 Lint、把废话 `/unslop`），观察上下文占用、规则遵循率与盲测评分的变化。

---

## 4. 三大常驻工具视图与工程实现方案

### 4.1 三大辅助视图
1. **全景速查图谱（Atlas / `Cmd+K`）**：
   - 支持按 **任务场景 / 59 Skill / 22 Playbook / 24 Principle / 6 心智模型** 五维过滤。
   - 每个条目展示：英文原名、中文一句话职责、所属章节跳转链接、GitHub 固定 Commit 原文直链。
2. **术语与隐喻词典（Glossary）**：
   - 收录 ~60 条双语词条（含 poteto 标志性概念如 `Meat Proxy`、`Trust Ladder`、`Michelin Kitchen`、`Gardener`、`Materialised Memory`、`First/Last Mile`、`Slop`、`Harness`、`patch-id`、`TLC/TLA+`、`Diátaxis` 等）。
   - 全书正文首现词自动支持悬停/点击弹层释义，不再强迫新手打断阅读跳页查词。
3. **学习足迹、笔记、Prompt 收藏与间隔复习（Study & Review）**：
   - 继承 `ui-motion-book` 的 `localStorage` 持久化、笔记 Markdown 导出、答对回忆题后的 1/3/7/14 天间隔复习提醒。
   - 新增 **实战 Prompt 模板库**（可一键复制并按场景筛选）。

### 4.2 技术栈与工程验证（沿用并优化 `ui-motion-book`）
- **框架**：React 19 + Vite 7 + CSS（OKLCH 语义色彩系统 + 容器查询 + 减少动态效果 + 打印样式），本地打包字体与全部 `pstack` 原文快照（置于 `sources/pstack/`，保留 MIT 许可与固定 commit `4d5593ed`）。
- **单文件离线导出**：`npm run export` 打包生成 `output/pstackbook.html`，正文、全部 13 个交互实验、全部 `SKILL.md`/`playbook` 原文快照、字体全部内嵌，离线双击即可阅读与演练。
- **质量保障**：
  - 继承 `ui-motion-book` 的 `Playwright` + `@axe-core/playwright` 端到端测试（桌面 1440px / 平板 / 手机 390px 无溢出、全章交互实验可操作、多文件原文抽屉同步、离线零外部请求验证、减少动态效果验证）。
  - 内容审校参照 `pstack` 自身的 `/unslop` + `/technical-writing` 原则与中文自然表达审查（去 AI 腔、短句清晰、证据归因明确）。

---

## 5. 待用户拍板的 4 个关键决策

在开始拉取源码快照并正式搭建电子书前，建议先确认以下 4 点：
1. **书名与气质**：倾向哪个中文书名？（《先深后快 · pstack 工程协作读本》/《信任之梯》/《后厨之艺》/ 你自己定名）
2. **章节粒度**：是否认同 **“序章 + 4 篇 12 章 + 59 Skill/22 Playbook 全景速查图谱”** 的结构，而不是拆成 59 个单 Skill 章节？
3. **外环内容权重**：是否保留第 10 章对 Grok Bot / `benny` / First-Last Mile 的外环深度解析（因为这些是理解她如何做到月均 2,500 PR 的关键，尽管 `benny` 是 Cursor-only）？
4. **首期构建节奏**：参考 `ui-motion-book` 的迭代经验，建议先做 **V1 骨架 + 序章 + 第 1/4/8 章样章与核心实验**（先跑通视觉、双栏多文件原文抽屉、速览/精读切换和离线导出），确认阅读手感后再全量补齐其余 9 章；还是希望直接一次性全量构建 12 章？
