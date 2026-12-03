'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { WeeklyLessonNote } from '@/types/tia';
import { DIAGRAM_IMAGES } from '@/data/diagramImageManifest';

export interface Y4PhotoItem {
  id: string;
  name: string;
  group: string;
  targets: string[];
  accent: string;
  imageLocal: string;
  imageFallback: string;
  caption: string;
}

interface Y4ConceptItem {
  id: string;
  label: string;
  role: string;
  definition: string;
  explanation: string[];
  examples?: string;
  accent?: string;
}

function RealPhotoGallery({
  title,
  items,
  activeTarget,
}: {
  title: string;
  items: Y4PhotoItem[];
  activeTarget: string;
}) {
  const [popupItem, setPopupItem] = useState<Y4PhotoItem | null>(null);

  useEffect(() => {
    setPopupItem(null);
  }, [activeTarget]);

  const stepPopup = (delta: number) => {
    setPopupItem((prev) => {
      if (!prev) return null;
      const idx = items.findIndex((x) => x.id === prev.id);
      const safeIdx = idx >= 0 ? idx : 0;
      return items[(safeIdx + delta + items.length) % items.length];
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
        marginBottom: '0.85rem',
        padding: '0.75rem',
        borderRadius: '12px',
        background: 'rgba(11, 19, 36, 0.88)',
        border: '1px solid rgba(148, 163, 184, 0.22)',
      }}
    >
      <div
        style={{
          fontSize: '0.72rem',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: '#7dd3fc',
          marginBottom: '0.55rem',
        }}
      >
        {title} &middot; Click Any Photo to Enlarge
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(128px, 1fr))',
          gap: '0.55rem',
        }}
      >
        {items.map((item) => {
          const lit = item.targets.includes(activeTarget);
          return (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => setPopupItem(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPopupItem(item);
                }
              }}
              style={{
                padding: '0.45rem',
                borderRadius: '10px',
                border: lit ? '1.8px solid ' + item.accent : '1px solid rgba(148, 163, 184, 0.2)',
                background: lit ? 'rgba(30, 41, 59, 0.92)' : 'rgba(15, 23, 42, 0.5)',
                opacity: lit ? 1 : 0.45,
                cursor: 'zoom-in',
                transition: 'opacity 0.2s ease',
              }}
            >
              <img
                src={item.imageLocal}
                alt={item.name}
                onError={(e) => onImgError(e, item.imageFallback)}
                style={{
                  width: '100%',
                  height: '82px',
                  objectFit: 'contain',
                  background: '#050a14',
                  borderRadius: '7px',
                  display: 'block',
                  marginBottom: '0.35rem',
                }}
              />
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: item.accent }}>
                {item.group}
              </div>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#f8fafc', lineHeight: 1.25 }}>
                {item.name}
              </div>
            </div>
          );
        })}
      </div>

      {popupItem && typeof document !== 'undefined' && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={popupItem.name}
          onClick={() => setPopupItem(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2147483647,
            background: 'rgba(2, 6, 23, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '760px',
              borderRadius: '14px',
              background: '#0f172a',
              border: '1.5px solid ' + popupItem.accent,
              padding: '0.9rem 1rem',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.82)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <div>
                <div style={{ fontSize: '1.02rem', fontWeight: 800, color: '#ffffff' }}>{popupItem.name}</div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: popupItem.accent }}>
                  {popupItem.group}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPopupItem(null)}
                style={{
                  padding: '0.32rem 0.7rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(148, 163, 184, 0.45)',
                  background: '#334155',
                  color: '#ffffff',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Close (Esc)
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', background: '#050a14', borderRadius: '10px', padding: '0.5rem' }}>
              <button
                type="button"
                onClick={() => stepPopup(-1)}
                style={{ padding: '0.5rem 0.8rem', borderRadius: '8px', border: '1px solid ' + popupItem.accent, background: '#1e293b', color: '#fff', fontWeight: 800, cursor: 'pointer' }}
              >
                {'\u2190'} Prev
              </button>
              <img
                src={popupItem.imageLocal}
                alt={popupItem.name}
                onError={(e) => onImgError(e, popupItem.imageFallback)}
                style={{ maxWidth: '100%', maxHeight: '48vh', objectFit: 'contain', borderRadius: '6px' }}
              />
              <button
                type="button"
                onClick={() => stepPopup(1)}
                style={{ padding: '0.5rem 0.8rem', borderRadius: '8px', border: '1px solid ' + popupItem.accent, background: '#1e293b', color: '#fff', fontWeight: 800, cursor: 'pointer' }}
              >
                Next {'\u2192'}
              </button>
            </div>
            <p style={{ margin: '0.6rem 0 0', fontSize: '0.86rem', color: '#e2e8f0' }}>{popupItem.caption}</p>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

function ConceptCard({ item }: { item: Y4ConceptItem }) {
  const borderAccent = item.accent ?? '#38bdf8';
  return (
    <div
      style={{
        padding: '1rem 1.1rem',
        borderRadius: '12px',
        background: 'rgba(11, 19, 36, 0.9)',
        borderLeft: '4px solid ' + borderAccent,
        fontSize: '0.92rem',
        lineHeight: 1.6,
        color: '#e2e8f0',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.55rem', flexWrap: 'wrap' }}>
        <strong style={{ fontSize: '1.05rem', color: '#ffffff' }}>{item.label}</strong>
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 700,
            padding: '0.15rem 0.55rem',
            borderRadius: '999px',
            background: 'rgba(56, 189, 248, 0.16)',
            color: '#bae6fd',
          }}
        >
          {item.role}
        </span>
      </div>
      <p style={{ margin: '0 0 0.65rem', color: '#f8fafc', fontWeight: 500 }}>
        {item.definition}
      </p>
      {item.explanation.map((p, idx) => (
        <p
          key={idx}
          style={{
            margin: idx === item.explanation.length - 1 && !item.examples ? 0 : '0 0 0.55rem',
            color: '#cbd5e1',
          }}
        >
          {p}
        </p>
      ))}
      {item.examples && (
        <div
          style={{
            marginTop: '0.6rem',
            paddingTop: '0.55rem',
            borderTop: '1px solid rgba(148, 163, 184, 0.18)',
            color: '#bae6fd',
            fontSize: '0.88rem',
          }}
        >
          <strong style={{ color: '#7dd3fc' }}>Examples:</strong> {item.examples}
        </div>
      )}
    </div>
  );
}

function PillSelector({
  items,
  selectedId,
  onSelect,
}: {
  items: Y4ConceptItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.85rem' }}>
      {items.map((item) => {
        const active = item.id === selectedId;
        const accent = item.accent ?? '#38bdf8';
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            style={{
              padding: '0.38rem 0.72rem',
              borderRadius: '999px',
              border: active ? '1.5px solid ' + accent : '1px solid rgba(148, 163, 184, 0.3)',
              background: active ? 'rgba(56, 189, 248, 0.22)' : 'rgba(30, 41, 59, 0.72)',
              color: '#f8fafc',
              fontSize: '0.8rem',
              fontWeight: active ? 800 : 600,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

// ============================================================================
// NOTE-Y4-W1: THE COMPUTER & ITS 5 CHARACTERISTICS (INPUT -> PROCESSING -> OUTPUT)
// ============================================================================
const Y4_W1_CONCEPTS: Y4ConceptItem[] = [
  {
    id: 'overview',
    label: 'Input → Process → Output',
    role: 'How a Computer Works',
    definition:
      'A computer is an electronic device which accepts data as input, processes it under a set of instructions called programs, and gives out result called information.',
    explanation: [
      'Every computer works in three connected stages: Input devices send raw data in, the System Unit (CPU) processes that data using stored programs, and Output devices show the finished information.',
    ],
    examples: 'Typing 12 + 8 (Input Data) -> Calculator program adds them (Processing) -> Answer 20 shown on monitor (Output Information).',
    accent: '#38bdf8',
  },
  {
    id: 'input',
    label: 'Stage 1: Input (Data)',
    role: 'IPO Stage 1',
    definition: 'Accepts raw facts, numbers, letters, clicks, or sounds entered into the computer using input devices.',
    explanation: [
      'Before a computer can solve a problem, you must feed raw data into it using devices like a keyboard, mouse, microphone, or scanner.',
    ],
    examples: 'Keyboard, Mouse, Microphone, Scanner, Webcam.',
    accent: '#38bdf8',
  },
  {
    id: 'process',
    label: 'Stage 2: Processing (Programs)',
    role: 'IPO Stage 2',
    definition: 'Works on the input data inside the System Unit (CPU) following step-by-step instructions called programs.',
    explanation: [
      'Inside the System Unit, the Central Processing Unit (CPU) follows software programs to calculate, sort, and transform raw data into meaningful results.',
    ],
    examples: 'CPU (Processor) running Calculator, Microsoft Word, or Microsoft Paint.',
    accent: '#a78bfa',
  },
  {
    id: 'output',
    label: 'Stage 3: Output (Information)',
    role: 'IPO Stage 3',
    definition: 'Gives out the finished, processed result called information so people can read, hear, or print it.',
    explanation: [
      'Once processing is complete, output devices display the answer on a monitor screen, play sound through speakers, or print it on paper.',
    ],
    examples: 'Monitor, Printer, Speakers, Projector.',
    accent: '#34d399',
  },
  {
    id: 'speed',
    label: '1. Speed',
    role: 'Characteristic',
    definition: 'A computer is very fast and can solve complex problems faster than any human.',
    explanation: [
      'Calculations or searches that could take a person hours or days are completed by a computer in fractions of a second.',
    ],
    accent: '#34d399',
  },
  {
    id: 'accuracy',
    label: '2. Accuracy',
    role: 'Characteristic',
    definition: 'A computer gives accurate results of whatever input it receives based on its programs.',
    explanation: [
      'When given the right data and proper instructions, a computer does not make careless arithmetic mistakes.',
    ],
    accent: '#38bdf8',
  },
  {
    id: 'diligence',
    label: '3. Diligence',
    role: 'Characteristic',
    definition: 'Computers can work for a long time without getting tired or creating any error.',
    explanation: [
      'Unlike humans who feel sleepy or lose focus after hours of repeating the same task, a computer works with the exact same care from the first task to the thousandth.',
    ],
    accent: '#fbbf24',
  },
  {
    id: 'versatility',
    label: '4. Versatility',
    role: 'Characteristic',
    definition: 'A computer can be used to perform different types of work at the same time.',
    explanation: [
      'You can write a story, draw in Paint, calculate sums, and play educational music on the very same computer.',
    ],
    accent: '#a78bfa',
  },
  {
    id: 'storage',
    label: '5. Storage Capacity',
    role: 'Characteristic',
    definition: 'A computer can be used to store large files which can normally take a lot of space.',
    explanation: [
      'Thousands of books, pictures, songs, and school records can fit inside a small computer drive instead of filling rooms with paper shelves.',
    ],
    accent: '#f472b6',
  },
];

function Y4W1Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('overview');
  useEffect(() => { setSelected('overview'); }, [note.id]);
  const active = Y4_W1_CONCEPTS.find((c) => c.id === selected) ?? Y4_W1_CONCEPTS[0];

  const isStageLit = (stage: 'input' | 'process' | 'output') =>
    selected === 'overview' ||
    selected === stage ||
    ['speed', 'accuracy', 'diligence', 'versatility', 'storage'].includes(selected);

  const chars = [
    { id: 'speed', title: '1. Speed', sub: 'Faster than humans', color: '#34d399', x: 24 },
    { id: 'accuracy', title: '2. Accuracy', sub: 'Exact results', color: '#38bdf8', x: 186 },
    { id: 'diligence', title: '3. Diligence', sub: 'Never gets tired', color: '#fbbf24', x: 348 },
    { id: 'versatility', title: '4. Versatility', sub: 'Many tasks at once', color: '#a78bfa', x: 510 },
    { id: 'storage', title: '5. Storage', sub: 'Holds huge files', color: '#f472b6', x: 672 },
  ];

  return (
    <div>
      <PillSelector items={Y4_W1_CONCEPTS} selectedId={active.id} onSelect={setSelected} />
      <div style={{ marginBottom: '0.85rem' }}>
        <svg
          viewBox="0 0 860 405"
          role="img"
          aria-label="Illustrated Input, Processing, and Output cycle of a computer and its five characteristics"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: '12px',
            background: 'linear-gradient(180deg, #0b1326 0%, #070d1b 100%)',
            border: '1px solid rgba(148, 163, 184, 0.25)',
          }}
        >
          <defs>
            <linearGradient id="y4w1InputGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.20)" />
              <stop offset="100%" stopColor="rgba(14, 165, 233, 0.07)" />
            </linearGradient>
            <linearGradient id="y4w1ProcGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(167, 139, 250, 0.22)" />
              <stop offset="100%" stopColor="rgba(124, 58, 237, 0.08)" />
            </linearGradient>
            <linearGradient id="y4w1OutGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(52, 211, 153, 0.20)" />
              <stop offset="100%" stopColor="rgba(16, 185, 129, 0.07)" />
            </linearGradient>
            <linearGradient id="y4w1Screen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
          </defs>

          {/* Top Title Banner */}
          <text x="430" y="24" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="800" letterSpacing="0.06em">
            HOW A COMPUTER WORKS: INPUT &rarr; PROCESSING &rarr; OUTPUT (CLICK ANY STAGE)
          </text>

          {/* STAGE 1: INPUT (RAW DATA) */}
          <g onClick={() => setSelected('input')} style={{ cursor: 'pointer' }} opacity={isStageLit('input') ? 1 : 0.35}>
            <rect
              x="20"
              y="36"
              width="238"
              height="242"
              rx="14"
              fill="url(#y4w1InputGrad)"
              stroke="#38bdf8"
              strokeWidth={selected === 'input' ? 2.8 : 1.4}
            />
            <rect x="44" y="46" width="190" height="24" rx="12" fill="#0284c7" />
            <text x="139" y="62" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
              1. INPUT (RAW DATA)
            </text>

            {/* Raw Data Pills Entering Devices */}
            <rect x="34" y="79" width="64" height="21" rx="10.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="66" y="93" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="800">12 + 8</text>

            <rect x="105" y="79" width="58" height="21" rx="10.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="134" y="93" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="800">A, B, C</text>

            <rect x="170" y="79" width="74" height="21" rx="10.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="207" y="93" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="800">Clicks</text>

            {/* Illustrated Keyboard */}
            <polygon points="36,120 176,120 186,162 26,162" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
            <polygon points="42,125 170,125 178,156 34,156" fill="#0f172a" />
            {[0, 1, 2].map((r) =>
              Array.from({ length: 10 }).map((_, c) => (
                <rect
                  key={'kb-' + r + '-' + c}
                  x={44 + c * 12.2 - r * 1.5}
                  y={129 + r * 8}
                  width="9.5"
                  height="5.5"
                  rx="1"
                  fill="#64748b"
                />
              ))
            )}
            <rect x="74" y="152" width="64" height="4" rx="1" fill="#38bdf8" />
            <text x="106" y="177" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="800">Keyboard</text>

            {/* Illustrated Mouse */}
            <path d="M 218 118 C 218 106, 206 104, 206 98" fill="none" stroke="#38bdf8" strokeWidth="1.6" />
            <rect x="202" y="118" width="32" height="46" rx="15" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="202" y1="135" x2="234" y2="135" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="218" y1="118" x2="218" y2="135" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="216" y="123" width="4" height="8" rx="2" fill="#38bdf8" />
            <text x="218" y="177" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="800">Mouse</text>

            {/* Illustrated Microphone & Scanner Row */}
            <rect x="38" y="188" width="94" height="32" rx="7" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
            <rect x="50" y="194" width="10" height="14" rx="5" fill="#38bdf8" />
            <path d="M 47 202 A 8 8 0 0 0 63 202" fill="none" stroke="#94a3b8" strokeWidth="1.4" />
            <line x1="55" y1="210" x2="55" y2="215" stroke="#94a3b8" strokeWidth="1.4" />
            <text x="96" y="208" textAnchor="middle" fill="#cbd5e1" fontSize="9.2" fontWeight="700">Microphone</text>

            <rect x="142" y="188" width="102" height="32" rx="7" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
            <rect x="152" y="203" width="22" height="8" rx="2" fill="#64748b" />
            <line x1="152" y1="201" x2="171" y2="194" stroke="#38bdf8" strokeWidth="2" />
            <text x="206" y="208" textAnchor="middle" fill="#cbd5e1" fontSize="9.2" fontWeight="700">Scanner</text>

            <text x="139" y="246" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontWeight="800">
              Enters raw data &amp; commands
            </text>
            <text x="139" y="262" textAnchor="middle" fill="#7dd3fc" fontSize="9.2" fontWeight="600">
              Data flows into the System Unit &rarr;
            </text>
          </g>

          {/* Flow Arrow 1: INPUT -> PROCESSING */}
          <g opacity={isStageLit('input') || isStageLit('process') ? 1 : 0.35}>
            <line x1="262" y1="146" x2="298" y2="146" stroke="#38bdf8" strokeWidth="4" />
            <polygon points="296,137 310,146 296,155" fill="#38bdf8" />
            <text x="284" y="129" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontWeight="800">DATA</text>
          </g>

          {/* STAGE 2: PROCESSING (SYSTEM UNIT, CPU & PROGRAMS) */}
          <g onClick={() => setSelected('process')} style={{ cursor: 'pointer' }} opacity={isStageLit('process') ? 1 : 0.35}>
            <rect
              x="312"
              y="36"
              width="236"
              height="242"
              rx="14"
              fill="url(#y4w1ProcGrad)"
              stroke="#a78bfa"
              strokeWidth={selected === 'process' ? 2.8 : 1.4}
            />
            <rect x="330" y="46" width="200" height="24" rx="12" fill="#7c3aed" />
            <text x="430" y="62" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
              2. PROCESSING (CPU)
            </text>

            {/* System Unit Tower */}
            <rect x="332" y="80" width="84" height="146" rx="8" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.6" />
            <rect x="342" y="90" width="64" height="12" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="1" />
            <line x1="350" y1="96" x2="398" y2="96" stroke="#64748b" strokeWidth="1.5" />
            <circle cx="374" cy="126" r="11" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            <line x1="374" y1="119" x2="374" y2="126" stroke="#38bdf8" strokeWidth="2" />
            <rect x="354" y="148" width="16" height="6" rx="1" fill="#020617" stroke="#64748b" strokeWidth="1" />
            <rect x="378" y="148" width="16" height="6" rx="1" fill="#020617" stroke="#64748b" strokeWidth="1" />
            {[168, 177, 186, 195, 204].map((vy) => (
              <line key={vy} x1="344" y1={vy} x2="404" y2={vy} stroke="#475569" strokeWidth="2" />
            ))}
            <text x="374" y="240" textAnchor="middle" fill="#ddd6fe" fontSize="9.2" fontWeight="800">System Unit</text>

            {/* Cutaway CPU Processor Chip */}
            <rect x="428" y="82" width="108" height="74" rx="9" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.5" />
            {[456, 466, 476, 486, 496].map((px) => (
              <g key={px}>
                <line x1={px} y1="90" x2={px} y2="96" stroke="#fbbf24" strokeWidth="2" />
                <line x1={px} y1="132" x2={px} y2="138" stroke="#fbbf24" strokeWidth="2" />
              </g>
            ))}
            <rect x="450" y="96" width="64" height="36" rx="5" fill="#4c1d95" stroke="#c4b5fd" strokeWidth="1.6" />
            <text x="482" y="114" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="900">CPU</text>
            <text x="482" y="126" textAnchor="middle" fill="#fde68a" fontSize="7.8" fontWeight="700">Brain of PC</text>
            <text x="482" y="150" textAnchor="middle" fill="#c4b5fd" fontSize="8.2" fontWeight="700">Calculates 12 + 8</text>

            {/* Programs Instruction Card */}
            <rect x="428" y="164" width="108" height="62" rx="9" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.4" />
            <text x="482" y="182" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="800">PROGRAMS</text>
            <text x="482" y="197" textAnchor="middle" fill="#f8fafc" fontSize="8.8" fontWeight="600">Set of instructions</text>
            <text x="482" y="211" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontWeight="600">guiding the CPU</text>

            <text x="430" y="262" textAnchor="middle" fill="#ddd6fe" fontSize="9.2" fontWeight="700">
              Processes data into answers &rarr;
            </text>
          </g>

          {/* Flow Arrow 2: PROCESSING -> OUTPUT */}
          <g opacity={isStageLit('process') || isStageLit('output') ? 1 : 0.35}>
            <line x1="552" y1="146" x2="588" y2="146" stroke="#34d399" strokeWidth="4" />
            <polygon points="586,137 600,146 586,155" fill="#34d399" />
            <text x="574" y="129" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="800">INFO</text>
          </g>

          {/* STAGE 3: OUTPUT (PROCESSED INFORMATION) */}
          <g onClick={() => setSelected('output')} style={{ cursor: 'pointer' }} opacity={isStageLit('output') ? 1 : 0.35}>
            <rect
              x="602"
              y="36"
              width="238"
              height="242"
              rx="14"
              fill="url(#y4w1OutGrad)"
              stroke="#34d399"
              strokeWidth={selected === 'output' ? 2.8 : 1.4}
            />
            <rect x="620" y="46" width="202" height="24" rx="12" fill="#059669" />
            <text x="721" y="62" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
              3. OUTPUT (INFORMATION)
            </text>

            {/* Illustrated Widescreen Monitor Showing Result */}
            <rect x="622" y="80" width="136" height="86" rx="7" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.6" />
            <rect x="629" y="87" width="122" height="70" rx="4" fill="url(#y4w1Screen)" />
            <rect x="638" y="94" width="104" height="22" rx="4" fill="#0f172a" opacity="0.85" />
            <text x="690" y="109" textAnchor="middle" fill="#34d399" fontSize="11.5" fontWeight="900">
              Answer = 20
            </text>
            <rect x="638" y="122" width="104" height="28" rx="4" fill="#0f172a" opacity="0.7" />
            <text x="690" y="135" textAnchor="middle" fill="#e0f2fe" fontSize="8.5" fontWeight="700">
              Processed Result
            </text>
            <text x="690" y="146" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="600">
              (Information)
            </text>
            <rect x="681" y="166" width="18" height="14" fill="#475569" />
            <ellipse cx="690" cy="182" rx="32" ry="5" fill="#64748b" />
            <text x="690" y="198" textAnchor="middle" fill="#a7f3d0" fontSize="9.5" fontWeight="800">Monitor</text>

            {/* Illustrated Printer */}
            <rect x="774" y="96" width="38" height="16" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
            <rect x="766" y="110" width="54" height="36" rx="5" fill="#334155" stroke="#94a3b8" strokeWidth="1.4" />
            <circle cx="811" cy="119" r="2.5" fill="#34d399" />
            <polygon points="774,142 812,142 817,168 769,168" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="778" y1="150" x2="808" y2="150" stroke="#059669" strokeWidth="2" />
            <line x1="777" y1="157" x2="805" y2="157" stroke="#64748b" strokeWidth="1.6" />
            <text x="793" y="184" textAnchor="middle" fill="#a7f3d0" fontSize="9.5" fontWeight="800">Printer</text>

            {/* Speakers & Hardcopy Summary */}
            <rect x="628" y="210" width="186" height="26" rx="7" fill="#0f172a" stroke="#34d399" strokeWidth="1.1" />
            <text x="721" y="226.5" textAnchor="middle" fill="#a7f3d0" fontSize="9.2" fontWeight="700">
              Screen &bull; Paper Printout &bull; Speakers
            </text>

            <text x="721" y="262" textAnchor="middle" fill="#6ee7b7" fontSize="9.2" fontWeight="700">
              Useful information given out
            </text>
          </g>

          {/* BOTTOM ROW: FIVE CHARACTERISTICS OF A COMPUTER */}
          <line x1="20" y1="292" x2="840" y2="292" stroke="rgba(148, 163, 184, 0.22)" strokeWidth="1.2" />
          <text x="430" y="311" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="800" letterSpacing="0.06em">
            FIVE CHARACTERISTICS OF A COMPUTER (CLICK TO INSPECT)
          </text>
          {chars.map((ch) => {
            const lit =
              selected === 'overview' ||
              selected === ch.id ||
              ['input', 'process', 'output'].includes(selected);
            return (
              <g key={ch.id} onClick={() => setSelected(ch.id)} style={{ cursor: 'pointer' }} opacity={lit ? 1 : 0.38}>
                <rect
                  x={ch.x}
                  y="322"
                  width="154"
                  height="68"
                  rx="10"
                  fill={selected === ch.id ? 'rgba(30, 41, 59, 0.98)' : 'rgba(15, 23, 42, 0.88)'}
                  stroke={ch.color}
                  strokeWidth={selected === ch.id ? 2.6 : 1.3}
                />
                <text x={ch.x + 77} y="350" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
                  {ch.title}
                </text>
                <text x={ch.x + 77} y="370" textAnchor="middle" fill={ch.color} fontSize="9.5" fontWeight="700">
                  {ch.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y4-W2: USES OF COMPUTERS (ALL 11 AREAS)
// ============================================================================
const Y4_W2_CONCEPTS: Y4ConceptItem[] = [
  {
    id: 'all-uses',
    label: 'All 11 Areas',
    role: 'Overview',
    definition: 'Computers are used in many areas of life to make work easier and faster.',
    explanation: [
      'Select any of the 11 places below to see the exact work computers perform there.',
    ],
    examples: 'Business, Schools, Airports, Hospitals, Supermarkets, Railway Stations, Banks, Transport, Marketing, Entertainment, and Defence.',
    accent: '#38bdf8',
  },
  { id: 'business', label: '1. Business', role: 'Sector', definition: 'In Business, computers are used for marketing, planning, and keeping records.', explanation: ['Offices track income, write business plans, and store customer records neatly.'], accent: '#38bdf8' },
  { id: 'schools', label: '2. Schools', role: 'Sector', definition: 'In Schools, computers are used for teaching, learning, preparing lessons, and keeping records.', explanation: ['Teachers prepare notes and results while pupils learn interactive subjects in the ICT lab.'], accent: '#34d399' },
  { id: 'airports', label: '3. Airports', role: 'Sector', definition: 'At Airports, computers are used for flight scheduling and monitoring air traffic.', explanation: ['Air traffic controllers track planes safely in the sky and display departure times.'], accent: '#fbbf24' },
  { id: 'hospitals', label: '4. Hospitals', role: 'Sector', definition: 'In Hospitals, computers are used to keep patients’ records and monitor patients.', explanation: ['Doctors check medical histories quickly and monitor heartbeats and vital signs.'], accent: '#f87171' },
  { id: 'supermarkets', label: '5. Supermarkets', role: 'Sector', definition: 'In Supermarkets, computers are used to record sales and manage stock.', explanation: ['Barcode scanners add up customer bills and tell managers when shelves need restocking.'], accent: '#a78bfa' },
  { id: 'railway', label: '6. Railway Stations', role: 'Sector', definition: 'At Railway Stations, computers are used for scheduling and monitoring railway services.', explanation: ['Train arrival boards and track signals are coordinated accurately by computers.'], accent: '#38bdf8' },
  { id: 'banks', label: '7. Banks', role: 'Sector', definition: 'In Banks, computers are used to manage accounts and process transactions.', explanation: ['Deposits, withdrawals, transfers, and ATM balances are updated accurately.'], accent: '#34d399' },
  { id: 'transport', label: '8. Transport', role: 'Sector', definition: 'In Transport, computers are used for ticket booking and scheduling journeys.', explanation: ['Passengers book bus, train, or flight seats and check travel schedules online.'], accent: '#fbbf24' },
  { id: 'marketing', label: '9. Marketing', role: 'Sector', definition: 'In Marketing, computers are used to advertise products and services.', explanation: ['Companies design posters, videos, and online adverts to reach customers.'], accent: '#f472b6' },
  { id: 'entertainment', label: '10. Entertainment', role: 'Sector', definition: 'In Entertainment, computers are used for watching movies, listening to music, and playing games.', explanation: ['Families enjoy cartoons, educational videos, songs, and games on computers.'], accent: '#a78bfa' },
  { id: 'defence', label: '11. Defence', role: 'Sector', definition: 'In Defence, computers are used for communication, monitoring, and record keeping.', explanation: ['Security forces use computers to send secure messages, monitor borders, and keep records.'], accent: '#f87171' },
];

function Y4W2Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('all-uses');
  useEffect(() => { setSelected('all-uses'); }, [note.id]);
  const active = Y4_W2_CONCEPTS.find((c) => c.id === selected) ?? Y4_W2_CONCEPTS[0];

  const sectors = [
    { id: 'business', title: '1. Business', duty: 'Marketing, planning & records', color: '#38bdf8' },
    { id: 'schools', title: '2. Schools', duty: 'Teaching, learning & records', color: '#34d399' },
    { id: 'airports', title: '3. Airports', duty: 'Flight scheduling & air traffic', color: '#fbbf24' },
    { id: 'hospitals', title: '4. Hospitals', duty: 'Patient records & monitoring', color: '#f87171' },
    { id: 'supermarkets', title: '5. Supermarkets', duty: 'Record sales & manage stock', color: '#a78bfa' },
    { id: 'railway', title: '6. Railway Stations', duty: 'Schedule & monitor trains', color: '#38bdf8' },
    { id: 'banks', title: '7. Banks', duty: 'Accounts & transactions', color: '#34d399' },
    { id: 'transport', title: '8. Transport', duty: 'Ticket booking & journeys', color: '#fbbf24' },
    { id: 'marketing', title: '9. Marketing', duty: 'Advertise products & services', color: '#f472b6' },
    { id: 'entertainment', title: '10. Entertainment', duty: 'Movies, music & games', color: '#a78bfa' },
    { id: 'defence', title: '11. Defence', duty: 'Communication & monitoring', color: '#f87171' },
  ];

  return (
    <div>
      <PillSelector items={Y4_W2_CONCEPTS} selectedId={active.id} onSelect={setSelected} />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
          gap: '0.55rem',
          marginBottom: '0.85rem',
          padding: '0.75rem',
          borderRadius: '12px',
          background: 'rgba(11, 19, 36, 0.9)',
          border: '1px solid rgba(148, 163, 184, 0.22)',
        }}
      >
        {sectors.map((s) => {
          const lit = active.id === 'all-uses' || active.id === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelected(s.id)}
              style={{
                textAlign: 'left',
                padding: '0.55rem 0.68rem',
                borderRadius: '10px',
                border: active.id === s.id ? '1.8px solid ' + s.color : '1px solid rgba(148, 163, 184, 0.24)',
                background: active.id === s.id ? 'rgba(30, 41, 59, 0.95)' : 'rgba(15, 23, 42, 0.72)',
                opacity: lit ? 1 : 0.45,
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: s.color }}>{s.title}</div>
              <div style={{ fontSize: '0.75rem', color: '#e2e8f0', marginTop: '0.15rem' }}>{s.duty}</div>
            </button>
          );
        })}
      </div>
      <ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y4-W3: ADVANTAGES (8) & DISADVANTAGES (7) OF USING COMPUTERS
// ============================================================================
const Y4_W3_CONCEPTS: Y4ConceptItem[] = [
  {
    id: 'both',
    label: 'Compare Both Sides',
    role: 'Balanced View',
    definition: 'Computers bring 8 major advantages when used wisely, but also carry 7 disadvantages if misused or poorly managed.',
    explanation: ['Switch between Advantages and Disadvantages to inspect every point from the lesson note.'],
    accent: '#38bdf8',
  },
  {
    id: 'advantages',
    label: '8 Advantages',
    role: 'Benefits',
    definition: '1. Saves Time · 2. Speed · 3. Quality · 4. Increases Productivity · 5. Storage Capacity · 6. Versatility · 7. Reliability · 8. Communication.',
    explanation: [
      'Computers complete tasks quickly, process data at high speed, produce neat and accurate work, help people finish more work in less time, store large information, perform many tasks, work repeatedly without getting tired, and make communication easier.',
    ],
    accent: '#34d399',
  },
  {
    id: 'disadvantages',
    label: '7 Disadvantages',
    role: 'Risks & Challenges',
    definition: '1. Computer Crimes · 2. Unemployment · 3. Wastage of Time · 4. Computer Viruses · 5. Privacy Violation · 6. Health Risks · 7. Environmental Impact.',
    explanation: [
      'Misusing computers can lead to fraud, job replacement, wasted study time, virus damage to files, unauthorized access to personal information, eye strain and poor posture, and electronic waste from old computers.',
    ],
    accent: '#f87171',
  },
];

function Y4W3Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('both');
  useEffect(() => { setSelected('both'); }, [note.id]);
  const active = Y4_W3_CONCEPTS.find((c) => c.id === selected) ?? Y4_W3_CONCEPTS[0];

  const advList = [
    '1. Saves Time — Completes tasks quickly',
    '2. Speed — Processes data very quickly',
    '3. Quality — Produces neat and accurate work',
    '4. Increases Productivity — More work in less time',
    '5. Storage Capacity — Stores large information',
    '6. Versatility — Performs different types of tasks',
    '7. Reliability — Works repeatedly without getting tired',
    '8. Communication — Easier sharing of information',
  ];

  const disList = [
    '1. Computer Crimes — Fraud and illegal acts',
    '2. Unemployment — Machines replacing some jobs',
    '3. Wastage of Time — Unproductive activities',
    '4. Computer Viruses — Damages programs and files',
    '5. Privacy Violation — Access without permission',
    '6. Health Risks — Eye strain and poor posture',
    '7. Environmental Impact — Electronic waste (e-waste)',
  ];

  const advLit = selected === 'both' || selected === 'advantages';
  const disLit = selected === 'both' || selected === 'disadvantages';

  return (
    <div>
      <PillSelector items={Y4_W3_CONCEPTS} selectedId={active.id} onSelect={setSelected} />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '0.75rem',
          marginBottom: '0.85rem',
        }}
      >
        <div
          onClick={() => setSelected('advantages')}
          style={{
            padding: '0.85rem',
            borderRadius: '12px',
            background: 'rgba(11, 19, 36, 0.92)',
            border: advLit ? '1.8px solid #34d399' : '1px solid rgba(148,163,184,0.2)',
            opacity: advLit ? 1 : 0.45,
            cursor: 'pointer',
          }}
        >
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#34d399', marginBottom: '0.5rem' }}>
            ADVANTAGES OF USING COMPUTERS (8)
          </div>
          {advList.map((a) => (
            <div key={a} style={{ fontSize: '0.8rem', color: '#e2e8f0', padding: '0.22rem 0', borderBottom: '1px solid rgba(148,163,184,0.12)' }}>
              {a}
            </div>
          ))}
        </div>

        <div
          onClick={() => setSelected('disadvantages')}
          style={{
            padding: '0.85rem',
            borderRadius: '12px',
            background: 'rgba(11, 19, 36, 0.92)',
            border: disLit ? '1.8px solid #f87171' : '1px solid rgba(148,163,184,0.2)',
            opacity: disLit ? 1 : 0.45,
            cursor: 'pointer',
          }}
        >
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#f87171', marginBottom: '0.5rem' }}>
            DISADVANTAGES OF USING COMPUTERS (7)
          </div>
          {disList.map((d) => (
            <div key={d} style={{ fontSize: '0.8rem', color: '#e2e8f0', padding: '0.22rem 0', borderBottom: '1px solid rgba(148,163,184,0.12)' }}>
              {d}
            </div>
          ))}
        </div>
      </div>
      <ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y4-W4: COMPUTER HARDWARE (7 EXAMPLES WITH REAL PHOTOS)
// ============================================================================
const Y4_W4_PHOTOS: Y4PhotoItem[] = [
  { id: 'hw-monitor', name: '1. Monitor', group: 'Hardware Example', targets: ['all-hw', 'monitor'], accent: '#38bdf8', imageLocal: DIAGRAM_IMAGES.monitor.local, imageFallback: DIAGRAM_IMAGES.monitor.fallback, caption: 'A physical display screen you can see and touch.' },
  { id: 'hw-keyboard', name: '2. Keyboard', group: 'Hardware Example', targets: ['all-hw', 'keyboard'], accent: '#34d399', imageLocal: DIAGRAM_IMAGES.keyboard.local, imageFallback: DIAGRAM_IMAGES.keyboard.fallback, caption: 'Physical keys used to type letters, numbers, and commands.' },
  { id: 'hw-mouse', name: '3. Mouse', group: 'Hardware Example', targets: ['all-hw', 'mouse'], accent: '#34d399', imageLocal: DIAGRAM_IMAGES.mouse.local, imageFallback: DIAGRAM_IMAGES.mouse.fallback, caption: 'A hand-held pointing device you can hold and click.' },
  { id: 'hw-speakers', name: '4. Speakers', group: 'Hardware Example', targets: ['all-hw', 'speakers'], accent: '#38bdf8', imageLocal: DIAGRAM_IMAGES.speakers.local, imageFallback: DIAGRAM_IMAGES.speakers.fallback, caption: 'Physical audio hardware that plays sound.' },
  { id: 'hw-sysunit', name: '5. System Unit', group: 'Hardware Example', targets: ['all-hw', 'system-unit'], accent: '#fbbf24', imageLocal: DIAGRAM_IMAGES.systemUnitFront.local, imageFallback: DIAGRAM_IMAGES.systemUnitFront.fallback, caption: 'The main physical case housing the internal computer parts.' },
  { id: 'hw-scanner', name: '6. Scanner', group: 'Hardware Example', targets: ['all-hw', 'scanner'], accent: '#a78bfa', imageLocal: DIAGRAM_IMAGES.scanner.local, imageFallback: DIAGRAM_IMAGES.scanner.fallback, caption: 'A physical machine that copies paper pages into the computer.' },
  { id: 'hw-flash', name: '7. Flash Drive', group: 'Hardware Example', targets: ['all-hw', 'flash-drive'], accent: '#f472b6', imageLocal: DIAGRAM_IMAGES.flashDrive.local, imageFallback: DIAGRAM_IMAGES.flashDrive.fallback, caption: 'A small portable physical device for carrying files.' },
];

const Y4_W4_CONCEPTS: Y4ConceptItem[] = [
  {
    id: 'all-hw',
    label: 'All 7 Hardware Examples',
    role: 'Main Definition',
    definition: 'Computer hardware refers to all the physical parts of a computer system that can be seen and touched.',
    explanation: ['If you can hold it in your hand, point to its physical body, or plug it into a port, it is computer hardware.'],
    examples: 'Monitor, Keyboard, Mouse, Speakers, System Unit, Scanner, and Flash Drive.',
    accent: '#38bdf8',
  },
  { id: 'monitor', label: 'Monitor', role: 'Hardware', definition: 'A physical screen that displays text, images, and videos.', explanation: ['You can see and touch the monitor frame on the desk.'], accent: '#38bdf8' },
  { id: 'keyboard', label: 'Keyboard', role: 'Hardware', definition: 'A physical board of keys for typing data into the computer.', explanation: ['Each physical key sends a signal when pressed.'], accent: '#34d399' },
  { id: 'mouse', label: 'Mouse', role: 'Hardware', definition: 'A physical pointing device moved by hand to control the on-screen pointer.', explanation: ['You hold the mouse and click its buttons.'], accent: '#34d399' },
  { id: 'speakers', label: 'Speakers', role: 'Hardware', definition: 'Physical devices connected to produce audible sound.', explanation: ['Speakers sit beside the monitor and play sound out loud.'], accent: '#38bdf8' },
  { id: 'system-unit', label: 'System Unit', role: 'Hardware', definition: 'The main physical tower casing of a desktop computer.', explanation: ['It protects the motherboard, CPU, and drives inside.'], accent: '#fbbf24' },
  { id: 'scanner', label: 'Scanner', role: 'Hardware', definition: 'A physical device that captures documents and photos into digital form.', explanation: ['You lift the physical scanner lid to place paper on the glass.'], accent: '#a78bfa' },
  { id: 'flash-drive', label: 'Flash Drive', role: 'Hardware', definition: 'A small physical storage device plugged into a USB port.', explanation: ['You can hold a flash drive between two fingers and carry files anywhere.'], accent: '#f472b6' },
];

function Y4W4Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('all-hw');
  useEffect(() => { setSelected('all-hw'); }, [note.id]);
  const active = Y4_W4_CONCEPTS.find((c) => c.id === selected) ?? Y4_W4_CONCEPTS[0];

  return (
    <div>
      <PillSelector items={Y4_W4_CONCEPTS} selectedId={active.id} onSelect={setSelected} />
      <RealPhotoGallery title="7 Physical Computer Hardware Examples (Seen & Touched)" items={Y4_W4_PHOTOS} activeTarget={active.id} />
      <ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y4-W5: HARDWARE COMPONENTS (4 GROUPS + ALL 16 REAL PHOTOS)
// ============================================================================
const Y4_W5_PHOTOS: Y4PhotoItem[] = [
  { id: 'c-kb', name: 'Keyboard', group: 'Input Device', targets: ['all-groups', 'input'], accent: '#38bdf8', imageLocal: DIAGRAM_IMAGES.keyboard.local, imageFallback: DIAGRAM_IMAGES.keyboard.fallback, caption: 'Enters typed letters, numbers, and commands.' },
  { id: 'c-ms', name: 'Mouse', group: 'Input Device', targets: ['all-groups', 'input'], accent: '#38bdf8', imageLocal: DIAGRAM_IMAGES.mouse.local, imageFallback: DIAGRAM_IMAGES.mouse.fallback, caption: 'Points, clicks, and selects items on screen.' },
  { id: 'c-sc', name: 'Scanner', group: 'Input Device', targets: ['all-groups', 'input'], accent: '#38bdf8', imageLocal: DIAGRAM_IMAGES.scanner.local, imageFallback: DIAGRAM_IMAGES.scanner.fallback, caption: 'Scans paper pages and pictures into the computer.' },
  { id: 'c-wc', name: 'Webcam', group: 'Input Device', targets: ['all-groups', 'input'], accent: '#38bdf8', imageLocal: DIAGRAM_IMAGES.webcam.local, imageFallback: DIAGRAM_IMAGES.webcam.fallback, caption: 'Captures live video and images into the computer.' },
  { id: 'c-js', name: 'Joystick', group: 'Input Device', targets: ['all-groups', 'input'], accent: '#38bdf8', imageLocal: DIAGRAM_IMAGES.joystick.local, imageFallback: DIAGRAM_IMAGES.joystick.fallback, caption: 'Controls movement in games and simulations.' },
  { id: 'c-mc', name: 'Microphone', group: 'Input Device', targets: ['all-groups', 'input'], accent: '#38bdf8', imageLocal: DIAGRAM_IMAGES.microphone.local, imageFallback: DIAGRAM_IMAGES.microphone.fallback, caption: 'Captures voice and sound into the computer.' },
  { id: 'c-mn', name: 'Monitor', group: 'Output Device', targets: ['all-groups', 'output'], accent: '#34d399', imageLocal: DIAGRAM_IMAGES.monitor.local, imageFallback: DIAGRAM_IMAGES.monitor.fallback, caption: 'Displays visual output on screen.' },
  { id: 'c-pr', name: 'Printer', group: 'Output Device', targets: ['all-groups', 'output'], accent: '#34d399', imageLocal: DIAGRAM_IMAGES.printer.local, imageFallback: DIAGRAM_IMAGES.printer.fallback, caption: 'Prints processed text and images onto paper.' },
  { id: 'c-pj', name: 'Projector', group: 'Output Device', targets: ['all-groups', 'output'], accent: '#34d399', imageLocal: DIAGRAM_IMAGES.projector.local, imageFallback: DIAGRAM_IMAGES.projector.fallback, caption: 'Projects computer display onto a large wall or board.' },
  { id: 'c-sp', name: 'Speakers', group: 'Output Device', targets: ['all-groups', 'output'], accent: '#34d399', imageLocal: DIAGRAM_IMAGES.speakers.local, imageFallback: DIAGRAM_IMAGES.speakers.fallback, caption: 'Produces audio output out loud.' },
  { id: 'c-hp', name: 'Headphones', group: 'Output Device', targets: ['all-groups', 'output'], accent: '#34d399', imageLocal: DIAGRAM_IMAGES.headphones.local, imageFallback: DIAGRAM_IMAGES.headphones.fallback, caption: 'Delivers private audio output to the listener.' },
  { id: 'c-cpu', name: 'CPU (Processor)', group: 'Processing Device', targets: ['all-groups', 'processing'], accent: '#f87171', imageLocal: DIAGRAM_IMAGES.cpu.local, imageFallback: DIAGRAM_IMAGES.cpu.fallback, caption: 'Central Processing Unit — processes data entered into the computer.' },
  { id: 'c-hdd', name: 'Hard Disk Drive', group: 'Storage Device', targets: ['all-groups', 'storage'], accent: '#fbbf24', imageLocal: DIAGRAM_IMAGES.hardDisk.local, imageFallback: DIAGRAM_IMAGES.hardDisk.fallback, caption: 'Stores large programs and files permanently inside the computer.' },
  { id: 'c-cd', name: 'CD / DVD', group: 'Storage Device', targets: ['all-groups', 'storage'], accent: '#fbbf24', imageLocal: DIAGRAM_IMAGES.cdDvd.local, imageFallback: DIAGRAM_IMAGES.cdDvd.fallback, caption: 'Optical discs used to store music, videos, and files.' },
  { id: 'c-fd', name: 'Flash Drive', group: 'Storage Device', targets: ['all-groups', 'storage'], accent: '#fbbf24', imageLocal: DIAGRAM_IMAGES.flashDrive.local, imageFallback: DIAGRAM_IMAGES.flashDrive.fallback, caption: 'Portable USB storage for transferring files.' },
  { id: 'c-sd', name: 'Memory Card', group: 'Storage Device', targets: ['all-groups', 'storage'], accent: '#fbbf24', imageLocal: DIAGRAM_IMAGES.memoryCard.local, imageFallback: DIAGRAM_IMAGES.memoryCard.fallback, caption: 'Compact storage card used in cameras, phones, and tablets.' },
];

const Y4_W5_CONCEPTS: Y4ConceptItem[] = [
  {
    id: 'all-groups',
    label: 'All 4 Hardware Groups',
    role: 'Classification',
    definition: 'Computer hardware is grouped into four main components: Input Devices, Output Devices, Processing Devices, and Storage Devices.',
    explanation: ['Click any group to highlight only the real devices that belong to that hardware group.'],
    accent: '#38bdf8',
  },
  {
    id: 'input',
    label: '1. Input Devices (6)',
    role: 'Hardware Group',
    definition: 'Input devices are hardware components used to enter data and instructions into a computer.',
    explanation: ['They capture keystrokes, pointer clicks, scanned pages, live video, game movements, and sound.'],
    examples: 'Keyboard, Mouse, Scanner, Webcam, Joystick, Microphone.',
    accent: '#38bdf8',
  },
  {
    id: 'output',
    label: '2. Output Devices (5)',
    role: 'Hardware Group',
    definition: 'Output devices are hardware components used to display or produce the results of computer processing.',
    explanation: ['They show information on screens, print on paper, project onto boards, or play audio.'],
    examples: 'Monitor, Printer, Projector, Speakers, Headphones.',
    accent: '#34d399',
  },
  {
    id: 'processing',
    label: '3. Processing Device (CPU)',
    role: 'Hardware Group',
    definition: 'Processing devices are hardware components that process data entered into the computer.',
    explanation: ['The Central Processing Unit (CPU) acts as the brain that carries out instructions and turns raw data into results.'],
    examples: 'Central Processing Unit (CPU).',
    accent: '#f87171',
  },
  {
    id: 'storage',
    label: '4. Storage Devices (4)',
    role: 'Hardware Group',
    definition: 'Storage devices are hardware components used to store data and information for future use.',
    explanation: ['They keep your documents, photos, and software safe so you can open them later.'],
    examples: 'Hard Disk Drive, CD/DVD, Flash Drive, Memory Card.',
    accent: '#fbbf24',
  },
];

function Y4W5Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('all-groups');
  useEffect(() => { setSelected('all-groups'); }, [note.id]);
  const active = Y4_W5_CONCEPTS.find((c) => c.id === selected) ?? Y4_W5_CONCEPTS[0];

  return (
    <div>
      <PillSelector items={Y4_W5_CONCEPTS} selectedId={active.id} onSelect={setSelected} />
      <div style={{ marginBottom: '0.85rem' }}>
        <svg
          viewBox="0 0 820 130"
          role="img"
          aria-label="Four hardware component groups architecture"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: '12px',
            background: 'rgba(11, 19, 36, 0.95)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
          }}
        >
          {[
            { id: 'input', label: '1. INPUT', sub: '6 Devices', color: '#38bdf8', x: 24 },
            { id: 'processing', label: '3. PROCESSING', sub: 'CPU', color: '#f87171', x: 224 },
            { id: 'output', label: '2. OUTPUT', sub: '5 Devices', color: '#34d399', x: 424 },
            { id: 'storage', label: '4. STORAGE', sub: '4 Devices', color: '#fbbf24', x: 624 },
          ].map((box) => {
            const lit = active.id === 'all-groups' || active.id === box.id;
            return (
              <g key={box.id} onClick={() => setSelected(box.id)} style={{ cursor: 'pointer' }} opacity={lit ? 1 : 0.42}>
                <rect
                  x={box.x}
                  y="20"
                  width="172"
                  height="90"
                  rx="12"
                  fill="rgba(30, 41, 59, 0.9)"
                  stroke={box.color}
                  strokeWidth={active.id === box.id ? 2.5 : 1.3}
                />
                <text x={box.x + 86} y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
                  {box.label}
                </text>
                <text x={box.x + 86} y="80" textAnchor="middle" fill={box.color} fontSize="10.5" fontWeight="700">
                  {box.sub}
                </text>
              </g>
            );
          })}
          <path d="M 198 65 L 220 65" stroke="#94a3b8" strokeWidth="2.5" />
          <path d="M 398 65 L 420 65" stroke="#94a3b8" strokeWidth="2.5" />
          <path d="M 598 65 L 620 65" stroke="#94a3b8" strokeWidth="2.5" />
        </svg>
      </div>
      <RealPhotoGallery title="Real Hardware Components by Group (16 Devices)" items={Y4_W5_PHOTOS} activeTarget={active.id} />
      <ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y4-W6: COMPUTER SOFTWARE (SYSTEM SOFTWARE VS APPLICATION SOFTWARE)
// ============================================================================
const Y4_W6_CONCEPTS: Y4ConceptItem[] = [
  {
    id: 'overview',
    label: 'Computer Software',
    role: 'Main Definition',
    definition: 'Software is the set of programs and instructions that tells a computer what to do. Unlike hardware, software cannot be physically seen or touched.',
    explanation: ['Software is divided into two main types: System Software and Application Software.'],
    accent: '#38bdf8',
  },
  {
    id: 'system-sw',
    label: '1. System Software (OS)',
    role: 'Software Type',
    definition: 'System software controls and manages the operations of a computer. An important type of system software is the Operating System (OS), which manages the computer and allows other programs to run.',
    explanation: ['Without an operating system, a computer cannot start up or run apps.'],
    examples: 'Microsoft Windows, Android, iOS, Linux.',
    accent: '#34d399',
  },
  {
    id: 'app-sw',
    label: '2. Application Software',
    role: 'Software Type',
    definition: 'Application software consists of programs designed to help users perform specific tasks.',
    explanation: ['Users open application software to write documents, draw pictures, solve calculations, browse the web, or play games.'],
    examples: 'Microsoft Word, Microsoft Paint, Calculator, Web browsers, Computer games.',
    accent: '#a78bfa',
  },
];

function Y4W6Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('overview');
  useEffect(() => { setSelected('overview'); }, [note.id]);
  const active = Y4_W6_CONCEPTS.find((c) => c.id === selected) ?? Y4_W6_CONCEPTS[0];

  const sysLit = selected === 'overview' || selected === 'system-sw';
  const appLit = selected === 'overview' || selected === 'app-sw';

  return (
    <div>
      <PillSelector items={Y4_W6_CONCEPTS} selectedId={active.id} onSelect={setSelected} />
      <div style={{ marginBottom: '0.85rem' }}>
        <svg
          viewBox="0 0 820 210"
          role="img"
          aria-label="System Software and Application Software layers"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: '12px',
            background: 'rgba(11, 19, 36, 0.96)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
          }}
        >
          <g onClick={() => setSelected('app-sw')} style={{ cursor: 'pointer' }} opacity={appLit ? 1 : 0.42}>
            <rect x="40" y="18" width="740" height="56" rx="11" fill="rgba(167, 139, 250, 0.18)" stroke="#a78bfa" strokeWidth={selected === 'app-sw' ? 2.4 : 1.3} />
            <text x="410" y="42" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
              APPLICATION SOFTWARE (Performs Specific Tasks)
            </text>
            <text x="410" y="60" textAnchor="middle" fill="#ddd6fe" fontSize="10" fontWeight="700">
              Microsoft Word &middot; Microsoft Paint &middot; Calculator &middot; Web Browsers &middot; Computer Games
            </text>
          </g>

          <g onClick={() => setSelected('system-sw')} style={{ cursor: 'pointer' }} opacity={sysLit ? 1 : 0.42}>
            <rect x="40" y="84" width="740" height="56" rx="11" fill="rgba(52, 211, 153, 0.18)" stroke="#34d399" strokeWidth={selected === 'system-sw' ? 2.4 : 1.3} />
            <text x="410" y="108" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
              SYSTEM SOFTWARE / OPERATING SYSTEM (Controls &amp; Manages Computer)
            </text>
            <text x="410" y="126" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="700">
              Microsoft Windows &middot; Android &middot; iOS &middot; Linux
            </text>
          </g>

          <rect x="40" y="150" width="740" height="42" rx="10" fill="rgba(30, 41, 59, 0.85)" stroke="rgba(148, 163, 184, 0.35)" />
          <text x="410" y="175" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontWeight="700">
            PHYSICAL COMPUTER HARDWARE (Seen &amp; Touched — Managed by Software)
          </text>
        </svg>
      </div>
      <ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y4-W7: COMPUTER PEOPLEWARE (PROFESSIONALS VS END USERS)
// ============================================================================
const Y4_W7_CONCEPTS: Y4ConceptItem[] = [
  {
    id: 'all-people',
    label: 'Computer Peopleware',
    role: 'Main Definition',
    definition: 'Peopleware refers to the people who use, develop, operate, or maintain computer systems.',
    explanation: ['Peopleware is grouped into two main types: Computer Professionals and Computer End Users.'],
    accent: '#38bdf8',
  },
  {
    id: 'professionals',
    label: '1. Computer Professionals',
    role: 'Peopleware Type',
    definition: 'People who have specialised knowledge and training in computers.',
    explanation: ['They write software, design systems, and build or repair computer hardware.'],
    examples: 'Programmers, Software Developers, Software Engineers, System Analysts, Computer Engineers.',
    accent: '#38bdf8',
  },
  {
    id: 'end-users',
    label: '2. Computer End Users',
    role: 'Peopleware Type',
    definition: 'People who use computers to perform their daily activities.',
    explanation: ['They do not need to build computer systems; they use ready-made software to teach, heal, calculate, or study.'],
    examples: 'Teachers, Doctors, Lawyers, Accountants, Students.',
    accent: '#34d399',
  },
];

function Y4W7Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('all-people');
  useEffect(() => { setSelected('all-people'); }, [note.id]);
  const active = Y4_W7_CONCEPTS.find((c) => c.id === selected) ?? Y4_W7_CONCEPTS[0];

  const profLit = selected === 'all-people' || selected === 'professionals';
  const endLit = selected === 'all-people' || selected === 'end-users';

  return (
    <div>
      <PillSelector items={Y4_W7_CONCEPTS} selectedId={active.id} onSelect={setSelected} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem', marginBottom: '0.85rem' }}>
        <div
          onClick={() => setSelected('professionals')}
          style={{
            padding: '0.9rem',
            borderRadius: '12px',
            background: 'rgba(11, 19, 36, 0.92)',
            border: profLit ? '1.8px solid #38bdf8' : '1px solid rgba(148,163,184,0.2)',
            opacity: profLit ? 1 : 0.45,
            cursor: 'pointer',
          }}
        >
          <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#38bdf8', marginBottom: '0.4rem' }}>
            1. COMPUTER PROFESSIONALS (Specialised Training)
          </div>
          {['Programmers', 'Software Developers', 'Software Engineers', 'System Analysts', 'Computer Engineers'].map((p) => (
            <div key={p} style={{ fontSize: '0.82rem', color: '#f8fafc', padding: '0.24rem 0', borderBottom: '1px solid rgba(148,163,184,0.12)' }}>
              &bull; {p}
            </div>
          ))}
        </div>

        <div
          onClick={() => setSelected('end-users')}
          style={{
            padding: '0.9rem',
            borderRadius: '12px',
            background: 'rgba(11, 19, 36, 0.92)',
            border: endLit ? '1.8px solid #34d399' : '1px solid rgba(148,163,184,0.2)',
            opacity: endLit ? 1 : 0.45,
            cursor: 'pointer',
          }}
        >
          <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#34d399', marginBottom: '0.4rem' }}>
            2. COMPUTER END USERS (Daily Activities)
          </div>
          {['Teachers', 'Doctors', 'Lawyers', 'Accountants', 'Students'].map((u) => (
            <div key={u} style={{ fontSize: '0.82rem', color: '#f8fafc', padding: '0.24rem 0', borderBottom: '1px solid rgba(148,163,184,0.12)' }}>
              &bull; {u}
            </div>
          ))}
        </div>
      </div>
      <ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y4-W8: THE SYSTEM UNIT (4 EXTERNAL + 7 INTERNAL FEATURES WITH REAL PHOTOS)
// ============================================================================
const Y4_W8_PHOTOS: Y4PhotoItem[] = [
  { id: 'su-front', name: 'Power & Reset Buttons / Drive Bays', group: 'External Feature', targets: ['all-su', 'external'], accent: '#38bdf8', imageLocal: DIAGRAM_IMAGES.systemUnitFront.local, imageFallback: DIAGRAM_IMAGES.systemUnitFront.fallback, caption: 'Power button turns the computer on, Reset button restarts it, and Drive Bays hold optical/storage drives.' },
  { id: 'su-ports', name: 'Ports (USB, HDMI, Ethernet)', group: 'External Feature', targets: ['all-su', 'external'], accent: '#38bdf8', imageLocal: DIAGRAM_IMAGES.systemUnitPorts.local, imageFallback: DIAGRAM_IMAGES.systemUnitPorts.fallback, caption: 'Connection points used to connect external devices to the computer.' },
  { id: 'su-mobo', name: '1. Motherboard', group: 'Internal Feature', targets: ['all-su', 'internal'], accent: '#34d399', imageLocal: DIAGRAM_IMAGES.motherboard.local, imageFallback: DIAGRAM_IMAGES.motherboard.fallback, caption: 'The main circuit board that connects many of the computer’s components together.' },
  { id: 'su-hdd', name: '2. Hard Disk Drive', group: 'Internal Feature', targets: ['all-su', 'internal'], accent: '#fbbf24', imageLocal: DIAGRAM_IMAGES.hardDisk.local, imageFallback: DIAGRAM_IMAGES.hardDisk.fallback, caption: 'A storage device inside the system unit used to store data and programs.' },
  { id: 'su-fan', name: '3. Cooling Fan', group: 'Internal Feature', targets: ['all-su', 'internal'], accent: '#38bdf8', imageLocal: DIAGRAM_IMAGES.coolingFan.local, imageFallback: DIAGRAM_IMAGES.coolingFan.fallback, caption: 'Helps remove heat from computer components and prevent overheating.' },
  { id: 'su-cmos', name: '4. CMOS Battery', group: 'Internal Feature', targets: ['all-su', 'internal'], accent: '#a78bfa', imageLocal: DIAGRAM_IMAGES.cmosBattery.local, imageFallback: DIAGRAM_IMAGES.cmosBattery.fallback, caption: 'Provides power to maintain the real-time clock and system settings when turned off.' },
  { id: 'su-psu', name: '5. Power Supply Unit (PSU)', group: 'Internal Feature', targets: ['all-su', 'internal'], accent: '#f87171', imageLocal: DIAGRAM_IMAGES.psu.local, imageFallback: DIAGRAM_IMAGES.psu.fallback, caption: 'Supplies electrical power to the computer’s internal components.' },
  { id: 'su-lan', name: '6. LAN Card', group: 'Internal Feature', targets: ['all-su', 'internal'], accent: '#f472b6', imageLocal: DIAGRAM_IMAGES.lanCard.local, imageFallback: DIAGRAM_IMAGES.lanCard.fallback, caption: 'A hardware component that allows a computer to connect to a computer network.' },
  { id: 'su-cpu', name: '7. Processor (CPU)', group: 'Internal Feature', targets: ['all-su', 'internal'], accent: '#34d399', imageLocal: DIAGRAM_IMAGES.cpu.local, imageFallback: DIAGRAM_IMAGES.cpu.fallback, caption: 'Processes data and carries out instructions given to the computer.' },
];

const Y4_W8_CONCEPTS: Y4ConceptItem[] = [
  {
    id: 'all-su',
    label: 'The System Unit (Overview)',
    role: 'Main Housing',
    definition: 'The system unit is the main case of a desktop computer that contains important electronic components used to operate the computer. It is also called the computer case or computer casing.',
    explanation: ['Switch between External Features (seen outside) and Internal Features (found inside).'],
    accent: '#38bdf8',
  },
  {
    id: 'external',
    label: 'Part 1: External Features (4)',
    role: 'Outside the Case',
    definition: '1. Power Button (turns computer on) · 2. Reset Button (restarts computer) · 3. Ports (USB, HDMI, Ethernet) · 4. Drive Bays (hold storage or optical drives).',
    explanation: ['External features are parts of the system unit that can be seen from outside without opening the casing.'],
    accent: '#38bdf8',
  },
  {
    id: 'internal',
    label: 'Part 2: Internal Features (7)',
    role: 'Inside the Case',
    definition: '1. Motherboard · 2. Hard Disk Drive · 3. Cooling Fan · 4. CMOS Battery · 5. Power Supply Unit (PSU) · 6. LAN Card · 7. Processor (CPU).',
    explanation: ['Internal features are electronic components safely protected inside the system unit casing.'],
    accent: '#34d399',
  },
];

function Y4W8Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('all-su');
  useEffect(() => { setSelected('all-su'); }, [note.id]);
  const active = Y4_W8_CONCEPTS.find((c) => c.id === selected) ?? Y4_W8_CONCEPTS[0];

  return (
    <div>
      <PillSelector items={Y4_W8_CONCEPTS} selectedId={active.id} onSelect={setSelected} />
      <RealPhotoGallery title="Real External & Internal System Unit Features" items={Y4_W8_PHOTOS} activeTarget={active.id} />
      <ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y4-W9: MICROSOFT PAINT (4 PARTS OF THE PAINT ENVIRONMENT)
// ============================================================================
const Y4_W9_CONCEPTS: Y4ConceptItem[] = [
  {
    id: 'all-paint',
    label: 'Microsoft Paint Window',
    role: 'Overview',
    definition: 'Microsoft Paint is a computer program used to create, edit, and colour pictures and drawings.',
    explanation: ['Click any of the 4 parts of the Paint environment below to see where it sits and what it does.'],
    accent: '#38bdf8',
  },
  {
    id: 'toolbox',
    label: '1. Toolbox',
    role: 'Paint Part',
    definition: 'Contains tools used for drawing and editing in Microsoft Paint.',
    explanation: ['Includes the pencil, brush, eraser, fill bucket, text tool, and shapes.'],
    accent: '#38bdf8',
  },
  {
    id: 'options',
    label: '2. Options',
    role: 'Paint Part',
    definition: 'Displays settings for the selected tool, such as line thickness or brush size.',
    explanation: ['Choosing a thicker line or wider brush changes how the active tool draws on the canvas.'],
    accent: '#fbbf24',
  },
  {
    id: 'colour-box',
    label: '3. Colour Box',
    role: 'Paint Part',
    definition: 'Used to select colours for drawing and filling shapes.',
    explanation: ['Contains colour swatches so you can pick foreground and background colours.'],
    accent: '#f472b6',
  },
  {
    id: 'work-area',
    label: '4. Work Area',
    role: 'Paint Part',
    definition: 'The area where drawings and pictures are created or edited.',
    explanation: ['This large white canvas in the middle of the window is where your artwork appears.'],
    accent: '#34d399',
  },
];

function Y4W9Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('all-paint');
  useEffect(() => { setSelected('all-paint'); }, [note.id]);
  const active = Y4_W9_CONCEPTS.find((c) => c.id === selected) ?? Y4_W9_CONCEPTS[0];
  const isLit = (id: string) => selected === 'all-paint' || selected === id;

  const paletteTop = ['#000000', '#7f7f7f', '#880015', '#ed1c24', '#ff7f27', '#fff200', '#22b14c', '#00a2e8', '#3f48cc', '#a349a4'];
  const paletteBot = ['#ffffff', '#c3c3c3', '#b97a57', '#ffaec9', '#ffc90e', '#efe4b0', '#b5e61d', '#99d9ea', '#7092be', '#c8bfe7'];

  return (
    <div>
      <PillSelector items={Y4_W9_CONCEPTS} selectedId={active.id} onSelect={setSelected} />
      <div style={{ marginBottom: '0.85rem' }}>
        <svg
          viewBox="0 0 860 430"
          role="img"
          aria-label="Realistic Microsoft Paint desktop window showing Toolbox, Options, Colour Box, and Work Area"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: '12px',
            background: '#0f172a',
            border: '1px solid rgba(148, 163, 184, 0.3)',
          }}
        >
          <defs>
            <linearGradient id="paintTitleGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#eff6ff" />
              <stop offset="100%" stopColor="#dbeafe" />
            </linearGradient>
            <linearGradient id="paintRibbonGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
            <linearGradient id="paintSkyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#e0f2fe" />
            </linearGradient>
          </defs>

          {/* Outer Desktop Window Frame */}
          <rect x="12" y="10" width="836" height="410" rx="10" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />

          {/* Windows Title Bar */}
          <path d="M 12 20 Q 12 10 22 10 L 838 10 Q 848 10 848 20 L 848 40 L 12 40 Z" fill="url(#paintTitleGrad)" />
          {/* Paint Palette Icon */}
          <ellipse cx="30" cy="25" rx="9" ry="7" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.3" />
          <circle cx="27" cy="23" r="1.6" fill="#ef4444" />
          <circle cx="32" cy="22" r="1.6" fill="#3b82f6" />
          <circle cx="33" cy="27" r="1.6" fill="#22c55e" />
          {/* Quick Access Icons (Save, Undo, Redo) */}
          <rect x="47" y="18" width="13" height="13" rx="2" fill="#2563eb" />
          <rect x="50" y="19" width="7" height="4" fill="#ffffff" />
          <path d="M 73 25 C 68 25, 67 20, 72 20 L 75 20" fill="none" stroke="#475569" strokeWidth="1.6" />
          <polygon points="75,17 79,20 75,23" fill="#475569" />
          <path d="M 88 25 C 93 25, 94 20, 89 20 L 86 20" fill="none" stroke="#94a3b8" strokeWidth="1.6" />
          <line x1="102" y1="16" x2="102" y2="34" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="114" y="29" fill="#1e293b" fontSize="12" fontWeight="700">Untitled - Paint</text>

          {/* Window Controls (-, [], X) */}
          <line x1="762" y1="26" x2="773" y2="26" stroke="#334155" strokeWidth="1.6" />
          <rect x="794" y="20" width="11" height="10" fill="none" stroke="#334155" strokeWidth="1.5" />
          <rect x="818" y="13" width="26" height="23" rx="4" fill="#ef4444" />
          <line x1="827" y1="20" x2="835" y2="28" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="835" y1="20" x2="827" y2="28" stroke="#ffffff" strokeWidth="1.8" />

          {/* Menu Tabs Strip (File | Home | View) */}
          <rect x="12" y="40" width="836" height="24" fill="#f8fafc" />
          <rect x="16" y="42" width="46" height="22" rx="3" fill="#2563eb" />
          <text x="39" y="57" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">File</text>
          <rect x="66" y="42" width="54" height="22" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="93" y="57" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">Home</text>
          <text x="145" y="57" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">View</text>
          <line x1="12" y1="64" x2="848" y2="64" stroke="#cbd5e1" strokeWidth="1.2" />

          {/* Ribbon Background */}
          <rect x="12" y="64" width="836" height="98" fill="url(#paintRibbonGrad)" />
          <line x1="12" y1="162" x2="848" y2="162" stroke="#94a3b8" strokeWidth="1.4" />

          {/* Clipboard Miniature Group on Left */}
          <g opacity="0.85">
            <rect x="20" y="72" width="34" height="44" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
            <rect x="28" y="69" width="18" height="7" rx="2" fill="#92400e" />
            <rect x="26" y="84" width="22" height="24" rx="2" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
            <text x="37" y="130" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="700">Paste</text>
            <text x="37" y="155" textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="700">Clipboard</text>
            <line x1="62" y1="70" x2="62" y2="156" stroke="#cbd5e1" strokeWidth="1.2" />
          </g>

          {/* 1. TOOLBOX (Tools & Shapes) */}
          <g onClick={() => setSelected('toolbox')} style={{ cursor: 'pointer' }} opacity={isLit('toolbox') ? 1 : 0.36}>
            <rect
              x="68"
              y="68"
              width="290"
              height="90"
              rx="7"
              fill={selected === 'toolbox' ? 'rgba(14, 165, 233, 0.14)' : 'rgba(255,255,255,0.6)'}
              stroke={selected === 'toolbox' ? '#0284c7' : '#94a3b8'}
              strokeWidth={selected === 'toolbox' ? 2.6 : 1.1}
            />
            {/* Row 1 Tool Icons: Pencil, Fill Bucket, Text A */}
            <rect x="78" y="75" width="24" height="22" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.3" />
            <polygon points="84,92 93,80 96,83 87,95" fill="#f59e0b" stroke="#78350f" strokeWidth="1" />
            <rect x="107" y="75" width="24" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <polygon points="114,84 122,79 126,86 118,91" fill="#38bdf8" stroke="#0369a1" strokeWidth="1" />
            <path d="M 113 87 Q 111 93 114 94" fill="none" stroke="#0284c7" strokeWidth="1.8" />
            <rect x="136" y="75" width="24" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="148" y="91" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="900" fontFamily="serif">A</text>

            {/* Row 2 Tool Icons: Eraser, Color Picker, Magnifier */}
            <rect x="78" y="101" width="24" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <polygon points="83,115 91,107 97,112 89,120" fill="#f472b6" stroke="#9d174d" strokeWidth="1" />
            <rect x="107" y="101" width="24" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="114" y1="117" x2="124" y2="107" stroke="#334155" strokeWidth="2.2" />
            <rect x="136" y="101" width="24" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <circle cx="146" cy="110" r="5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" />
            <line x1="150" y1="114" x2="155" y2="119" stroke="#334155" strokeWidth="2" />

            {/* Brushes Button */}
            <rect x="168" y="75" width="42" height="48" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.1" />
            <path d="M 183 103 L 194 82 L 198 85 L 187 106 Z" fill="#b45309" />
            <path d="M 181 106 C 179 111, 185 113, 187 107 Z" fill="#ef4444" />
            <text x="189" y="119" textAnchor="middle" fill="#1e293b" fontSize="8.5" fontWeight="700">Brushes</text>

            {/* Shapes Mini-Box inside Toolbox */}
            <rect x="218" y="75" width="132" height="48" rx="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
            <line x1="227" y1="93" x2="241" y2="81" stroke="#0f172a" strokeWidth="1.8" />
            <ellipse cx="256" cy="87" rx="8" ry="6" fill="none" stroke="#0284c7" strokeWidth="1.8" />
            <rect x="271" y="81" width="14" height="11" fill="none" stroke="#16a34a" strokeWidth="1.8" />
            <polygon points="299,80 291,93 307,93" fill="none" stroke="#d97706" strokeWidth="1.8" />
            <polygon points="325,80 328,85 334,85 329,89 331,94 325,91 319,94 321,89 316,85 322,85" fill="#fde047" stroke="#ca8a04" strokeWidth="1.2" />
            <rect x="226" y="102" width="16" height="12" rx="3" fill="none" stroke="#7c3aed" strokeWidth="1.6" />
            <polygon points="256,101 264,107 256,114 248,107" fill="none" stroke="#e11d48" strokeWidth="1.6" />
            <path d="M 273 107 Q 280 99 287 107 T 301 107" fill="none" stroke="#0f172a" strokeWidth="1.7" />
            <text x="326" y="112" textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="700">Shapes</text>

            <rect x="130" y="135" width="166" height="19" rx="9.5" fill="#0284c7" />
            <text x="213" y="148" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">1. TOOLBOX (Tools &amp; Shapes)</text>
          </g>

          {/* 2. OPTIONS (Size / Line Thickness & Outline/Fill) */}
          <g onClick={() => setSelected('options')} style={{ cursor: 'pointer' }} opacity={isLit('options') ? 1 : 0.36}>
            <rect
              x="366"
              y="68"
              width="148"
              height="90"
              rx="7"
              fill={selected === 'options' ? 'rgba(245, 158, 11, 0.16)' : 'rgba(255,255,255,0.6)'}
              stroke={selected === 'options' ? '#d97706' : '#94a3b8'}
              strokeWidth={selected === 'options' ? 2.6 : 1.1}
            />
            {/* Line Thickness Selector Preview */}
            <rect x="376" y="75" width="66" height="50" rx="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
            <line x1="384" y1="84" x2="434" y2="84" stroke="#0f172a" strokeWidth="1.2" />
            <rect x="380" y="90" width="58" height="10" rx="2" fill="#dbeafe" stroke="#2563eb" strokeWidth="1" />
            <line x1="384" y1="95" x2="434" y2="95" stroke="#1d4ed8" strokeWidth="3" />
            <line x1="384" y1="106" x2="434" y2="106" stroke="#0f172a" strokeWidth="5" />
            <line x1="384" y1="117" x2="434" y2="117" stroke="#0f172a" strokeWidth="7" />

            {/* Outline & Fill Selectors */}
            <rect x="448" y="75" width="58" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="477" y="89" textAnchor="middle" fill="#1e293b" fontSize="8.8" fontWeight="700">Outline &#9662;</text>
            <rect x="448" y="103" width="58" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="477" y="117" textAnchor="middle" fill="#1e293b" fontSize="8.8" fontWeight="700">Fill &#9662;</text>

            <rect x="388" y="135" width="104" height="19" rx="9.5" fill="#d97706" />
            <text x="440" y="148" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">2. OPTIONS (Size)</text>
          </g>

          {/* 3. COLOUR BOX (Color 1, Color 2 & 20-Swatch Palette) */}
          <g onClick={() => setSelected('colour-box')} style={{ cursor: 'pointer' }} opacity={isLit('colour-box') ? 1 : 0.36}>
            <rect
              x="522"
              y="68"
              width="318"
              height="90"
              rx="7"
              fill={selected === 'colour-box' ? 'rgba(236, 72, 153, 0.14)' : 'rgba(255,255,255,0.6)'}
              stroke={selected === 'colour-box' ? '#db2777' : '#94a3b8'}
              strokeWidth={selected === 'colour-box' ? 2.6 : 1.1}
            />
            {/* Color 1 & Color 2 Active Boxes */}
            <rect x="532" y="75" width="36" height="50" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.3" />
            <rect x="540" y="80" width="20" height="20" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="1" />
            <text x="550" y="111" textAnchor="middle" fill="#0f172a" fontSize="7.5" fontWeight="800">Color 1</text>

            <rect x="573" y="75" width="36" height="50" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
            <rect x="581" y="80" width="20" height="20" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
            <text x="591" y="111" textAnchor="middle" fill="#475569" fontSize="7.5" fontWeight="700">Color 2</text>

            {/* 2x10 Colour Swatch Grid */}
            {paletteTop.map((hex, i) => (
              <rect
                key={'pt-' + hex}
                x={617 + i * 21.5}
                y="77"
                width="18"
                height="18"
                rx="2.5"
                fill={hex}
                stroke="#64748b"
                strokeWidth="1"
              />
            ))}
            {paletteBot.map((hex, i) => (
              <rect
                key={'pb-' + hex}
                x={617 + i * 21.5}
                y="101"
                width="18"
                height="18"
                rx="2.5"
                fill={hex}
                stroke="#64748b"
                strokeWidth="1"
              />
            ))}

            <rect x="605" y="135" width="152" height="19" rx="9.5" fill="#db2777" />
            <text x="681" y="148" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">3. COLOUR BOX (Palette)</text>
          </g>

          {/* 4. WORK AREA (White Drawing Canvas with Resize Handles & Picture) */}
          <g onClick={() => setSelected('work-area')} style={{ cursor: 'pointer' }} opacity={isLit('work-area') ? 1 : 0.36}>
            {/* Canvas Drop Shadow */}
            <rect x="34" y="177" width="764" height="212" rx="4" fill="#94a3b8" opacity="0.5" />
            {/* White Drawing Sheet */}
            <rect
              x="30"
              y="173"
              width="764"
              height="212"
              rx="3"
              fill="#ffffff"
              stroke={selected === 'work-area' ? '#059669' : '#64748b'}
              strokeWidth={selected === 'work-area' ? 3 : 1.3}
            />
            {/* Canvas Resize Handles (authentic Paint detail) */}
            <rect x="409" y="382" width="6" height="6" fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />
            <rect x="791" y="276" width="6" height="6" fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />
            <rect x="791" y="382" width="6" height="6" fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />

            {/* Sky & Grass Scene inside the Canvas */}
            <rect x="44" y="185" width="430" height="188" rx="4" fill="url(#paintSkyGrad)" />
            <rect x="44" y="330" width="430" height="43" rx="3" fill="#4ade80" />
            {/* Sun with Rays */}
            <circle cx="412" cy="222" r="22" fill="#facc15" stroke="#eab308" strokeWidth="2" />
            {/* Fluffy Cloud */}
            <circle cx="115" cy="218" r="14" fill="#ffffff" />
            <circle cx="132" cy="214" r="17" fill="#ffffff" />
            <circle cx="150" cy="219" r="13" fill="#ffffff" />
            {/* House Drawing */}
            <rect x="155" y="268" width="128" height="72" fill="#fef08a" stroke="#1e293b" strokeWidth="2.2" />
            <polygon points="143,268 219,218 295,268" fill="#ef4444" stroke="#1e293b" strokeWidth="2.2" />
            <rect x="206" y="298" width="26" height="42" fill="#92400e" stroke="#1e293b" strokeWidth="1.8" />
            <circle cx="227" cy="320" r="2.2" fill="#fde047" />
            <rect x="170" y="286" width="24" height="22" fill="#bae6fd" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="182" y1="286" x2="182" y2="308" stroke="#1e293b" strokeWidth="1.4" />
            <line x1="170" y1="297" x2="194" y2="297" stroke="#1e293b" strokeWidth="1.4" />
            <rect x="244" y="286" width="24" height="22" fill="#bae6fd" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="256" y1="286" x2="256" y2="308" stroke="#1e293b" strokeWidth="1.4" />
            <line x1="244" y1="297" x2="268" y2="297" stroke="#1e293b" strokeWidth="1.4" />
            {/* Tree beside House */}
            <rect x="334" y="294" width="16" height="46" fill="#78350f" stroke="#1e293b" strokeWidth="1.6" />
            <circle cx="342" cy="276" r="26" fill="#22c55e" stroke="#15803d" strokeWidth="1.8" />

            {/* Right-side Callout Info inside Canvas */}
            <rect x="498" y="205" width="276" height="148" rx="10" fill="#f0fdf4" stroke="#10b981" strokeWidth="1.6" />
            <rect x="524" y="218" width="224" height="24" rx="12" fill="#059669" />
            <text x="636" y="234" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">4. WORK AREA (Canvas)</text>
            <text x="636" y="264" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">
              White Drawing &amp; Painting Space
            </text>
            <text x="636" y="285" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="600">
              Students draw shapes, brush strokes,
            </text>
            <text x="636" y="302" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="600">
              and fill pictures with colour here.
            </text>
            <text x="636" y="332" textAnchor="middle" fill="#047857" fontSize="9.8" fontWeight="800">
              Click any part above or here to inspect
            </text>
          </g>

          {/* Bottom Paint Status Bar */}
          <path d="M 12 396 L 848 396 L 848 410 Q 848 420 838 420 L 22 420 Q 12 420 12 410 Z" fill="#f1f5f9" />
          <line x1="12" y1="396" x2="848" y2="396" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="28" y="412" fill="#475569" fontSize="9.5" fontWeight="700">640 &times; 400px &nbsp;&nbsp;|&nbsp;&nbsp; Ready</text>
          <text x="828" y="412" textAnchor="end" fill="#475569" fontSize="9.5" fontWeight="700">100% &nbsp; &minus; &mdash;|&mdash; +</text>
        </svg>
      </div>
      <ConceptCard item={active} />
    </div>
  );
}

export function isYear4Note(note?: WeeklyLessonNote): boolean {
  return Boolean(note && typeof note.id === 'string' && note.id.startsWith('NOTE-Y4-'));
}

export function Year4LessonDiagram({ note }: { note: WeeklyLessonNote }) {
  return (
    <div
      style={{
        marginTop: '1rem',
        marginBottom: '1rem',
        padding: '1rem',
        borderRadius: '14px',
        background: 'rgba(15, 23, 42, 0.75)',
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
        Visual Diagram &middot; {note.topic}
      </div>

      {note.id === 'NOTE-Y4-W1' && <Y4W1Diagram note={note} />}
      {note.id === 'NOTE-Y4-W2' && <Y4W2Diagram note={note} />}
      {note.id === 'NOTE-Y4-W3' && <Y4W3Diagram note={note} />}
      {note.id === 'NOTE-Y4-W4' && <Y4W4Diagram note={note} />}
      {note.id === 'NOTE-Y4-W5' && <Y4W5Diagram note={note} />}
      {note.id === 'NOTE-Y4-W6' && <Y4W6Diagram note={note} />}
      {note.id === 'NOTE-Y4-W7' && <Y4W7Diagram note={note} />}
      {note.id === 'NOTE-Y4-W8' && <Y4W8Diagram note={note} />}
      {note.id === 'NOTE-Y4-W9' && <Y4W9Diagram note={note} />}
    </div>
  );
}
