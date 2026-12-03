'use client';

import React, { useEffect, useState } from 'react';
import { WeeklyLessonNote } from '@/types/tia';

type W3HighlightTarget =
  | 'system-software'
  | 'operating-system'
  | 'utility-software'
  | 'antivirus'
  | 'backup'
  | 'translator'
  | 'compiler'
  | 'interpreter'
  | 'assembler'
  | 'uses-of-software';

interface W3ConceptItem {
  id: string;
  label: string;
  role: string;
  definition: string;
  explanation: string[];
  examples?: string;
  highlight: W3HighlightTarget;
}

const W3_CONCEPTS: W3ConceptItem[] = [
  {
    id: 'system-software',
    label: 'System Software',
    role: 'Main Topic',
    definition:
      'System software is a type of software that controls and manages the operations of a computer system.',
    explanation: [
      'It sits directly between the physical computer hardware and the apps you use every day, making sure the CPU, memory, storage, and connected devices work smoothly together.',
      'Without system software, a computer cannot start up, run programs, protect itself, or understand code written by programmers.',
    ],
    examples: 'Operating Systems, Utility Software, and Translators.',
    highlight: 'system-software',
  },
  {
    id: 'operating-system',
    label: 'Operating System (OS)',
    role: 'Type of System Software',
    definition:
      'The core system software that manages computer hardware and controls how all other programs run.',
    explanation: [
      'As soon as you switch on a computer, the operating system takes charge—organizing memory, managing files, handling keyboard and mouse input, and giving you a screen you can interact with.',
      'Every other app you open relies on the operating system to talk safely to the hardware underneath.',
    ],
    examples: 'Microsoft Windows, Linux, and UNIX.',
    highlight: 'operating-system',
  },
  {
    id: 'utility-software',
    label: 'Utility Software',
    role: 'Type of System Software',
    definition:
      'System software designed to help maintain, protect, and manage a computer system.',
    explanation: [
      'Think of utility software as the computer’s maintenance toolkit. While the operating system runs the show, utilities keep the system healthy, organized, and safe from threats or accidental data loss.',
    ],
    examples: 'Antivirus software, Backup software, and File management software.',
    highlight: 'utility-software',
  },
  {
    id: 'antivirus',
    label: 'Antivirus Software',
    role: 'Utility Software',
    definition:
      'A protective utility program that scans for, detects, blocks, and removes harmful software (viruses and malware) from a computer.',
    explanation: [
      'Viruses can sneak in through unsafe downloads or infected flash drives and slow down or damage files. Antivirus software acts like a security guard, watching for threats and cleaning them out before they cause harm.',
    ],
    highlight: 'antivirus',
  },
  {
    id: 'backup',
    label: 'Backup Software',
    role: 'Utility Software',
    definition:
      'A utility program that makes extra safety copies of important files and data so they can be restored if the originals are lost or damaged.',
    explanation: [
      'If a hard drive fails, a file is deleted by mistake, or a virus damages your school work, backup software lets you recover your saved copies instead of starting from scratch.',
    ],
    highlight: 'backup',
  },
  {
    id: 'translator',
    label: 'Translators',
    role: 'Type of System Software',
    definition:
      'System software that converts programs written in programming languages into machine form that the computer can understand and run.',
    explanation: [
      'Humans write instructions in readable programming languages, but the CPU only understands binary machine code (1s and 0s). Translators bridge that gap so your code can actually run on hardware.',
    ],
    examples: 'Compiler, Interpreter, and Assembler.',
    highlight: 'translator',
  },
  {
    id: 'compiler',
    label: 'Compiler',
    role: 'Translator',
    definition:
      'A translator that converts an entire high-level program into machine code all at once before the program runs.',
    explanation: [
      'Because a compiler translates the whole program ahead of time, it checks the entire file for errors and produces a fast, ready-to-run program file that the computer can execute directly.',
    ],
    highlight: 'compiler',
  },
  {
    id: 'interpreter',
    label: 'Interpreter',
    role: 'Translator',
    definition:
      'A translator that reads, translates, and runs a high-level program one line at a time.',
    explanation: [
      'Instead of waiting to translate the whole file first, an interpreter executes each instruction immediately as it goes. If it hits a mistake on line 5, it stops right there—making it very helpful for testing and fixing code quickly.',
    ],
    highlight: 'interpreter',
  },
  {
    id: 'assembler',
    label: 'Assembler',
    role: 'Translator',
    definition:
      'A translator that converts low-level assembly language instructions directly into machine code.',
    explanation: [
      'Assembly language uses short coded words (like ADD or MOV) that sit very close to the computer’s hardware. An assembler turns those short codes into the exact binary instructions the CPU executes.',
    ],
    highlight: 'assembler',
  },
  {
    id: 'uses-of-software',
    label: 'Uses of Computer Software',
    role: 'Core Uses',
    definition:
      'Computer software powers both behind-the-scenes system tasks and everyday work, creativity, communication, and fun.',
    explanation: [
      'At the system level, software is used to manage computer operations, protect and maintain the computer, and translate computer programs.',
      'For everyday users, software makes it possible to create and edit documents, draw and design, communicate with others, and provide entertainment.',
    ],
    examples:
      'Managing operations, protecting & maintaining, translating code, creating documents, drawing & designing, communicating, and entertainment.',
    highlight: 'uses-of-software',
  },
];

function SystemSoftwareSvg({ highlight }: { highlight: W3HighlightTarget }) {
  const isLit = (targets: W3HighlightTarget[]) => targets.includes(highlight);

  const boxStyle = (active: boolean, accent = '#38bdf8') => ({
    fill: active ? 'rgba(56, 189, 248, 0.18)' : 'rgba(15, 23, 42, 0.88)',
    stroke: active ? accent : 'rgba(148, 163, 184, 0.32)',
    strokeWidth: active ? 2.3 : 1.2,
  });

  const pillStyle = (active: boolean, accent = '#38bdf8') => ({
    fill: active ? 'rgba(56, 189, 248, 0.28)' : 'rgba(30, 41, 59, 0.88)',
    stroke: active ? accent : 'rgba(148, 163, 184, 0.28)',
    strokeWidth: active ? 2 : 1,
  });

  const usesLit = isLit(['uses-of-software', 'system-software']);
  const sysContainerLit = isLit([
    'system-software',
    'operating-system',
    'utility-software',
    'antivirus',
    'backup',
    'translator',
    'compiler',
    'interpreter',
    'assembler',
  ]);
  const osLit = isLit(['system-software', 'operating-system']);
  const utilLit = isLit(['system-software', 'utility-software', 'antivirus', 'backup']);
  const transLit = isLit(['system-software', 'translator', 'compiler', 'interpreter', 'assembler']);
  const hwLit = isLit(['system-software', 'operating-system']);

  const arrowColor = (active: boolean) => (active ? '#38bdf8' : 'rgba(148, 163, 184, 0.45)');

  return (
    <svg
      viewBox="0 0 820 392"
      role="img"
      aria-label="Layered diagram of Computer System Software, its three types, uses, and hardware"
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        borderRadius: '12px',
        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.96) 0%, rgba(11, 19, 36, 0.98) 100%)',
        border: '1px solid rgba(148, 163, 184, 0.2)',
      }}
    >
      <defs>
        <marker id="w3-arrow-lit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
        </marker>
        <marker id="w3-arrow-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(148, 163, 184, 0.5)" />
        </marker>
      </defs>

      {/* Top Layer: 7 Uses of Computer Software */}
      <g>
        <rect x="24" y="12" width="772" height="74" rx="12" {...boxStyle(usesLit, '#a78bfa')} />
        <text x="410" y="29" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="800" letterSpacing="0.05em">
          USES OF COMPUTER SOFTWARE
        </text>

        {[
          { label: '1. Manage Operations', x: 38, y: 37, w: 178 },
          { label: '2. Protect & Maintain', x: 226, y: 37, w: 178 },
          { label: '3. Translate Programs', x: 414, y: 37, w: 178 },
          { label: '4. Create & Edit Docs', x: 602, y: 37, w: 178 },
          { label: '5. Draw & Design', x: 130, y: 61, w: 176 },
          { label: '6. Communicate', x: 322, y: 61, w: 176 },
          { label: '7. Entertainment', x: 514, y: 61, w: 176 },
        ].map((useItem) => (
          <g key={useItem.label}>
            <rect
              x={useItem.x}
              y={useItem.y}
              width={useItem.w}
              height="19"
              rx="6"
              fill={usesLit ? 'rgba(167, 139, 250, 0.24)' : 'rgba(30, 41, 59, 0.85)'}
              stroke={usesLit ? '#a78bfa' : 'rgba(148, 163, 184, 0.25)'}
              strokeWidth={usesLit ? 1.4 : 1}
            />
            <text
              x={useItem.x + useItem.w / 2}
              y={useItem.y + 13}
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="9.3"
              fontWeight="600"
            >
              {useItem.label}
            </text>
          </g>
        ))}
      </g>

      {/* Layer Connectors: Uses <-> System Software */}
      {[158, 410, 662].map((cx) => (
        <line
          key={`top-${cx}`}
          x1={cx}
          y1="86"
          x2={cx}
          y2="106"
          stroke={arrowColor(usesLit || sysContainerLit)}
          strokeWidth={usesLit ? 2 : 1.3}
          markerStart={usesLit || sysContainerLit ? 'url(#w3-arrow-lit)' : 'url(#w3-arrow-dim)'}
          markerEnd={usesLit || sysContainerLit ? 'url(#w3-arrow-lit)' : 'url(#w3-arrow-dim)'}
        />
      ))}

      {/* Middle Layer: System Software Container */}
      <g>
        <rect
          x="24"
          y="106"
          width="772"
          height="204"
          rx="14"
          fill={highlight === 'system-software' ? 'rgba(56, 189, 248, 0.14)' : 'rgba(15, 23, 42, 0.55)'}
          stroke={sysContainerLit ? '#38bdf8' : 'rgba(148, 163, 184, 0.28)'}
          strokeWidth={highlight === 'system-software' ? 2.4 : 1.4}
        />
        <text x="410" y="124" textAnchor="middle" fill="#7dd3fc" fontSize="11.2" fontWeight="800" letterSpacing="0.05em">
          SYSTEM SOFTWARE &middot; CONTROLS &amp; MANAGES COMPUTER OPERATIONS
        </text>

        {/* Column 1: Operating Systems */}
        <g>
          <rect x="40" y="134" width="236" height="164" rx="11" {...boxStyle(osLit, '#38bdf8')} />
          <text x="158" y="154" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
            OPERATING SYSTEMS
          </text>
          <text x="158" y="169" textAnchor="middle" fill="#94a3b8" fontSize="9.2">
            Manages hardware &amp; programs
          </text>

          {[
            { label: 'Microsoft Windows', y: 182 },
            { label: 'Linux', y: 218 },
            { label: 'UNIX', y: 254 },
          ].map((item) => (
            <g key={item.label}>
              <rect x="56" y={item.y} width="204" height="28" rx="8" {...pillStyle(osLit, '#38bdf8')} />
              <text x="158" y={item.y + 18} textAnchor="middle" fill="#f1f5f9" fontSize="10.3" fontWeight="600">
                {item.label}
              </text>
            </g>
          ))}
        </g>

        {/* Column 2: Utility Software */}
        <g>
          <rect x="292" y="134" width="236" height="164" rx="11" {...boxStyle(utilLit, '#34d399')} />
          <text x="410" y="154" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
            UTILITY SOFTWARE
          </text>
          <text x="410" y="169" textAnchor="middle" fill="#94a3b8" fontSize="9.2">
            Maintains, protects &amp; manages
          </text>

          {[
            { label: 'Antivirus Software', y: 182, active: isLit(['system-software', 'utility-software', 'antivirus']) },
            { label: 'Backup Software', y: 218, active: isLit(['system-software', 'utility-software', 'backup']) },
            { label: 'File Management', y: 254, active: isLit(['system-software', 'utility-software']) },
          ].map((item) => (
            <g key={item.label}>
              <rect x="308" y={item.y} width="204" height="28" rx="8" {...pillStyle(item.active, '#34d399')} />
              <text x="410" y={item.y + 18} textAnchor="middle" fill="#f1f5f9" fontSize="10.3" fontWeight="600">
                {item.label}
              </text>
            </g>
          ))}
        </g>

        {/* Column 3: Translators */}
        <g>
          <rect x="544" y="134" width="236" height="164" rx="11" {...boxStyle(transLit, '#fbbf24')} />
          <text x="662" y="154" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
            TRANSLATORS
          </text>
          <text x="662" y="169" textAnchor="middle" fill="#94a3b8" fontSize="9.2">
            Converts code into machine form
          </text>

          {[
            { label: 'Compiler', y: 182, active: isLit(['system-software', 'translator', 'compiler']) },
            { label: 'Interpreter', y: 218, active: isLit(['system-software', 'translator', 'interpreter']) },
            { label: 'Assembler', y: 254, active: isLit(['system-software', 'translator', 'assembler']) },
          ].map((item) => (
            <g key={item.label}>
              <rect x="560" y={item.y} width="204" height="28" rx="8" {...pillStyle(item.active, '#fbbf24')} />
              <text x="662" y={item.y + 18} textAnchor="middle" fill="#f1f5f9" fontSize="10.3" fontWeight="600">
                {item.label}
              </text>
            </g>
          ))}
        </g>
      </g>

      {/* Layer Connectors: System Software <-> Hardware */}
      {[158, 410, 662].map((cx) => (
        <line
          key={`bot-${cx}`}
          x1={cx}
          y1="310"
          x2={cx}
          y2="332"
          stroke={arrowColor(hwLit || sysContainerLit)}
          strokeWidth={hwLit ? 2 : 1.3}
          markerStart={hwLit || sysContainerLit ? 'url(#w3-arrow-lit)' : 'url(#w3-arrow-dim)'}
          markerEnd={hwLit || sysContainerLit ? 'url(#w3-arrow-lit)' : 'url(#w3-arrow-dim)'}
        />
      ))}

      {/* Bottom Layer: Computer Hardware */}
      <g>
        <rect x="24" y="332" width="772" height="48" rx="11" {...boxStyle(hwLit, '#38bdf8')} />
        <text x="410" y="352" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800" letterSpacing="0.05em">
          COMPUTER HARDWARE
        </text>
        <text x="410" y="369" textAnchor="middle" fill="#cbd5e1" fontSize="9.8">
          CPU &middot; Main Memory (RAM &amp; ROM) &middot; Storage Unit &middot; Input &amp; Output Devices
        </text>
      </g>
    </svg>
  );
}

export function SystemSoftwareDiagram({ note }: { note: WeeklyLessonNote }) {
  const [selectedId, setSelectedId] = useState<string>('system-software');

  useEffect(() => {
    setSelectedId('system-software');
  }, [note.id]);

  const activeItem =
    W3_CONCEPTS.find((item) => item.id === selectedId) ?? W3_CONCEPTS[0];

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

      {/* Curated Concept Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.85rem' }}>
        {W3_CONCEPTS.map((item) => {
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

      {/* Interactive Layered Software SVG */}
      <div style={{ marginBottom: '0.85rem' }}>
        <SystemSoftwareSvg highlight={activeItem.highlight} />
      </div>

      {/* Pedagogical Concept Card */}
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
    </div>
  );
}