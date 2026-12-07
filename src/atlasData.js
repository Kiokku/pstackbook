// Complete 5-dimension index of pstack v0.15.51 (60 skills, 22 playbooks, 2 agents, 1 automation, 6 mental models)
// Plus ~40 bilingual glossary terms & copyable prompt recipes.

export const MENTAL_MODELS = [
  {
    id: 'michelin-kitchen',
    title: '米其林后厨',
    en: 'The Michelin Kitchen',
    chapterId: 'ch01-kitchen-ladder',
    summary: '拒绝把 AI 工程做成粗制滥造的“软件工厂”。主厨不亲自炒每一盘菜，而是设计备菜台、标准与试菜机制，并对每一盘出品署名负责。',
    source: 'Matt Pocock 访谈 · 2026-10-03',
  },
  {
    id: 'trust-ladder',
    title: '信任阶梯',
    en: 'The Trust Ladder',
    chapterId: 'ch01-kitchen-ladder',
    summary: '从逐行微操、充当“肉身代理”起步，每造出一个能自证结果的验证工具，就能多爬一级台阶，直至独立验证合入。不能跳级。',
    source: 'How I shipped 2,500 PRs · Matt Pocock 访谈',
  },
  {
    id: 'gardener-pyramid',
    title: '园丁与纠错金字塔',
    en: 'The Gardener & Poteto Pyramid',
    chapterId: 'ch02-gardener-pyramid',
    summary: '盯住 PR 流里的坏味道，每拔一根杂草就改一次土壤。纠错按杠杆排序：架构/数据结构 > 类型/编译 > Lint/CI > Skill 文本 > 人工审查（ngmi）。',
    source: 'Every team needs a gardener · Correction hierarchy',
  },
  {
    id: 'supervising-smarter',
    title: '监督比你更聪明的人',
    en: 'Supervising Someone Smarter Than You',
    chapterId: 'ch05-understand-first',
    summary: '面对能写十万行代码的前沿模型，先用 /in-your-own-words、/how、/why、/teach 拉齐心智模型，再用 README、原型和代码代替纸上长篇计划。',
    source: 'The Complete Guide to pstack Pt. 2 · 2026-09-10',
  },
  {
    id: 'hands-eyes-map',
    title: '手、眼与物化地图',
    en: 'Hands, Eyes, and a Map',
    chapterId: 'ch08-verification-infra',
    summary: '项目验证技能应该当成关键基础设施来建：Verify Skill + 小型 CLI（手和眼）+ 每日更新的 Feature Map（物化记忆）。',
    source: 'The Complete Guide to pstack Pt. 1 · Loops You Can Trust',
  },
  {
    id: 'inner-outer-loops',
    title: '内外双环自动化',
    en: 'Inner & Outer Loops (First/Last Mile)',
    chapterId: 'ch10-overnight-loops',
    summary: '外环（Grok Bot / Benny）通过连接器和例程捕捉 Slack/Linear/X 的新鲜上下文决定做什么；内环（Cursor Cloud Agents + pstack）负责复现、修复、Fuzz 与合入。',
    source: 'First mile and last mile · 用 Grok Bot 自动化一切',
  },
];

export const SKILLS_CATALOG = [
  // Front Door & Setup (3)
  { name: 'poteto-mode', group: '入口与配置', chapterId: 'ch04-poteto-mode', path: 'skills/poteto-mode/SKILL.md', summary: '主路由与总控模式：匹配 22 个 Playbook、挂起 Todo、执行非妥协纪律、调度子 Agent 与原则。' },
  { name: 'setup-pstack', group: '入口与配置', chapterId: 'ch03-setup-harness', path: 'skills/setup-pstack/SKILL.md', summary: '检测可用模型与预算档位（large/medium/small），生成全局角色路由规则 pstack-models.mdc。' },
  { name: 'poteto-help', group: '入口与配置', chapterId: 'ch03-setup-harness', path: 'skills/poteto-help/SKILL.md', summary: '回答该用哪个 Skill/Playbook 并给出可直接发送的提示词，绝不偷跑消耗 Token。' },

  // Understand & Align (7)
  { name: 'in-your-own-words', group: '对齐与理解', chapterId: 'ch04-poteto-mode', path: 'skills/in-your-own-words/SKILL.md', summary: '让 Agent 用自己的大白话复述用户目标与根问题，写代码前提前暴露理解偏差。' },
  { name: 'sharpen', group: '对齐与理解', chapterId: 'ch04-poteto-mode', path: 'skills/sharpen/SKILL.md', summary: '把任务变深而非变大，重写更聚焦、可验收的提示词。' },
  { name: 'reframe', group: '对齐与理解', chapterId: 'ch04-poteto-mode', path: 'skills/reframe/SKILL.md', summary: '借用相邻工程领域的成熟术语重述问题，帮你找到精准的“专家词汇”。' },
  { name: 'how', group: '对齐与理解', chapterId: 'ch05-understand-first', path: 'skills/how/SKILL.md', summary: '只读探索子系统运行机制，产出给资深工程师看的心智模型，不改代码。' },
  { name: 'why', group: '对齐与理解', chapterId: 'ch05-understand-first', path: 'skills/why/SKILL.md', summary: '从 Git 提交、PR 讨论与事故记录（而非只读代码）考证“为何如此设计”，显式标注推断。' },
  { name: 'teach', group: '对齐与理解', chapterId: 'ch05-understand-first', path: 'skills/teach/SKILL.md', summary: '融合 /how、/why 与 /unslop，把复杂系统与设计权衡用人话真正讲懂。' },
  { name: 'recall', group: '对齐与理解', chapterId: 'ch05-understand-first', path: 'skills/recall/SKILL.md', summary: '从历史会话转录 + 共享记录（Issue、回滚、线上报错）重建当前工作上下文。' },

  // Design & Parallelism (5)
  { name: 'architect', group: '设计与并行', chapterId: 'ch06-code-as-design', path: 'skills/architect/SKILL.md', summary: '写代码前先画 2 套类型/签名/模块边界方案，按单所有权与最少调用知识择优。' },
  { name: 'arena', group: '设计与并行', chapterId: 'ch06-code-as-design', path: 'skills/arena/SKILL.md', summary: '跨模型并行生成 N 套候选方案，盲审打分、选主干并把落选方案的亮点嫁接（Graft）进来。' },
  { name: 'swarm', group: '设计与并行', chapterId: 'ch06-code-as-design', path: 'skills/swarm/SKILL.md', summary: '扇出 N 个并行 Worker 执行切片覆盖、竞速或模糊测试（Fuzzing），收口成单一报告。' },
  { name: 'interrogate', group: '设计与并行', chapterId: 'ch06-code-as-design', path: 'skills/interrogate/SKILL.md', summary: '三模型对抗性评审，只保留“通过实际运行证明”的缺陷，只报不改。' },
  { name: 'figure-it-out', group: '设计与并行', chapterId: 'ch10-overnight-loops', path: 'skills/figure-it-out/SKILL.md', summary: '无现成剧本时的元剧本设计器：先定可证伪终态、量化范围、拆阶段并挂载决策日志。' },

  // Build, Test & Risk (4)
  { name: 'tdd', group: '构建与风控', chapterId: 'ch07-build-anti-slop', path: 'skills/tdd/SKILL.md', summary: '仅在存在廉价清晰测试路径时先写必败回归测试再修复；不教条强推。' },
  { name: 'typescript-best-practices', group: '构建与风控', chapterId: 'ch07-build-anti-slop', path: 'skills/typescript-best-practices/SKILL.md', summary: 'TypeScript 构造式建模规范：辨别联合、品牌类型、边界解析，让非法状态无法编译。' },
  { name: 'blast-radius', group: '构建与风控', chapterId: 'ch07-build-anti-slop', path: 'skills/blast-radius/SKILL.md', summary: '超越当前 Diff 搜寻可能击穿的远端调用方，并运行真实代码证明改动安全。' },
  { name: 'benchmark-checklist', group: '构建与风控', chapterId: 'ch08-verification-infra', path: 'skills/benchmark-checklist/SKILL.md', summary: '借鉴 Brendan Gregg 的性能指标审查清单：瓶颈、调优、误差、可复现性与真实做功。' },

  // Verification & Formal Methods (5)
  { name: 'create-verification-skill', group: '验证与形式化', chapterId: 'ch08-verification-infra', path: 'skills/create-verification-skill/SKILL.md', summary: '访谈代码库，为项目生成专属验证技能（驱动真实应用的 CLI + Feature Map）。' },
  { name: 'maintain-verification-skill', group: '验证与形式化', chapterId: 'ch08-verification-infra', path: 'skills/maintain-verification-skill/SKILL.md', summary: '定期核对 Feature Map 与源码和运行中的应用，严格区分文档漂移与产品回归。' },
  { name: 'create-formal-verification-skill', group: '验证与形式化', chapterId: 'ch09-formal-statechart', path: 'skills/create-formal-verification-skill/SKILL.md', summary: '针对测试难触达的高危属性（并发/状态序），生成 TLA+/Lean 4/Kani 等项目级形式化验证技能。' },
  { name: 'maintain-formal-verification-skill', group: '验证与形式化', chapterId: 'ch09-formal-statechart', path: 'skills/maintain-formal-verification-skill/SKILL.md', summary: '将形式化模型与最新代码变更重新对齐，防止“模型过时但检查仍绿”的假证明。' },
  { name: 'statechart', group: '验证与形式化', chapterId: 'ch09-formal-statechart', path: 'skills/statechart/SKILL.md', summary: '用 TLC 检查 TLA+ 或提取 Lean 4 证明树，绘制人类可读的 Mermaid 状态图与最短反例路径。' },

  // Hygiene, Comms & Audit (7)
  { name: 'no-comments', group: '洁癖与审计', chapterId: 'ch07-build-anti-slop', path: 'skills/no-comments/SKILL.md', summary: '派出 Comment Sicko 清理废话注释与凑合代码，并把合理约束编码进类型或结构。' },
  { name: 'unslop', group: '洁癖与审计', chapterId: 'ch07-build-anti-slop', path: 'skills/unslop/SKILL.md', summary: '剔除任何写作与回复中的 AI 腔（破折号连接、空洞套话、虚假对称等）。' },
  { name: 'technical-writing', group: '洁癖与审计', chapterId: 'ch06-code-as-design', path: 'skills/technical-writing/SKILL.md', summary: '分层技术写作标准：Diátaxis 四象限 + Google 开发者风格 + STE 规则 + 全球英语。' },
  { name: 'bro', group: '洁癖与审计', chapterId: 'ch07-build-anti-slop', path: 'skills/bro/SKILL.md', summary: '去掉行话，把上一条回复重新用人类正常交流的大白话说清楚。' },
  { name: 'ketchup', group: '洁癖与审计', chapterId: 'ch10-overnight-loops', path: 'skills/ketchup/SKILL.md', summary: '帮你快速跟上离开期间会话里发生了什么变化，并单列所有等你拍板的事项。' },
  { name: 'ketchup-video', group: '洁癖与审计', chapterId: 'ch10-overnight-loops', path: 'skills/ketchup-video/SKILL.md', summary: '在 /ketchup 基础上渲染带字幕的短幻灯片汇报视频（输出到仓库外）。' },
  { name: 'show-me-your-work', group: '洁癖与审计', chapterId: 'ch10-overnight-loops', path: 'skills/show-me-your-work/SKILL.md', summary: '面向长耗时或无人值守任务的 TSV 决策日志（时间/阶段/决策/理由/证据指针/结果）。' },

  // Evolution, Customization & Outer Loop (5)
  { name: 'correct', group: '进化与外环', chapterId: 'ch02-gardener-pyramid', path: 'skills/correct/SKILL.md', summary: '自底向上扫描历史提交与回滚，归类重复犯错，按架构→类型→Lint→测试→文档的最高杠杆永久根除。' },
  { name: 'no-prose', group: '进化与外环', chapterId: 'ch12-make-it-yours', path: 'skills/no-prose/SKILL.md', summary: '自顶向下审计 AGENTS.md、规则与技能散文：能硬编码的先下沉为代码与检查，剩余文本跑 3 组盲测消融，不达标一律删除。' },
  { name: 'reflect', group: '进化与外环', chapterId: 'ch12-make-it-yours', path: 'skills/reflect/SKILL.md', summary: '复盘当前会话，由三模型评审把长期有用的教训写成对现有 Skill 的具体修改。' },
  { name: 'automate-me', group: '进化与外环', chapterId: 'ch12-make-it-yours', path: 'skills/automate-me/SKILL.md', summary: '挖掘你近期聊天记录中的真实习惯，生成专属 <your-name>-mode 技能并开 PR。' },
  { name: 'make-bot-ui', group: '进化与外环', chapterId: 'ch10-overnight-loops', path: 'skills/make-bot-ui/SKILL.md', summary: '构建通过 Webhook 唤醒 Grok Bot 的定制控制面板 UI（支持 Tailscale 暴露）。' },
];

export const PRINCIPLES_CATALOG = [
  // Core (10)
  { name: 'principle-laziness-protocol', title: 'Laziness Protocol', zh: '懒惰协议', group: 'Core', chapterId: 'ch11-principles', path: 'skills/principle-laziness-protocol/SKILL.md', when: '重构、评估 Diff 大小或手痒想加抽象层时', rule: '偏向删除代码与解决问题的最小改动，绝不为假想未来增加间接层。' },
  { name: 'principle-foundational-thinking', title: 'Foundational Thinking', zh: '底层数据结构优先', group: 'Core', chapterId: 'ch11-principles', path: 'skills/principle-foundational-thinking/SKILL.md', when: '写具体业务逻辑之前', rule: '先定核心类型与数据结构、先搭脚手架和验证再填功能、先想清楚并发共享什么。' },
  { name: 'principle-redesign-from-first-principles', title: 'Redesign from First Principles', zh: '第一性原理重设计', group: 'Core', chapterId: 'ch11-principles', path: 'skills/principle-redesign-from-first-principles/SKILL.md', when: '把新需求塞进既有设计时', rule: '假设这个需求第一天就在，从头审视整体设计，而不是往旧结构上打补丁。' },
  { name: 'principle-attack-the-premise', title: 'Attack the Premise', zh: '质疑前提', group: 'Core', chapterId: 'ch11-principles', path: 'skills/principle-attack-the-premise/SKILL.md', when: '基于同一前提的两次修复连续挂在同一个门禁时', rule: '立刻停手，把隐含前提写下来并直接验证这个前提本身，禁止第三次盲修。' },
  { name: 'principle-subtract-before-you-add', title: 'Subtract Before You Add', zh: '先减后加', group: 'Core', chapterId: 'ch11-principles', path: 'skills/principle-subtract-before-you-add/SKILL.md', when: '规划新增、重构或重写顺序时', rule: '先删除死代码、冗余校验器和过时适配层，在更简单的地基上再做加法。' },
  { name: 'principle-minimize-reader-load', title: 'Minimize Reader Load', zh: '最小化读者认知负荷', group: 'Core', chapterId: 'ch11-principles', path: 'skills/principle-minimize-reader-load/SKILL.md', when: '代码难以顺藤摸瓜追踪时', rule: '数清问题到答案之间的跳转层数与脑内隐含状态，折叠单调用方包装器，缩小可变作用域。' },
  { name: 'principle-outcome-oriented-execution', title: 'Outcome-Oriented Execution', zh: '终态导向执行', group: 'Core', chapterId: 'ch11-principles', path: 'skills/principle-outcome-oriented-execution/SKILL.md', when: '有明确阶段边界的重写或迁移中', rule: '直接收敛到目标架构，不要为了平滑过渡而维护注定要扔掉的临时兼容层。' },
  { name: 'principle-experience-first', title: 'Experience First', zh: '体验优先', group: 'Core', chapterId: 'ch11-principles', path: 'skills/principle-experience-first/SKILL.md', when: '产品、UX 与实现便利性冲突时', rule: '选择用户的顺手与愉悦，而不是工程实现的省事。' },
  { name: 'principle-exhaust-the-design-space', title: 'Exhaust the Design Space', zh: '穷举设计空间', group: 'Core', chapterId: 'ch11-principles', path: 'skills/principle-exhaust-the-design-space/SKILL.md', when: '遇到没有先例的全新交互或架构决策时', rule: '做出 2–3 套有实质差异的竞争原型并用真实证据比较，绝不接受第一个方案。' },
  { name: 'principle-build-the-lever', title: 'Build the Lever', zh: '造杠杆，别手搓', group: 'Core', chapterId: 'ch11-principles', path: 'skills/principle-build-the-lever/SKILL.md', when: '做任何非琐碎的重复修改或验证时', rule: '写脚本、Codemod 或验证 CLI 来干活和证明，工具本身就是评审者可重跑的证据。' },

  // Architecture (6)
  { name: 'principle-model-the-domain', title: 'Model the Domain', zh: '领域建模取代散落分支', group: 'Architecture', chapterId: 'ch02-gardener-pyramid', path: 'skills/principle-model-the-domain/SKILL.md', when: '写带状态逻辑或跨文件重复假设数据结构时', rule: '用状态机、带判别式的类型、注册表或 Reducer 表达业务，消灭散落的 if/else。' },
  { name: 'principle-boundary-discipline', title: 'Boundary Discipline', zh: '边界设防，内部信任', group: 'Architecture', chapterId: 'ch02-gardener-pyramid', path: 'skills/principle-boundary-discipline/SKILL.md', when: '编写校验、错误处理或框架适配层时', rule: '把防御性校验集中在系统边界（CLI/网络/配置），内部信任类型，保持核心逻辑纯净。' },
  { name: 'principle-type-system-discipline', title: 'Type System Discipline', zh: '类型系统纪律', group: 'Architecture', chapterId: 'ch02-gardener-pyramid', path: 'skills/principle-type-system-discipline/SKILL.md', when: '设计类型或函数签名时', rule: '让非法状态无法通过编译，为带业务含义的原始类型加 Brand，在边界把外部数据解析成强类型。' },
  { name: 'principle-make-operations-idempotent', title: 'Make Operations Idempotent', zh: '操作幂等', group: 'Architecture', chapterId: 'ch02-gardener-pyramid', path: 'skills/principle-make-operations-idempotent/SKILL.md', when: '设计命令、生命周期步骤或会重试的循环时', rule: '无论中途崩溃还是重复执行多少次，最终都能安全收敛到同一终态。' },
  { name: 'principle-migrate-callers-then-delete-legacy-apis', title: 'Migrate Callers Then Delete Legacy APIs', zh: '同波次迁移并删除旧 API', group: 'Architecture', chapterId: 'ch02-gardener-pyramid', path: 'skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md', when: '引入新的内部 API 且仍有旧调用方时', rule: '在同一波次迁完所有调用方并立即删掉旧 API，避免新旧两套长期并存。' },
  { name: 'principle-separate-before-serializing-shared-state', title: 'Separate Before Serializing Shared State', zh: '先隔离共享，再谈加锁', group: 'Architecture', chapterId: 'ch02-gardener-pyramid', path: 'skills/principle-separate-before-serializing-shared-state/SKILL.md', when: '多个并发执行者可能写同一文件/分支/状态对象时', rule: '默认给每个执行者独立目录、分支或 Worktree；只有单一共享写者是真不变量时才用结构化串行。' },

  // Verification (5)
  { name: 'principle-prove-it-works', title: 'Prove It Works', zh: '拿出真证据', group: 'Verification', chapterId: 'ch08-verification-infra', path: 'skills/principle-prove-it-works/SKILL.md', when: '任务完成、准备汇报 Done 之前', rule: '针对真实产物跑一遍并读取真实结果，“能编译”“我看了代码”绝不算完成。' },
  { name: 'principle-fix-root-causes', title: 'Fix Root Causes', zh: '治本不贴创可贴', group: 'Verification', chapterId: 'ch07-build-anti-slop', path: 'skills/principle-fix-root-causes/SKILL.md', when: '排查和修复 Bug 时', rule: '把症状一路追回系统第一次出错的位置；只有当非法状态本身合法存在时，兜底判断才叫修复。' },
  { name: 'principle-sequence-verifiable-units', title: 'Sequence Work into Verifiable Units', zh: '拆成可逐个验证的小单元', group: 'Verification', chapterId: 'ch11-principles', path: 'skills/principle-sequence-verifiable-units/SKILL.md', when: '批量修改、迁移或叠 Commit/PR 栈时', rule: '每个小单元都以“通过检查的绿态”结尾，并按最能自证的顺序交付（先失败测试再修复）。' },
  { name: 'principle-test-behavior-not-implementation', title: 'Test Behavior, Not Implementation', zh: '测行为，不测实现', group: 'Verification', chapterId: 'ch08-verification-infra', path: 'skills/principle-test-behavior-not-implementation/SKILL.md', when: '新增、修改或保留任何测试时', rule: '断言外部可观察结果，让测试在行为被破坏时必挂、内部重构时不误报。' },
  { name: 'principle-explain-the-number', title: 'Explain the Number', zh: '解释每一个测量数字', group: 'Verification', chapterId: 'ch08-verification-infra', path: 'skills/principle-explain-the-number/SKILL.md', when: '信任、汇报或基于加速比/延迟/评测分数做决定前', rule: '找出真正的瓶颈是什么，排除测错对象或未真实做功的假象。' },

  // Delegation (2)
  { name: 'principle-guard-the-context-window', title: 'Guard the Context Window', zh: '守护主上下文窗口', group: 'Delegation', chapterId: 'ch04-poteto-mode', path: 'skills/principle-guard-the-context-window/SKILL.md', when: '面临大文件、长日志、多路探索或大输出时', rule: '把脏活重活派给子 Agent，主对话只留精简摘要和文件指针。' },
  { name: 'principle-never-block-on-the-human', title: 'Never Block on the Human', zh: '可逆决定不卡人类', group: 'Delegation', chapterId: 'ch04-poteto-mode', path: 'skills/principle-never-block-on-the-human/SKILL.md', when: '忍不住想问“我应该做 X 吗？”时', rule: '凡是可撤销的工程选择，直接推进并呈现结果让人类事后纠偏；仅在不可逆写操作前停步。' },

  // Meta (1)
  { name: 'principle-encode-lessons-in-structure', title: 'Encode Lessons in Structure', zh: '把教训编码进结构', group: 'Meta', chapterId: 'ch02-gardener-pyramid', path: 'skills/principle-encode-lessons-in-structure/SKILL.md', when: '发现自己第二次写下同一条文字指令时', rule: '别再扩写 Prompt，立刻把它变成 Lint 规则、类型约束、元数据标志或校验脚本。' },
];

export const PLAYBOOKS_CATALOG = [
  { name: 'investigation', group: '调研与取证', chapterId: 'ch05-understand-first', path: 'skills/poteto-mode/playbooks/investigation.md', summary: '只读调研：弄清怎么工作、为何这样写，输出带引用的解释或建议，不改代码。' },
  { name: 'runtime-forensics', group: '调研与取证', chapterId: 'ch05-understand-first', path: 'skills/poteto-mode/playbooks/runtime-forensics.md', summary: '运行中进程取证：对正在跑的应用插桩，定位实时故障。' },
  { name: 'trace-forensics', group: '调研与取证', chapterId: 'ch05-understand-first', path: 'skills/poteto-mode/playbooks/trace-forensics.md', summary: '离线 Trace 分析：基于已捕获的 cpuprofile/heapsnapshot/spindump 静态诊断。' },
  { name: 'prototype', group: '设计与规划', chapterId: 'ch06-code-as-design', path: 'skills/poteto-mode/playbooks/prototype.md', summary: '多方案原型对照：用代码跑出 2–3 种备选并实测取舍，代替空谈。' },
  { name: 'multi-phase-plan', group: '设计与规划', chapterId: 'ch06-code-as-design', path: 'skills/poteto-mode/playbooks/multi-phase-plan.md', summary: '多阶段/多 PR 计划：设计落定后产出可逐项勾选验收的清单，只规划不实现。' },
  { name: 'visual-parity', group: '设计与规划', chapterId: 'ch06-code-as-design', path: 'skills/poteto-mode/playbooks/visual-parity.md', summary: '像素级视觉对齐：基线截图即 Spec，图像 Diff 验真，严禁篡改基线。' },
  { name: 'bug-fix', group: '日常构建', chapterId: 'ch07-build-anti-slop', path: 'skills/poteto-mode/playbooks/bug-fix.md', summary: '科学修 Bug：先复现、追根因、最小修改、拿出运行时证据，假设证伪即回滚。' },
  { name: 'feature', group: '日常构建', chapterId: 'ch07-build-anti-slop', path: 'skills/poteto-mode/playbooks/feature.md', summary: '新功能开发：追踪子系统 → /architect 定形 → 委派实现 → 审 Diff 与验真。' },
  { name: 'refactoring', group: '日常构建', chapterId: 'ch07-build-anti-slop', path: 'skills/poteto-mode/playbooks/refactoring.md', summary: '结构重构：先锁死现有行为基线，再先减后加动结构，证明行为零漂移。' },
  { name: 'perf-issue', group: '日常构建', chapterId: 'ch07-build-anti-slop', path: 'skills/poteto-mode/playbooks/perf-issue.md', summary: '性能问题定点优化：先采集 Profile 基线，对症修复并过 /benchmark-checklist。' },
  { name: 'hillclimb', group: '寻优与评测', chapterId: 'ch07-build-anti-slop', path: 'skills/poteto-mode/playbooks/hillclimb.md', summary: '持续爬山优化：单变量改动、单次测量、赢留输滚，挂决策日志持续逼近目标。' },
  { name: 'eval', group: '寻优与评测', chapterId: 'ch12-make-it-yours', path: 'skills/poteto-mode/playbooks/eval.md', summary: '科研级盲测评测剧本：预注册门槛、配对控制组与负对照、留一消融、A/B 互换顺序防偏见与转录本防污染审计。' },
  { name: 'opening-a-pr', group: '交付与合入', chapterId: 'ch10-overnight-loops', path: 'skills/poteto-mode/playbooks/opening-a-pr.md', summary: '规范开 PR：直接 Ready for Review、遵守 40 行正文结构，长证据外链。' },
  { name: 'babysit', group: '交付与合入', chapterId: 'ch10-overnight-loops', path: 'skills/poteto-mode/playbooks/babysit.md', summary: 'PR 看护：声明 drive/threads-only/check 模式，盯 CI 与 Review 到可合并边界。' },
  { name: 'shipping', group: '交付与合入', chapterId: 'ch10-overnight-loops', path: 'skills/poteto-mode/playbooks/shipping.md', summary: '独立验收与栈合入：非作者云端 Agent 逐个验 PR，只从栈底连续合入绿栈。' },
  { name: 'autopilot-stack', group: '交付与合入', chapterId: 'ch10-overnight-loops', path: 'skills/poteto-mode/playbooks/autopilot-stack.md', summary: '半自动 PR 栈：跑完整验证流水线但停在人工合入确认之前。' },
  { name: 'autopilot-full', group: '交付与合入', chapterId: 'ch10-overnight-loops', path: 'skills/poteto-mode/playbooks/autopilot-full.md', summary: '全自动交付队列：单 Owner 推到底，独立验证 Swarm 全绿后自动合入。' },
  { name: 'autonomous-run', group: '长程与后勤', chapterId: 'ch10-overnight-loops', path: 'skills/poteto-mode/playbooks/autonomous-run.md', summary: '长程自主运行：定好明确的结束条件，配合 Cursor /loop 持续推进直到完成。' },
  { name: 'pause-safely', group: '长程与后勤', chapterId: 'ch10-overnight-loops', path: 'skills/poteto-mode/playbooks/pause-safely.md', summary: '安全暂停：收尾或回退当前步骤，提交 WIP 断点并写清接手便签。' },
  { name: 'session-pickup', group: '长程与后勤', chapterId: 'ch05-understand-first', path: 'skills/poteto-mode/playbooks/session-pickup.md', summary: '冷启动接力：读取先前对话头尾、决策日志与 Git 状态无缝续跑。' },
  { name: 'authoring-a-skill', group: '长程与后勤', chapterId: 'ch12-make-it-yours', path: 'skills/poteto-mode/playbooks/authoring-a-skill.md', summary: '编写或修改 Skill：规范 frontmatter、校验跨文件引用与清晰声音。' },
  { name: 'worktree-cleanup', group: '长程与后勤', chapterId: 'ch10-overnight-loops', path: 'skills/poteto-mode/playbooks/worktree-cleanup.md', summary: '清理 Git Worktree：跑 worktree-audit.sh 审计，交叉核对固定会话防误删。' },
];

export const SCENARIO_FINDER = [
  { id: 'sc-bug', label: '线上报了个偶发 Bug，想让 AI 科学修好', route: '/poteto-mode + bug-fix + /tdd', chapterId: 'ch04-poteto-mode', prompt: '/poteto-mode this export writes duplicate rows after a retry. repro first, then fix and verify.' },
  { id: 'sc-unfamiliar', label: '接手一个陌生大模块，怕改坏不敢下手', route: '/how + /why + /teach + investigation', chapterId: 'ch05-understand-first', prompt: '/poteto-mode use /how and /why to explain how billing retries work and why the 3s lock exists. don\'t change any code yet.' },
  { id: 'sc-design', label: '重要架构方案拿不准，不想接受 AI 的第一个想法', route: '/architect + /arena + /interrogate', chapterId: 'ch06-code-as-design', prompt: '/poteto-mode we need an offline sync queue. /architect two shapes first, or run /arena if tradeoffs are contested. let me review before coding.' },
  { id: 'sc-verify', label: 'AI 总说“编译通过”但一跑就挂，想搭验证闭环', route: '/create-verification-skill + Feature Map', chapterId: 'ch08-verification-infra', prompt: '/create-verification-skill for this repo so agents can launch the real app, drive user flows, and capture proof.' },
  { id: 'sc-concurrency', label: '并发/重试状态机有玄学 Bug，单元测试抓不到', route: '/create-formal-verification-skill + /statechart', chapterId: 'ch09-formal-statechart', prompt: 'use /create-formal-verification-skill to model this state machine in TLA+, and use /statechart to visualize the shortest failure path.' },
  { id: 'sc-repeat-err', label: '团队里 AI 反复犯错，或 AGENTS.md/规则越写越肥', route: '/correct + /no-prose + Poteto Pyramid', chapterId: 'ch02-gardener-pyramid', prompt: '/correct scan our recent reverts and review threads, group repeated agent mistakes, and fix them at the highest structural level.' },
  { id: 'sc-no-prose', label: '仓库里塞满了几十 KB 的 AGENTS.md 和旧规则，想砍掉无效散文', route: '/no-prose + 3-arm blinded ablation', chapterId: 'ch12-make-it-yours', prompt: '/no-prose audit AGENTS.md, CLAUDE.md, and .cursor/rules; turn enforceable rules into lints or tests, then ablate any surviving prose.' },
  { id: 'sc-overnight', label: '准备睡觉，想把一大波清晰迁移交给 Agent 通宵跑', route: 'autonomous-run + /figure-it-out + /show-me-your-work', chapterId: 'ch10-overnight-loops', prompt: '/poteto-mode im going to bed. migrate every caller to the new parser in a fresh worktree. done means zero old callers and all fixtures pass. keep a decision log. if stuck, stop and explain why.' },
  { id: 'sc-setup', label: '刚装好 pstack，不知道怎么配模型或如何在 Claude Code 用', route: '/setup-pstack + /poteto-help + claude-code.md', chapterId: 'ch03-setup-harness', prompt: '/setup-pstack' },
];

export const GLOSSARY = [
  { term: 'pstack', zh: '土豆工程栈', category: '核心概念', chapterId: 'prologue', def: 'Lauren Tan (@poteto) 开源在 cursor/plugins 中的 Agent 工程插件（命名双关 Garry Tan 的 gstack 与 potato sack），包含 1 个主路由、60 个 Skill、22 个 Playbook 与验证工具链。' },
  { term: 'poteto-mode', zh: '土豆总控模式', category: '核心概念', chapterId: 'ch04-poteto-mode', def: 'pstack 的唯一日常入口指令（/poteto-mode）。接收目标与验收标准，自动匹配 22 个 Playbook，调度子 Agent、原则与验证步骤。' },
  { term: 'Meat Proxy', zh: '肉身代理', category: '心智模型', chapterId: 'ch01-kitchen-ladder', def: 'Lauren 对低信任阶段工程师的自嘲：人夹在浏览器/DevTools 和 AI 之间，手工复制火焰图、截图和报错信息，成为整个系统的最慢瓶颈。' },
  { term: 'Trust Ladder', zh: '信任阶梯', category: '心智模型', chapterId: 'ch01-kitchen-ladder', def: '随着验证工具和代码库约束逐步完善，人类对 Agent 的信任从逐行微操、肉身代理、自证闭环、准备环境一路攀升至独立验真并自动合入的 5 级演进模型。' },
  { term: 'Michelin Kitchen', zh: '米其林后厨', category: '心智模型', chapterId: 'ch01-kitchen-ladder', def: 'Lauren 用来取代“软件工厂”的隐喻：不仅追求高吞吐，更强调备菜台、标准与品质；主厨不亲自炒每一盘菜，但对每盘出品署名负责。' },
  { term: 'Three-Minute Egg', zh: '三分钟鸡蛋瓶颈', category: '心智模型', chapterId: 'ch01-kitchen-ladder', def: '出自 Andy Grove《格鲁夫给经理人的第一课》：早餐盘子的出餐速度取决于最慢的三分钟水煮蛋，而不是烤吐司有多快。在 AI 编程里，验证就是那颗三分钟鸡蛋。' },
  { term: 'Fearless Parallelism', zh: '无畏并行', category: '心智模型', chapterId: 'ch01-kitchen-ladder', def: '只有先让单个 Agent 足够深、足够可靠且能自证结果，才能放心地同时并发多个 Agent 与多个项目，而不必担心审查雪崩。' },
  { term: 'Slop', zh: 'AI 垃圾产出', category: '反模式', chapterId: 'ch02-gardener-pyramid', def: '表面能跑或文辞华丽、实则充满防御性补丁、重复套话、无意义注释和脆弱抽象的低质量 AI 代码或文本。' },
  { term: 'Gardener', zh: '代码库园丁', category: '心智模型', chapterId: 'ch02-gardener-pyramid', def: '高并发 AI 团队中的关键角色：持续巡检 PR 流、收集坏味道、归因抽样，并把拔掉的每一根杂草变成架构/Lint 规则，让它再也长不出来。' },
  { term: 'Poteto Pyramid', zh: '土豆纠错金字塔', category: '心智模型', chapterId: 'ch02-gardener-pyramid', def: '纠错杠杆排序：架构与数据结构 > 类型与编译器 > Lint 与 CI 测试 > Skill/AGENTS.md 文本 > 人工 Review（ngmi）。越靠底层，约束越硬。' },
  { term: 'Organic Architecture', zh: '有机架构', category: '心智模型', chapterId: 'ch02-gardener-pyramid', def: '在“无限只拿键盘的猴子”时代，靠代码库自身的结构、类型和编译器报错自动约束贡献者（哪怕是弱模型或新手），而不是靠口头规范。' },
  { term: 'Feature Map', zh: '功能地图（物化记忆）', category: '验证基建', chapterId: 'ch08-verification-infra', def: '验证技能里的结构化 Markdown 索引，记录每个用户功能怎么进、CLI 怎么驱动、有哪些坑。Lauren 称其为代码库的“物化记忆（Materialised Memory）”，必须每日维护防过时。' },
  { term: 'Materialised Memory', zh: '物化记忆', category: '验证基建', chapterId: 'ch08-verification-infra', def: '代码库本身才是唯一真相，Feature Map 只是为了节省 Agent 每次冷启动探索 Token 而物化出来的一份紧凑缓存视图。' },
  { term: 'Verification Skill', zh: '项目验证技能', category: '验证基建', chapterId: 'ch08-verification-infra', def: '由 /create-verification-skill 为特定仓库生成的项目本地技能，封装启动、操作、截图、Trace 与清理命令，给 Agent 装上“手和眼”。' },
  { term: 'Build the Lever', zh: '造杠杆原则', category: '工程原则', chapterId: 'ch08-verification-infra', def: '不要让 Agent 每次手搓重复命令或肉眼检查；把机械动作写成一个小型 CLI、Codemod 或脚本杠杆，让所有后续 Agent 和评审者直接复跑。' },
  { term: 'Review Proof, Not Code', zh: '审证据，而非逐行审代码', category: '核心概念', chapterId: 'ch08-verification-infra', def: '高吞吐交付下的审查范式转移：当架构约束与独立验证闭环到位后，人类重点审核可复现的运行时证据（视频、快照、Trace、不变量证明）并抽样代码。' },
  { term: 'worker.md', zh: '子 Agent 宪章', category: '执行机制', chapterId: 'ch04-poteto-mode', def: 'poteto-mode 下所有子 Agent 和 Project Worker 启动时第一行必须先读的统一契约，防止子 Agent 丢掉主会话规则、乱加门禁或发草稿 PR。' },
  { term: 'Fresh Subagents', zh: '默认新开子 Agent', category: '执行机制', chapterId: 'ch04-poteto-mode', def: '返工、重试或处理队列下一项时，优先新开干净上下文的 Subagent（附原始 Brief 和前次报告），避免在被错误尝试污染的对话里反复 Resume。' },
  { term: 'Playbook', zh: '任务剧本', category: '执行机制', chapterId: 'ch04-poteto-mode', def: 'pstack 内置的 22 套标准作业流程（如 bug-fix、refactoring、shipping、hillclimb）。用户无需背诵，/poteto-mode 会按目标自动匹配并写入 Todo。' },
  { term: 'Non-negotiables', zh: '非妥协触发律', category: '执行机制', chapterId: 'ch04-poteto-mode', def: 'poteto-mode/SKILL.md 顶部的硬触发规则：如首条回复复述目标、启动子 Agent 先读 worker.md、写任何文本都过 unslop、测数字必过 benchmark-checklist。' },
  { term: 'Harness', zh: 'Agent 适配层 / 控具', category: '执行机制', chapterId: 'ch03-setup-harness', def: '把 Skill 流程、模型映射、工具权限、工作树隔离和验证门禁装配到特定宿主（Cursor / Claude Code）中的外围工程框架。' },
  { term: 'Custom Mode', zh: 'Cursor 自定义模式固定', category: '工具技巧', chapterId: 'ch03-setup-harness', def: '在 Cursor 输入 /poteto-mode 自动补全时按 Opt + Enter，把该 Skill 固定为当前会话模式，让模型每一轮都能收到提醒，不会聊久了就忘。' },
  { term: 'Worktree', zh: 'Git 独立工作树', category: '并发隔离', chapterId: 'ch10-overnight-loops', def: '用 git worktree 为每个并行或过夜 Agent 分配独立工作目录与分支，遵循“先隔离共享状态，再谈加锁”，避免多路改动互相覆盖。' },
  { term: 'Arena', zh: '多模型竞技场', category: '设计机制', chapterId: 'ch06-code-as-design', def: '/arena 技能：把同一问题发给多个不同厂商模型并行解题，盲审打分选出最佳主干，再把落选方案里最强的局部设计嫁接（Graft）进来。' },
  { term: 'Interrogate', zh: '对抗性实证评审', category: '设计机制', chapterId: 'ch06-code-as-design', def: '/interrogate 技能：由跨模型评审团从不同角度试图攻破改动；硬规则是“只有跑出实证的缺陷才允许保留”，拒绝纸上谈兵的臆测风险。' },
  { term: 'Swarm', zh: '并行蜂群', category: '并行机制', chapterId: 'ch06-code-as-design', def: '/swarm 技能：把大任务切片并行、或多路竞速、或派十余个 Agent 对 PR 做随机与定向模糊测试（Fuzz Swarm），最后聚合为一份报告。' },
  { term: 'Comment Sicko', zh: '注释痛恨者 Subagent', category: '代码洁癖', chapterId: 'ch07-build-anti-slop', def: 'pstack 内置的专职审查 Agent（开场白固定为 Yes... Ha ha ha... Yes!），专杀叙事注释与凑合代码辩解词，只放行 5 类合法注释，逼迫代码用结构自解释。' },
  { term: 'Diátaxis', zh: '四象限文档框架', category: '写作标准', chapterId: 'ch06-code-as-design', def: '/technical-writing 采用的文档分类体系，将文档严格区分为 Tutorial（教程）、How-to（操作指南）、Reference（参考）与 Explanation（原理解释），不混写。' },
  { term: 'TLA+ / TLC', zh: '时序逻辑规约与模型检查器', category: '形式化验证', chapterId: 'ch09-formal-statechart', def: 'Leslie Lamport 提出的形式化建模语言及状态空间穷举检查器，用于在 pstack 中验证并发交错与状态机不变量，并自动找出最短反例路径。' },
  { term: 'Statechart', zh: '状态图可视化工具', category: '形式化验证', chapterId: 'ch09-formal-statechart', def: 'pstack 内置的 40+ 文件工具链（/statechart），运行 TLC 或 Lean 4，将机器证明和最短 Bug 路径编译成带业务语义的 Mermaid 状态图。' },
  { term: 'git patch-id', zh: '补丁内容指纹', category: '交付机制', chapterId: 'ch10-overnight-loops', def: 'Git 对补丁实际改动内容生成的哈希。shipping 剧本用它判断 rebase 后补丁语义是否未变，未变则可继承先前独立验证的 PASS 裁决，避免重复烧算力。' },
  { term: 'Ceiling', zh: 'PR 栈合入天花板', category: '交付机制', chapterId: 'ch10-overnight-loops', def: 'shipping 剧本的栈底连续合入规则：从栈底向上数，遇到第一个未拿到独立 PASS 的 PR 就停下，即使它上面的 PR 已绿也不能越级合入。' },
  { term: 'First Mile & Last Mile', zh: '第一英里与最后一英里', category: '外环架构', chapterId: 'ch10-overnight-loops', def: '外环自动化分工：第一英里由 Grok Bot 连接 Slack/Linear/邮件捕捉需求与上下文；最后一英里交由 Cursor Cloud Agent 在独立机器上执行 pstack 闭环交付。' },
  { term: 'Benny', zh: 'Benny 自动化包', category: '外环架构', chapterId: 'ch10-overnight-loops', def: 'pstack/automations/benny/ 随库附带的休眠 Cursor Automation 套件，包含 Slack Issue 自动分诊与基于验证技能的自动复现/草案修复。' },
  { term: 'Dune', zh: 'SpaceXSI 内部桌面框架', category: '案例背景', chapterId: 'ch05-understand-first', def: 'Lauren 在 Grok Bot 中构建的内部桌面客户端框架，用严格的架构和 CI Lint 约束守住高并发下的代码质量；2026 年 12 月团队正是在 dune 底座上用 Agent 群约 6 周从零重写了 Grok Build（原 Cursor）。' },
  { term: 'Delusional Prompts', zh: '妄想级提示词 / 许愿式编程', category: '提示词心法', chapterId: 'ch04-poteto-mode', def: 'Lauren 在 2026-11-29 X 爆款帖提出的高上限目标写法（如“提速 100 倍”“无损删掉一半代码”“找出所有隐式不变量并形式化证明”），用夸张目标逼模型跳出局部补丁；前提是配备不可作弊的独立验证护栏。' },
  { term: '/no-prose', zh: '去散文消融审计技能', category: '进化与减法', chapterId: 'ch12-make-it-yours', def: 'pstack v0.15.51 新增技能：自顶向下审计 AGENTS.md、规则和 Skill，能硬编码的规则下沉为类型/Lint/测试后删文，剩余散文跑 3 组盲测消融，未达预注册门槛一律删除。' },
  { term: 'samwise', zh: '代码库园丁 Bot', category: '外环架构', chapterId: 'ch10-overnight-loops', def: 'Lauren 于 2026-12-06 发布的 Grok Bot 插件（双关《指环王》园丁山姆与土豆梗），底层调用 pstack 定期巡检 PR 与仓库杂草，并把每次清理固化为规则。' },
  { term: 'Grok Build', zh: '原 Cursor 更名后的客户端', category: '工具背景', chapterId: 'ch03-setup-harness', def: '2026 年 12 月 1 日 Cursor 更名为 Grok Build 并基于 dune 架构完成从零重写（提速 3–10 倍）。书内历史引用与源码路径保留原名 Cursor。' },
  { term: 'Decision Log (TSV)', zh: '单行 TSV 决策日志', category: '长程审计', chapterId: 'ch10-overnight-loops', def: '/show-me-your-work 维护的 6 列制表符日志（ts/phase/decision/why/evidence/result），证据只写提交号或路径指针，让人类早晨 2 分钟审完通宵任务。' },
];

export const PROMPT_RECIPES = [
  {
    id: 'pr-bug',
    tag: '修 Bug',
    chapterId: 'ch04-poteto-mode',
    title: '科学复现并修复（附证据）',
    prompt: '/poteto-mode the export writes duplicate rows when a retry lands mid-run. repro first, then fix and verify. show me the real command output as proof.',
    note: '不写实现步骤，只给症状 + "repro first" + 明确的验收标准。',
  },
  {
    id: 'pr-restate',
    tag: '对齐意图',
    chapterId: 'ch04-poteto-mode',
    title: '嘈杂需求先用大白话复述',
    prompt: '/poteto-mode read this issue thread. restate the underlying problem and my goals in your own words, in plain english. don\'t change any code yet.',
    note: '避免把你自己的错误猜测塞进 Prompt，写代码前拦截偏差。',
  },
  {
    id: 'pr-understand',
    tag: '理解系统',
    chapterId: 'ch05-understand-first',
    title: '摸清陌生子系统的机制与历史原因',
    prompt: '/poteto-mode use /how to trace how the sync worker handles reconnects, then use /why to check why the 5s backoff exists. don\'t edit files.',
    note: '触发只读 investigation，区分“现在怎么跑”和“当年为何这样写”。',
  },
  {
    id: 'pr-design',
    tag: '方案设计',
    chapterId: 'ch06-code-as-design',
    title: '拒绝第一方案：双架构或原型对比',
    prompt: '/poteto-mode we need a local cache for offline edits. /architect two distinct shapes first, and settle open questions with a quick prototype. let me review before proceeding.',
    note: '用代码和原型代替空谈文档。',
  },
  {
    id: 'pr-verify-infra',
    tag: '搭验证基建',
    chapterId: 'ch08-verification-infra',
    title: '为当前项目生成专属验证技能',
    prompt: '/create-verification-skill',
    note: '它会先“访谈代码库”而非烦你，生成带 CLI 杠杆和 Feature Map 的项目验证技能。',
  },
  {
    id: 'pr-formal',
    tag: '形式化验证',
    chapterId: 'ch09-formal-statechart',
    title: '找出隐式状态机并用 TLA+ 画状态图',
    prompt: 'find the implicit state machines in our job queue. use /create-formal-verification-skill to model the riskiest one, and use /statechart to visualize its flows and any counterexample.',
    note: '抓出单元测试难以覆盖的并发乱序与重试死锁。',
  },
  {
    id: 'pr-correct',
    tag: '根除重复错',
    chapterId: 'ch02-gardener-pyramid',
    title: '把 AI 反复犯的错下沉到架构/Lint',
    prompt: '/correct scan our recent commits, reverts, and review threads. group mistakes that happened twice and fix each class at the highest structural level.',
    note: '园丁核心工具：拔一次草，改一次土。',
  },
  {
    id: 'pr-overnight',
    tag: '过夜循环',
    chapterId: 'ch10-overnight-loops',
    title: '标准四要素过夜契约',
    prompt: '/poteto-mode im going to bed. migrate every caller to the new parser in a fresh worktree off main. done means zero old callers, all parser fixtures pass, old api deleted. keep a decision log. don\'t ask me before committing. /loop until done. if truly stuck after 2 hours, stop and write up why.',
    note: '含：目标 + 明确的结束条件 + Worktree 隔离 + 预授权与逃生口。',
  },
  {
    id: 'pr-no-prose',
    tag: '砍冗余文档',
    chapterId: 'ch12-make-it-yours',
    title: '用 /no-prose 审计 AGENTS.md 与规则并跑盲测消融',
    prompt: '/no-prose audit AGENTS.md, CLAUDE.md, and .cursor/rules. encode enforceable rules as lints or tests, delete restated prose, and run a 3-arm blinded ablation on anything that survives.',
    note: 'v0.15.51 新增：和 /correct 互补，自顶向下给 Agent 面向文档瘦身，不达标直接删除。',
  },
  {
    id: 'pr-delusional',
    tag: '高上限目标',
    chapterId: 'ch04-poteto-mode',
    title: '配好验证护栏后的“许愿式”高目标指令',
    prompt: '/poteto-mode make this pipeline 10x faster and delete half the dead abstraction without breaking any existing contract. repro baseline first, run /benchmark-checklist on every claim, and keep a decision log.',
    note: '许愿可以异想天开，但验收必须绑定真实基线和不可作弊的检查。',
  },
  {
    id: 'pr-steer',
    tag: '中途纠偏',
    chapterId: 'ch11-principles',
    title: '一句话调用原则名打方向盘',
    prompt: 'use subtract before you add. delete the two obsolete adapters first, then redesign what remains. tell me which concrete decision this principle changed.',
    note: '不必长篇说教，喊出原则名并要求说明它改变了什么决策。',
  },
];
