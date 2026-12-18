import React, { useState } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { KubaiIcon, PART_ICONS } from './Icons';
import { RouterTriageLab } from './Labs';
import IllustrationFigure from './IllustrationFigure';
import { CHAPTERS, PARTS } from './chapters';
import { MENTAL_MODELS } from './atlasData';
import { VERSION } from './pstackSource';

const LAYERS = [
  {
    id: 'l1',
    icon: 'terminal',
    tag: 'Layer 1 · 入口与适配层',
    title: '一个前门管全部：/poteto-mode',
    desc: '你不需要背 60 个技能名。配好 /setup-pstack 预算后，日常只需 /poteto-mode 写明目标和验收条件，支持 Cursor（现已更名为 Grok Build）、Claude Code，并附 Antigravity（AGY）与 Codex 适配指南。',
    chips: ['/poteto-mode', '/setup-pstack', '/poteto-help', 'claude-code.md'],
    target: 'ch04-poteto-mode',
  },
  {
    id: 'l2',
    icon: 'book-open-text',
    tag: 'Layer 2 · 知识与编排库',
    title: '22 套剧本 × 36 个技能 × 24 条原则',
    desc: '按任务类型匹配 Playbook，把步骤抄进 Todo；24 条原则平时按兵不动，命中条件才按需整篇加载，绝不污染上下文。',
    chips: ['22 Playbooks', '36 Skills', '24 Principles'],
    target: 'ch11-principles',
  },
  {
    id: 'l3',
    icon: 'shield-check',
    tag: 'Layer 3 · 执行与验证杠杆',
    title: 'worker.md 宪章、独立验真与形式化工具',
    desc: '所有子 Agent 先读 worker.md；项目验证 CLI + Feature Map 装上手眼；内置 TLA+/Lean 4 /statechart 捕捉单测盲区。',
    chips: ['poteto-agent', 'comment-sicko', 'verify-app', '/statechart'],
    target: 'ch08-verification-infra',
  },
  {
    id: 'l4',
    icon: 'coffee',
    tag: 'Layer 4 · 外环自动化（First/Last Mile）',
    title: '走出编辑器：Grok Bot、samwise 与 Benny',
    desc: '外环监听 Slack/Linear 与 PR 流收集实时上下文，自动派发内环云端 Agent 复现、修复、清杂草并准备合并，让人不用再当肉身代理。',
    chips: ['samwise', 'automations/benny', '/make-bot-ui', 'Sandcastle', 'Routines'],
    target: 'ch10-overnight-loops',
  },
];

const ROUTES = [
  {
    id: 'fast',
    icon: 'flame',
    title: '急着上手（15 分钟）',
    desc: '先看本页 5 分钟速览 → 第 03 章装进 Cursor / Claude Code / AGY / Codex → 第 04 章学写清晰的目标 Prompt → 用 Cmd+K 图谱按需查技能。',
    startId: 'ch04-poteto-mode',
  },
  {
    id: 'mindset',
    icon: 'chef-hat',
    title: '吃透哲学（1 小时）',
    desc: '按顺序读第一篇与核心主线：第 01 章（米其林后厨与信任阶梯）→ 第 02 章（园丁与纠错金字塔）→ 第 04 章（单入口路由）→ 第 08 章（验证即基础设施），顺手做完每章的交互实验。',
    startId: 'ch01-kitchen-ladder',
  },
  {
    id: 'lead',
    icon: 'sprout',
    title: '团队落地与治理',
    desc: '重点看第 02 章（园丁与纠错金字塔）、第 08 章（Feature Map 每日维护）和第 10 章（独立验收合入与过夜契约）。',
    startId: 'ch08-verification-infra',
  },
];

export default function Prologue({ onSelectChapter, onOpenAtlas, onNavigate, completedIds = [] }) {
  const [activeLayer, setActiveLayer] = useState('l1');
  const layer = LAYERS.find((l) => l.id === activeLayer) || LAYERS[0];

  return (
    <div className="prologue-page">
      {/* HERO COVER */}
      <section className="hero-band">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <KubaiIcon name="sweet-potato" size={16} />
            <span>The Art of the Kitchen · pstack v{VERSION} 交互式读本</span>
          </div>

          <h1 className="hero-title">
            先扎深，
            <br />
            再<span className="hero-accent">无畏并行</span>。
          </h1>

          <p className="hero-lead">
            pstack 是 Lauren Tan（@poteto）整理的一套 Agent 工程工作流。它的核心想法很直接：先把单个 Agent 练扎实，像经营米其林后厨一样管住出品质量，再谈多路并行。
            先看懂信任阶梯与验证闭环，再让 60 个 Skill 和 22 套剧本替你守纪律。
          </p>

          <div className="hero-actions">
            <a href="#quick-overview" className="btn-primary">
              <span>5 分钟全景速览</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onSelectChapter('ch01-kitchen-ladder')}
            >
              <span>从第 01 章精读</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={onOpenAtlas}
            >
              <KubaiIcon name="compass" size={15} />
              <span>速查 60 个 Skill</span>
            </button>
          </div>

          <div className="hero-stats">
            <span>4 篇 · 12 章</span>
            <span>附 60 个 Skill、22 套 Playbook 原文</span>
            <span>整理自 X 长文、访谈与仓库源码</span>
          </div>
        </div>

        <div className="hero-lab-col">
          <RouterTriageLab onJumpChapter={onSelectChapter} />
        </div>
      </section>

      {/* 5-MINUTE OVERVIEW */}
      <section id="quick-overview" className="overview-band">
        <div className="section-intro-head">
          <span className="kicker-pill"><KubaiIcon name="cooking-pot" size={14} /> 序章 · 5 分钟看懂 pstack 全景</span>
          <h2>为什么单看仓库读不懂 pstack？</h2>
          <p>
            仓库里的 60 个 <code>SKILL.md</code> 写得都很短（超过一半不到 20 行），只留流程骨架和验收门槛。
            至于“为什么要这样管 Agent”，背景和思路其实散落在作者 Lauren Tan（@poteto，曾参与 Meta React Compiler、就职过 Netflix 和 Cursor，现负责 SpaceX AI 的 Grok Bot 工程团队）的 X 长文和访谈里。
          </p>
        </div>

        {/* Prologue Opening Banner Illustration */}
        <IllustrationFigure
          variant="banner"
          src="./illustrations/04-four-layers-map.jpg"
          alt="pstack 四层工程后厨全景信息图"
          kicker="序章导览图 · pstack 四层工程后厨全景"
          caption="顶楼外环自动化（samwise / Benny / Grok Bot）收单，三楼 /poteto-mode 统一接待，二楼 22 套剧本 × 60 技能按需编排，一楼用验证 CLI 和 /statechart 把关验收。"
        />

        {/* Author + Context Strip */}
        <div className="author-strip">
          <img
            src="./pstack-logo.png"
            alt="pstack 烤红薯形象徽标"
            className="author-avatar"
            width="76"
            height="76"
          />
          <div className="author-copy">
            <h3>从 4GB Electron 内存救火，到月合上万个 PR</h3>
            <p>
              <code>pstack</code> 的名字既双关 Garry Tan 的 <code>gstack</code>，又自嘲是“土豆袋（potato sack）”。
              最早只是因为 Lauren 受够了在 Chrome DevTools 和 AI 之间反复搬运截图，干脆写出了第一个验证技能 <code>/control-glass</code>。
              到 2026 年 10 月，她所在的 Grok Bot 团队单月已合入约 11,000 个 PR（8 月为 2,462 个），其中新功能不到 20%，约 80% 都在修 Bug、提速和打磨可靠性；同年底团队还依托同一套 <code>dune</code> 底座，用 Agent 群在约 6 周内从零重写了 Grok Build（原 Cursor）。
              在回复<a href="https://kiokku.github.io/ui-motion-book/" target="_blank" rel="noreferrer">《感知之书》</a>原技能作者 Emil Kowalski 的推文里，她写道：<strong>“我们的工作不只是写软件，更是造出能写软件的机器，但前提是审证据，而不是逐行审代码（Review Proof, Not Code）。”</strong>
            </p>
          </div>
        </div>

        {/* Interactive 4-Layer Architecture */}
        <div className="arch-block">
          <div className="arch-head">
            <h3>点击切换四层架构详情</h3>
            <p>对照上方全景图，点击任一层查看它在日常工作流中的职责与对应章节。</p>
          </div>

          <div className="arch-tabs" role="tablist" aria-label="pstack 四层架构">
            {LAYERS.map((l) => (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={l.id === activeLayer}
                className={`arch-tab${l.id === activeLayer ? ' is-active' : ''}`}
                onClick={() => setActiveLayer(l.id)}
              >
                <KubaiIcon name={l.icon} size={17} />
                <span className="arch-tab-tag">{l.tag}</span>
              </button>
            ))}
          </div>

          <div className="arch-detail">
            <div>
              <h4>{layer.title}</h4>
              <p>{layer.desc}</p>
              <div className="pill-row">
                {layer.chips.map((c) => (
                  <code key={c} className="pill-code">{c}</code>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="btn-secondary arch-jump-btn"
              onClick={() => onSelectChapter(layer.target)}
            >
              <span>进入对应章节</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* 6 Mental Models compact strip */}
        <div className="models-block">
          <div className="arch-head">
            <h3>支撑整套技能的 6 个核心思路</h3>
            <p>先看懂这 6 个想法，再去看具体的 Skill 和命令，就不会觉得零散。</p>
          </div>
          <div className="models-grid">
            {MENTAL_MODELS.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                className="model-item"
                onClick={() => onSelectChapter(m.chapterId)}
              >
                <span className="model-num">0{idx + 1}</span>
                <div className="model-body">
                  <strong>{m.title}</strong>
                  <span className="model-en">{m.en}</span>
                  <p>{m.summary}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 3 Reader Routes */}
        <div className="routes-block">
          <div className="arch-head">
            <h3>按你的目标挑一条阅读路线</h3>
          </div>
          <div className="routes-grid">
            {ROUTES.map((r) => (
              <div key={r.id} className="route-card">
                <div className="route-icon-row">
                  <KubaiIcon name={r.icon} size={18} />
                  <h4>{r.title}</h4>
                </div>
                <p>{r.desc}</p>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => onSelectChapter(r.startId)}
                >
                  从这条路线开始 →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL 12-CHAPTER DIRECTORY */}
      <section className="directory-band">
        <div className="section-intro-head">
          <span className="kicker-pill"><KubaiIcon name="book-open-text" size={14} /> 全书目录 · 4 篇 12 章</span>
          <h2>从基础思路，到一套能自己运转的工作流</h2>
          <p>
            全书 <strong>12 章完整精读与 13 个交互实验</strong>已全部就绪；每章均附 30 秒行动卡、合书自测，并接入对应的 <code>SKILL.md</code> 与 <code>playbook.md</code> 原文，边读边对照源码。
          </p>
        </div>

        <div className="parts-list">
          {PARTS.map((part) => {
            const list = CHAPTERS.filter((c) => c.partId === part.id);
            return (
              <div key={part.id} className="part-section">
                <div className="part-head">
                  <span className="part-roman">{part.num}</span>
                  <div>
                    <h3>
                      <KubaiIcon name={PART_ICONS[part.id]} size={18} />
                      <span>{part.title}</span>
                    </h3>
                    <p>{part.subtitle}</p>
                  </div>
                </div>
                <div className="chapter-dir-grid">
                  {list.map((ch) => {
                    const done = completedIds.includes(ch.id);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        className={`dir-row${ch.status === 'full' ? ' is-full' : ''}`}
                        onClick={() => onSelectChapter(ch.id)}
                      >
                        <span className="dir-num">{ch.num}</span>
                        <span className="dir-main">
                          <span className="dir-title-line">
                            <strong>{ch.title}</strong>
                            {ch.status === 'full' ? (
                              <span className="badge-full">完整精读 + 实验</span>
                            ) : (
                              <span className="badge-preview">速览 + 原文已接入</span>
                            )}
                            {done && <span className="badge-done">已练习</span>}
                          </span>
                          <code className="dir-skills">{ch.skillsTag}</code>
                        </span>
                        <span className="dir-meta">{ch.minutes} 分钟</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="prologue-foot-note">
          <span>
            独立中文教学编写，非官方出版物。基于 <code>cursor/plugins/pstack</code> 固定快照 v{VERSION}（MIT 许可）。
          </span>
          <button type="button" className="text-link" onClick={() => onNavigate('sources')}>
            查看完整来源与资料归因 →
          </button>
        </div>
      </section>
    </div>
  );
}
