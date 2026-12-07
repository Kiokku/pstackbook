import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink } from 'lucide-react';
import { KubaiIcon } from './Icons';
import GlossaryText from './GlossaryText';
import ChapterLab from './Labs';
import IllustrationFigure from './IllustrationFigure';
import SourceDrawer from './SourceDrawer';
import { CHAPTERS } from './chapters';
import { REPO_ROOT } from './pstackSource';

const INTERVAL_DAYS = [1, 3, 7, 14];

export default function ChapterView({
  chapter,
  forcedSourcePath,
  onClearForcedPath,
  onSelectChapter,
  onNavigate,
  readMode,
  onToggleReadMode,
  note,
  onChangeNote,
  progress,
  onMarkPracticed,
}) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedEx, setCopiedEx] = useState('');
  const [revealedRecalls, setRevealedRecalls] = useState({});

  const idx = CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prevCh = idx > 0 ? CHAPTERS[idx - 1] : null;
  const nextCh = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;

  useEffect(() => {
    const urls = [nextCh?.illustration?.src, prevCh?.illustration?.src].filter(Boolean);
    if (!urls.length) return;
    const preload = () => {
      for (const u of urls) {
        const img = new Image();
        img.decoding = 'async';
        img.src = u;
      }
    };
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(preload, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(preload, 350);
    return () => clearTimeout(t);
  }, [prevCh?.illustration?.src, nextCh?.illustration?.src]);

  // One shared Set per chapter render so each glossary term only turns into an inline popover on its first appearance
  const seenTerms = useMemo(() => new Set(), [chapter.id, readMode]);

  const copyExecPrompt = () => {
    if (!chapter.execCard?.prompt) return;
    navigator.clipboard?.writeText(chapter.execCard.prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1500);
  };

  const copyExample = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedEx(key);
    setTimeout(() => setCopiedEx(''), 1500);
  };

  const renderSection = (sec) => (
    <section key={sec.id} id={sec.id} className="prose-sec">
      <div className="prose-sec-head">
        <h2>{sec.title}</h2>
        <span className="source-pill-mini">{sec.badge}</span>
      </div>
      {sec.paragraphs.map((p, pi) => (
        <p key={pi}>
          <GlossaryText text={p} onNavigate={onNavigate} seenSet={seenTerms} />
        </p>
      ))}
      {sec.callout && (
        <aside className="prose-callout" aria-label={sec.callout.title}>
          <div className="prose-callout-head">{sec.callout.title}</div>
          {sec.callout.formula && <div className="prose-callout-formula">{sec.callout.formula}</div>}
          <p className="prose-callout-note">{sec.callout.note}</p>
        </aside>
      )}
      {sec.examples && sec.examples.length > 0 && (
        <div className="example-cards">
          {sec.examples.map((ex, ei) => {
            const key = `${sec.id}-ex-${ei}`;
            return (
              <article key={key} className="example-card">
                <div className="example-card-head">
                  <span className="example-tag">{ex.tag}</span>
                  <h3>{ex.title}</h3>
                </div>
                <div className="example-timid">
                  <span className="example-label is-muted">保守小修写法</span>
                  <p>{ex.timid}</p>
                </div>
                <div className="prompt-preview-box">
                  <div className="prompt-preview-head">
                    <span className="mini-label">妄想级目标 + 验证护栏（可复用）</span>
                    <button type="button" className="copy-mini-btn" onClick={() => copyExample(key, ex.prompt)}>
                      {copiedEx === key ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedEx === key ? '已复制' : '复制'}</span>
                    </button>
                  </div>
                  <pre className="prompt-code compact">{ex.prompt}</pre>
                </div>
                <div className="example-meta-grid">
                  <div className="example-meta-item is-good">
                    <strong>为什么有效</strong>
                    <p>{ex.why}</p>
                  </div>
                  <div className="example-meta-item is-risk">
                    <strong>没有护栏会怎么翻车</strong>
                    <p>{ex.trap}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );

  const nextReviewLabel = useMemo(() => {
    if (!progress?.nextReviewAt) return null;
    const days = Math.max(0, Math.ceil((progress.nextReviewAt - Date.now()) / 86400000));
    const step = INTERVAL_DAYS[Math.min(progress.stage || 0, INTERVAL_DAYS.length - 1)];
    return days === 0 ? `今日到期复习（${step} 天节奏）` : `${days} 天后提示复习（${step} 天节奏）`;
  }, [progress]);

  return (
    <div className="chapter-layout">
      <article className="chapter-main">
        {/* Chapter Header */}
        <header className="chapter-header">
          <div className="chapter-meta-top">
            <span className="chapter-num-label">CHAPTER {chapter.num}</span>
            <code className="chapter-skill-pill">{chapter.skillsTag}</code>
            {chapter.status === 'full' ? (
              <span className="badge-full">完整精读 + 实验</span>
            ) : (
              <span className="badge-preview">速览 + 原文已接入</span>
            )}
          </div>

          <h1 className="chapter-title">{chapter.title}</h1>
          <p className="chapter-en">{chapter.en}</p>
          <p className="chapter-lead">{chapter.lead}</p>

          <div className="chapter-toolbar-row">
            <span className="meta-muted">预计 {chapter.minutes} 分钟 · 含源码对照</span>
            <div className="mode-switch" role="group" aria-label="切换阅读深度">
              <button
                type="button"
                className={`mode-btn${readMode === 'deep' ? ' is-active' : ''}`}
                aria-pressed={readMode === 'deep'}
                onClick={() => onToggleReadMode('deep')}
              >
                精读模式
              </button>
              <button
                type="button"
                className={`mode-btn${readMode === 'quick' ? ' is-active' : ''}`}
                aria-pressed={readMode === 'quick'}
                onClick={() => onToggleReadMode('quick')}
              >
                30 秒速览
              </button>
            </div>
            <a
              href={`${REPO_ROOT}/${chapter.sources?.[0]?.path || 'README.md'}`}
              target="_blank"
              rel="noreferrer"
              className="meta-ext-link"
            >
              GitHub 原文 <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>

          {/* Hero Banner Illustration — primary visual entry paired directly with chapter title */}
          {chapter.illustration && (
            <IllustrationFigure
              key={chapter.illustration.src}
              variant="banner"
              src={chapter.illustration.src}
              alt={chapter.illustration.alt}
              kicker={chapter.illustration.kicker}
              caption={chapter.illustration.caption}
            />
          )}
        </header>

        {/* Learning Goal */}
        <section className="goal-strip">
          <span className="mini-label">本章目标</span>
          <p>{chapter.goal}</p>
        </section>

        {/* 30-Second Executive Action Card (Always visible in both Quick & Deep modes!) */}
        {chapter.execCard && (
          <section className="exec-card" aria-label="30 秒行动卡">
            <div className="exec-head">
              <KubaiIcon name="flame" size={16} />
              <h2>30 秒行动卡 · 什么时候用 & 3 条硬规矩</h2>
            </div>
            <p className="exec-when">
              <strong>什么时候用：</strong>
              {chapter.execCard.when}
            </p>
            <ol className="exec-rules">
              {chapter.execCard.rules.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ol>
            <div className="exec-prompt-box">
              <div className="prompt-preview-head">
                <span className="mini-label">可直接拿来用的指令 / 自检问题</span>
                <button type="button" className="copy-mini-btn" onClick={copyExecPrompt}>
                  {copiedPrompt ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedPrompt ? '已复制' : '复制'}</span>
                </button>
              </div>
              <pre className="prompt-code compact">{chapter.execCard.prompt}</pre>
            </div>
            <div className="exec-skills">
              <span className="mini-label">关联文件：</span>
              <div className="pill-row">
                {chapter.execCard.skills.map((s) => (
                  <code key={s} className="pill-code">{s}</code>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Full Chapter Body vs Quick Scan vs Preview Outline */}
        {chapter.status === 'full' ? (
          readMode === 'quick' ? (
            <section className="quick-summary-box">
              <h3>速览要点导航</h3>
              <p>你当前处于「30 秒速览」模式，上方行动卡已浓缩本章核心规则。下方可直接操作本章交互实验，或切回「精读模式」阅读完整推导与案例。</p>
              <ul className="quick-sec-list">
                {chapter.sections.map((sec) => (
                  <li key={sec.id}>
                    <span className="source-pill-mini">{sec.badge}</span>
                    <strong>{sec.title}</strong>
                  </li>
                ))}
              </ul>
              {chapter.labId && <ChapterLab labId={chapter.labId} />}
              <div className="quick-switch-cta">
                <button type="button" className="btn-primary" onClick={() => onToggleReadMode('deep')}>
                  展开本章完整精读与回忆练习 →
                </button>
              </div>
            </section>
          ) : (
            <div className="chapter-prose">
              {/* Section Jump Strip */}
              <nav className="sec-map" aria-label="本章小节导航">
                {chapter.sections.map((sec, i) => (
                  <a key={sec.id} href={`#${sec.id}`} className="sec-map-link">
                    <span>0{i + 1}</span>
                    {sec.title}
                  </a>
                ))}
              </nav>

              {/* First 2 sections -> Interactive Lab -> Remaining sections */}
              {chapter.sections.slice(0, 2).map(renderSection)}

              {/* Embedded Interactive Lab */}
              {chapter.labId && (
                <div className="lab-slot">
                  <ChapterLab labId={chapter.labId} />
                </div>
              )}

              {chapter.sections.slice(2).map(renderSection)}

              {/* Structured Comparison Table */}
              {chapter.table && (
                <section className="table-block">
                  <p className="table-caption">{chapter.table.caption}</p>
                  <div className="table-scroll" tabIndex={0} aria-label="横向滚动表格">
                    <table className="data-table">
                      <thead>
                        <tr>
                          {chapter.table.headers.map((h, i) => (
                            <th key={i} scope="col">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {chapter.table.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Explanatory Recall Checks */}
              {chapter.recalls && (
                <section id="practice" className="practice-block">
                  <div className="practice-head">
                    <KubaiIcon name="circle-check" size={18} />
                    <h2>合书自测</h2>
                  </div>
                  <p className="practice-intro">
                    先不看正文，用自己的话回答下面三个问题，再点开参考解析。讲得清因果，才算真懂。
                  </p>

                  <div className="recall-list">
                    {chapter.recalls.map((rec, i) => {
                      const key = `${chapter.id}-${i}`;
                      const open = !!revealedRecalls[key];
                      return (
                        <div key={key} className="recall-card">
                          <p className="recall-q">
                            <span className="recall-num">Q{i + 1}</span>
                            {rec.q}
                          </p>
                          <p className="recall-hint">提示：{rec.hint}</p>
                          <button
                            type="button"
                            className="btn-secondary recall-toggle"
                            aria-expanded={open}
                            onClick={() => setRevealedRecalls((r) => ({ ...r, [key]: !r[key] }))}
                          >
                            {open ? '收起参考解析' : '查看参考解析'}
                          </button>
                          {open && <p className="recall-answer">{rec.answer}</p>}
                        </div>
                      );
                    })}
                  </div>

                  {/* Transfer Task */}
                  <div className="transfer-box">
                    <span className="mini-label">在自己项目里试一下</span>
                    <p>{chapter.transfer}</p>
                  </div>

                  {/* Practice completion & Spaced repetition */}
                  <div className="practice-action-bar">
                    <button
                      type="button"
                      className={progress ? 'btn-secondary' : 'btn-primary'}
                      onClick={() => onMarkPracticed(chapter.id)}
                    >
                      <Check size={15} />
                      <span>{progress ? '再记一次回忆（推进间隔）' : '完成回忆 · 标记本章已练习'}</span>
                    </button>
                    {nextReviewLabel && <span className="review-status-pill">{nextReviewLabel}</span>}
                  </div>
                </section>
              )}
            </div>
          )
        ) : (
          /* Phase-2 Preview Chapter View (with real live Source Drawer already working!) */
          <section className="preview-chapter-box">
            <div className="preview-banner">
              <KubaiIcon name="sprout" size={18} />
              <div>
                <strong>本章精读正文将在第二期补全，30 秒行动卡和源码原文已经可读</strong>
                <p>
                  现在就能在右侧（移动端点击下方「查看原文」）读到本章涉及的 {chapter.sources?.length || 0} 个 pstack 源文件，
                  也可以先看已经写完精读的第 01、04、08 章。
                </p>
              </div>
            </div>

            <h3>本章计划展开的内容</h3>
            <ol className="preview-outline-list">
              {(chapter.previewOutline || []).map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>

            <div className="preview-sample-links">
              <span className="mini-label">已完成的完整精读章节：</span>
              <div className="pill-row">
                <button type="button" className="btn-secondary" onClick={() => onSelectChapter('ch01-kitchen-ladder')}>
                  01 米其林后厨与信任阶梯
                </button>
                <button type="button" className="btn-secondary" onClick={() => onSelectChapter('ch04-poteto-mode')}>
                  04 单入口 /poteto-mode
                </button>
                <button type="button" className="btn-secondary" onClick={() => onSelectChapter('ch08-verification-infra')}>
                  08 验证即基础设施
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Chapter Local Note */}
        <section className="note-block">
          <label htmlFor={`note-${chapter.id}`} className="mini-label">
            本章笔记（自动存在当前浏览器，可在复习页导出 Markdown）
          </label>
          <textarea
            id={`note-${chapter.id}`}
            rows="3"
            value={note || ''}
            onChange={(e) => onChangeNote(chapter.id, e.target.value)}
            placeholder="记下你在自己项目里想试的一条规则、一个验证脚本想法，或对原文的疑问…"
          />
        </section>

        {/* Chapter Footer Nav */}
        <nav className="chapter-pager" aria-label="章节翻页">
          {prevCh ? (
            <button type="button" className="pager-btn" onClick={() => onSelectChapter(prevCh.id)}>
              <ArrowLeft size={15} />
              <span>
                <small>上一章 · {prevCh.num}</small>
                <strong>{prevCh.title}</strong>
              </span>
            </button>
          ) : (
            <button type="button" className="pager-btn" onClick={() => onNavigate('prologue')}>
              <ArrowLeft size={15} />
              <span>
                <small>返回</small>
                <strong>序章 · 5 分钟全景</strong>
              </span>
            </button>
          )}
          {nextCh && (
            <button type="button" className="pager-btn is-next" onClick={() => onSelectChapter(nextCh.id)}>
              <span>
                <small>下一章 · {nextCh.num}</small>
                <strong>{nextCh.title}</strong>
              </span>
              <ArrowRight size={15} />
            </button>
          )}
        </nav>
      </article>

      {/* Right-hand Pinned Multi-File Source Drawer */}
      <SourceDrawer
        chapter={chapter}
        forcedPath={forcedSourcePath}
        onClearForcedPath={onClearForcedPath}
      />
    </div>
  );
}
