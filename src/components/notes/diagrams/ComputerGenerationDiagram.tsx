'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface GenItem {
  id: number;
  pill: string;
  title: string;
  period: string;
  tech: string;
  machineName: string;
  imageLocal: string;
  imageFallback: string;
  credit: string;
  looksLike: string;
  whatChanged: string;
  features: string;
  examples: string[];
  accent: string;
}

const GEN_ITEMS: GenItem[] = [
  {
    id: 1,
    pill: '1st Gen (Vacuum Tubes)',
    title: 'First-Generation Computers',
    period: '1940\u20131956',
    tech: 'Vacuum Tubes',
    machineName: 'ENIAC',
    imageLocal: '/images/generations/gen1-eniac.jpg',
    imageFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Eniac_(cropped).jpg?width=900',
    credit: 'U.S. Army / Wikimedia Commons',
    looksLike: 'Huge room-sized cabinets filled with cables, switches, and glass vacuum tubes.',
    whatChanged: 'Introduced electronic vacuum tubes to calculate faster than manual methods.',
    features: 'Very large, generated much heat, used lots of electricity, expensive, slower, and less reliable.',
    examples: ['ENIAC', 'Vacuum tubes'],
    accent: '#f87171',
  },
  {
    id: 2,
    pill: '2nd Gen (Transistors)',
    title: 'Second-Generation Computers',
    period: '1956\u20131963',
    tech: 'Transistors',
    machineName: 'IBM 1401',
    imageLocal: '/images/generations/gen2-ibm1401.jpg',
    imageFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/IBM_1401_in_Computer_History_Museum_(1).jpg?width=900',
    credit: 'Computer History Museum / Wikimedia Commons',
    looksLike: 'Large cabinets smaller than 1st-gen rooms, paired with tape and card units.',
    whatChanged: 'Replaced vacuum tubes with smaller, solid-state transistors.',
    features: 'Smaller, more reliable, generated less heat, used less electricity, and faster than first generation.',
    examples: ['IBM 1401', 'Transistors'],
    accent: '#fbbf24',
  },
  {
    id: 3,
    pill: '3rd Gen (Integrated Circuits)',
    title: 'Third-Generation Computers',
    period: '1965\u20131971',
    tech: 'Integrated Circuits (ICs)',
    machineName: 'IBM System/360',
    imageLocal: '/images/generations/gen3-ibm360.jpg',
    imageFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/IBM_system_360.JPG?width=900',
    credit: 'Wikimedia Commons',
    looksLike: 'Compact cabinets with control consoles, screens, and keyboards.',
    whatChanged: 'Placed multiple transistors onto a single Integrated Circuit (IC) chip.',
    features: 'Smaller, faster, more reliable, required less maintenance, and less expensive to operate.',
    examples: ['IBM System/360', 'Integrated Circuits (ICs)'],
    accent: '#34d399',
  },
  {
    id: 4,
    pill: '4th Gen (Microprocessors)',
    title: 'Fourth-Generation Computers',
    period: '1971\u20131980',
    tech: 'Microprocessors & VLSI',
    machineName: 'IBM PC 5150',
    imageLocal: '/images/generations/gen4-ibmpc5150.jpg',
    imageFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/IBM_PC_5150.jpg?width=900',
    credit: 'Wikimedia Commons',
    looksLike: 'Desk-sized system unit, monitor, keyboard, and mouse.',
    whatChanged: 'Put the processor on a chip using microprocessors and VLSI technology.',
    features: 'Smaller, faster, more reliable, less expensive, and led to personal computers.',
    examples: ['IBM PC', 'Microprocessors & VLSI'],
    accent: '#38bdf8',
  },
  {
    id: 5,
    pill: '5th Gen (AI)',
    title: 'Fifth-Generation Computers',
    period: '1982\u2013Date',
    tech: 'Artificial Intelligence & Advanced Chips',
    machineName: 'ASIMO & AI Systems',
    imageLocal: '/images/generations/gen5-asimo.jpg',
    imageFallback: 'https://commons.wikimedia.org/wiki/Special:FilePath/Asimo_at_Honda_Collection_Hall.jpg?width=900',
    credit: 'Honda / Wikimedia Commons',
    looksLike: 'Voice assistants, robots, smart devices, and modern systems.',
    whatChanged: 'Applies Artificial Intelligence, natural language processing, and advanced chips.',
    features: 'Supports AI and natural language processing, handles complex tasks, faster and more powerful.',
    examples: ['Voice assistants', 'Robots', 'Artificial Intelligence'],
    accent: '#a78bfa',
  },
];

export function ComputerGenerationDiagram({ note }: { note?: { topic?: string; week?: number } }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [popupItem, setPopupItem] = useState<GenItem | null>(null);
  const current = GEN_ITEMS[selectedIdx];

        const stepPopup = (delta: number) => {
    setPopupItem((prev) => {
      if (!prev) return null;
      const idx = GEN_ITEMS.findIndex((x) => x.id === prev.id);
      const safeIdx = idx >= 0 ? idx : 0;
      const nextIdx = (safeIdx + delta + GEN_ITEMS.length) % GEN_ITEMS.length;
      setSelectedIdx(nextIdx);
      return GEN_ITEMS[nextIdx];
    });
  };

  useEffect(() => {
    if (!popupItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopupItem(null);
      else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPopup(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepPopup(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [popupItem]);

  const onImgError = (e: React.SyntheticEvent<HTMLImageElement>, fallback: string) => {
    const img = e.currentTarget;
    if (img.dataset.fb === '1') return;
    img.dataset.fb = '1';
    img.src = fallback;
  };

  return (
    <div
      style={{
        marginTop: '1rem',
        marginBottom: '1rem',
        padding: '1rem',
        borderRadius: '14px',
        background: 'rgba(15, 23, 42, 0.78)',
        border: '1px solid rgba(148, 163, 184, 0.24)',
      }}
    >
      <div
        style={{
          fontSize: '0.75rem',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: '#7dd3fc',
          marginBottom: '0.65rem',
        }}
      >
        Visual Diagram {'\u00b7'} {note?.topic ?? 'Classification by Generation'}
      </div>

      {/* Selector Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.9rem' }}>
        {GEN_ITEMS.map((item, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              style={{
                padding: '0.4rem 0.75rem',
                borderRadius: '999px',
                border: active ? `1.5px solid ${item.accent}` : '1px solid rgba(148, 163, 184, 0.3)',
                background: active ? 'rgba(56, 189, 248, 0.2)' : 'rgba(30, 41, 59, 0.75)',
                color: '#f8fafc',
                fontSize: '0.8rem',
                fontWeight: active ? 800 : 600,
                cursor: 'pointer',
              }}
            >
              {item.pill}
            </button>
          );
        })}
      </div>

      {/* Compact Row of Thumbnails with Bright Example Labels */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '0.6rem',
          marginBottom: '0.95rem',
        }}
      >
        {GEN_ITEMS.map((item, idx) => {
          const active = idx === selectedIdx;
          return (
            <div
              key={item.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '0.45rem',
                borderRadius: '10px',
                border: active ? `2px solid ${item.accent}` : '1px solid rgba(148, 163, 184, 0.25)',
                background: active ? 'rgba(30, 41, 59, 0.96)' : 'rgba(11, 19, 36, 0.88)',
              }}
            >
              <img
                src={item.imageLocal}
                alt={item.machineName}
                title="Click to open larger uncropped view"
                onClick={() => {
                  setSelectedIdx(idx);
                  setPopupItem(item);
                }}
                onError={(e) => onImgError(e, item.imageFallback)}
                style={{
                  width: '100%',
                  height: '92px',
                  objectFit: 'contain',
                  background: '#060c18',
                  borderRadius: '7px',
                  display: 'block',
                  marginBottom: '0.4rem',
                  cursor: 'zoom-in',
                }}
              />
              <button
                type="button"
                onClick={() => setSelectedIdx(idx)}
                style={{
                  textAlign: 'left',
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#ffffff' }}>
                  Gen {item.id} ({item.period})
                </div>
                <div
                  style={{
                    marginTop: '0.18rem',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    color: item.accent,
                    lineHeight: 1.25,
                  }}
                >
                  Ex: {item.examples[0]}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Spotlight Card */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1rem',
          padding: '1rem',
          borderRadius: '12px',
          background: 'rgba(11, 19, 36, 0.92)',
          borderLeft: `4px solid ${current.accent}`,
        }}
      >
        <div>
          <img
            src={current.imageLocal}
            alt={current.machineName}
            title="Click to open larger uncropped view"
            onClick={() => setPopupItem(current)}
            onError={(e) => onImgError(e, current.imageFallback)}
            style={{
              width: '100%',
              height: '205px',
              objectFit: 'contain',
              background: '#060c18',
              borderRadius: '10px',
              display: 'block',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              cursor: 'zoom-in',
            }}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
              marginTop: '0.45rem',
            }}
          >
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#e2e8f0' }}>
              {current.machineName} \u00b7 {current.period}
            </span>
            <button
              type="button"
              onClick={() => setPopupItem(current)}
              style={{
                padding: '0.28rem 0.65rem',
                borderRadius: '6px',
                border: '1px solid rgba(125, 211, 252, 0.5)',
                background: 'rgba(56, 189, 248, 0.18)',
                color: '#f0f9ff',
                fontSize: '0.76rem',
                fontWeight: 700,
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              Larger View
            </button>
          </div>
        </div>

        <div style={{ fontSize: '0.92rem', lineHeight: 1.55, color: '#e2e8f0' }}>
          <div style={{ fontSize: '1.08rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.2rem' }}>
            {current.title}
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: current.accent, marginBottom: '0.55rem' }}>
            Key Technology: {current.tech} ({current.period})
          </div>

          <p style={{ margin: '0 0 0.45rem', color: '#e2e8f0' }}>
            <strong style={{ color: '#ffffff' }}>What it looked like:</strong> {current.looksLike}
          </p>
          <p style={{ margin: '0 0 0.45rem', color: '#e2e8f0' }}>
            <strong style={{ color: '#ffffff' }}>Key breakthrough:</strong> {current.whatChanged}
          </p>
          <p style={{ margin: '0 0 0.65rem', color: '#e2e8f0' }}>
            <strong style={{ color: '#ffffff' }}>Main features:</strong> {current.features}
          </p>

          {/* High-Visibility Examples Box */}
          <div
            style={{
              padding: '0.55rem 0.7rem',
              borderRadius: '9px',
              background: 'rgba(15, 23, 42, 0.95)',
              border: `1px solid ${current.accent}`,
            }}
          >
            <div
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: current.accent,
                marginBottom: '0.35rem',
              }}
            >
              Key Examples to Know
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {current.examples.map((ex) => (
                <span
                  key={ex}
                  style={{
                    padding: '0.24rem 0.6rem',
                    borderRadius: '6px',
                    background: 'rgba(30, 41, 59, 0.95)',
                    border: '1px solid rgba(248, 250, 252, 0.25)',
                    color: '#ffffff',
                    fontSize: '0.86rem',
                    fontWeight: 800,
                  }}
                >
                  {ex}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Centered Viewport-Fitted Image Popup Modal with Prev / Next Beside Image */}
      {popupItem && typeof document !== 'undefined' && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={popupItem.machineName}
          onClick={() => setPopupItem(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 2147483647,
            background: 'rgba(2, 6, 23, 0.84)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            boxSizing: 'border-box',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '900px',
              maxHeight: '86vh',
              margin: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
              overflow: 'hidden',
              borderRadius: '14px',
              background: '#0f172a',
              border: `1.5px solid ${popupItem.accent}`,
              padding: '0.9rem 1rem',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.82)',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                flexShrink: 0,
              }}
            >
              <div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff' }}>
                  {popupItem.title} {'\u2014'} {popupItem.machineName}
                </div>
                <div style={{ fontSize: '0.8rem', color: popupItem.accent, fontWeight: 700 }}>
                  {popupItem.machineName} ({selectedIdx + 1} / {GEN_ITEMS.length})
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPopupItem(null)}
                style={{
                  padding: '0.34rem 0.72rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(148, 163, 184, 0.45)',
                  background: '#334155',
                  color: '#ffffff',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                Close (Esc)
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.35rem',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: popupItem.accent }}>
                Examples:
              </span>
              {popupItem.examples.map((ex) => (
                <span
                  key={ex}
                  style={{
                    padding: '0.18rem 0.52rem',
                    borderRadius: '6px',
                    background: '#1e293b',
                    border: `1px solid ${popupItem.accent}`,
                    color: '#ffffff',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                  }}
                >
                  {ex}
                </span>
              ))}
            </div>

            {/* Image Row with Prev & Next Buttons Beside Image */}
            <div
              style={{
                flex: 1,
                minHeight: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.6rem',
                background: '#050a14',
                borderRadius: '10px',
                padding: '0.45rem 0.6rem',
                border: '1px solid rgba(148, 163, 184, 0.25)',
              }}
            >
              <button
                type="button"
                onClick={() => stepPopup(-1)}
                aria-label="Previous image"
                style={{
                  padding: '0.55rem 0.85rem',
                  borderRadius: '10px',
                  border: `1px solid ${popupItem.accent}`,
                  background: 'rgba(30, 41, 59, 0.95)',
                  color: '#ffffff',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                {'\u2190'} Prev
              </button>

              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  minHeight: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={popupItem.imageLocal}
                  alt={popupItem.machineName}
                  onError={(e) => onImgError(e, popupItem.imageFallback)}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '48vh',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                    display: 'block',
                    borderRadius: '6px',
                  }}
                />
              </div>

              <button
                type="button"
                onClick={() => stepPopup(1)}
                aria-label="Next image"
                style={{
                  padding: '0.55rem 0.85rem',
                  borderRadius: '10px',
                  border: `1px solid ${popupItem.accent}`,
                  background: 'rgba(30, 41, 59, 0.95)',
                  color: '#ffffff',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                Next {'\u2192'}
              </button>
            </div>

            <div style={{ flexShrink: 0 }}>
              <p style={{ margin: 0, fontSize: '0.86rem', color: '#f1f5f9', lineHeight: 1.4 }}>
                {popupItem.looksLike}
              </p>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                Source: {popupItem.credit}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
export const ComputerGenerationsDiagram = ComputerGenerationDiagram;
export default ComputerGenerationDiagram;
