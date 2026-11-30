import React, { useEffect, useRef, useState } from 'react';
import { GLOSSARY } from './atlasData';

// Build matcher for longer terms first to avoid partial collisions
const SORTED_TERMS = [...GLOSSARY]
  .filter((g) => g.term.length >= 4)
  .sort((a, b) => b.term.length - a.term.length);

const TERM_MAP = new Map(SORTED_TERMS.map((g) => [g.term.toLowerCase(), g]));
const REGEX = new RegExp(
  `(${SORTED_TERMS.map((g) => g.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
  'gi'
);

function TermChip({ entry, label, onNavigate }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <span className="term-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`term-trigger${open ? ' is-open' : ''}`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
      </button>
      {open && (
        <span className="term-popover" role="note">
          <span className="term-pop-head">
            <strong>{entry.term}</strong>
            <span className="term-pop-zh">{entry.zh}</span>
          </span>
          <span className="term-pop-def">{entry.def}</span>
          {onNavigate && (
            <button
              type="button"
              className="term-pop-link"
              onClick={() => {
                setOpen(false);
                onNavigate('glossary', entry.term);
              }}
            >
              在术语词典中查看 →
            </button>
          )}
        </span>
      )}
    </span>
  );
}

export default function GlossaryText({ text, onNavigate, seenSet }) {
  if (!text) return null;
  const parts = text.split(REGEX);
  const localSeen = seenSet || new Set();

  return (
    <>
      {parts.map((part, idx) => {
        const key = part.toLowerCase();
        const entry = TERM_MAP.get(key);
        if (entry && !localSeen.has(key)) {
          localSeen.add(key);
          return <TermChip key={idx} entry={entry} label={part} onNavigate={onNavigate} />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
