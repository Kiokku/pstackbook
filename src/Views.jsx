import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Search, X } from 'lucide-react';
import { KubaiIcon } from './Icons';
import {
  GLOSSARY,
  MENTAL_MODELS,
  PLAYBOOKS_CATALOG,
  PRINCIPLES_CATALOG,
  PROMPT_RECIPES,
  SCENARIO_FINDER,
  SKILLS_CATALOG,
} from './atlasData';
import { CHAPTERS, getChapterById } from './chapters';
import { REPO_ROOT, REVISION, VERSION } from './pstackSource';

const ATLAS_TABS = [
  { id: 'scenarios', label: '按场景找路', count: SCENARIO_FINDER.length },
  { id: 'skills', label: '35 操作技能', count: SKILLS_CATALOG.length },
  { id: 'principles', label: '24 工程原则', count: PRINCIPLES_CATALOG.length },
  { id: 'playbooks', label: '22 任务剧本', count: PLAYBOOKS_CATALOG.length },
  { id: 'models', label: '6 心智模型', count: MENTAL_MODELS.length },
];

export function AtlasPanel({ onJumpChapter, onClose, initialQuery = '' }) {
  const [tab, setTab] = useState('scenarios');
  const [query, setQuery] = useState(initialQuery);
  const [copiedId, setCopiedId] = useState('');

  const q = query.trim().toLowerCase();

  // If user types a query, search across ALL dimensions simultaneously!
  const globalMatches = useMemo(() => {
    if (!q) return null;
    return {
      skills: SKILLS_CATALOG.filter(
        (s) => s.name.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q) || s.group.toLowerCase().includes(q)
      ),
      principles: PRINCIPLES_CATALOG.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.zh.toLowerCase().includes(q) ||
          p.rule.toLowerCase().includes(q) ||
          p.when.toLowerCase().includes(q)
      ),
      playbooks: PLAYBOOKS_CATALOG.filter(
        (p) => p.name.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q) || p.group.toLowerCase().includes(q)
      ),
      models: MENTAL_MODELS.filter(
        (m) => m.title.toLowerCase().includes(q) || m.en.toLowerCase().includes(q) || m.summary.toLowerCase().includes(q)
      ),
      scenarios: SCENARIO_FINDER.filter(
        (s) => s.label.toLowerCase().includes(q) || s.route.toLowerCase().includes(q) || s.prompt.toLowerCase().includes(q)
      ),
    };
  }, [q]);

  const copyText = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 1400);
  };

  const jump = (chapterId, sourcePath) => {
    onJumpChapter(chapterId, sourcePath);
    if (onClose) onClose();
  };

  return (
    <div className="atlas-panel">
      <div className="atlas-top">
        <div className="atlas-title-row">
          <KubaiIcon name="compass" size={19} />
          <h1>速查图谱（60 个 Skill · 22 套 Playbook · 6 个核心思路）</h1>
        </div>
        {onClose && (
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="关闭速查图谱">
            <X size={18} />
          </button>
        )}
      </div>

      <div className="atlas-search-wrap">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索任意 /skill、Playbook、原则、症状或概念（例如 statechart / bug-fix / 注释 / 过夜）…"
          aria-label="全局检索 pstack 技能、剧本与原则"
          autoFocus={!!onClose}
        />
        {query && (
          <button type="button" className="clear-search-btn" onClick={() => setQuery('')}>
            清空
          </button>
        )}
      </div>

      {!q && (
        <div className="atlas-tabs" role="tablist">
          {ATLAS_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`seg-btn${tab === t.id ? ' is-active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label} <span className="tab-count">{t.count}</span>
            </button>
          ))}
        </div>
      )}

      <div className="atlas-body">
        {q && globalMatches ? (
          <div className="atlas-search-results">
            {globalMatches.skills.length +
              globalMatches.principles.length +
              globalMatches.playbooks.length +
              globalMatches.models.length +
              globalMatches.scenarios.length ===
              0 && <p className="empty-hint">未找到与“{query}”匹配的条目，试试搜索中文场景或英文原名。</p>}

            {globalMatches.skills.length > 0 && (
              <div className="atlas-group">
                <h3>操作与元技能 ({globalMatches.skills.length})</h3>
                {globalMatches.skills.map((s) => (
                  <button key={s.name} type="button" className="atlas-item" onClick={() => jump(s.chapterId, s.path)}>
                    <div className="atlas-item-head">
                      <code>/{s.name}</code>
                      <span className="atlas-chip">{s.group} · 第 {getChapterById(s.chapterId).num} 章</span>
                    </div>
                    <p>{s.summary}</p>
                  </button>
                ))}
              </div>
            )}

            {globalMatches.principles.length > 0 && (
              <div className="atlas-group">
                <h3>工程原则 ({globalMatches.principles.length})</h3>
                {globalMatches.principles.map((p) => (
                  <button key={p.name} type="button" className="atlas-item" onClick={() => jump(p.chapterId, p.path)}>
                    <div className="atlas-item-head">
                      <strong>{p.zh}</strong>
                      <code>{p.title}</code>
                      <span className="atlas-chip">{p.group}</span>
                    </div>
                    <p>{p.rule}</p>
                  </button>
                ))}
              </div>
            )}

            {globalMatches.playbooks.length > 0 && (
              <div className="atlas-group">
                <h3>任务剧本 Playbooks ({globalMatches.playbooks.length})</h3>
                {globalMatches.playbooks.map((p) => (
                  <button key={p.name} type="button" className="atlas-item" onClick={() => jump(p.chapterId, p.path)}>
                    <div className="atlas-item-head">
                      <code>{p.name}.md</code>
                      <span className="atlas-chip">{p.group} · 第 {getChapterById(p.chapterId).num} 章</span>
                    </div>
                    <p>{p.summary}</p>
                  </button>
                ))}
              </div>
            )}

            {globalMatches.models.length > 0 && (
              <div className="atlas-group">
                <h3>心智模型 ({globalMatches.models.length})</h3>
                {globalMatches.models.map((m) => (
                  <button key={m.id} type="button" className="atlas-item" onClick={() => jump(m.chapterId)}>
                    <div className="atlas-item-head">
                      <strong>{m.title}</strong>
                      <span className="atlas-chip">{m.en}</span>
                    </div>
                    <p>{m.summary}</p>
                  </button>
                ))}
              </div>
            )}

            {globalMatches.scenarios.length > 0 && (
              <div className="atlas-group">
                <h3>按场景直达 ({globalMatches.scenarios.length})</h3>
                {globalMatches.scenarios.map((s) => (
                  <button key={s.id} type="button" className="atlas-item" onClick={() => jump(s.chapterId)}>
                    <div className="atlas-item-head">
                      <strong>{s.label}</strong>
                      <code>{s.route}</code>
                    </div>
                    <p>{s.prompt}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {tab === 'scenarios' && (
              <div className="scenario-list">
                {SCENARIO_FINDER.map((sc) => (
                  <div key={sc.id} className="scenario-card">
                    <div className="scenario-top">
                      <strong>{sc.label}</strong>
                      <code className="pill-code">{sc.route}</code>
                    </div>
                    <pre className="prompt-code compact">{sc.prompt}</pre>
                    <div className="scenario-foot">
                      <button type="button" className="copy-mini-btn" onClick={() => copyText(sc.id, sc.prompt)}>
                        {copiedId === sc.id ? <Check size={13} /> : <Copy size={13} />}
                        <span>{copiedId === sc.id ? '已复制提示词' : '复制提示词'}</span>
                      </button>
                      <button type="button" className="text-link" onClick={() => jump(sc.chapterId)}>
                        进入第 {getChapterById(sc.chapterId).num} 章精讲 →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'skills' && (
              <div className="atlas-grid-2">
                {SKILLS_CATALOG.map((s) => (
                  <button key={s.name} type="button" className="atlas-item" onClick={() => jump(s.chapterId, s.path)}>
                    <div className="atlas-item-head">
                      <code>/{s.name}</code>
                      <span className="atlas-chip">{s.group} · 第 {getChapterById(s.chapterId).num} 章</span>
                    </div>
                    <p>{s.summary}</p>
                  </button>
                ))}
              </div>
            )}

            {tab === 'principles' && (
              <div className="atlas-grid-2">
                {PRINCIPLES_CATALOG.map((p) => (
                  <button key={p.name} type="button" className="atlas-item" onClick={() => jump(p.chapterId, p.path)}>
                    <div className="atlas-item-head">
                      <strong>{p.zh}</strong>
                      <span className="atlas-chip">{p.group}</span>
                    </div>
                    <div className="atlas-sub-code"><code>{p.title}</code> · 触发：{p.when}</div>
                    <p>{p.rule}</p>
                  </button>
                ))}
              </div>
            )}

            {tab === 'playbooks' && (
              <div className="atlas-grid-2">
                {PLAYBOOKS_CATALOG.map((p) => (
                  <button key={p.name} type="button" className="atlas-item" onClick={() => jump(p.chapterId, p.path)}>
                    <div className="atlas-item-head">
                      <code>{p.name}.md</code>
                      <span className="atlas-chip">{p.group} · 第 {getChapterById(p.chapterId).num} 章</span>
                    </div>
                    <p>{p.summary}</p>
                  </button>
                ))}
              </div>
            )}

            {tab === 'models' && (
              <div className="atlas-grid-2">
                {MENTAL_MODELS.map((m, idx) => (
                  <button key={m.id} type="button" className="atlas-item" onClick={() => jump(m.chapterId)}>
                    <div className="atlas-item-head">
                      <strong>0{idx + 1} · {m.title}</strong>
                      <span className="atlas-chip">{m.en}</span>
                    </div>
                    <p>{m.summary}</p>
                    <span className="atlas-source-line">来源：{m.source}</span>
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function AtlasModal({ open, onClose, onJumpChapter }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onDialogClose = () => {
      d.returnValue = '';
      onClose();
    };
    d.addEventListener('close', onDialogClose);

    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = d.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let downOut = false;
      const onDown = (e) => { downOut = outside(e); };
      const onUp = (e) => { if (downOut && outside(e)) d.close(); };
      d.addEventListener('pointerdown', onDown);
      d.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        d.removeEventListener('pointerdown', onDown);
        d.removeEventListener('pointerup', onUp);
      };
    }
    return () => {
      d.removeEventListener('close', onDialogClose);
      cleanupFallback();
    };
  }, [onClose]);

  return (
    <dialog ref={dialogRef} className="atlas-dialog" closedby="any" aria-label="五维全景速查图谱">
      {open && <AtlasPanel onJumpChapter={onJumpChapter} onClose={onClose} />}
    </dialog>
  );
}

export function GlossaryView({ initialFilter = '', onJumpChapter }) {
  const [q, setQ] = useState(initialFilter);
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return GLOSSARY;
    return GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(s) ||
        g.zh.toLowerCase().includes(s) ||
        g.def.toLowerCase().includes(s) ||
        g.category.toLowerCase().includes(s)
    );
  }, [q]);

  return (
    <div className="subview-page">
      <div className="subview-head">
        <span className="kicker-pill"><KubaiIcon name="book-open-text" size={14} /> 术语与比喻词典</span>
        <h1>pstack 核心概念索引</h1>
        <p>收录 {GLOSSARY.length} 条术语和 @poteto 常用的比喻。读正文时点带下划虚线的词，也能直接看解释。</p>
      </div>

      <div className="atlas-search-wrap">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="筛选术语，例如 Meat Proxy、Feature Map、patch-id、TLA+…"
          aria-label="筛选术语"
        />
      </div>

      <div className="glossary-grid">
        {filtered.map((g) => (
          <div key={g.term} className="glossary-card">
            <div className="glossary-top">
              <strong>{g.term}</strong>
              <span className="glossary-zh">{g.zh}</span>
              <span className="atlas-chip">{g.category}</span>
            </div>
            <p>{g.def}</p>
            <button
              type="button"
              className="text-link"
              onClick={() => onJumpChapter(g.chapterId === 'prologue' ? 'prologue' : g.chapterId)}
            >
              {g.chapterId === 'prologue' ? '回到序章 →' : `在对应章节阅读 →`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewVaultView({ state, onJumpChapter, onReviewMark, onExportNotes }) {
  const [copiedId, setCopiedId] = useState('');
  const now = Date.now();

  const dueChapters = CHAPTERS.filter((ch) => {
    const rec = state.progress?.[ch.id];
    return rec && rec.nextReviewAt && rec.nextReviewAt <= now;
  });

  const practicedChapters = CHAPTERS.filter((ch) => state.progress?.[ch.id]);
  const noteEntries = CHAPTERS.filter((ch) => (state.notes?.[ch.id] || '').trim().length > 0);

  const copyPrompt = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 1400);
  };

  return (
    <div className="subview-page">
      <div className="subview-head">
        <span className="kicker-pill"><KubaiIcon name="sparkles" size={14} /> 复习、笔记与提示词库</span>
        <h1>把读过的规则真正用起来</h1>
        <p>
          学习进度和笔记存在当前浏览器的 <code>localStorage</code> 里。首次标记已练习后，会按 1 → 3 → 7 → 14 天提醒复习。
        </p>
      </div>

      <section className="vault-section">
        <div className="vault-sec-head">
          <h2>间隔复习队列（已练习 {practicedChapters.length} / {CHAPTERS.length} 章）</h2>
          <button type="button" className="btn-secondary" onClick={onExportNotes}>
            <Download size={14} />
            <span>导出笔记为 Markdown</span>
          </button>
        </div>

        {dueChapters.length > 0 ? (
          <div className="due-list">
            {dueChapters.map((ch) => (
              <div key={ch.id} className="due-card">
                <div>
                  <strong>第 {ch.num} 章 · {ch.title}</strong>
                  <p>到复习时间了，试着不看正文，复述一遍这一章的关键步骤。</p>
                </div>
                <div className="due-actions">
                  <button type="button" className="btn-secondary" onClick={() => onJumpChapter(ch.id)}>
                    回去回忆
                  </button>
                  <button type="button" className="btn-primary" onClick={() => onReviewMark(ch.id)}>
                    回忆完成 · 延长间隔
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-hint">
            当前没有到期复习的章节。读完任意精读章节、做完章末自测后点击「标记已练习」，就会进入 1 / 3 / 7 / 14 天复习节奏。
          </p>
        )}
      </section>

      <section className="vault-section">
        <h2>我的章节笔记（{noteEntries.length} 条）</h2>
        {noteEntries.length === 0 ? (
          <p className="empty-hint">还没有保存任何笔记。每章底部都可以记下你在自己仓库里想试的想法。</p>
        ) : (
          <div className="notes-summary-list">
            {noteEntries.map((ch) => (
              <div key={ch.id} className="note-summary-card">
                <div className="note-summary-head">
                  <strong>第 {ch.num} 章 · {ch.title}</strong>
                  <button type="button" className="text-link" onClick={() => onJumpChapter(ch.id)}>
                    回到本章编辑 →
                  </button>
                </div>
                <pre className="note-summary-body">{state.notes[ch.id]}</pre>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="vault-section">
        <h2>常用 Prompt 模板</h2>
        <div className="recipe-grid">
          {PROMPT_RECIPES.map((r) => (
            <div key={r.id} className="recipe-card">
              <div className="recipe-head">
                <span className="atlas-chip">{r.tag}</span>
                <strong>{r.title}</strong>
              </div>
              <pre className="prompt-code compact">{r.prompt}</pre>
              <p className="recipe-note">{r.note}</p>
              <div className="scenario-foot">
                <button type="button" className="copy-mini-btn" onClick={() => copyPrompt(r.id, r.prompt)}>
                  {copiedId === r.id ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedId === r.id ? '已复制' : '复制'}</span>
                </button>
                <button type="button" className="text-link" onClick={() => onJumpChapter(r.chapterId)}>
                  对应第 {getChapterById(r.chapterId).num} 章 →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function SourcesView() {
  return (
    <div className="subview-page">
      <div className="subview-head">
        <span className="kicker-pill"><KubaiIcon name="code" size={14} /> 来源、归因与许可</span>
        <h1>内容来源与知识边界说明</h1>
        <p>本书为独立的中文整理与注解，不是 Cursor 或 Lauren Tan 的官方出版物。引用的源码固定在同一版本快照，正文里也会标明哪些出自仓库规范、哪些出自作者访谈。</p>
      </div>

      <div className="sources-cards">
        <div className="source-meta-card">
          <h2>1. 上游仓库固定快照（MIT 许可）</h2>
          <ul>
            <li>仓库地址：<a href={REPO_ROOT} target="_blank" rel="noreferrer">cursor/plugins/pstack <ExternalLink size={12} /></a></li>
            <li>锁定版本：<code>v{VERSION}</code> · commit <code>{REVISION}</code></li>
            <li>收录文件：60 个 <code>SKILL.md</code>（36 个操作技能 + 24 条原则）、22 个 Playbook、2 个专职 Agent、10 篇 Guide、Claude Code 适配表和 <code>automations/benny/</code>。</li>
          </ul>
        </div>

        <div className="source-meta-card">
          <h2>2. @poteto 一手长文、访谈与本地 Cubby 归档</h2>
          <ul>
            <li><em>The Complete Guide to pstack Pt. 1</em>（2026-08-31 · Cubby 原文归档）· <em>Pt. 2</em>（2026-09-10）</li>
            <li><em>Loops You Can Trust</em>（2026-06-25）· <em>How I Use Cursor</em>（2026-05-26）· <em>All Code Is Slop (Except Mine)</em>（2026-11 AIE 演讲）</li>
            <li><em>Automate Anything with Grok Bot / 用 Grok Bot 自动化一切</em>（2026-11-19 · Cubby 译文归档）</li>
            <li><em>Matt Pocock × Lauren Tan</em> 直播访谈（2026-10-03）与 <em>How I shipped 2,500 PRs</em> 演讲</li>
            <li><em>Latent Space: Deep Dive on Grok Bot 1.0</em>（2026-12-04 访谈 · 10 月 ~11,000 PR 构成与 Bot-to-Bot 外环）</li>
            <li>2026 年 11 月底–12 月中旬 X 核心讨论：<em>Delusional Prompts</em>（11-29）、<em>Grok Build / dune 6 周重写</em>（12-01）、<em>samwise 园丁 Bot</em>（12-06）、<em>集中式软件工厂之争</em>（12-06）、<em>七层确定性工程全景清单</em>（12-08）与<em>五层工程师杠杆模型 / 编程语言即 Agent Harness</em>（12-10）</li>
          </ul>
        </div>

        <div className="source-meta-card">
          <h2>3. 社区深度解读参考</h2>
          <ul>
            <li>Barnaby Robson — <em>On pstack: the skills behind 2,500 PRs a month, and the mental models behind the skills</em></li>
            <li>Flavio Copes — <em>A deep dive into pstack</em></li>
            <li>Matt Van Horn (<code>@mvanhorn</code>) — <em>Who Is Lauren Tan, aka Poteto?</em></li>
            <li>蓝哥AI (<code>@0xlangeai</code>) — <em>Cursor + Grok Bot + pstack</em> 上下篇中文深度拆解</li>
          </ul>
        </div>

        <div className="source-meta-card">
          <h2>4. 字体与图标许可</h2>
          <ul>
            <li><strong>Kubai Icons</strong>（<a href="https://icons.kubai.design/" target="_blank" rel="noreferrer">icons.kubai.design <ExternalLink size={12} /></a>）：MIT License，用于本书的线性图标。</li>
            <li><strong>Manrope Variable</strong>：SIL Open Font License (OFL)，本地打包并内嵌于离线 HTML。</li>
            <li><strong>阅读结构致谢</strong>：阅读布局和离线导出参考了 <a href="https://github.com/Kiokku/ui-motion-book" target="_blank" rel="noreferrer"><code>Kiokku/ui-motion-book</code> <ExternalLink size={12} /></a>（<a href="https://kiokku.github.io/ui-motion-book/" target="_blank" rel="noreferrer">《感知之书》在线版 <ExternalLink size={12} /></a>），结合 pstack 的多目录结构，改用暖薯色配色，并补上了速查图谱和多文件原文抽屉。</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
