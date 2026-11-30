import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, FileCode2, LockKeyhole, Unlock, X } from 'lucide-react';
import { getSourceFile, REVISION } from './pstackSource';

function findHighlightRange(lines, anchor) {
  if (!anchor) return [0, Math.min(28, lines.length - 1)];
  const needle = anchor.toLowerCase();
  const hit = lines.findIndex((l) => l.toLowerCase().includes(needle));
  if (hit === -1) return [0, Math.min(24, lines.length - 1)];
  const start = Math.max(0, hit - 1);
  let end = Math.min(lines.length - 1, hit + 18);
  for (let i = hit + 2; i < Math.min(lines.length, hit + 36); i++) {
    if (/^#{1,3}\s/.test(lines[i])) {
      end = i - 1;
      break;
    }
  }
  return [start, Math.max(start + 2, end)];
}

export default function SourceDrawer({ chapter, forcedPath, onClearForcedPath }) {
  const sources = useMemo(() => {
    const base = chapter.sources || [];
    if (forcedPath && !base.some((s) => s.path === forcedPath)) {
      const label = forcedPath.split('/').slice(-2).join('/');
      return [{ label, path: forcedPath, anchors: [] }, ...base];
    }
    return base;
  }, [chapter.id, forcedPath]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [following, setFollowing] = useState(() => !forcedPath);
  const [activeAnchor, setActiveAnchor] = useState('');
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1120px)').matches : false
  );
  const [modalOpen, setModalOpen] = useState(false);

  const codePaneRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (forcedPath) {
      const idx = sources.findIndex((s) => s.path === forcedPath);
      if (idx >= 0) {
        setActiveIdx(idx);
        setFollowing(false);
        if (compact) setModalOpen(true);
      }
    } else {
      setActiveIdx(0);
      setFollowing(true);
    }
  }, [chapter.id, forcedPath, sources, compact]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1120px)');
    const onChange = (e) => {
      setCompact(e.matches);
      if (!e.matches) setModalOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Scroll sync with chapter sections
  useEffect(() => {
    if (forcedPath || !following || !chapter.sections?.length) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const edge = Math.min(window.innerHeight * 0.34, 240);
      let currentSec = chapter.sections[0];
      for (const sec of chapter.sections) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= edge) {
          currentSec = sec;
        }
      }
      if (currentSec?.anchor) {
        setActiveAnchor(currentSec.anchor);
        // Switch tab automatically if another tab owns this anchor
        const matchingTab = sources.findIndex((s) =>
          (s.anchors || []).some((a) => a.toLowerCase() === currentSec.anchor.toLowerCase())
        );
        if (matchingTab >= 0) setActiveIdx(matchingTab);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [chapter.id, chapter.sections, following, forcedPath, sources]);

  const currentSource = sources[activeIdx] || sources[0];
  const doc = useMemo(
    () => (currentSource ? getSourceFile(currentSource.path) : null),
    [currentSource]
  );

  const [hlStart, hlEnd] = useMemo(() => {
    if (!doc) return [0, 0];
    return findHighlightRange(doc.lines, activeAnchor || currentSource?.anchors?.[0] || '');
  }, [doc, activeAnchor, currentSource]);

  // Smooth scroll inside code pane to highlighted line
  useEffect(() => {
    if (!following || !codePaneRef.current) return;
    const targetLine = codePaneRef.current.querySelector(`[data-line="${hlStart}"]`);
    if (targetLine) {
      const paneTop = codePaneRef.current.getBoundingClientRect().top;
      const lineTop = targetLine.getBoundingClientRect().top;
      const offset = lineTop - paneTop + codePaneRef.current.scrollTop - 36;
      codePaneRef.current.scrollTo({ top: Math.max(0, offset), behavior: 'auto' });
    }
  }, [hlStart, activeIdx, following]);

  // Native <dialog> modal handling + closedby="any" fallback per modern-web-guidance
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!modalOpen && dialog.open) {
      dialog.close();
    }
  }, [modalOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      dialog.returnValue = '';
      setModalOpen(false);
    };
    dialog.addEventListener('close', onClose);

    // Light-dismiss fallback when closedby="any" is unsupported (e.g. Safari)
    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e) => {
        pressedOutside = outside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }
    return () => {
      dialog.removeEventListener('close', onClose);
      cleanupFallback();
    };
  }, []);

  if (!doc) return null;

  const panelInner = (
    <div className="source-box">
      <div className="source-head">
        <div className="source-title-row">
          <FileCode2 size={15} aria-hidden="true" />
          <span className="source-badge">pstack 原文 · 只读</span>
        </div>
        <div className="source-actions">
          {!compact && (
            <button
              type="button"
              className={`source-follow-btn${following ? ' is-on' : ''}`}
              onClick={() => setFollowing((v) => !v)}
              title={following ? '暂停随正文滚动定位' : '恢复随正文滚动定位'}
            >
              {following ? <LockKeyhole size={13} /> : <Unlock size={13} />}
              <span>{following ? '跟随阅读' : '自由浏览'}</span>
            </button>
          )}
          {compact && (
            <button
              type="button"
              className="icon-close-btn"
              onClick={() => setModalOpen(false)}
              aria-label="关闭原文对话框"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {sources.length > 1 && (
        <div className="source-tabs" role="tablist" aria-label="本章关联的 pstack 源文件">
          {sources.map((s, idx) => (
            <button
              key={s.path}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`source-tab${idx === activeIdx ? ' is-active' : ''}`}
              onClick={() => {
                setActiveIdx(idx);
                setFollowing(false);
                if (onClearForcedPath && s.path !== forcedPath) onClearForcedPath();
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      <div className="source-path-bar">
        <code>{doc.path}</code>
        <span className="source-lines-meta">{doc.lines.length} 行</span>
      </div>

      <div className="source-code-scroll" ref={codePaneRef} tabIndex={0} aria-label="pstack 源码内容滚动区域">
        <ol className="source-code-list">
          {doc.lines.map((line, i) => {
            const highlighted = i >= hlStart && i <= hlEnd;
            return (
              <li
                key={i}
                data-line={i}
                className={highlighted ? 'is-hl' : ''}
              >
                <span className="line-no" aria-hidden="true">{i + 1}</span>
                <span className="line-txt">{line || ' '}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="source-foot">
        <span>高亮第 {hlStart + 1}–{hlEnd + 1} 行</span>
        <a href={doc.url} target="_blank" rel="noreferrer">
          快照 {REVISION.slice(0, 7)} <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  if (compact) {
    return (
      <>
        <div className="mobile-source-bar">
          <button
            type="button"
            className="btn-secondary source-open-trigger"
            onClick={() => setModalOpen(true)}
          >
            <FileCode2 size={15} aria-hidden="true" />
            <span>查看本章 {sources.length} 份 pstack 原文</span>
          </button>
        </div>
        <dialog
          ref={dialogRef}
          className="source-dialog"
          closedby="any"
          aria-label="pstack 原文查看器"
        >
          {panelInner}
        </dialog>
      </>
    );
  }

  return (
    <aside className="source-aside" aria-label="pstack 原文对照">
      {panelInner}
    </aside>
  );
}
