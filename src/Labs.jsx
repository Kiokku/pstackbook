import React, { useMemo, useState } from 'react';
import { Check, Copy, Play, RotateCcw, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import {
  ArenaGraftLab,
  CommentSickoLab,
  GardenerPyramidLab,
  OvernightShippingLab,
  PrincipleSteerLab,
  SetupSandboxLab,
  SkillDietLab,
  StatechartBugpathLab,
  UnderstandDetectiveLab,
} from './LabsPhase2';

// =========================================================================
// LAB 00 (Cover Hero): /poteto-mode 路由分诊台
// =========================================================================
const TRIAGE_CASES = [
  {
    id: 'bug',
    label: '偶发重试 Bug',
    prompt: '/poteto-mode 订单导出在重试时会写入重复行。repro first，修好并给我看真实命令输出。',
    playbook: 'bug-fix.md',
    skills: ['/tdd', '/blast-radius', '/no-comments', '/unslop'],
    principles: ['Fix Root Causes', 'Prove It Works', 'Sequence Work into Verifiable Units'],
    model: 'Opus 5.5 xhigh-fast (主程) · high-fast (验证)',
    todos: [
      '用最小步骤先稳定复现重复写入',
      '追踪根因并补一条先挂后过的回归测试',
      '做最小修复，删除任何“可能有用”的猜测补丁',
      '跑真实导出命令并二次查询存储验证无重复',
    ],
  },
  {
    id: 'understand',
    label: '陌生模块摸底',
    prompt: '/poteto-mode 帮我弄清同步队列怎么重连，以及 3s 锁超时的历史原因。don\'t change any code yet.',
    playbook: 'investigation.md (只读)',
    skills: ['/how', '/why', '/teach', '/unslop'],
    principles: ['Guard the Context Window', 'Minimize Reader Load'],
    model: '只读 Explore 子 Agent (并行查代码与 Git 历史)',
    todos: [
      '只读探索同步队列的调用链与状态流转 (/how)',
      '翻阅 Git 提交、PR 讨论与回滚记录考证 3s 超时来源 (/why)',
      '明确标注“事实引用”与“个人推断”，输出结构化心智模型',
    ],
  },
  {
    id: 'design',
    label: '高争议架构选型',
    prompt: '/poteto-mode 需要给离线编辑设计冲突合并架构，别给第一反应，跑两套方案对比并等我拍板。',
    playbook: 'prototype.md + feature.md',
    skills: ['/architect', '/arena', '/interrogate', '/technical-writing'],
    principles: ['Exhaust the Design Space', 'Foundational Thinking', 'Model the Domain'],
    model: '三模型盲审团：Fable 5.2 + Opus 5.5 + Gemini 4 Neon',
    todos: [
      '先写数据形状、状态归属与 README 使用契约',
      '三模型并行产出候选方案并盲审打分 (/arena)',
      '选主干并嫁接落选方案的强项，跑对抗实证审查 (/interrogate)',
      '呈现对比证据，等待人工拍板后再落盘实施',
    ],
  },
  {
    id: 'verify',
    label: '性能假提速核查',
    prompt: '/poteto-mode 首页启动耗时 1.8s，抓 Trace 找到真瓶颈再优化，拿出前后可复现对比数字。',
    playbook: 'perf-issue.md',
    skills: ['/benchmark-checklist', '/create-verification-skill', '/swarm'],
    principles: ['Explain the Number', 'Build the Lever', 'Prove It Works'],
    model: 'Opus 5.5 xhigh-fast (分析与优化) · Swarm (多次采样)',
    todos: [
      '通过验证 CLI 采集冷/热启动基线 Trace',
      '定位主要耗时瓶颈（非猜想），做单点定点优化',
      '过 /benchmark-checklist 七步盘问：确认真实做功与方差',
      '附基线与优化后完整命令和采样结果',
    ],
  },
  {
    id: 'overnight',
    label: '睡前过夜大迁移',
    prompt: '/poteto-mode im going to bed. 在新 worktree 把旧解析器全部迁完并删旧 API，done = 0 旧调用且全用例绿。留决策日志，卡 2 小时就停。',
    playbook: 'autonomous-run.md + /figure-it-out',
    skills: ['/figure-it-out', '/show-me-your-work', '/ketchup', 'shipping.md'],
    principles: ['Migrate Callers Then Delete Legacy APIs', 'Separate Before Serializing Shared State', 'Never Block on the Human'],
    model: '独立 Worktree + 独立云端验证 Agent',
    todos: [
      '量化待迁移调用点数并设计分阶段可验证单元 (/figure-it-out)',
      '按批迁移并在 TSV 决策日志追加指针记录 (/show-me-your-work)',
      '删除旧 API，由非作者验证 Agent 跑完真实回归测试',
      '次日早晨生成 /ketchup 摘要与待拍板清单',
    ],
  },
];

export function RouterTriageLab({ onJumpChapter }) {
  const [selectedId, setSelectedId] = useState('bug');
  const active = TRIAGE_CASES.find((c) => c.id === selectedId) || TRIAGE_CASES[0];

  return (
    <div className="lab-card cover-lab">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">封面体验 · /poteto-mode 路由分诊台</span>
        <span className="lab-tag">Router</span>
      </div>
      <h2 className="lab-title">只说目标，看后厨自动配菜。</h2>
      <p className="lab-desc">
        切换下方 5 个真实开发现场，观察同一条 <code>/poteto-mode</code> 入口如何匹配不同剧本、挂载技能与原则。
      </p>

      <div className="seg-row" role="tablist" aria-label="选择任务场景">
        {TRIAGE_CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === selectedId}
            className={`seg-btn${c.id === selectedId ? ' is-active' : ''}`}
            onClick={() => setSelectedId(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="lab-stage">
        <div className="triage-prompt-box">
          <span className="mini-label">输入给 /poteto-mode 的目标</span>
          <p className="triage-prompt-text">{active.prompt}</p>
        </div>

        <div className="triage-grid">
          <div className="triage-cell">
            <span className="mini-label">命中剧本 (Playbook)</span>
            <code className="triage-highlight">{active.playbook}</code>
          </div>
          <div className="triage-cell">
            <span className="mini-label">调度模型策略</span>
            <span className="triage-val">{active.model}</span>
          </div>
          <div className="triage-cell">
            <span className="mini-label">自动挂载技能</span>
            <div className="pill-row">
              {active.skills.map((s) => (
                <code key={s} className="pill-code">{s}</code>
              ))}
            </div>
          </div>
          <div className="triage-cell">
            <span className="mini-label">按需激活原则</span>
            <div className="pill-row">
              {active.principles.map((p) => (
                <span key={p} className="pill-soft">{p}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="triage-todos">
          <span className="mini-label">自动写入的 Todo 执行序列</span>
          <ol>
            {active.todos.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
        </div>
      </div>

      {onJumpChapter && (
        <div className="lab-foot-link">
          <button type="button" className="text-link" onClick={() => onJumpChapter('ch04-poteto-mode')}>
            走进第 04 章，拆解路由器与 worker.md 宪章 →
          </button>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// LAB 01 (Chapter 01): 信任阶梯与并发收益模拟器
// =========================================================================
const LADDER_RUNGS = [
  { rung: 1, name: '逐行微操', kitchen: '家庭厨师', verify: 20, constraints: 20, agents: 1, note: '每行都盯着看，稳妥，但人全被绑死了。' },
  { rung: 2, name: '肉身代理', kitchen: '家人挤厨房', verify: 32, constraints: 28, agents: 6, note: '开 6 个 Agent 却靠人肉复制 DevTools 报错，净交付反而往下掉！' },
  { rung: 3, name: '单兵验证闭环', kitchen: '标准备菜台', verify: 75, constraints: 48, agents: 3, note: '造出验证 CLI 和 Feature Map，单个 Agent 自己修、自己验，人不用再当肉身代理。' },
  { rung: 4, name: '环境硬约束', kitchen: '米其林主厨', verify: 86, constraints: 85, agents: 10, note: '强类型、Lint 和架构边界把坏代码拦在门外，10 路并行才真正出活。' },
  { rung: 5, name: '独立验真合入', kitchen: '餐饮集团', verify: 96, constraints: 92, agents: 16, note: '独立验证 Swarm + 过夜契约，人只做抽样巡检和修剪规则。' },
];

export function TrustLadderLab() {
  const [verify, setVerify] = useState(32);
  const [constraints, setConstraints] = useState(28);
  const [agents, setAgents] = useState(6);

  const metrics = useMemo(() => {
    const v = verify / 100;
    const c = constraints / 100;
    const reliability = Math.min(0.98, 0.22 + 0.48 * v + 0.28 * c);
    const calc = (a) => {
      const col = (1 - c) * Math.pow(Math.max(0, a - 1), 1.45) * 0.55;
      const debt = a * (1 - v) * 6.2 + col * 3.0;
      const gross = a * reliability * 11.5;
      const net = Math.max(0, gross - debt * 0.72);
      return { a, net, debt };
    };
    const cur = calc(agents);
    const reviewDebt = Math.round(cur.debt);
    const netValue = Math.round(cur.net);

    const pts = [];
    for (let a = 1; a <= 20; a++) pts.push(calc(a));
    const maxY = Math.max(120, ...pts.map((p) => Math.max(p.net, p.debt)));

    let verdict = '危险区：并发放大垃圾产出（Slop Multiplier）';
    let tone = 'error';
    if (netValue >= reviewDebt * 1.4 && verify >= 70) {
      verdict = '健康无畏并行区（Fearless Parallelism）';
      tone = 'success';
    } else if (netValue >= reviewDebt * 0.8) {
      verdict = '过渡爬坡区：先补验证或硬约束，再加并发';
      tone = 'warn';
    }
    return { reliability: Math.round(reliability * 100), reviewDebt, netValue, pts, maxY, verdict, tone };
  }, [verify, constraints, agents]);

  const toPath = (key) =>
    metrics.pts
      .map((p, i) => {
        const x = 36 + ((p.a - 1) / 19) * 414;
        const y = 148 - (p[key] / metrics.maxY) * 126;
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  const curX = 36 + ((agents - 1) / 19) * 414;
  const curNetY = 148 - (metrics.netValue / metrics.maxY) * 126;
  const curDebtY = 148 - (metrics.reviewDebt / metrics.maxY) * 126;

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 01 · 信任阶梯与并发收益推演</span>
        <span className="lab-tag">示意模型</span>
      </div>
      <h3 className="lab-title">在低验证环境下拉高并发，会发生什么？</h3>
      <p className="lab-desc">
        先预测：如果验证完备度只有 25%，把并发 Agent 从 1 拉到 12，有效交付会变多还是被审查负债压垮？点击预设阶梯或拖动滑块观察。
      </p>

      <div className="seg-row" role="group" aria-label="预设信任阶梯">
        {LADDER_RUNGS.map((r) => (
          <button
            key={r.rung}
            type="button"
            className={`seg-btn${verify === r.verify && constraints === r.constraints && agents === r.agents ? ' is-active' : ''}`}
            onClick={() => {
              setVerify(r.verify);
              setConstraints(r.constraints);
              setAgents(r.agents);
            }}
          >
            {r.rung} 级 · {r.name}
          </button>
        ))}
      </div>

      <div className="lab-stage">
        <div className="chart-wrap">
          <svg viewBox="0 0 480 176" className="lab-svg" role="img" aria-label="并发数量与有效交付、审查负债关系曲线">
            <line x1="36" y1="148" x2="454" y2="148" className="svg-axis" />
            <line x1="36" y1="20" x2="36" y2="148" className="svg-axis" />
            <line x1={curX} y1="20" x2={curX} y2="148" className="svg-guide" />
            <path d={toPath('debt')} className="svg-line-debt" fill="none" />
            <path d={toPath('net')} className="svg-line-net" fill="none" />
            <circle cx={curX} cy={curDebtY} r="4.5" className="svg-dot-debt" />
            <circle cx={curX} cy={curNetY} r="5.5" className="svg-dot-net" />
            <text x="36" y="166" className="svg-label">1 Agent</text>
            <text x="225" y="166" className="svg-label">10 Agents</text>
            <text x="415" y="166" className="svg-label">20 Agents</text>
            <text x="42" y="28" className="svg-legend-net">● 有效净交付</text>
            <text x="132" y="28" className="svg-legend-debt">● 审查与返工负债</text>
          </svg>
        </div>

        <div className="sliders-grid">
          <label className="slider-item">
            <span className="slider-head">
              <span>验证闭环完备度（手与眼）</span>
              <code>{verify}%</code>
            </span>
            <input type="range" min="0" max="100" value={verify} onChange={(e) => setVerify(Number(e.target.value))} />
          </label>
          <label className="slider-item">
            <span className="slider-head">
              <span>代码库硬约束（类型 / Lint / 架构）</span>
              <code>{constraints}%</code>
            </span>
            <input type="range" min="0" max="100" value={constraints} onChange={(e) => setConstraints(Number(e.target.value))} />
          </label>
          <label className="slider-item">
            <span className="slider-head">
              <span>同时并发 Agent 数量</span>
              <code>{agents} 个</code>
            </span>
            <input type="range" min="1" max="20" value={agents} onChange={(e) => setAgents(Number(e.target.value))} />
          </label>
        </div>

        <div className={`lab-verdict is-${metrics.tone}`}>
          <div className="verdict-nums">
            <span>有效净交付 <strong>{metrics.netValue}</strong></span>
            <span>审查返工债 <strong>{metrics.reviewDebt}</strong></span>
            <span>单兵可靠度 <strong>{metrics.reliability}%</strong></span>
          </div>
          <p className="verdict-msg">{metrics.verdict}</p>
        </div>
      </div>

      <p className="lab-footnote">
        说明：这条曲线只是用来演示“三分钟鸡蛋瓶颈”和“先深后快”关系的示意模型，不是实测公式。
      </p>
    </div>
  );
}

// =========================================================================
// LAB 04 (Chapter 04): 提示词诊所 & 路由透视镜
// =========================================================================
const SIGNAL_FLAGS = [
  { id: 'repro', phrase: 'repro first, then fix and verify.', label: '先复现再修', effect: '锁定 bug-fix 剧本，禁止未见失败证据就改代码' },
  { id: 'readonly', phrase: "don't change any code yet.", label: '只读不改', effect: '强制切入 investigation 只读剧本，保护工作区' },
  { id: 'zero', phrase: 'zero behavior change, prove output is byte-identical.', label: '零行为漂移', effect: '命中 refactoring 剧本，先录基线输出再动结构' },
  { id: 'evidence', phrase: 'show me the exact command output and stored state as proof.', label: '要求真证据', effect: '强制触发 principle-prove-it-works，拒绝“能编译”敷衍' },
  { id: 'overnight', phrase: 'im going to bed. use a fresh worktree. if stuck after 2h, stop and write up why.', label: '过夜免确认', effect: '激活 session override + autonomous-run + /show-me-your-work 决策日志' },
];

const DELUSIONAL_CASES = [
  {
    id: 'perf',
    label: '100× 性能突破',
    rawPrompt: 'make this parser 100x faster.',
    guardedPrompt: '/poteto-mode make this parser 100x faster on the 50MB fixture with zero byte-level output drift. capture a baseline profile first, run hillclimb in a fresh worktree, verify every speed claim with /benchmark-checklist, and keep a decision log.',
    rawPlaybook: '⚠️ 裸许愿（无基线、无输出一致性校验、无基准盘问）',
    guardedPlaybook: 'perf-issue.md + hillclimb.md + /benchmark-checklist（单变量爬山 + 防假提速）',
    rawWarnings: [
      '模型为追 100× 数字可能悄悄跳过部分数据行或提前 return，产出假加速',
      '在暖缓存、极小样本上跑分，真实 50MB 场景并无改善',
      '缺乏回滚纪律，多次激进改写直接弄脏当前主工作区',
    ],
    guardedCheck: '100× 目标逼模型跳出微调、重写内存布局与热路径；字节级输出校验 + /benchmark-checklist 封死一切作弊捷径，每步失败自动回滚。',
  },
  {
    id: 'half',
    label: '无损删掉一半代码',
    rawPrompt: 'delete half the codebase without breaking anything.',
    guardedPrompt: '/poteto-mode delete half the code in src/sync/ without breaking any external behavior. lock an end-to-end behavior baseline first, apply subtract before you add, run /blast-radius on every deleted export, and prove all integration tests pass.',
    rawPlaybook: '⚠️ 裸许愿（无行为基线、无远端调用面证明）',
    guardedPlaybook: 'refactoring.md + /blast-radius + Subtract Before You Add',
    rawWarnings: [
      '模型顺手删掉关键边界校验、错误重试和冷门兼容逻辑来凑删减比例',
      '删除了被远端模块隐式依赖的导出符号，局部单测绿但主干集成崩溃',
      '未先录行为基线，删完后无法证明外部契约是否漂移',
    ],
    guardedCheck: '先锁端到端行为基线，再用 /blast-radius 查清远端调用方，逼模型砍掉真正多余的抽象层与死兼容路径，而不伤业务边界。',
  },
  {
    id: 'prop',
    label: '历史 Bug 全转属性测试',
    rawPrompt: 'turn every bug we have ever fixed into a property test.',
    guardedPrompt: '/poteto-mode scan the last 6 months of bug-fix commits and reverts in git history. group recurring failure invariants into property-based tests on external behavior, and prove each new test fails on the pre-fix commit and passes on HEAD.',
    rawPlaybook: '⚠️ 裸许愿（未验证测试能抓旧 Bug、容易写空壳属性）',
    guardedPlaybook: 'investigation.md + /tdd + Test Behavior, Not Implementation',
    rawWarnings: [
      '模型写出一批断言 mock 调用或过宽条件的“永绿”属性测试，抓不住真实回归',
      '试图一次性扫描全部历史提交，上下文溢出后开始敷衍编造用例',
      '没有在修前 commit 上做失败回放，测试本身可能从未真正触发过缺陷',
    ],
    guardedCheck: '限定 6 个月窗口按不变量归类，并强制在 pre-fix 提交上亲眼看到测试挂掉、在 HEAD 上通过，把历史事故变成长期防线。',
  },
  {
    id: 'inv',
    label: '挖掘并证明隐式不变量',
    rawPrompt: 'find all implicit invariants, formally prove them or find counterexamples.',
    guardedPrompt: '/poteto-mode inspect our job queue and billing callbacks. list implicit invariants the code assumes, use /create-formal-verification-skill to model the riskiest state machine in TLA+, render the shortest counterexample with /statechart, and replay it against real code.',
    rawPlaybook: '⚠️ 裸许愿（无范围收敛、无真实代码回放校验）',
    guardedPlaybook: '/create-formal-verification-skill + /statechart（TLA+ 穷举 + 实码回放）',
    rawWarnings: [
      '模型把整个业务仓塞进状态机，状态空间爆炸超时或被迫过度简化',
      '建出的 TLA+ 模型本身写歪了，产生现实中根本不会发生的“假反例”',
      '不验证模型能否抓出故意破坏的源码，绿灯变成毫无价值的假证明',
    ],
    guardedCheck: '精准瞄准最高危并发子系统，用 /statechart 把最短反例画成人能看懂的业务状态图，并强制在真实代码里复现确认后再动手修。',
  },
];

export function PromptClinicLab() {
  const [mode, setMode] = useState('good'); // 'bad' | 'good' | 'delusional'
  const [flags, setFlags] = useState(['repro', 'evidence']);
  const [delusionalId, setDelusionalId] = useState('perf');
  const [guarded, setGuarded] = useState(true);
  const [copied, setCopied] = useState(false);

  const toggleFlag = (id) => {
    setFlags((prev) => {
      // readonly & overnight mutually exclusive for cleaner teaching demo
      let next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      if (id === 'readonly' && next.includes('readonly')) {
        next = next.filter((x) => x !== 'repro' && x !== 'zero' && x !== 'overnight');
      } else if (id !== 'readonly' && id !== 'evidence') {
        next = next.filter((x) => x !== 'readonly');
      }
      return next;
    });
  };

  const assembled = useMemo(() => {
    if (mode === 'bad') {
      return {
        prompt: '/poteto-mode 我觉得是重试时没加锁导致的重复写入。请先读 export.ts，再调用 /how，再加一个内存 mutex，顺便把附近几个函数重构好看一点，改完跑一下 tsc 告诉我。',
        playbook: '⚠️ 路由混乱（目标混杂：主观猜测 + 强行指定改法 + 夹带重构）',
        warnings: [
          '提前塞入未经证实的猜测（“没加锁”），诱导模型跳过科学复现',
          '手写步骤并夹带重构，破坏最小改动与单职责边界',
          '只要求跑 tsc（静态检查），没有要求真实运行时证据',
        ],
        workerCheck: '未隔离意图，子 Agent 容易顺着你的猜测加一把脆弱的进程内锁，掩盖真正的数据幂等根因。',
      };
    }
    if (mode === 'delusional') {
      const c = DELUSIONAL_CASES.find((x) => x.id === delusionalId) || DELUSIONAL_CASES[0];
      return {
        prompt: guarded ? c.guardedPrompt : c.rawPrompt,
        playbook: guarded ? c.guardedPlaybook : c.rawPlaybook,
        warnings: guarded ? [] : c.rawWarnings,
        workerCheck: c.guardedCheck,
      };
    }
    const base = '/poteto-mode the csv export writes duplicate rows when a retry lands mid-run.';
    const extra = SIGNAL_FLAGS.filter((f) => flags.includes(f.id)).map((f) => f.phrase).join(' ');
    const prompt = `${base}${extra ? ' ' + extra : ''}`;

    let playbook = 'feature.md / bug-fix.md（通用匹配）';
    if (flags.includes('readonly')) playbook = 'investigation.md（只读调研，零代码修改）';
    else if (flags.includes('overnight')) playbook = 'autonomous-run.md + /figure-it-out（过夜长程 + 决策日志）';
    else if (flags.includes('zero')) playbook = 'refactoring.md（先锁基线再动结构）';
    else if (flags.includes('repro')) playbook = 'bug-fix.md（科学复现 → 根因 → 最小修复）';

    return {
      prompt,
      playbook,
      warnings: [],
      workerCheck: '派发 poteto-agent 首行自动注入：Read <pstack>/skills/poteto-mode/worker.md before anything else.；可逆决策不弹窗卡人，返工默认新开干净子 Agent。',
    };
  }, [mode, flags, delusionalId, guarded]);

  const copyPrompt = () => {
    navigator.clipboard?.writeText(assembled.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 04 · 提示词诊所与路由透视</span>
        <span className="lab-tag">Prompt Clinic</span>
      </div>
      <h3 className="lab-title">删掉步骤和猜测，只留目标与信号词</h3>
      <p className="lab-desc">
        先看看“保姆微操 Prompt”的 3 个坑，再切到“目标 + 约束信号”组合条件，或进入“妄想级 Prompt 沙盒”亲手开关验证护栏，感受裸许愿与工程级高目标的差别。
      </p>

      <div className="seg-row" role="tablist" aria-label="对比 Prompt 风格">
        <button type="button" role="tab" aria-selected={mode === 'bad'} className={`seg-btn${mode === 'bad' ? ' is-active' : ''}`} onClick={() => setMode('bad')}>
          反例 · 保姆微操 Prompt
        </button>
        <button type="button" role="tab" aria-selected={mode === 'good'} className={`seg-btn${mode === 'good' ? ' is-active' : ''}`} onClick={() => setMode('good')}>
          正例 · 目标 + 约束信号
        </button>
        <button type="button" role="tab" aria-selected={mode === 'delusional'} className={`seg-btn${mode === 'delusional' ? ' is-active' : ''}`} onClick={() => setMode('delusional')}>
          进阶 · 妄想级 Prompt 沙盒
        </button>
      </div>

      <div className="lab-stage">
        {mode === 'good' && (
          <div className="flag-grid">
            {SIGNAL_FLAGS.map((f) => {
              const on = flags.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  className={`flag-chip${on ? ' is-on' : ''}`}
                  aria-pressed={on}
                  onClick={() => toggleFlag(f.id)}
                >
                  <span className="flag-chip-title">{on ? '✓ ' : '+ '}{f.label}</span>
                  <span className="flag-chip-sub">{f.effect}</span>
                </button>
              );
            })}
          </div>
        )}

        {mode === 'delusional' && (
          <div className="delusional-controls">
            <div className="seg-row" role="group" aria-label="选择妄想级目标场景">
              {DELUSIONAL_CASES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`seg-btn${delusionalId === c.id ? ' is-active' : ''}`}
                  onClick={() => setDelusionalId(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`guardrail-toggle-btn ${guarded ? 'is-guarded' : 'is-raw'}`}
              aria-pressed={guarded}
              onClick={() => setGuarded((v) => !v)}
            >
              <span>
                {guarded
                  ? '验证护栏已开启：越界目标 × 守恒律 × 独立外部裁判'
                  : '验证护栏已关闭：当前为“裸许愿”，高目标会等比例放大作弊诱因'}
              </span>
              <span className="guardrail-pill">{guarded ? '点击切换为裸许愿' : '点击补齐验证护栏'}</span>
            </button>
          </div>
        )}

        <div className="prompt-preview-box">
          <div className="prompt-preview-head">
            <span className="mini-label">最终发送给 Agent 的指令</span>
            <button type="button" className="copy-mini-btn" onClick={copyPrompt}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? '已复制' : '复制'}</span>
            </button>
          </div>
          <pre className="prompt-code">{assembled.prompt}</pre>
        </div>

        <div className="clinic-result">
          <div className="clinic-row">
            <span className="mini-label">路由结果</span>
            <code>{assembled.playbook}</code>
          </div>
          {assembled.warnings.length > 0 ? (
            <ul className="clinic-warn-list">
              {assembled.warnings.map((w, i) => (
                <li key={i}><AlertTriangle size={14} aria-hidden="true" /> <span>{w}</span></li>
              ))}
            </ul>
          ) : (
            <div className="clinic-ok-box">
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{assembled.workerCheck}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// LAB 08 (Chapter 08): 验证证据分级 & 基准测试盘问台
// =========================================================================
const PROOF_REPORTS = [
  {
    id: 'r1',
    title: '报告 A：构建与类型全绿',
    claim: '“已完成保存笔记功能，npm run typecheck 与 npm run build 零错误通过，代码逻辑清晰。”',
    correct: 'reject',
    why: '0 级静态臆测。能编译只代表类型拼对了，根本没启动应用。实际上保存按钮绑定了错误的事件名，点击后没有任何网络请求发出。',
  },
  {
    id: 'r2',
    title: '报告 B：Mock 单元测试通过',
    claim: '“新增了 saveNote.test.ts，mock 了 fetch 和 localStorage，断言 mockFetch 被调用 1 次，测试全绿。”',
    correct: 'reject',
    why: '1 级脆弱 Mock（违背 Test Behavior, Not Implementation）。它只验证了自己写的 mock 被调了，没发现真实后端返回 400 因为请求体字段名大小写不匹配。',
  },
  {
    id: 'r3',
    title: '报告 C：点了保存看到成功 Toast',
    claim: '“我打开本地页面点击了 Save note，屏幕上弹出了绿色 Note saved 提示，截图见下。”',
    correct: 'reject',
    why: '2 级单一终态幻觉。前端做了乐观更新（Optimistic UI），Toast 弹出来后后台写磁盘因权限失败静默报错，刷新页面后笔记就没了。',
  },
  {
    id: 'r4',
    title: '报告 D：隔离实例 CLI + 二次视图核验',
    claim: '“在隔离目录 /tmp/notes-verify-42 启动实例并通过 doctor 检查；用 control-notes browser 填写并保存，捕获动作前后 ARIA 快照与截图；随后跳转 All notes 并重新点开该笔记，确认标题与正文持久化落盘一致。”',
    correct: 'pass',
    why: '3 级合格真证据：隔离基线、真实用户路径、动作前后留证，再切到第二个只读页面核对实际存储，评审者可以直接重跑复核。',
  },
];

const BENCH_CASES = [
  {
    id: 'b1',
    title: '案例 1：导出速度暴涨 26 倍！',
    claim: '“重构 CSV 导出后，10 万行测试从 1,240ms 降到 47ms（26.3× 加速）！”',
    checks: [
      { label: '输出字节校验', detail: '检查新产物发现只有 1 行表头，循环里某个条件把所有数据行提前 return 跳过了。', fail: true },
      { label: '瓶颈解释', detail: '汇报里只写了“重构后更快”，说不出消除了 CPU 还是 I/O 瓶颈。', fail: true },
    ],
    verdict: '❌ 假提速：最快的代码往往根本没干活。必须先校验真实做功与输出正确性，再谈耗时。',
  },
  {
    id: 'b2',
    title: '案例 2：查询接口延迟降低 62%？',
    claim: '“加了索引后，curl 测 1 次从 410ms 降到 155ms，优化显著。”',
    checks: [
      { label: '可复现性与冷热缓存', detail: '第一次 410ms 含 TLS 握手与数据库冷缓存，第二次 155ms 是同一热连接且只测了 1 次。', fail: true },
      { label: '真实瓶颈与方差', detail: '用相同热连接各跑 30 次后，P50 仅从 162ms 降到 158ms，真实瓶颈在下游序列化而非索引。', fail: true },
    ],
    verdict: '❌ 测错对象：违背 Explain the Number，未排除冷启动与缓存污染就拿单次采样下结论。',
  },
];

export function VerificationProofLab() {
  const [tab, setTab] = useState('proof');
  const [guesses, setGuesses] = useState({});
  const [auditedBench, setAuditedBench] = useState({});

  const pickGuess = (id, choice) => {
    setGuesses((g) => ({ ...g, [id]: choice }));
  };

  return (
    <div className="lab-card">
      <div className="lab-kicker-row">
        <span className="lab-dot" />
        <span className="lab-kicker">交互实验 08 · 证据分级验收与假基准盘问</span>
        <span className="lab-tag">Review Proof</span>
      </div>
      <h3 className="lab-title">你是主厨：这几份 Agent 交付报告，哪份能端上桌？</h3>
      <p className="lab-desc">
        先凭直觉点击「放行 PASS」或「打回 REJECT」，再看每份弱证据漏掉了什么真实线上 Bug。
      </p>

      <div className="seg-row" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'proof'} className={`seg-btn${tab === 'proof' ? ' is-active' : ''}`} onClick={() => setTab('proof')}>
          演练 A · 审查 4 份交付证据
        </button>
        <button type="button" role="tab" aria-selected={tab === 'bench'} className={`seg-btn${tab === 'bench' ? ' is-active' : ''}`} onClick={() => setTab('bench')}>
          演练 B · /benchmark-checklist 戳穿假提速
        </button>
      </div>

      <div className="lab-stage">
        {tab === 'proof' ? (
          <div className="proof-list">
            {PROOF_REPORTS.map((r) => {
              const g = guesses[r.id];
              const isRight = g && g === r.correct;
              return (
                <div key={r.id} className={`proof-item${g ? (isRight ? ' is-right' : ' is-wrong') : ''}`}>
                  <div className="proof-head">
                    <strong>{r.title}</strong>
                    <div className="proof-btns">
                      <button
                        type="button"
                        className={`mini-judge-btn${g === 'pass' ? ' is-picked' : ''}`}
                        onClick={() => pickGuess(r.id, 'pass')}
                      >
                        放行 PASS
                      </button>
                      <button
                        type="button"
                        className={`mini-judge-btn${g === 'reject' ? ' is-picked' : ''}`}
                        onClick={() => pickGuess(r.id, 'reject')}
                      >
                        打回 REJECT
                      </button>
                    </div>
                  </div>
                  <p className="proof-claim">{r.claim}</p>
                  {g && (
                    <div className={`proof-reveal ${isRight ? 'is-ok' : 'is-bad'}`}>
                      {isRight ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                      <span>
                        <strong>{isRight ? '判断准确。' : '踩坑了！'}</strong>
                        {r.why}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="proof-list">
            {BENCH_CASES.map((b) => {
              const open = !!auditedBench[b.id];
              return (
                <div key={b.id} className="proof-item">
                  <div className="proof-head">
                    <strong>{b.title}</strong>
                    <button
                      type="button"
                      className="btn-secondary mini-audit-btn"
                      onClick={() => setAuditedBench((s) => ({ ...s, [b.id]: !s[b.id] }))}
                    >
                      {open ? <RotateCcw size={13} /> : <Play size={13} />}
                      <span>{open ? '收起盘问' : '运行 /benchmark-checklist'}</span>
                    </button>
                  </div>
                  <p className="proof-claim">{b.claim}</p>
                  {open && (
                    <div className="bench-reveal">
                      <ul>
                        {b.checks.map((c, idx) => (
                          <li key={idx}>
                            <code>[FAIL] {c.label}</code>：{c.detail}
                          </li>
                        ))}
                      </ul>
                      <p className="bench-verdict">{b.verdict}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ChapterLab({ labId }) {
  if (labId === 'trust-ladder') return <TrustLadderLab />;
  if (labId === 'gardener-pyramid') return <GardenerPyramidLab />;
  if (labId === 'setup-sandbox') return <SetupSandboxLab />;
  if (labId === 'prompt-clinic') return <PromptClinicLab />;
  if (labId === 'understand-detective') return <UnderstandDetectiveLab />;
  if (labId === 'arena-graft') return <ArenaGraftLab />;
  if (labId === 'comment-sicko') return <CommentSickoLab />;
  if (labId === 'verification-proof') return <VerificationProofLab />;
  if (labId === 'statechart-bugpath') return <StatechartBugpathLab />;
  if (labId === 'overnight-shipping') return <OvernightShippingLab />;
  if (labId === 'principle-steer') return <PrincipleSteerLab />;
  if (labId === 'skill-diet') return <SkillDietLab />;
  return null;
}
