'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { DIAGRAM_IMAGES } from '@/data/diagramImageManifest';

export interface Y6PhotoItem {
  id: string;
  name: string;
  group: string;
  targets: string[];
  accent: string;
  imageLocal: string;
  imageFallback: string;
  caption: string;
}

export interface Y6ConceptItem {
  id: string;
  label: string;
  role: string;
  definition: string;
  explanation: string[];
  examples?: string;
  accent?: string;
}

const IMG_MAP = DIAGRAM_IMAGES as Record<string, { local: string; fallback: string }>;
export const getY6DiagImg = (key: string) => IMG_MAP[key] ?? { local: '', fallback: '' };

export function Y6RealPhotoGallery({ title, items, activeTarget }: { title: string; items: Y6PhotoItem[]; activeTarget: string }) {
  const [popup, setPopup] = useState<Y6PhotoItem | null>(null);
  useEffect(() => { setPopup(null); }, [activeTarget]);

  const step = (d: number) =>
    setPopup((p) => (!p ? null : items[(Math.max(0, items.findIndex((x) => x.id === p.id)) + d + items.length) % items.length]));

  useEffect(() => {
    if (!popup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopup(null);
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [popup]);

  const onErr = (e: React.SyntheticEvent<HTMLImageElement>, fb: string) => {
    const i = e.currentTarget;
    if (i.dataset.fb !== '1' && fb) { i.dataset.fb = '1'; i.src = fb; }
  };

  return (
    <div style={{ marginBottom: '0.85rem', padding: '0.75rem', borderRadius: '12px', background: 'rgba(11,19,36,0.88)', border: '1px solid rgba(148,163,184,0.22)' }}>
      <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7dd3fc', marginBottom: '0.55rem' }}>
        {title} &middot; Click Any Photo to Enlarge
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '0.55rem' }}>
        {items.map((it) => {
          const lit = it.targets.includes(activeTarget);
          return (
            <div key={it.id} role="button" tabIndex={0} onClick={() => setPopup(it)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPopup(it); } }} style={{ padding: '0.45rem', borderRadius: '10px', border: lit ? '1.8px solid ' + it.accent : '1px solid rgba(148,163,184,0.2)', background: lit ? 'rgba(30,41,59,0.92)' : 'rgba(15,23,42,0.5)', opacity: lit ? 1 : 0.45, cursor: 'zoom-in' }}>
              <img src={it.imageLocal} alt={it.name} onError={(e) => onErr(e, it.imageFallback)} style={{ width: '100%', height: '82px', objectFit: 'contain', background: '#050a14', borderRadius: '7px', display: 'block', marginBottom: '0.35rem' }} />
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: it.accent }}>{it.group}</div>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#f8fafc', lineHeight: 1.25 }}>{it.name}</div>
            </div>
          );
        })}
      </div>
      {popup && typeof document !== 'undefined' && createPortal(
        <div role="dialog" aria-modal="true" onClick={() => setPopup(null)} style={{ position: 'fixed', inset: 0, zIndex: 2147483647, background: 'rgba(2,6,23,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '760px', borderRadius: '14px', background: '#0f172a', border: '1.5px solid ' + popup.accent, padding: '0.9rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <div><div style={{ fontSize: '1.02rem', fontWeight: 800, color: '#fff' }}>{popup.name}</div><div style={{ fontSize: '0.78rem', fontWeight: 700, color: popup.accent }}>{popup.group}</div></div>
              <button type="button" onClick={() => setPopup(null)} style={{ padding: '0.32rem 0.7rem', borderRadius: '8px', border: '1px solid rgba(148,163,184,0.45)', background: '#334155', color: '#fff', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>Close (Esc)</button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', background: '#050a14', borderRadius: '10px', padding: '0.5rem' }}>
              <button type="button" onClick={() => step(-1)} style={{ padding: '0.5rem 0.8rem', borderRadius: '8px', border: '1px solid ' + popup.accent, background: '#1e293b', color: '#fff', fontWeight: 800, cursor: 'pointer' }}>Prev</button>
              <img src={popup.imageLocal} alt={popup.name} onError={(e) => onErr(e, popup.imageFallback)} style={{ maxWidth: '100%', maxHeight: '48vh', objectFit: 'contain', borderRadius: '6px' }} />
              <button type="button" onClick={() => step(1)} style={{ padding: '0.5rem 0.8rem', borderRadius: '8px', border: '1px solid ' + popup.accent, background: '#1e293b', color: '#fff', fontWeight: 800, cursor: 'pointer' }}>Next</button>
            </div>
            <p style={{ margin: '0.6rem 0 0', fontSize: '0.86rem', color: '#e2e8f0' }}>{popup.caption}</p>
          </div>
        </div>, document.body
      )}
    </div>
  );
}

export function Y6ConceptCard({ item }: { item: Y6ConceptItem }) {
  return (
    <div style={{ padding: '1rem 1.1rem', borderRadius: '12px', background: 'rgba(11,19,36,0.9)', borderLeft: '4px solid ' + (item.accent ?? '#38bdf8'), fontSize: '0.92rem', lineHeight: 1.6, color: '#e2e8f0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.55rem', flexWrap: 'wrap' }}>
        <strong style={{ fontSize: '1.05rem', color: '#fff' }}>{item.label}</strong>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '0.15rem 0.55rem', borderRadius: '999px', background: 'rgba(56,189,248,0.16)', color: '#bae6fd' }}>{item.role}</span>
      </div>
      <p style={{ margin: '0 0 0.65rem', color: '#f8fafc', fontWeight: 500 }}>{item.definition}</p>
      {item.explanation.map((p, idx) => (<p key={idx} style={{ margin: idx === item.explanation.length - 1 && !item.examples ? 0 : '0 0 0.55rem', color: '#cbd5e1' }}>{p}</p>))}
      {item.examples && (<div style={{ marginTop: '0.6rem', paddingTop: '0.55rem', borderTop: '1px solid rgba(148,163,184,0.18)', color: '#bae6fd', fontSize: '0.88rem' }}><strong style={{ color: '#7dd3fc' }}>Examples:</strong> {item.examples}</div>)}
    </div>
  );
}

export function Y6PillSelector({ items, selectedId, onSelect }: { items: Y6ConceptItem[]; selectedId: string; onSelect: (id: string) => void }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.85rem' }}>
      {items.map((it) => {
        const active = it.id === selectedId;
        return (
          <button key={it.id} type="button" onClick={() => onSelect(it.id)} style={{ padding: '0.38rem 0.72rem', borderRadius: '999px', border: active ? '1.5px solid ' + (it.accent ?? '#38bdf8') : '1px solid rgba(148,163,184,0.3)', background: active ? 'rgba(56,189,248,0.22)' : 'rgba(30,41,59,0.72)', color: '#f8fafc', fontSize: '0.8rem', fontWeight: active ? 800 : 600, cursor: 'pointer' }}>{it.label}</button>
        );
      })}
    </div>
  );
}
