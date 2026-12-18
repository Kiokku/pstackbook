import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  GitBranch,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';

// =========================================================================
// LAB 02 (Chapter 02): 纠错金字塔决策台
// =========================================================================
const PYRAMID_CASES = [
  {
    id: 'db-bypass',
    title: '案例 1：Agent 反复绕过 repository 层直连数据库客户端',
    symptom: '最近 3 个 PR 里，不同会话的 Agent 都直接 import 了 dbClient 写裸 SQL，漏掉了租户隔离条件。',
    bestTier: 'arch',
    tiers: [
      { id: 'arch', label: '1 · 架构隐藏导出', recur: '0%', verdict: 'best', explain: '把 dbClient 收进内部私有模块不对外导出，仅暴露带 tenantId 的 repository 工厂。错误 import 在编译和打包阶段直接失败。' },
      { id: 'lint', label: '3 · Lint 报错指引', recur: '6%', verdict: 'good', explain: '用 ESLint no-restricted-imports 拦住非 repo 目录引入 dbClient，报错里写明改用 createTenantRepo()。有效，但不如架构层彻底。' },
      { id: 'doc', label: '4 · 写进 AGENTS.md', recur: '48%', verdict: 'weak', explain: '纯文本没有报错门禁，上下文一长或冷启动照抄旧文件时极易复发。' },
      { id: 'human', label: '5 · 靠人工 Review', recur: '72%', verdict: 'bad', explain: '高并发 PR 下人工必漏（ngmi），审错一次就会多出一个坏样本诱导后面的 Agent 继续抄。' },
    ],
  },
  {
    id: 'id-swap',
    title: '案例 2：userId 和 orgId 都是 string，多次被传反',
    symptom: '同一套接口里连续两次出现把 orgId 传进 userId 参数位，单测因为 mock 了固定字符串没拦住。',
    bestTier: 'type',
    tiers: [
      { id: 'type', label: '2 · 强类型 Brand Types', recur: '0%', verdict: 'best', explain: '把 UserId 和 OrgId 声明成品牌类型（Brand Types），在边界解析时构造。传反后 TypeScript 直接报红，编译都过不了。' },
      { id: 'test', label: '3 · 补回归单测', recur: '28%', verdict: 'good', explain: '能护住测到的那一条调用路径，但新写调用方依然可能再次传反。' },
      { id: 'doc', label: '4 · 写注释提醒参数顺序', recur: '60%', verdict: 'weak', explain: '注释不会阻止调用方写错，还容易被 Comment Sicko 判为用注释掩盖设计缺陷。' },
      { id: 'human', label: '5 · 人工肉眼核对', recur: '75%', verdict: 'bad', explain: '两串字符串肉眼几乎看不出区别，依赖人审迟早再炸。' },
    ],
  },
  {
    id: 'legacy-ignore',
    title: '案例 3：老仓库里已有 40 处 eslint-disable，新 PR 还在不断增加',
    symptom: '短期不可能一次性改完 40 处旧债，但新开的 Agent 会照着旧代码继续复制 disable 注释。',
    bestTier: 'lint',
    tiers: [
      { id: 'lint', label: '3 · CI 增量拦截（只拦新增）', recur: '5%', verdict: 'best', explain: '照 /correct 的增量策略：先锁住基线，凡是本次改动新增 eslint-disable 直接让 CI 失败，并要求豁免必须附过期日期与人工审批。' },
      { id: 'arch', label: '1 · 先停掉业务全库重构', recur: '0%', verdict: 'good', explain: '长期最干净，但老仓库一次清 40 处成本过高，通常应先用增量 CI 止血再分批清理。' },
      { id: 'doc', label: '4 · 在群里口头通知别加', recur: '65%', verdict: 'weak', explain: '冷启动 Agent 看不到聊天群，一打开老文件照抄无误。' },
      { id: 'human', label: '5 · 每次 PR 手动打回', recur: '70%', verdict: 'bad', explain: '把团队精力耗在重复当警察，违背园丁“改土不救火”的原则。' },
    ],
  },
];

export function GardenerPyramidLab() {
  const [caseId, setCaseId] = useState(PYRAMID_CASES[0].id);
  const [picked, setPicked] = useState({});
  const cur = PYRAMID_CASES.find((c) => c.id === caseId) || PYRAMID_CASES[0];
  const chosen = cur.tiers.find((t) => t.id === picked[cur.id]);

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 02 · 纠错金字塔决策台</span>
        <span className="lab-tag">Poteto Pyramid</span>
      </div>
      <h3 className="lab-title">同类错出现两次，你把规则写在哪一层？</h3>
      <p className="lab-desc">
        选一个真实复发场景，挑一种修复层级，观察后续 10 个冷启动 Agent 进场时的复发风险和 `/correct` 建议。
      </p>

      <div className="seg-row" role="tablist" aria-label="选择重复犯错案例">
        {PYRAMID_CASES.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === caseId}
            className={`seg-btn${c.id === caseId ? ' is-active' : ''}`}
            onClick={() => setCaseId(c.id)}
          >
            案例 {idx + 1}
          </button>
        ))}
      </div>

      <div className="lab-stage">
        <div className="triage-prompt-box">
          <span className="mini-label">{cur.title}</span>
          <p className="triage-prompt-text">{cur.symptom}</p>
        </div>

        <div className="flag-grid">
          {cur.tiers.map((t) => {
            const on = picked[cur.id] === t.id;
            return (
              <button
                key={t.id}
                type="button"
                className={`flag-chip${on ? ' is-on' : ''}`}
                aria-pressed={on}
                onClick={() => setPicked((p) => ({ ...p, [cur.id]: t.id }))}
              >
                <span className="flag-chip-title">{t.label}</span>
                <span className="flag-chip-sub">点击模拟后续 10 次冷启动复发率</span>
              </button>
            );
          })}
        </div>

        {chosen && (
          <div className={`lab-verdict is-${chosen.verdict === 'best' ? 'success' : chosen.verdict === 'good' ? 'warn' : 'error'}`}>
            <div className="verdict-nums">
              <span>选择层级 <strong>{chosen.label}</strong></span>
              <span>预计复发率 <strong>{chosen.recur}</strong></span>
              <span>推荐度 <strong>{chosen.verdict === 'best' ? '最高杠杆' : chosen.verdict === 'good' ? '次优可行' : '容易漏网'}</strong></span>
            </div>
            <p className="verdict-msg">{chosen.explain}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// LAB 03 (Chapter 03): 宿主与模型预算配置沙盒
// =========================================================================
export function SetupSandboxLab() {
  const [host, setHost] = useState('cursor');
  const [budget, setBudget] = useState('large');
  const [useInherit, setUseInherit] = useState(false);
  const [copied, setCopied] = useState(false);

  const config = useMemo(() => {
    const effortMap = {
      large: { main: 'xhigh', sub: 'high', agyMain: 'pro', agySub: 'pro' },
      medium: { main: 'high', sub: 'medium', agyMain: 'pro', agySub: 'flash' },
      small: { main: 'medium', sub: 'low', agyMain: 'flash', agySub: 'flash_lite' },
    }[budget];

    if (host === 'cursor') {
      const mainVal = useInherit ? 'inherit-parent' : `claude-opus-5-5-${effortMap.main}-fast`;
      const subVal = useInherit ? 'inherit-parent' : `claude-opus-5-5-${effortMap.sub}-fast`;
      const panelVal = `claude-fable-5-2-${effortMap.sub}, claude-opus-5-5-${effortMap.sub}-fast, gemini-4-neon-${effortMap.main}`;
      const lines = [
        '---',
        'alwaysApply: true',
        '---',
        '',
        `# budget: ${budget}`,
        `code delegates: ${mainVal}`,
        `judgment: ${mainVal}`,
        `swarm workers: ${subVal}`,
        `arena runners: ${panelVal}`,
        `interrogate reviewers: ${panelVal}`,
      ];
      return {
        filePath: '~/.cursor/rules/pstack-models.mdc',
        triggerCmd: '/poteto-mode',
        text: lines.join('\n'),
        mappings: [
          '命令入口：/poteto-mode（按 Opt+Enter 固定为 Custom Mode）',
          '子 Agent 与云端隔离：Task 工具 + environment: "cloud"',
          '内置独占能力：支持 /loop、Bugbot、Cursor Projects 与 benny',
          '未打包依赖：/deslop、control-ui、control-cli 属于 cursor-team-kit',
        ],
      };
    }

    if (host === 'claude') {
      const mainVal = useInherit ? 'inherit-parent' : `opus ${effortMap.main}`;
      const subVal = useInherit ? 'inherit-parent' : `opus ${effortMap.sub}`;
      const panelVal = `fable ${effortMap.sub}, opus ${effortMap.sub}, inherit-parent`;
      const lines = [
        `# budget: ${budget}`,
        `code delegates: ${mainVal}`,
        `judgment: ${mainVal}`,
        `swarm workers: ${subVal}`,
        `arena runners: ${panelVal}`,
        `interrogate reviewers: ${panelVal}`,
      ];
      return {
        filePath: '~/.claude/rules/pstack-models.md',
        triggerCmd: '/pstack:poteto-mode',
        text: lines.join('\n'),
        mappings: [
          '命令入口：全部带前缀，如 /pstack:poteto-mode、/pstack:setup-pstack',
          '工具与隔离映射：Task → Agent，environment: "cloud" → isolation: "worktree"',
          '模型映射：去掉 -fast 后缀并拆成 model + effort；非 Claude slug 回落会话模型',
          'Cursor 独占步骤：遇 Automations / Bugbot 配置时按表输出 Skipped in Claude Code 后继续',
        ],
      };
    }

    if (host === 'agy') {
      const mainTier = useInherit ? 'inherit' : effortMap.agyMain;
      const subTier = useInherit ? 'inherit' : effortMap.agySub;
      const lines = [
        '# ~/.gemini/config/plugins/pstack/rules/AGENTS.md',
        `# budget: ${budget} (AGY invoke_subagent 使用层级名)`,
        `poteto-agent model tier: ${mainTier}`,
        `helper / research subagents: ${subTier}`,
        'read-only exploration: built-in research subagent',
        'isolated parallel edits: /swarm (workspace: "share" or "branch")',
        '',
        '# 必改：agents/poteto-agent.md frontmatter',
        `model: ${mainTier}  # 替换原版 claude-opus-5-5-xhigh-fast 以通过 agy plugin validate`,
      ];
      return {
        filePath: '~/.gemini/config/plugins/pstack/rules/AGENTS.md',
        triggerCmd: '/poteto-mode',
        text: lines.join('\n'),
        mappings: [
          '安装与校验：agy plugin install <本地 pstack 目录>；把 poteto-agent.md 的 model 改为 inherit/pro 后跑 agy plugin validate',
          '工具映射：Task → invoke_subagent / swarm，AskQuestion → ask_question，TodoList → update_steps，/loop → /schedule',
          '隔离与模型：swarm 的 workspace: "share"/"branch" 对应独立工作副本；invoke_subagent 只传层级（inherit/flash/pro）',
          '预算提醒：用户技能共享 20,000 token 描述预算，不用时可 agy plugin disable pstack 或用 .agents/skills.json 精选',
        ],
      };
    }

    const codexEffort = effortMap.main;
    const codexSubEffort = effortMap.sub;
    const lines = [
      '# ~/.codex/config.toml (默认模型与推理档位)',
      `model_reasoning_effort = "${codexEffort}"`,
      '',
      '# ~/.codex/agents/poteto-agent.toml (手工接入原版时需转为 TOML)',
      'name = "poteto-agent"',
      'description = "Delegate subagent following poteto-mode and worker.md"',
      ...(useInherit ? ['# 省略 model 字段以继承父会话模型'] : [`model_reasoning_effort = "${codexSubEffort}"`]),
      'developer_instructions = """',
      'Read skills/poteto-mode/SKILL.md and worker.md in full before editing.',
      '"""',
    ];
    return {
      filePath: '~/.codex/config.toml · ~/.codex/agents/poteto-agent.toml',
      triggerCmd: '$pstack:poteto-mode（插件版） / $poteto-mode（直装 skills）',
      text: lines.join('\n'),
      mappings: [
        '安装路线：社区插件 codex plugin marketplace add Bon99yun/pstack-codex + add pstack@pstack-codex，或直装原版 skills/ 到 ~/.agents/skills/',
        '规则与子 Agent：规则写 ~/.codex/AGENTS.md（不读 .mdc/CLAUDE.md），自定义子 Agent 用 ~/.codex/agents/*.toml 声明',
        '盲审与隔离边界：原生仅 OpenAI 模型（跨厂商盲审受限）；隔离用 git worktree 或启动器，只读配合 read-only 沙箱',
        '独占能力降级：无 /loop、Bugbot、benny；PR 用 gh CLI，非交互批处理用 codex exec',
      ],
    };
  }, [host, budget, useInherit]);

  const copyConfig = () => {
    navigator.clipboard?.writeText(config.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 03 · 宿主与模型预算配置沙盒</span>
        <span className="lab-tag">Harness</span>
      </div>
      <h3 className="lab-title">切换四大宿主与推理预算，看配置文件怎么变</h3>
      <p className="lab-desc">
        对比 Cursor、Claude Code、Antigravity（AGY）与 OpenAI Codex 的规则路径、子 Agent 声明与能力降级，确认 <code>auto / inherit-parent</code> 如何继承父会话模型。
      </p>

      <div className="seg-row" role="tablist" aria-label="选择宿主环境">
        <button type="button" role="tab" aria-selected={host === 'cursor'} className={`seg-btn${host === 'cursor' ? ' is-active' : ''}`} onClick={() => setHost('cursor')}>
          Cursor
        </button>
        <button type="button" role="tab" aria-selected={host === 'claude'} className={`seg-btn${host === 'claude' ? ' is-active' : ''}`} onClick={() => setHost('claude')}>
          Claude Code
        </button>
        <button type="button" role="tab" aria-selected={host === 'agy'} className={`seg-btn${host === 'agy' ? ' is-active' : ''}`} onClick={() => setHost('agy')}>
          Antigravity (AGY)
        </button>
        <button type="button" role="tab" aria-selected={host === 'codex'} className={`seg-btn${host === 'codex' ? ' is-active' : ''}`} onClick={() => setHost('codex')}>
          OpenAI Codex
        </button>
      </div>

      <div className="seg-row" role="group" aria-label="选择预算档位">
        {['large', 'medium', 'small'].map((b) => (
          <button key={b} type="button" className={`seg-btn${budget === b ? ' is-active' : ''}`} aria-pressed={budget === b} onClick={() => setBudget(b)}>
            预算：{b}
          </button>
        ))}
        <button type="button" className={`seg-btn${useInherit ? ' is-active' : ''}`} aria-pressed={useInherit} onClick={() => setUseInherit((v) => !v)}>
          {useInherit ? '✓ ' : ''}主力角色用 inherit-parent
        </button>
      </div>

      <div className="lab-stage">
        <div className="prompt-preview-box">
          <div className="prompt-preview-head">
            <span className="mini-label">写入路径：{config.filePath}</span>
            <button type="button" className="copy-mini-btn" onClick={copyConfig}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? '已复制' : '复制配置'}</span>
            </button>
          </div>
          <pre className="prompt-code">{config.text}</pre>
        </div>

        <div className="clinic-result">
          <div className="clinic-row">
            <span className="mini-label">日常触发命令</span>
            <code>{config.triggerCmd}</code>
          </div>
          <ul className="lab-bullet-list">
            {config.mappings.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// LAB 05 (Chapter 05): 视角对比侦探台
// =========================================================================
const DETECTIVE_LENSES = [
  {
    id: 'guess',
    label: '只看源码直接改',
    badge: '高风险',
    tone: 'error',
    summary: 'Agent 扫完 12 行代码得出结论：“3 秒超时和 5 次重试像是过时的保守硬编码，建议删掉锁等待并改成指数退避。”',
    evidence: '证据来源：仅当前文件 12 行源码（未查 Git 历史，未查事故记录）。',
    outcome: '直接动手重构后单测全绿，但合入上线后在高峰期触发数据库连接池雪崩，因为删掉了当年专门救急的保护阈值。',
  },
  {
    id: 'how',
    label: '/how 查运行机制',
    badge: '机制清晰',
    tone: 'warn',
    summary: '只读子 Agent 顺着调用链查明：acquireLock(3000) 被 4 个定时同步 Worker 共用，失败后最多重试 5 次，超过直接转入死信队列。',
    evidence: '证据来源：只读扫描 sync-worker.ts、lock-store.ts 与 4 处调用方。',
    outcome: '搞清了“现在怎么跑”和影响面，但仍然不知道为什么偏偏是 3000ms 和 5 次，还不能贸然删改。',
  },
  {
    id: 'why',
    label: '/why 查 Git 与事故历史',
    badge: '历史还原',
    tone: 'success',
    summary: '翻查 commit 9f41c2 与 PR #418 发现：3 个月前某次故障中，下游计费网关偶发 2.4s 抖动；超时短于 3s 会引发重复扣款重试风暴。',
    evidence: '证据来源：PR #418 讨论原文（引用）+ 事故复盘单 INC-204；明确标注未在记录中说明为何选 5 次而非 4 次（推断）。',
    outcome: '保住了 3000ms 硬保护线，避免“好心重构把旧线上事故重新引爆”。',
  },
  {
    id: 'recall',
    label: '/recall 双记录拼图',
    badge: '全局现态',
    tone: 'success',
    summary: '并行检索你上周的本机对话 + 团队共享工单后发现：同事昨天刚开了 PR #512 把下游网关切到幂等键，目前处于 [open PR #512] 状态，且 prod 仍有旧告警在响。',
    evidence: '证据来源：本机聊天 UUID 7a31... + GitHub PR #512 + 线上错误监控。',
    outcome: '立刻知道下一步该等 #512 合入再动锁逻辑，而不是和同事撞车重复开发。',
  },
];

export function UnderstandDetectiveLab() {
  const [lensId, setLensId] = useState('guess');
  const active = DETECTIVE_LENSES.find((l) => l.id === lensId) || DETECTIVE_LENSES[0];

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 05 · 视角对比侦探台</span>
        <span className="lab-tag">Understand</span>
      </div>
      <h3 className="lab-title">面对一段看着多余的 3 秒锁超时，换四个视角看真相</h3>
      <p className="lab-desc">
        先看下方这段常见的“祖传重试代码”，再切换四种查看方式，对比直接改代码与先查 `/how`、`/why`、`/recall` 的差别。
      </p>

      <pre className="prompt-code compact">
{`const LOCK_TIMEOUT_MS = 3000;
const MAX_RETRIES = 5;
export async function syncBilling(jobId: string) {
  for (let i = 0; i < MAX_RETRIES; i++) {
    if (await acquireLock(jobId, LOCK_TIMEOUT_MS)) return runSync(jobId);
  }
  await pushDeadLetter(jobId);
}`}
      </pre>

      <div className="seg-row" role="tablist" aria-label="选择代码理解视角">
        {DETECTIVE_LENSES.map((l) => (
          <button
            key={l.id}
            type="button"
            role="tab"
            aria-selected={l.id === lensId}
            className={`seg-btn${l.id === lensId ? ' is-active' : ''}`}
            onClick={() => setLensId(l.id)}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="lab-stage">
        <div className={`lab-verdict is-${active.tone}`}>
          <div className="verdict-nums">
            <span>当前视角 <strong>{active.label}</strong></span>
            <span>判断质量 <strong>{active.badge}</strong></span>
          </div>
          <p className="verdict-msg">{active.summary}</p>
        </div>
        <div className="clinic-result">
          <p className="lab-detail-line"><strong>依据：</strong>{active.evidence}</p>
          <p className="lab-detail-line"><strong>后果：</strong>{active.outcome}</p>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// LAB 06 (Chapter 06): /arena 多模型竞标与嫁接演练台
// =========================================================================
const ARENA_CANDIDATES = [
  {
    id: 'A',
    name: 'Candidate A（单表事件日志）',
    scores: { owner: 5, idempotent: 5, api: 4, extend: 5 },
    total: 19,
    strength: '每条离线变更只有单一 append-only 队列所有权，天然支持崩溃重放。',
    weakness: '缺少离线大附件的分片断点续传设计。',
  },
  {
    id: 'B',
    name: 'Candidate B（双缓存同步器）',
    scores: { owner: 2, idempotent: 3, api: 5, extend: 3 },
    total: 13,
    strength: '调用方只调一个 saveDraft() 函数，API 最简洁，且带清晰的离线大文件分片上传钩子。',
    weakness: '内存缓存与 IndexedDB 双写维护状态，断电时容易出现幽灵脏数据。',
  },
  {
    id: 'C',
    name: 'Candidate C（CRDT 状态树）',
    scores: { owner: 4, idempotent: 4, api: 2, extend: 3 },
    total: 13,
    strength: '冲突合并规则自带可运行的退避重试验证脚本。',
    weakness: '为单用户离线场景引入过重依赖，新人上手成本翻倍。',
  },
];

const GRAFT_OPTIONS = [
  { id: 'b-api', from: 'Candidate B', label: '嫁接 B 的单入口 saveDraft() 外观与分片上传钩子', bonus: 3, note: '保持 A 的单一队列所有权不变，只吸收 B 简洁的调用边界。' },
  { id: 'c-verify', from: 'Candidate C', label: '嫁接 C 的可复跑断网重放验证脚本', bonus: 2, note: '直接拿来当 Phase F 的实证验证工具，避免空口评方案。' },
];

export function ArenaGraftLab() {
  const [baseId, setBaseId] = useState('A');
  const [grafts, setGrafts] = useState(['b-api']);

  const base = ARENA_CANDIDATES.find((c) => c.id === baseId) || ARENA_CANDIDATES[0];
  const toggleGraft = (id) =>
    setGrafts((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const bonus = GRAFT_OPTIONS.filter((g) => grafts.includes(g.id)).reduce((s, g) => s + g.bonus, 0);
  const finalScore = base.total + bonus;
  const tone = baseId === 'A' && grafts.length > 0 ? 'success' : baseId === 'A' ? 'warn' : 'error';

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 06 · /arena 盲审选主干与嫁接演练</span>
        <span className="lab-tag">Arena & Graft</span>
      </div>
      <h3 className="lab-title">先按 Rubric 挑主干，再把落选方案的强项揉进来</h3>
      <p className="lab-desc">
        任务：设计离线编辑同步队列。3 个盲标候选方案已由跨厂商裁判按 4 项标准（满分 20）打分。选一个主干并勾选值得嫁接的局部设计。
      </p>

      <div className="proof-list">
        {ARENA_CANDIDATES.map((c) => {
          const picked = baseId === c.id;
          return (
            <div key={c.id} className={`proof-item${picked ? ' is-right' : ''}`}>
              <div className="proof-head">
                <strong>{c.name} · 盲审 {c.total}/20</strong>
                <button
                  type="button"
                  className={`mini-judge-btn${picked ? ' is-picked' : ''}`}
                  aria-pressed={picked}
                  onClick={() => setBaseId(c.id)}
                >
                  {picked ? '已选为主干' : '选作主干'}
                </button>
              </div>
              <p className="proof-claim">强项：{c.strength} ｜ 短板：{c.weakness}</p>
            </div>
          );
        })}
      </div>

      <div className="lab-stage" style={{ marginTop: 12 }}>
        <span className="mini-label">Phase E · 从落选方案嫁接（Graft）亮点</span>
        <div className="flag-grid">
          {GRAFT_OPTIONS.map((g) => {
            const on = grafts.includes(g.id);
            return (
              <button
                key={g.id}
                type="button"
                className={`flag-chip${on ? ' is-on' : ''}`}
                aria-pressed={on}
                onClick={() => toggleGraft(g.id)}
              >
                <span className="flag-chip-title">{on ? '✓ ' : '+ '}{g.label}</span>
                <span className="flag-chip-sub">来自 {g.from}：{g.note}</span>
              </button>
            );
          })}
        </div>

        <div className={`lab-verdict is-${tone}`}>
          <div className="verdict-nums">
            <span>主干 <strong>{base.id}</strong></span>
            <span>嫁接数 <strong>{grafts.length} 项</strong></span>
            <span>合成评分 <strong>{finalScore} / 25</strong></span>
          </div>
          <p className="verdict-msg">
            {baseId === 'A' && grafts.length > 0
              ? '最佳合成策略：以所有权最干净、最易扩展的 A 为主干，按第一性原理手工吸收落选方案的接口与验证亮点，远胜直接接受第一版方案。'
              : baseId === 'A'
                ? '主干选对了，但还没勾选嫁接项，再看看 B 的单入口 API 或 C 的验证脚本能不能补齐 A 的短板。'
                : '主干地基偏弱：即使嫁接局部亮点，底层状态所有权或复杂度问题依然会拖累后续维护。Arena 应先选地基最稳的主干。'}
          </p>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// LAB 07 (Chapter 07): Comment Sicko 注释审计 & Unslop 净化台
// =========================================================================
const COMMENT_CASES = [
  {
    id: 'c1',
    code: '// Step 2: loop through users and push active ones into result array',
    correct: 'delete',
    why: '典型的旁白注释，把下一行 for/filter 翻译了一遍，直接删除即可。',
  },
  {
    id: 'c2',
    code: '// Safari 17 drops popover focus when closed inside a shadow root; keep explicit restore()',
    correct: 'keep',
    why: '属于白名单第 2 条：外部浏览器/平台强加且我们改不了的非直觉行为，核实仍生效后放行。',
  },
  {
    id: 'c3',
    code: '// IMPORTANT: do not remove! Must run after initCache() or it crashes randomly',
    correct: 'kill',
    why: '给自己代码脆弱时序写的免责辩解。删注释并标 MUST KILL，改用必填参数或类型约束保证初始化顺序。',
  },
  {
    id: 'c4',
    code: '// @ts-ignore — fine for now, types are annoying here',
    correct: 'kill',
    why: '压制了保护正确性的类型检查。删掉 ignore 并标 MUST KILL，把类型修干净。',
  },
];

export function CommentSickoLab() {
  const [tab, setTab] = useState('comments');
  const [picks, setPicks] = useState({});
  const [cleanPr, setCleanPr] = useState(false);

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 07 · Comment Sicko 注释审计 & /unslop 净化</span>
        <span className="lab-tag">Anti-Slop</span>
      </div>
      <h3 className="lab-title">Yes... Ha ha ha... Yes! 这四条注释哪条能活下来？</h3>
      <p className="lab-desc">
        对照 `comment-sicko.md` 的 5 类豁免白名单，逐条判决下面代码里的注释；或切到演练 B 对比 `/unslop` 前后的 PR 描述。
      </p>

      <div className="seg-row" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'comments'} className={`seg-btn${tab === 'comments' ? ' is-active' : ''}`} onClick={() => setTab('comments')}>
          演练 A · 审 4 条代码注释
        </button>
        <button type="button" role="tab" aria-selected={tab === 'unslop'} className={`seg-btn${tab === 'unslop' ? ' is-active' : ''}`} onClick={() => setTab('unslop')}>
          演练 B · /unslop 净化 PR 文案
        </button>
      </div>

      <div className="lab-stage">
        {tab === 'comments' ? (
          <div className="proof-list">
            {COMMENT_CASES.map((item) => {
              const g = picks[item.id];
              const ok = g && g === item.correct;
              return (
                <div key={item.id} className={`proof-item${g ? (ok ? ' is-right' : ' is-wrong') : ''}`}>
                  <pre className="prompt-code compact">{item.code}</pre>
                  <div className="proof-btns" style={{ marginTop: 8 }}>
                    {[
                      { k: 'keep', txt: '放行（白名单）' },
                      { k: 'delete', txt: '直接删除' },
                      { k: 'kill', txt: '删 + MUST KILL 重构' },
                    ].map((opt) => (
                      <button
                        key={opt.k}
                        type="button"
                        className={`mini-judge-btn${g === opt.k ? ' is-picked' : ''}`}
                        onClick={() => setPicks((p) => ({ ...p, [item.id]: opt.k }))}
                      >
                        {opt.txt}
                      </button>
                    ))}
                  </div>
                  {g && (
                    <div className={`proof-reveal ${ok ? 'is-ok' : 'is-bad'}`}>
                      {ok ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                      <span>
                        <strong>{ok ? '判决一致。' : '被 Comment Sicko 驳回：'}</strong>
                        {item.why}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div>
            <div className="seg-row">
              <button type="button" className={`seg-btn${!cleanPr ? ' is-active' : ''}`} onClick={() => setCleanPr(false)}>
                净化前（AI 腔 PR 说明）
              </button>
              <button type="button" className={`seg-btn${cleanPr ? ' is-active' : ''}`} onClick={() => setCleanPr(true)}>
                /unslop 净化后
              </button>
            </div>
            <pre className="prompt-code">
              {cleanPr
                ? `Fix duplicate CSV rows on retry\n\n- Root cause: retry appended to the existing temp file instead of truncating.\n- Fix: write each attempt to a fresh temp path and rename atomically on success.\n- Proof: ran \`npm run export:csv -- --simulate-retry\` 20 times; output line count stays 10,000.`
                : `🚀 Comprehensive Export Reliability Enhancement\n\nThis PR isn't just a bug fix — it's a paradigm shift for our CSV pipeline! By seamlessly orchestrating resilient retry semantics, we robustly empower the exporter to deliver rock-solid, zero-duplication data integrity across all edge cases.\n\n- ✅ Elegantly refactored export logic\n- ✅ Verified build passes cleanly`}
            </pre>
            <div className={`lab-verdict is-${cleanPr ? 'success' : 'error'}`} style={{ marginTop: 10 }}>
              <p className="verdict-msg">
                {cleanPr
                  ? '净化后：3 行讲清根因、改法和可复跑证据，没有空洞赞美、没有破折号修辞，也没拿“构建通过”充数。'
                  : '典型 Slop：堆砌“paradigm shift / seamlessly / robustly / empower”、用“isn\'t just X — it\'s Y”假对比，最后连真实根因和运行证据都没写。'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// LAB 09 (Chapter 09): 状态机反例路径回放沙盒
// =========================================================================
const BUG_STEPS = [
  { step: 0, state: 'Idle', detail: '初始态：Job #42 处于待领取状态，尚未有任何 Worker 持有租约。', broken: false },
  { step: 1, state: 'Worker A 领走租约 (t=0)', detail: 'Worker A 拿到租约 #1，开始处理 Job #42，但在落盘前发生 GC 停顿。', broken: false },
  { step: 2, state: '租约过期 · Worker B 领走 (t=3s)', detail: '调度器判定租约 #1 过期，把同一笔 Job #42 重新派发给 Worker B（租约 #2）。', broken: false },
  { step: 3, state: 'Worker B 正常提交 (t=4s)', detail: 'Worker B 处理完成并写入数据库，Job #42 被提交第 1 次。', broken: false },
  { step: 4, state: '⚠️ Worker A 醒来继续落盘 (t=4.2s)', detail: 'Worker A GC 恢复，落盘时未校验租约代数，把 Job #42 提交第 2 次！违背不变量 NoDoubleCommit。', broken: true },
];

export function StatechartBugpathLab() {
  const [mode, setMode] = useState('tlc'); // 'unit' | 'tlc' | 'fixed'
  const [stepIdx, setStepIdx] = useState(4);

  const curStep = BUG_STEPS[stepIdx];

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 09 · /statechart 状态机最短反例回放</span>
        <span className="lab-tag">TLA+ / TLC</span>
      </div>
      <h3 className="lab-title">单测全绿时，TLC 怎么揪出 4 步并发重复提交？</h3>
      <p className="lab-desc">
        不变量：<code>NoDoubleCommit</code>（同一任务绝不能提交两次）。切换三种检查视角，并拖动步骤看 `/statechart` 标出的最短反例路径。
      </p>

      <div className="seg-row" role="tablist" aria-label="切换验证模式">
        <button type="button" role="tab" aria-selected={mode === 'unit'} className={`seg-btn${mode === 'unit' ? ' is-active' : ''}`} onClick={() => setMode('unit')}>
          常规单元测试（3/3 绿）
        </button>
        <button type="button" role="tab" aria-selected={mode === 'tlc'} className={`seg-btn${mode === 'tlc' ? ' is-active' : ''}`} onClick={() => { setMode('tlc'); setStepIdx(4); }}>
          TLC 全状态穷举（抓出反例）
        </button>
        <button type="button" role="tab" aria-selected={mode === 'fixed'} className={`seg-btn${mode === 'fixed' ? ' is-active' : ''}`} onClick={() => setMode('fixed')}>
          加 Fencing Token 修复复验
        </button>
      </div>

      <div className="lab-stage">
        {mode === 'unit' && (
          <div className="lab-verdict is-warn">
            <div className="verdict-nums">
              <span>执行用例 <strong>3 / 3 PASS</strong></span>
              <span>覆盖并发交错 <strong>仅 1 种顺序</strong></span>
            </div>
            <p className="verdict-msg">
              3 个常规单测（正常提交、超时重试、主动取消）全部通过，但没有一个用例把“Worker A 在租约过期后醒来落盘”这个交错顺序写进去。
            </p>
          </div>
        )}

        {mode === 'tlc' && (
          <>
            <div className="statechart-strip" role="group" aria-label="最短反例路径步骤">
              {BUG_STEPS.map((s) => (
                <button
                  key={s.step}
                  type="button"
                  className={`state-node${stepIdx === s.step ? ' is-active' : ''}${s.broken ? ' is-broken' : ''}`}
                  onClick={() => setStepIdx(s.step)}
                >
                  <small>Step {s.step}</small>
                  <span>{s.state}</span>
                </button>
              ))}
            </div>
            <div className={`lab-verdict is-${curStep.broken ? 'error' : 'warn'}`} style={{ marginTop: 10 }}>
              <div className="verdict-nums">
                <span>当前步骤 <strong>Step {curStep.step} / 4</strong></span>
                <span>不变量状态 <strong>{curStep.broken ? 'BREAKS NoDoubleCommit' : '尚未违背'}</strong></span>
              </div>
              <p className="verdict-msg">{curStep.detail}</p>
            </div>
          </>
        )}

        {mode === 'fixed' && (
          <div className="lab-verdict is-success">
            <div className="verdict-nums">
              <span>穷举可达状态 <strong>148 个</strong></span>
              <span>不变量违背 <strong>0 次</strong></span>
              <span>故意破坏验证 <strong>已证实会挂</strong></span>
            </div>
            <p className="verdict-msg">
              每次落盘改为原子比较递增的 Fencing Token（仅当 token == currentLeaseToken 才提交），Worker A 醒来写入被拒。全部 148 个可达状态满足 NoDoubleCommit，并同步更新了 sync commit。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// LAB 10 (Chapter 10): 过夜契约自检 & shipping 栈底天花板模拟器
// =========================================================================
const CONTRACT_PARTS = [
  { id: 'done', label: '明确的结束条件', snippet: 'done means zero old callers, all parser fixtures pass, old api deleted.', missingRisk: '缺少可判对错的结束条件：Agent 容易跑满几小时无产出，或自行放宽标准宣称完成。' },
  { id: 'worktree', label: '独立 Worktree 隔离', snippet: 'work in a fresh worktree off main.', missingRisk: '直接改当前工作区：会和你本地未提交代码撞车，第二天难以定位谁改了什么。' },
  { id: 'auth', label: '免确认提交授权', snippet: "im going to bed. don't ask me before committing.", missingRisk: '半夜第一步提交时就会弹窗卡住等你点确认，一晚上白等。' },
  { id: 'escape', label: '决策日志 + 卡死逃生口', snippet: 'keep a decision log. if truly stuck after 2h, stop and write up why.', missingRisk: '遇到真死胡同时不会止损，可能通宵魔改绕过测试，且早晨无决策日志可审。' },
];

const INITIAL_STACK = [
  { pr: '#101', title: '底座：抽出新解析器核心', verdict: 'PASS', patchChanged: false },
  { pr: '#102', title: '迁移前半批调用方', verdict: 'PASS', patchChanged: false },
  { pr: '#103', title: '迁移后半批调用方', verdict: 'PENDING', patchChanged: false },
  { pr: '#104', title: '删除旧解析器 API', verdict: 'PASS', patchChanged: false },
];

export function OvernightShippingLab() {
  const [tab, setTab] = useState('contract');
  const [checked, setChecked] = useState(['done', 'worktree', 'auth', 'escape']);
  const [stack, setStack] = useState(INITIAL_STACK);

  const togglePart = (id) =>
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const missing = CONTRACT_PARTS.filter((p) => !checked.includes(p.id));
  const promptText = `/poteto-mode migrate every caller to the new parser. ${CONTRACT_PARTS.filter((p) => checked.includes(p.id)).map((p) => p.snippet).join(' ')} /loop until done.`;

  const cycleVerdict = (idx) => {
    const order = ['PASS', 'PENDING', 'FAIL'];
    setStack((prev) =>
      prev.map((item, i) =>
        i === idx ? { ...item, verdict: order[(order.indexOf(item.verdict) + 1) % order.length] } : item
      )
    );
  };

  const togglePatchChange = (idx) => {
    setStack((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, patchChanged: !item.patchChanged } : item))
    );
  };

  // Compute shipping contiguous bottom-up ceiling
  const ceilingCount = useMemo(() => {
    let count = 0;
    for (const item of stack) {
      if (item.verdict === 'PASS' && !item.patchChanged) count++;
      else break;
    }
    return count;
  }, [stack]);

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 10 · 过夜契约自检 & shipping 天花板模拟</span>
        <span className="lab-tag">Overnight & Ship</span>
      </div>
      <h3 className="lab-title">睡觉前少写哪一句会翻车？4 层 PR 栈又能合到哪一层？</h3>
      <p className="lab-desc">
        演练 A 勾选过夜契约四要素看缺项风险；演练 B 点击改变每个 PR 的独立验收状态或模拟 rebase 后 `git patch-id` 变化，看 `shipping` 的合入天花板。
      </p>

      <div className="seg-row" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'contract'} className={`seg-btn${tab === 'contract' ? ' is-active' : ''}`} onClick={() => setTab('contract')}>
          演练 A · 过夜契约检查器
        </button>
        <button type="button" role="tab" aria-selected={tab === 'stack'} className={`seg-btn${tab === 'stack' ? ' is-active' : ''}`} onClick={() => setTab('stack')}>
          演练 B · PR 栈天花板模拟
        </button>
      </div>

      <div className="lab-stage">
        {tab === 'contract' ? (
          <>
            <div className="flag-grid">
              {CONTRACT_PARTS.map((p) => {
                const on = checked.includes(p.id);
                return (
                  <button key={p.id} type="button" className={`flag-chip${on ? ' is-on' : ''}`} aria-pressed={on} onClick={() => togglePart(p.id)}>
                    <span className="flag-chip-title">{on ? '✓ ' : '+ '}{p.label}</span>
                    <span className="flag-chip-sub">{p.snippet}</span>
                  </button>
                );
              })}
            </div>
            <pre className="prompt-code" style={{ marginTop: 10 }}>{promptText}</pre>
            {missing.length === 0 ? (
              <div className="lab-verdict is-success" style={{ marginTop: 10 }}>
                <p className="verdict-msg">四要素齐全：有可检验终态、独立 Worktree 隔离、免确认授权和卡死止损线，可以放心过夜，明早 2 分钟审 decisions.tsv 或 /ketchup。</p>
              </div>
            ) : (
              <ul className="clinic-warn-list" style={{ marginTop: 10 }}>
                {missing.map((m) => (
                  <li key={m.id}><AlertTriangle size={14} aria-hidden="true" /> <span><strong>缺「{m.label}」：</strong>{m.missingRisk}</span></li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <>
            <div className="proof-list">
              {[...stack].reverse().map((item, revIdx) => {
                const realIdx = stack.length - 1 - revIdx;
                const canMerge = realIdx < ceilingCount;
                return (
                  <div key={item.pr} className={`proof-item${canMerge ? ' is-right' : item.verdict === 'FAIL' ? ' is-wrong' : ''}`}>
                    <div className="proof-head">
                      <strong>
                        <GitBranch size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} aria-hidden="true" />
                        层 {realIdx + 1} · {item.pr} {item.title}
                      </strong>
                      <div className="proof-btns">
                        <button type="button" className="mini-judge-btn" onClick={() => cycleVerdict(realIdx)}>
                          裁决：{item.verdict}
                        </button>
                        <button
                          type="button"
                          className={`mini-judge-btn${item.patchChanged ? ' is-picked' : ''}`}
                          onClick={() => togglePatchChange(realIdx)}
                        >
                          {item.patchChanged ? 'patch-id 已变（需重验）' : 'patch-id 未变'}
                        </button>
                      </div>
                    </div>
                    <p className="proof-claim">
                      {canMerge
                        ? '✅ 在天花板以内：可自栈底依次 squash 合入主干。'
                        : item.verdict === 'PASS' && item.patchChanged
                          ? '⚠️ Rebase 后补丁内容已变化，旧 PASS 失效，必须重跑独立验证。'
                          : item.verdict === 'PASS'
                            ? '⏸ 虽已 PASS，但下方存在未过审 PR，必须等待（不能越级合入）。'
                            : '🛑 阻断点：天花板停在此层之下。'}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className={`lab-verdict is-${ceilingCount > 0 ? 'success' : 'error'}`} style={{ marginTop: 10 }}>
              <div className="verdict-nums">
                <span>本轮可合入 <strong>{ceilingCount} / {stack.length} 个 PR</strong></span>
                <span>合入天花板 <strong>{ceilingCount > 0 ? stack[ceilingCount - 1].pr : '无（栈底未过）'}</strong></span>
              </div>
              <p className="verdict-msg">
                {ceilingCount > 0
                  ? `shipping 只从栈底连续合入到 ${stack[ceilingCount - 1].pr}，每合一个就把上一层改基到主干，并用 git patch-id 核对旧裁决是否依然有效。`
                  : '栈底 PR 尚未拿到有效独立 PASS，整条栈禁止合入。'}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// LAB 11 (Chapter 11): 24 原则实战方向盘
// =========================================================================
const STEER_QUIZZES = [
  {
    id: 'q1',
    scene: 'Agent 看到旧代码里已经有 3 层历史兼容适配器，正准备在最外面再包第 4 层适配器来塞入新需求。',
    correct: 'Subtract Before You Add',
    options: ['Subtract Before You Add', 'Prove It Works', 'Guard the Context Window', 'Explain the Number'],
    prompt: 'use subtract before you add. delete the obsolete adapters first, then design what remains.',
    effect: 'Agent 停下叠床架屋，先清掉 2 个已无调用方的旧适配器，新需求代码量直接少了一半。',
  },
  {
    id: 'q2',
    scene: 'Agent 基于“缓存未刷新”的猜测连续改了两次代码，同一条集成测试还是报一模一样的错，它正准备试第三次补丁。',
    correct: 'Attack the Premise',
    options: ['Laziness Protocol', 'Attack the Premise', 'Boundary Discipline', 'Experience First'],
    prompt: 'use attack the premise. two fixes failed the same check — write down our shared assumption and test it directly.',
    effect: 'Agent 停手写下前提并单独跑一条查询，发现根本不是缓存问题，而是下游读了错误的环境变量。',
  },
  {
    id: 'q3',
    scene: '两个并行子 Agent 都要改同一个配置文件，主 Agent 准备写一套带超时重试的文件锁来协调它们。',
    correct: 'Separate Before Serializing Shared State',
    options: ['Make Operations Idempotent', 'Separate Before Serializing Shared State', 'Model the Domain', 'Build the Lever'],
    prompt: 'separate before serializing shared state. give each worker its own worktree or output file, no file locks.',
    effect: '取消手写文件锁，改成每个 Worker 输出独立片段文件，最后一次性合并，彻底消灭竞态。',
  },
  {
    id: 'q4',
    scene: '你在对话里第二次提醒 Agent：“新加的 feature flag 必须同步登记到 schema.ts 里”。',
    correct: 'Encode Lessons in Structure',
    options: ['Never Block on the Human', 'Test Behavior, Not Implementation', 'Encode Lessons in Structure', 'Minimize Reader Load'],
    prompt: 'apply encode lessons in structure (or run /correct). turn this check into a type or CI rule so it fails automatically.',
    effect: '把 flag 键名改成从 schema.ts 自动推导联合类型，漏登记直接编译报红，以后再也不用提醒。',
  },
];

export function PrincipleSteerLab() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState({});
  const q = STEER_QUIZZES[idx];
  const choice = picked[q.id];
  const isRight = choice === q.correct;

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 11 · 24 原则实战方向盘</span>
        <span className="lab-tag">Steering</span>
      </div>
      <h3 className="lab-title">Agent 正在跑偏，你喊哪一条原则名打方向盘？</h3>
      <p className="lab-desc">
        别写三段说教，也不敲 `/principle-xxx`。在 4 个真实跑偏现场里选出最贴切的原则名，看一句话怎么扭转决策。
      </p>

      <div className="seg-row" role="tablist" aria-label="选择跑偏场景">
        {STEER_QUIZZES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={i === idx}
            className={`seg-btn${i === idx ? ' is-active' : ''}`}
            onClick={() => setIdx(i)}
          >
            现场 {i + 1}{picked[item.id] === item.correct ? ' ✓' : ''}
          </button>
        ))}
      </div>

      <div className="lab-stage">
        <div className="triage-prompt-box">
          <span className="mini-label">观察到的 Agent 跑偏行为</span>
          <p className="triage-prompt-text">{q.scene}</p>
        </div>

        <div className="flag-grid">
          {q.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`flag-chip${choice === opt ? ' is-on' : ''}`}
              aria-pressed={choice === opt}
              onClick={() => setPicked((p) => ({ ...p, [q.id]: opt }))}
            >
              <span className="flag-chip-title">{opt}</span>
            </button>
          ))}
        </div>

        {choice && (
          <div className={`lab-verdict is-${isRight ? 'success' : 'error'}`} style={{ marginTop: 10 }}>
            <p className="verdict-msg">
              {isRight
                ? `点名精准！推荐纠偏话术：「${q.prompt}」；改变的决策：${q.effect}`
                : `这条原则不够贴切。这个现场最对症的是 ${q.correct}，再点一次看它怎么改变下一步动作。`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// LAB 12 (Chapter 12): Skill 瘦身手术与盲测 Eval 对比台
// =========================================================================
export function SkillDietLab() {
  const [cutCli, setCutCli] = useState(false);
  const [cutLint, setCutLint] = useState(false);
  const [cutFluff, setCutFluff] = useState(false);

  const stats = useMemo(() => {
    let lines = 72;
    let compliance = 54;
    if (cutCli) { lines -= 26; compliance += 16; }
    if (cutLint) { lines -= 18; compliance += 18; }
    if (cutFluff) { lines -= 14; compliance += 8; }
    return { lines, compliance };
  }, [cutCli, cutLint, cutFluff]);

  const preview = useMemo(() => {
    const blocks = ['---', 'name: verify-migrations', 'description: Verify schema migrations before opening a PR.', '---', '', '# Verify migrations'];
    if (!cutFluff) {
      blocks.push('', 'Database migrations are mission-critical! Always strive for excellence and thoughtfully ensure zero-downtime harmony across every deployment environment.');
    }
    if (!cutCli) {
      blocks.push('', '## Start temp DB (26 lines of shell boilerplate)', '1. Find a free TCP port using lsof...', '2. Run docker run -e POSTGRES_PASSWORD=test ...', '3. Poll pg_isready every 500ms up to 30 times...', '4. Run drizzle-kit push, dump pg_schema, then docker rm -f...');
    } else {
      blocks.push('', '1. Run `scripts/verify-migration.sh` (handles isolated DB, up/down replay, and cleanup).');
    }
    if (!cutLint) {
      blocks.push('', '## Style reminders (18 lines)', '- Never add NOT NULL without a default value.', '- Always name indexes idx_<table>_<col>.', '- Never edit an already-merged migration file.');
    } else {
      blocks.push('2. CI lint (`npm run lint:sql`) blocks unsafe NOT NULL and edited historical migrations.');
    }
    blocks.push('3. Report exact command output and rollback proof before marking done.');
    return blocks.join('\n');
  }, [cutCli, cutLint, cutFluff]);

  const doneAll = cutCli && cutLint && cutFluff;

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 12 · Skill 瘦身手术与盲测 Eval</span>
        <span className="lab-tag">Skill Diet</span>
      </div>
      <h3 className="lab-title">把 72 行啰嗦 Skill 剪成 14 行硬骨架</h3>
      <p className="lab-desc">
        依次勾选三刀瘦身手术，观察正文长度和规则遵循度变化；改完别凭感觉合入，用 `eval` 盲测（不出现 eval 字眼）做对照实验。
      </p>

      <div className="flag-grid">
        <button type="button" className={`flag-chip${cutCli ? ' is-on' : ''}`} aria-pressed={cutCli} onClick={() => setCutCli((v) => !v)}>
          <span className="flag-chip-title">{cutCli ? '✓ ' : '+ '}第一刀：26 行机械命令下沉进 CLI</span>
          <span className="flag-chip-sub">遵循 Build the Lever，启库、选端口和清场全进 scripts/verify-migration.sh</span>
        </button>
        <button type="button" className={`flag-chip${cutLint ? ' is-on' : ''}`} aria-pressed={cutLint} onClick={() => setCutLint((v) => !v)}>
          <span className="flag-chip-title">{cutLint ? '✓ ' : '+ '}第二刀：18 行静态规范下沉进 Lint</span>
          <span className="flag-chip-sub">遵循 Encode Lessons in Structure，违规编译/CI 直接报红</span>
        </button>
        <button type="button" className={`flag-chip${cutFluff ? ' is-on' : ''}`} aria-pressed={cutFluff} onClick={() => setCutFluff((v) => !v)}>
          <span className="flag-chip-title">{cutFluff ? '✓ ' : '+ '}第三刀：正文过 /unslop 删掉 14 行废话</span>
          <span className="flag-chip-sub">砍掉“mission-critical / harmony”空话，只留流程与证据门槛</span>
        </button>
      </div>

      <div className="lab-stage" style={{ marginTop: 10 }}>
        <pre className="prompt-code">{preview}</pre>
        <div className={`lab-verdict is-${doneAll ? 'success' : stats.lines < 50 ? 'warn' : 'error'}`} style={{ marginTop: 10 }}>
          <div className="verdict-nums">
            <span>Skill 长度 <strong>{stats.lines} 行</strong></span>
            <span>预估遵循率 <strong>{stats.compliance}%</strong></span>
            <span>盲测准备 <strong>{doneAll ? '可跑 eval 盲测' : '仍可继续精简'}</strong></span>
          </div>
          <p className="verdict-msg">
            {doneAll
              ? '14 行干净骨架达成！下一步按 eval 剧本准备两份去标识化的真实任务目录，绝不出现“eval/candidate”字眼，由盲审裁判核对实际读取文件与结果后再决定是否合入。'
              : '越长的 Skill 越容易在上下文里被稀释。试试把上面三刀都点开，看哪些内容本来就不该留在 Markdown 里。'}
          </p>
        </div>
      </div>
    </div>
  );
}
