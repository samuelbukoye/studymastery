'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { WeeklyLessonNote } from '@/types/tia';
import { DIAGRAM_IMAGES } from '@/data/diagramImageManifest';

type W5HighlightTarget =
  | 'all-types'
  | 'analogue'
  | 'continuous'
  | 'digital'
  | 'binary'
  | 'hybrid';

interface W5ConceptItem {
  id: string;
  label: string;
  role: string;
  definition: string;
  explanation: string[];
  examples?: string;
  highlight: W5HighlightTarget;
}

interface RealTypeExample {
  id: string;
  name: string;
  category: 'Analogue' | 'Digital' | 'Hybrid';
  targets: W5HighlightTarget[];
  accent: string;
  imageLocal: string;
  imageFallback: string;
  caption: string;
}

const REAL_TYPE_EXAMPLES: RealTypeExample[] = [
  {
    id: 'analogue-thermometer',
    name: 'Analogue Thermometer',
    category: 'Analogue',
    targets: ['all-types', 'analogue', 'continuous'],
    accent: '#34d399',
    imageLocal: DIAGRAM_IMAGES.analogueThermometer.local,
    imageFallback: DIAGRAM_IMAGES.analogueThermometer.fallback,
    caption: 'Liquid rises smoothly along a continuous temperature scale.',
  },
  {
    id: 'automobile-speedometer',
    name: 'Automobile Speedometer',
    category: 'Analogue',
    targets: ['all-types', 'analogue', 'continuous'],
    accent: '#34d399',
    imageLocal: DIAGRAM_IMAGES.automobileSpeedometer.local,
    imageFallback: DIAGRAM_IMAGES.automobileSpeedometer.fallback,
    caption: 'A moving needle shows continuous changes in vehicle speed.',
  },
  {
    id: 'digital-laptop',
    name: 'Laptop Computer',
    category: 'Digital',
    targets: ['all-types', 'digital', 'binary'],
    accent: '#38bdf8',
    imageLocal: DIAGRAM_IMAGES.digitalLaptop.local,
    imageFallback: DIAGRAM_IMAGES.digitalLaptop.fallback,
    caption: 'Processes numbers, text, and programs using binary digits (0 and 1).',
  },
  {
    id: 'digital-smartphone',
    name: 'Smartphone',
    category: 'Digital',
    targets: ['all-types', 'digital', 'binary'],
    accent: '#38bdf8',
    imageLocal: DIAGRAM_IMAGES.digitalSmartphone.local,
    imageFallback: DIAGRAM_IMAGES.digitalSmartphone.fallback,
    caption: 'A pocket digital computer handling apps, messages, and exact digits.',
  },
  {
    id: 'hybrid-hospital-monitor',
    name: 'Hospital Monitoring System',
    category: 'Hybrid',
    targets: ['all-types', 'hybrid'],
    accent: '#a78bfa',
    imageLocal: DIAGRAM_IMAGES.hybridHospitalMonitor.local,
    imageFallback: DIAGRAM_IMAGES.hybridHospitalMonitor.fallback,
    caption: 'Senses continuous patient vital signs and displays exact digital numbers.',
  },
  {
    id: 'hybrid-petrol-pump',
    name: 'Petrol Pump System',
    category: 'Hybrid',
    targets: ['all-types', 'hybrid'],
    accent: '#a78bfa',
    imageLocal: DIAGRAM_IMAGES.hybridPetrolPump.local,
    imageFallback: DIAGRAM_IMAGES.hybridPetrolPump.fallback,
    caption: 'Measures continuous fuel flow while computing exact litres and price digitally.',
  },
];

const W5_CONCEPTS: W5ConceptItem[] = [
  {
    id: 'all-types',
    label: 'Classification by Type',
    role: 'Main Topic',
    definition:
      'Computers are classified by type into three main groups based on the kind of data they process: Analogue, Digital, and Hybrid computers.',
    explanation: [
      'Not every computer works with numbers the same way. Some measure smooth, constantly changing physical quantities, others count using exact binary digits (0 and 1), and some combine both approaches in one machine.',
    ],
    examples: 'Analogue computers, Digital computers, and Hybrid computers.',
    highlight: 'all-types',
  },
  {
    id: 'analogue',
    label: 'Analogue Computer',
    role: 'Computer Type',
    definition:
      'An analogue computer processes continuous data such as temperature, speed, and pressure.',
    explanation: [
      'Instead of counting in separate steps, an analogue computer measures physical changes smoothly as they rise and fall — like the moving needle on a car speedometer or the liquid rising inside an analogue thermometer.',
    ],
    examples: 'Analogue thermometer and automobile speedometer.',
    highlight: 'analogue',
  },
  {
    id: 'continuous',
    label: 'Continuous Data',
    role: 'Key Term',
    definition:
      'Data that changes smoothly and steadily over time without jumping in separate steps.',
    explanation: [
      'Continuous means flowing without breaks. As a car speeds up from 40 to 60 km/h, its speed passes smoothly through every single value in between — that smooth flow is continuous data.',
    ],
    examples: 'Temperature, speed, and pressure.',
    highlight: 'continuous',
  },
  {
    id: 'digital',
    label: 'Digital Computer',
    role: 'Computer Type',
    definition:
      'A digital computer processes data using numbers and symbols, representing all data with binary digits: 0 and 1.',
    explanation: [
      'Every letter you type, picture you view, or score you earn on a digital computer is converted into tiny electronic patterns of 0s and 1s. Because it works with exact digits, it is fast, accurate, and great for everyday tasks.',
    ],
    examples: 'Desktop computer, laptop, and smartphone.',
    highlight: 'digital',
  },
  {
    id: 'binary',
    label: 'Binary Digits (0 and 1)',
    role: 'Key Term',
    definition:
      'The two-digit number system (0 and 1) that digital computers use to represent and process all data.',
    explanation: [
      'Binary means made of two parts. Inside a digital computer, millions of tiny electronic switches represent 0 (OFF) and 1 (ON), combining together to store numbers, text, sound, and video.',
    ],
    highlight: 'binary',
  },
  {
    id: 'hybrid',
    label: 'Hybrid Computer',
    role: 'Computer Type',
    definition:
      'A hybrid computer combines the features of both analogue and digital computers.',
    explanation: [
      'Hybrid means a combination of two different things working together as one. A hybrid computer uses analogue sensors to measure continuous real-world data, then uses digital processing to calculate and show exact numbers on a screen.',
      'For example, a petrol pump measures the continuous flow of fuel while its digital screen displays the exact litres and cost, and hospital monitors read a patient heartbeat while showing exact digital numbers to doctors.',
    ],
    examples: 'Hospital monitoring systems, petrol pump systems, and industrial control systems.',
    highlight: 'hybrid',
  },
];

function ClassificationByTypeSvg({ highlight }: { highlight: W5HighlightTarget }) {
  const isLit = (targets: W5HighlightTarget[]) => targets.includes(highlight);

  const cardStyle = (active: boolean, accent: string) => ({
    fill: active ? 'rgba(56, 189, 248, 0.16)' : 'rgba(15, 23, 42, 0.88)',
    stroke: active ? accent : 'rgba(148, 163, 184, 0.3)',
    strokeWidth: active ? 2.4 : 1.2,
  });

  const anaLit = isLit(['all-types', 'analogue', 'continuous']);
  const digLit = isLit(['all-types', 'digital', 'binary']);
  const hybLit = isLit(['all-types', 'hybrid']);

  return (
    <svg
      viewBox="0 0 820 226"
      role="img"
      aria-label="Signal comparison diagram for Analogue, Digital, and Hybrid computers"
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        borderRadius: '12px',
        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.96) 0%, rgba(11, 19, 36, 0.98) 100%)',
        border: '1px solid rgba(148, 163, 184, 0.2)',
      }}
    >
      <g>
        <rect x="24" y="14" width="244" height="198" rx="13" {...cardStyle(anaLit, '#34d399')} />
        <text x="146" y="38" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800" letterSpacing="0.04em">
          ANALOGUE
        </text>
        <text x="146" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="600">
          Processes continuous data
        </text>
        <rect
          x="40"
          y="68"
          width="212"
          height="82"
          rx="10"
          fill="rgba(11, 19, 36, 0.92)"
          stroke={isLit(['analogue', 'continuous', 'all-types']) ? '#34d399' : 'rgba(148, 163, 184, 0.25)'}
          strokeWidth={isLit(['continuous']) ? 2.4 : 1.2}
        />
        <line x1="52" y1="106" x2="240" y2="106" stroke="rgba(148, 163, 184, 0.2)" strokeDasharray="3 3" />
        <path
          d="M 54 106 Q 84 74, 114 106 T 174 106 T 234 106"
          fill="none"
          stroke={anaLit ? '#34d399' : 'rgba(52, 211, 153, 0.45)'}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <text x="146" y="140" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
          Smooth Continuous Signal
        </text>
        <rect x="40" y="162" width="212" height="34" rx="8" fill="rgba(52, 211, 153, 0.14)" />
        <text x="146" y="183" textAnchor="middle" fill="#a7f3d0" fontSize="9.4" fontWeight="700">
          Temperature &middot; Speed &middot; Pressure
        </text>
      </g>

      <g>
        <rect x="288" y="14" width="244" height="198" rx="13" {...cardStyle(digLit, '#38bdf8')} />
        <text x="410" y="38" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800" letterSpacing="0.04em">
          DIGITAL
        </text>
        <text x="410" y="54" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
          Uses numbers, symbols &amp; binary
        </text>
        <rect
          x="304"
          y="68"
          width="212"
          height="82"
          rx="10"
          fill="rgba(11, 19, 36, 0.92)"
          stroke={isLit(['digital', 'binary', 'all-types']) ? '#38bdf8' : 'rgba(148, 163, 184, 0.25)'}
          strokeWidth={isLit(['binary']) ? 2.4 : 1.2}
        />
        <path
          d="M 320 118 L 348 118 L 348 86 L 378 86 L 378 118 L 408 118 L 408 86 L 438 86 L 438 118 L 468 118 L 468 86 L 498 86"
          fill="none"
          stroke={digLit ? '#38bdf8' : 'rgba(56, 189, 248, 0.45)'}
          strokeWidth="2.8"
          strokeLinecap="square"
        />
        <text x="410" y="140" textAnchor="middle" fill="#cbd5e1" fontSize="9.2" fontWeight="700">
          Binary Digits: 0 and 1
        </text>
        <rect x="304" y="162" width="212" height="34" rx="8" fill="rgba(56, 189, 248, 0.14)" />
        <text x="410" y="183" textAnchor="middle" fill="#bae6fd" fontSize="9.4" fontWeight="700">
          Numbers &middot; Symbols &middot; 0 &amp; 1
        </text>
      </g>

      <g>
        <rect x="552" y="14" width="244" height="198" rx="13" {...cardStyle(hybLit, '#a78bfa')} />
        <text x="674" y="38" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800" letterSpacing="0.04em">
          HYBRID
        </text>
        <text x="674" y="54" textAnchor="middle" fill="#c4b5fd" fontSize="9.5" fontWeight="600">
          Combines analogue + digital
        </text>
        <rect
          x="568"
          y="68"
          width="212"
          height="82"
          rx="10"
          fill="rgba(11, 19, 36, 0.92)"
          stroke={hybLit ? '#a78bfa' : 'rgba(148, 163, 184, 0.25)'}
          strokeWidth={hybLit ? 2 : 1.2}
        />
        <path
          d="M 580 104 Q 600 80, 620 104 T 658 104"
          fill="none"
          stroke={hybLit ? '#34d399' : 'rgba(52, 211, 153, 0.45)'}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <text x="674" y="108" textAnchor="middle" fill="#c4b5fd" fontSize="14" fontWeight="800">
          +
        </text>
        <path
          d="M 690 116 L 708 116 L 708 90 L 728 90 L 728 116 L 748 116 L 748 90 L 768 90"
          fill="none"
          stroke={hybLit ? '#38bdf8' : 'rgba(56, 189, 248, 0.45)'}
          strokeWidth="2.6"
          strokeLinecap="square"
        />
        <text x="674" y="140" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
          Analogue Sensor + Digital Display
        </text>
        <rect x="568" y="162" width="212" height="34" rx="8" fill="rgba(167, 139, 250, 0.16)" />
        <text x="674" y="183" textAnchor="middle" fill="#ddd6fe" fontSize="9.4" fontWeight="700">
          Continuous Sensing + Digital Precision
        </text>
      </g>
    </svg>
  );
}

export function ClassificationByTypeDiagram({ note }: { note: WeeklyLessonNote }) {
  const [selectedId, setSelectedId] = useState<string>('all-types');
  const [popupPhoto, setPopupPhoto] = useState<RealTypeExample | null>(null);

  useEffect(() => {
    setSelectedId('all-types');
    setPopupPhoto(null);
  }, [note.id]);

  const activeItem =
    W5_CONCEPTS.find((item) => item.id === selectedId) ?? W5_CONCEPTS[0];

  const stepPopup = (delta: number) => {
    setPopupPhoto((prev) => {
      if (!prev) return null;
      const idx = REAL_TYPE_EXAMPLES.findIndex((x) => x.id === prev.id);
      const safeIdx = idx >= 0 ? idx : 0;
      const nextIdx = (safeIdx + delta + REAL_TYPE_EXAMPLES.length) % REAL_TYPE_EXAMPLES.length;
      return REAL_TYPE_EXAMPLES[nextIdx];
    });
  };

  useEffect(() => {
    if (!popupPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopupPhoto(null);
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
  }, [popupPhoto]);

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
        background: 'rgba(15, 23, 42, 0.72)',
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

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.85rem' }}>
        {W5_CONCEPTS.map((item) => {
          const isSelected = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              style={{
                padding: '0.4rem 0.75rem',
                borderRadius: '999px',
                border: isSelected
                  ? '1.5px solid #38bdf8'
                  : '1px solid rgba(148, 163, 184, 0.3)',
                background: isSelected
                  ? 'rgba(56, 189, 248, 0.22)'
                  : 'rgba(30, 41, 59, 0.7)',
                color: '#f8fafc',
                fontSize: '0.82rem',
                fontWeight: isSelected ? 800 : 600,
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div style={{ marginBottom: '0.85rem' }}>
        <ClassificationByTypeSvg highlight={activeItem.highlight} />
      </div>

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
          Real-Life Examples &middot; Click Any Photo to Enlarge
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
            gap: '0.55rem',
          }}
        >
          {REAL_TYPE_EXAMPLES.map((ex) => {
            const isHighlighted = ex.targets.includes(activeItem.highlight);
            return (
              <div
                key={ex.id}
                onClick={() => setPopupPhoto(ex)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPopupPhoto(ex);
                  }
                }}
                style={{
                  padding: '0.45rem',
                  borderRadius: '10px',
                  border: isHighlighted
                    ? '1.8px solid ' + ex.accent
                    : '1px solid rgba(148, 163, 184, 0.2)',
                  background: isHighlighted ? 'rgba(30, 41, 59, 0.92)' : 'rgba(15, 23, 42, 0.55)',
                  opacity: isHighlighted ? 1 : 0.48,
                  cursor: 'zoom-in',
                  transition: 'opacity 0.2s ease',
                }}
              >
                <img
                  src={ex.imageLocal}
                  alt={ex.name}
                  onError={(e) => onImgError(e, ex.imageFallback)}
                  style={{
                    width: '100%',
                    height: '86px',
                    objectFit: 'contain',
                    background: '#050a14',
                    borderRadius: '7px',
                    display: 'block',
                    marginBottom: '0.35rem',
                  }}
                />
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: ex.accent }}>
                  {ex.category}
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#f8fafc', lineHeight: 1.25 }}>
                  {ex.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          padding: '1rem 1.1rem',
          borderRadius: '12px',
          background: 'rgba(11, 19, 36, 0.9)',
          borderLeft: '4px solid #38bdf8',
          fontSize: '0.92rem',
          lineHeight: 1.6,
          color: '#e2e8f0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.55rem', flexWrap: 'wrap' }}>
          <strong style={{ fontSize: '1.05rem', color: '#ffffff' }}>{activeItem.label}</strong>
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
            {activeItem.role}
          </span>
        </div>

        <p style={{ margin: '0 0 0.65rem', color: '#f8fafc', fontWeight: 500 }}>
          {activeItem.definition}
        </p>

        {activeItem.explanation.map((paragraph, idx) => (
          <p
            key={idx}
            style={{
              margin: idx === activeItem.explanation.length - 1 && !activeItem.examples ? 0 : '0 0 0.55rem',
              color: '#cbd5e1',
            }}
          >
            {paragraph}
          </p>
        ))}

        {activeItem.examples && (
          <div
            style={{
              marginTop: '0.6rem',
              paddingTop: '0.55rem',
              borderTop: '1px solid rgba(148, 163, 184, 0.18)',
              color: '#bae6fd',
              fontSize: '0.88rem',
            }}
          >
            <strong style={{ color: '#7dd3fc' }}>Examples:</strong> {activeItem.examples}
          </div>
        )}
      </div>

      {popupPhoto && typeof document !== 'undefined' && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={popupPhoto.name}
          onClick={() => setPopupPhoto(null)}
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
              border: '1.5px solid ' + popupPhoto.accent,
              padding: '0.9rem 1rem',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.82)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <div>
                <div style={{ fontSize: '1.02rem', fontWeight: 800, color: '#ffffff' }}>{popupPhoto.name}</div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: popupPhoto.accent }}>
                  {popupPhoto.category} Computer Example
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPopupPhoto(null)}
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
                style={{ padding: '0.5rem 0.8rem', borderRadius: '8px', border: '1px solid ' + popupPhoto.accent, background: '#1e293b', color: '#fff', fontWeight: 800, cursor: 'pointer' }}
              >
                {'\u2190'} Prev
              </button>
              <img
                src={popupPhoto.imageLocal}
                alt={popupPhoto.name}
                onError={(e) => onImgError(e, popupPhoto.imageFallback)}
                style={{ maxWidth: '100%', maxHeight: '48vh', objectFit: 'contain', borderRadius: '6px' }}
              />
              <button
                type="button"
                onClick={() => stepPopup(1)}
                style={{ padding: '0.5rem 0.8rem', borderRadius: '8px', border: '1px solid ' + popupPhoto.accent, background: '#1e293b', color: '#fff', fontWeight: 800, cursor: 'pointer' }}
              >
                Next {'\u2192'}
              </button>
            </div>
            <p style={{ margin: '0.6rem 0 0', fontSize: '0.86rem', color: '#e2e8f0' }}>{popupPhoto.caption}</p>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
