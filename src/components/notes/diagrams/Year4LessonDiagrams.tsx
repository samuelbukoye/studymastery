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
// NOTE-Y4-W1: THE COMPUTER & ITS 5 CHARACTERISTICS
// ============================================================================
const Y4_W1_CONCEPTS: Y4ConceptItem[] = [
  {
    id: 'overview',
    label: 'What is a Computer?',
    role: 'Main Definition',
    definition:
      'A computer is an electronic device which accepts data as input, processes it under a set of instructions called programs, and gives out result called information.',
    explanation: [
      'Every computer follows three simple steps: first it takes in raw data (Input), then it works on that data following stored programs (Process), and finally it shows you the useful answer (Output / Information).',
    ],
    examples: 'Typing numbers (Data) -> Calculator program adds them (Process) -> Answer shown on screen (Information).',
    accent: '#38bdf8',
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

const Y4_W1_PHOTOS: Y4PhotoItem[] = [
  {
    id: 'y4w1-desktop',
    name: 'Desktop Computer System',
    group: 'Complete Computer',
    targets: ['overview', 'speed', 'accuracy', 'diligence', 'versatility', 'storage'],
    accent: '#38bdf8',
    imageLocal: DIAGRAM_IMAGES.desktopComputer.local,
    imageFallback: DIAGRAM_IMAGES.desktopComputer.fallback,
    caption: 'A complete computer system made up of the monitor, system unit, keyboard, and mouse working together.',
  },
  {
    id: 'y4w1-diagram',
    name: 'Parts of a Computer System',
    group: 'Labeled Diagram',
    targets: ['overview', 'speed', 'accuracy', 'diligence', 'versatility', 'storage'],
    accent: '#34d399',
    imageLocal: DIAGRAM_IMAGES.computerSystemDiagram.local,
    imageFallback: DIAGRAM_IMAGES.computerSystemDiagram.fallback,
    caption: 'Labeled diagram showing how input, processing, storage, and output parts connect in a computer.',
  },
];
function Y4W1Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('overview');
  useEffect(() => { setSelected('overview'); }, [note.id]);
  const active = Y4_W1_CONCEPTS.find((c) => c.id === selected) ?? Y4_W1_CONCEPTS[0];

  const chars = [
    { id: 'speed', title: '1. Speed', sub: 'Faster than humans', color: '#34d399', x: 24 },
    { id: 'accuracy', title: '2. Accuracy', sub: 'Exact results', color: '#38bdf8', x: 180 },
    { id: 'diligence', title: '3. Diligence', sub: 'Never gets tired', color: '#fbbf24', x: 336 },
    { id: 'versatility', title: '4. Versatility', sub: 'Many tasks at once', color: '#a78bfa', x: 492 },
    { id: 'storage', title: '5. Storage', sub: 'Holds huge files', color: '#f472b6', x: 648 },
  ];

  return (
    <div>
      <PillSelector items={Y4_W1_CONCEPTS} selectedId={active.id} onSelect={setSelected} />
      <div style={{ marginBottom: '0.85rem' }}>
        <svg
          viewBox="0 0 820 232"
          role="img"
          aria-label="How a computer works and its five characteristics"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: '12px',
            background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.96) 0%, rgba(11, 19, 36, 0.98) 100%)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
          }}
        >
          {/* IPO Flow Row */}
          <rect x="24" y="16" width="210" height="86" rx="12" fill="rgba(56, 189, 248, 0.14)" stroke={active.id === 'overview' ? '#38bdf8' : 'rgba(148,163,184,0.35)'} strokeWidth={active.id === 'overview' ? 2.4 : 1.2} />
          <text x="129" y="42" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800">1. INPUT (DATA)</text>
          <text x="129" y="62" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700">Accepts raw data</text>
          <text x="129" y="80" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">Numbers, words, clicks</text>

          <path d="M 240 59 L 296 59" stroke="#38bdf8" strokeWidth="3" />
          <polygon points="296,53 308,59 296,65" fill="#38bdf8" />

          <rect x="312" y="16" width="210" height="86" rx="12" fill="rgba(167, 139, 250, 0.16)" stroke={active.id === 'overview' ? '#a78bfa' : 'rgba(148,163,184,0.35)'} strokeWidth={active.id === 'overview' ? 2.4 : 1.2} />
          <text x="417" y="42" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="800">2. PROCESS (PROGRAMS)</text>
          <text x="417" y="62" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700">Follows instructions</text>
          <text x="417" y="80" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">Electronic processing</text>

          <path d="M 528 59 L 584 59" stroke="#34d399" strokeWidth="3" />
          <polygon points="584,53 596,59 584,65" fill="#34d399" />

          <rect x="600" y="16" width="196" height="86" rx="12" fill="rgba(52, 211, 153, 0.14)" stroke={active.id === 'overview' ? '#34d399' : 'rgba(148,163,184,0.35)'} strokeWidth={active.id === 'overview' ? 2.4 : 1.2} />
          <text x="698" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="800">3. OUTPUT (INFORMATION)</text>
          <text x="698" y="62" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700">Gives out results</text>
          <text x="698" y="80" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">Useful information</text>

          {/* 5 Characteristics Row */}
          <text x="410" y="128" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="800" letterSpacing="0.06em">
            FIVE CHARACTERISTICS OF A COMPUTER (CLICK TO INSPECT)
          </text>
          {chars.map((ch) => {
            const lit = active.id === 'overview' || active.id === ch.id;
            return (
              <g key={ch.id} onClick={() => setSelected(ch.id)} style={{ cursor: 'pointer' }} opacity={lit ? 1 : 0.42}>
                <rect
                  x={ch.x}
                  y="140"
                  width="148"
                  height="74"
                  rx="10"
                  fill={active.id === ch.id ? 'rgba(30, 41, 59, 0.96)' : 'rgba(15, 23, 42, 0.88)'}
                  stroke={ch.color}
                  strokeWidth={active.id === ch.id ? 2.4 : 1.2}
                />
                <text x={ch.x + 74} y="170" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
                  {ch.title}
                </text>
                <text x={ch.x + 74} y="190" textAnchor="middle" fill={ch.color} fontSize="9.2" fontWeight="700">
                  {ch.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <RealPhotoGallery title="The Computer System (Real Setup & Labeled Parts)" items={Y4_W1_PHOTOS} activeTarget={active.id} />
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

  return (
    <div>
      <PillSelector items={Y4_W9_CONCEPTS} selectedId={active.id} onSelect={setSelected} />
      <div style={{ marginBottom: '0.85rem' }}>
        <svg
          viewBox="0 0 820 270"
          role="img"
          aria-label="Annotated Microsoft Paint environment showing Toolbox, Options, Colour Box, and Work Area"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: '12px',
            background: '#0b1324',
            border: '1px solid rgba(148, 163, 184, 0.25)',
          }}
        >
          {/* Title Bar */}
          <rect x="20" y="14" width="780" height="28" rx="7" fill="#1e293b" />
          <text x="36" y="32" fill="#f8fafc" fontSize="11" fontWeight="800">Untitled - Microsoft Paint</text>

          {/* Ribbon Bar: Toolbox + Options + Colour Box */}
          {/* 1. TOOLBOX */}
          <g onClick={() => setSelected('toolbox')} style={{ cursor: 'pointer' }} opacity={isLit('toolbox') ? 1 : 0.4}>
            <rect x="20" y="48" width="230" height="66" rx="9" fill="rgba(56, 189, 248, 0.16)" stroke="#38bdf8" strokeWidth={selected === 'toolbox' ? 2.6 : 1.4} />
            <text x="135" y="72" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">1. TOOLBOX</text>
            <text x="135" y="92" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontWeight="700">Pencil &middot; Brush &middot; Eraser &middot; Fill &middot; Shapes</text>
          </g>

          {/* 2. OPTIONS */}
          <g onClick={() => setSelected('options')} style={{ cursor: 'pointer' }} opacity={isLit('options') ? 1 : 0.4}>
            <rect x="260" y="48" width="220" height="66" rx="9" fill="rgba(251, 191, 36, 0.16)" stroke="#fbbf24" strokeWidth={selected === 'options' ? 2.6 : 1.4} />
            <text x="370" y="72" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">2. OPTIONS</text>
            <text x="370" y="92" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">Line Thickness &middot; Brush Size</text>
          </g>

          {/* 3. COLOUR BOX */}
          <g onClick={() => setSelected('colour-box')} style={{ cursor: 'pointer' }} opacity={isLit('colour-box') ? 1 : 0.4}>
            <rect x="490" y="48" width="310" height="66" rx="9" fill="rgba(244, 114, 182, 0.16)" stroke="#f472b6" strokeWidth={selected === 'colour-box' ? 2.6 : 1.4} />
            <text x="645" y="68" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">3. COLOUR BOX</text>
            {['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#ffffff', '#0f172a'].map((c, idx) => (
              <rect key={c} x={522 + idx * 31} y="78" width="24" height="24" rx="4" fill={c} stroke="#cbd5e1" strokeWidth="1" />
            ))}
          </g>

          {/* 4. WORK AREA */}
          <g onClick={() => setSelected('work-area')} style={{ cursor: 'pointer' }} opacity={isLit('work-area') ? 1 : 0.4}>
            <rect x="20" y="124" width="780" height="132" rx="10" fill="#f8fafc" stroke="#34d399" strokeWidth={selected === 'work-area' ? 3.2 : 1.8} />
            <text x="410" y="154" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">4. WORK AREA (Drawing Canvas)</text>
            {/* Sample kid-friendly house & sun drawing inside canvas */}
            <circle cx="660" cy="168" r="18" fill="#fbbf24" />
            <rect x="180" y="188" width="96" height="52" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
            <polygon points="172,188 228,154 284,188" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
            <rect x="216" y="212" width="24" height="28" fill="#fde68a" stroke="#0f172a" strokeWidth="1.5" />
            <text x="470" y="212" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
              Create, edit, and colour pictures here
            </text>
          </g>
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
