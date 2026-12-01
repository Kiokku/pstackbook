import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, PanelLeftClose, PanelLeftOpen, Search, SlidersHorizontal, X } from 'lucide-react';
import { KubaiIcon, PART_ICONS } from './Icons';
import Prologue from './Prologue';
import ChapterView from './ChapterView';
import { AtlasModal, AtlasPanel, GlossaryView, ReviewVaultView, SourcesView } from './Views';
import { CHAPTERS, PARTS, getChapterById } from './chapters';
import './styles.css';

const STORAGE_KEY = 'pstack-kitchen-book-v1';
const INTERVALS = [1, 3, 7, 14];

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function parseHash() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '');
  if (!raw || raw === 'prologue') return { view: 'prologue', id: null };
  if (['atlas', 'glossary', 'review', 'sources'].includes(raw)) return { view: raw, id: null };
  const ch = CHAPTERS.find((c) => c.id === raw);
  if (ch) return { view: 'chapter', id: ch.id };
  return { view: 'prologue', id: null };
}

function App() {
  const [saved, setSaved] = useState(loadSaved);
  const [route, setRoute] = useState(parseHash);
  const [forcedSourcePath, setForcedSourcePath] = useState('');
  const [glossaryFilter, setGlossaryFilter] = useState('');
  const [atlasOpen, setAtlasOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(() => saved.sidebarOpen !== false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [stillMode, setStillMode] = useState(() => !!saved.stillMode);
  const [readMode, setReadMode] = useState(() => saved.readMode || 'deep');
  const [navSearch, setNavSearch] = useState('');
  const mobileDialogRef = useRef(null);

  const persist = useCallback((patch) => {
    setSaved((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // storage unavailable
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for 5-dimension Atlas
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setAtlasOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Sync mobile nav native <dialog>
  useEffect(() => {
    const d = mobileDialogRef.current;
    if (!d) return;
    if (mobileNavOpen && !d.open) d.showModal();
    else if (!mobileNavOpen && d.open) d.close();
  }, [mobileNavOpen]);

  useEffect(() => {
    const d = mobileDialogRef.current;
    if (!d) return;
    const onClose = () => {
      d.returnValue = '';
      setMobileNavOpen(false);
    };
    d.addEventListener('close', onClose);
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
      d.removeEventListener('close', onClose);
      cleanupFallback();
    };
  }, []);

  const navigate = useCallback((view, arg) => {
    setMobileNavOpen(false);
    if (view === 'chapter') {
      setForcedSourcePath('');
      window.location.hash = `#/${arg}`;
      setRoute({ view: 'chapter', id: arg });
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    if (view === 'glossary' && typeof arg === 'string') {
      setGlossaryFilter(arg);
    } else if (view === 'glossary') {
      setGlossaryFilter('');
    }
    window.location.hash = `#/${view}`;
    setRoute({ view, id: null });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const jumpToChapter = useCallback((chapterId, sourcePath = '') => {
    setMobileNavOpen(false);
    if (chapterId === 'prologue') {
      navigate('prologue');
      return;
    }
    setForcedSourcePath(sourcePath || '');
    window.location.hash = `#/${chapterId}`;
    setRoute({ view: 'chapter', id: chapterId });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [navigate]);

  const toggleSidebar = () => {
    setSidebarOpen((v) => {
      persist({ sidebarOpen: !v });
      return !v;
    });
  };

  const toggleStill = () => {
    setStillMode((v) => {
      persist({ stillMode: !v });
      return !v;
    });
  };

  const changeReadMode = (m) => {
    setReadMode(m);
    persist({ readMode: m });
  };

  const changeNote = (chapterId, val) => {
    const notes = { ...(saved.notes || {}), [chapterId]: val };
    persist({ notes });
  };

  const markPracticed = (chapterId) => {
    const prev = saved.progress?.[chapterId];
    const nextStage = prev ? Math.min((prev.stage || 0) + 1, INTERVALS.length - 1) : 0;
    const days = INTERVALS[nextStage];
    const progress = {
      ...(saved.progress || {}),
      [chapterId]: {
        stage: nextStage,
        lastAt: Date.now(),
        nextReviewAt: Date.now() + days * 86400000,
      },
    };
    persist({ progress });
  };

  const exportNotes = () => {
    const lines = ['# 《后厨之艺 · pstack 交互式读本》学习笔记', ''];
    for (const ch of CHAPTERS) {
      const txt = (saved.notes?.[ch.id] || '').trim();
      if (txt) {
        lines.push(`## 第 ${ch.num} 章 · ${ch.title} (${ch.skillsTag})`, '', txt, '');
      }
    }
    if (lines.length === 2) lines.push('（暂无已保存笔记）');
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pstack-kitchen-notes.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const completedIds = useMemo(() => Object.keys(saved.progress || {}), [saved.progress]);

  const filteredChapters = useMemo(() => {
    const q = navSearch.trim().toLowerCase();
    if (!q) return null;
    return CHAPTERS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.en.toLowerCase().includes(q) ||
        c.skillsTag.toLowerCase().includes(q) ||
        c.num.includes(q)
    );
  }, [navSearch]);

  const currentChapter = route.view === 'chapter' ? getChapterById(route.id) : null;

  const breadcrumb = useMemo(() => {
    if (route.view === 'prologue') return '序章 · 5 分钟全景与路线';
    if (route.view === 'atlas') return '速查图谱';
    if (route.view === 'glossary') return '术语与比喻词典';
    if (route.view === 'review') return '复习、笔记与提示词库';
    if (route.view === 'sources') return '来源与许可';
    if (currentChapter) {
      const part = PARTS.find((p) => p.id === currentChapter.partId);
      return `${part?.title || ''} / ${currentChapter.num} ${currentChapter.skillsTag}`;
    }
    return '';
  }, [route, currentChapter]);

  const navContent = (
    <div className="sidebar-inner">
      <div className="brand-box">
        <button type="button" className="brand-btn" onClick={() => navigate('prologue')}>
          <span className="brand-mark">
            <KubaiIcon name="sweet-potato" size={20} />
          </span>
          <span className="brand-titles">
            <strong className="brand-zh">后厨之艺</strong>
            <span className="brand-sub">PSTACK HANDBOOK</span>
          </span>
        </button>
        {mobileNavOpen && (
          <button type="button" className="icon-close-btn" onClick={() => setMobileNavOpen(false)} aria-label="关闭目录">
            <X size={18} />
          </button>
        )}
      </div>

      <div className="sidebar-search">
        <Search size={14} aria-hidden="true" />
        <input
          type="search"
          value={navSearch}
          onChange={(e) => setNavSearch(e.target.value)}
          placeholder="筛选章节或 /skill…"
          aria-label="筛选目录章节"
        />
      </div>

      <nav className="sidebar-nav" aria-label="全书目录">
        <button
          type="button"
          className={`nav-prologue-btn${route.view === 'prologue' ? ' is-active' : ''}`}
          onClick={() => navigate('prologue')}
        >
          <KubaiIcon name="cooking-pot" size={16} />
          <span>序 · 5 分钟看懂 pstack</span>
        </button>

        {filteredChapters ? (
          <div className="nav-part">
            <div className="nav-part-label">匹配章节 ({filteredChapters.length})</div>
            {filteredChapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className={`nav-ch-btn${route.view === 'chapter' && route.id === ch.id ? ' is-active' : ''}`}
                onClick={() => jumpToChapter(ch.id)}
              >
                <span className="nav-ch-num">{ch.num}</span>
                <span className="nav-ch-text">
                  <span className="nav-ch-title">{ch.title}</span>
                  <code className="nav-ch-skill">{ch.skillsTag}</code>
                </span>
              </button>
            ))}
            {filteredChapters.length === 0 && (
              <button type="button" className="nav-atlas-hint" onClick={() => setAtlasOpen(true)}>
                在 59 Skill 全局图谱中搜索 “{navSearch}” →
              </button>
            )}
          </div>
        ) : (
          PARTS.map((part) => (
            <div key={part.id} className="nav-part">
              <div className="nav-part-label">
                <span className="nav-part-roman">{part.num}</span>
                <KubaiIcon name={PART_ICONS[part.id]} size={13} />
                <span>{part.title}</span>
              </div>
              {CHAPTERS.filter((c) => c.partId === part.id).map((ch) => {
                const isActive = route.view === 'chapter' && route.id === ch.id;
                const isDone = completedIds.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    className={`nav-ch-btn${isActive ? ' is-active' : ''}${ch.status === 'full' ? ' is-full' : ''}`}
                    onClick={() => jumpToChapter(ch.id)}
                  >
                    <span className="nav-ch-num">{ch.num}</span>
                    <span className="nav-ch-text">
                      <span className="nav-ch-title">
                        {ch.title}
                        {isDone && <span className="nav-done-dot" title="已练习" />}
                      </span>
                      <code className="nav-ch-skill">{ch.skillsTag}</code>
                    </span>
                  </button>
                );
              })}
            </div>
          ))
        )}
      </nav>

      <div className="sidebar-foot">
        <div className="foot-progress-row">
          <span>练习进度</span>
          <strong>{completedIds.length} / {CHAPTERS.length}</strong>
        </div>
        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${(completedIds.length / CHAPTERS.length) * 100}%` }} />
        </div>
        <button type="button" className="foot-review-link" onClick={() => navigate('review')}>
          复习与提示词库 ↗
        </button>
      </div>
    </div>
  );

  return (
    <div className={`app-shell${sidebarOpen ? '' : ' is-collapsed'}${stillMode ? ' is-still' : ''}`}>
      <a href="#main-content" className="skip-link">跳到正文</a>

      {/* Desktop Fixed Sidebar */}
      <aside className="desktop-sidebar" aria-label="侧边目录">
        {navContent}
      </aside>

      {/* Mobile Nav Dialog (native modal with closedby="any" + fallback) */}
      <dialog ref={mobileDialogRef} className="mobile-nav-dialog" closedby="any" aria-label="全书目录">
        {mobileNavOpen && navContent}
      </dialog>

      {/* Main Column */}
      <div className="main-col">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="topbar-icon-btn desktop-only"
              onClick={toggleSidebar}
              aria-label={sidebarOpen ? '收起目录' : '展开目录'}
              title={sidebarOpen ? '收起目录' : '展开目录'}
            >
              {sidebarOpen ? <PanelLeftClose size={17} /> : <PanelLeftOpen size={17} />}
            </button>
            <button
              type="button"
              className="topbar-icon-btn mobile-only"
              onClick={() => setMobileNavOpen(true)}
              aria-label="打开目录"
            >
              <Menu size={18} />
            </button>
            <span className="topbar-crumb">{breadcrumb}</span>
          </div>

          <div className="topbar-right">
            <button
              type="button"
              className="atlas-trigger-btn"
              onClick={() => setAtlasOpen(true)}
              title="打开速查图谱 (Cmd+K)"
            >
              <KubaiIcon name="compass" size={15} />
              <span className="atlas-btn-label">速查图谱</span>
              <kbd>⌘K</kbd>
            </button>
            <button
              type="button"
              className={`topbar-link${route.view === 'glossary' ? ' is-active' : ''}`}
              onClick={() => navigate('glossary')}
            >
              词典
            </button>
            <button
              type="button"
              className={`topbar-link${route.view === 'review' ? ' is-active' : ''}`}
              onClick={() => navigate('review')}
            >
              复习
            </button>
            <button
              type="button"
              className={`topbar-link desktop-only${route.view === 'sources' ? ' is-active' : ''}`}
              onClick={() => navigate('sources')}
            >
              来源
            </button>
            <button
              type="button"
              className={`topbar-still-btn${stillMode ? ' is-on' : ''}`}
              onClick={toggleStill}
              aria-pressed={stillMode}
              title="切换静阅模式（关闭界面过渡动效）"
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              <span>{stillMode ? '静阅' : '动态'}</span>
            </button>
          </div>
        </header>

        <main id="main-content" className="main-content">
          {route.view === 'prologue' && (
            <Prologue
              onSelectChapter={(id) => jumpToChapter(id)}
              onOpenAtlas={() => setAtlasOpen(true)}
              onNavigate={navigate}
              completedIds={completedIds}
            />
          )}

          {route.view === 'chapter' && currentChapter && (
            <ChapterView
              key={currentChapter.id}
              chapter={currentChapter}
              forcedSourcePath={forcedSourcePath}
              onClearForcedPath={() => setForcedSourcePath('')}
              onSelectChapter={(id) => jumpToChapter(id)}
              onNavigate={navigate}
              readMode={readMode}
              onToggleReadMode={changeReadMode}
              note={saved.notes?.[currentChapter.id] || ''}
              onChangeNote={changeNote}
              progress={saved.progress?.[currentChapter.id]}
              onMarkPracticed={markPracticed}
            />
          )}

          {route.view === 'atlas' && (
            <div className="subview-page">
              <AtlasPanel onJumpChapter={jumpToChapter} />
            </div>
          )}

          {route.view === 'glossary' && (
            <GlossaryView initialFilter={glossaryFilter} onJumpChapter={jumpToChapter} />
          )}

          {route.view === 'review' && (
            <ReviewVaultView
              state={saved}
              onJumpChapter={jumpToChapter}
              onReviewMark={markPracticed}
              onExportNotes={exportNotes}
            />
          )}

          {route.view === 'sources' && <SourcesView />}
        </main>
      </div>

      {/* Cmd+K 5-Dimension Atlas Modal */}
      <AtlasModal
        open={atlasOpen}
        onClose={() => setAtlasOpen(false)}
        onJumpChapter={jumpToChapter}
      />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
