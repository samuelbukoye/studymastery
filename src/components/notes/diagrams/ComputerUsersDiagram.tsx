'use client';

import React, { useEffect, useState } from 'react';
import { WeeklyLessonNote } from '@/types/tia';

type W4HighlightTarget =
  | 'computer-user'
  | 'programmer'
  | 'system-programmer'
  | 'application-programmer'
  | 'operator'
  | 'policymaker';

interface W4ConceptItem {
  id: string;
  label: string;
  role: string;
  definition: string;
  explanation: string[];
  examples?: string;
  highlight: W4HighlightTarget;
}

const W4_CONCEPTS: W4ConceptItem[] = [
  {
    id: 'computer-user',
    label: 'Computer User',
    role: 'Main Topic',
    definition:
      'A computer user is any person who uses a computer to perform tasks.',
    explanation: [
      'People interact with computers at different levels. Everyday users—like students, teachers, doctors, and bankers—use computers to study, write reports, or look up records.',
      'Behind the scenes, specialist computer users build the software, run and monitor the systems daily, and create the rules that keep technology safe and useful for everyone.',
    ],
    examples: 'Computer Programmer, Computer Operator, Policymaker, as well as everyday users like students and teachers.',
    highlight: 'computer-user',
  },
  {
    id: 'programmer',
    label: 'Computer Programmer',
    role: 'Specialist User',
    definition:
      'A computer specialist who writes, tests, and improves computer programs.',
    explanation: [
      'Computers cannot think for themselves—they only follow instructions written in programming languages. A programmer translates human ideas into clear step-by-step code and tests it carefully to remove errors.',
      'Because some programs control the computer itself while others help users complete everyday work, programmers are grouped into two main types: System Programmers and Application Programmers.',
    ],
    examples: 'System Programmer and Application Programmer.',
    highlight: 'programmer',
  },
  {
    id: 'system-programmer',
    label: 'System Programmer',
    role: 'Type of Programmer',
    definition:
      'A specialist programmer who installs, customizes, and maintains the operating system.',
    explanation: [
      'System programmers work closely with the core software that keeps the entire computer running smoothly. They configure operating systems, apply critical updates, and fix deep technical faults so all other apps have a stable platform.',
    ],
    highlight: 'system-programmer',
  },
  {
    id: 'application-programmer',
    label: 'Application Programmer',
    role: 'Type of Programmer',
    definition:
      'A programmer who designs and tests program logic, and codes programs for specific user tasks.',
    explanation: [
      'Before writing a single line of code, an application programmer plans the program logic—deciding how the app should respond to every click or input—then writes and tests the finished software people use to learn, calculate, or communicate.',
    ],
    highlight: 'application-programmer',
  },
  {
    id: 'operator',
    label: 'Computer Operator',
    role: 'Specialist User',
    definition:
      'A trained computer user who operates and monitors a computer system to keep daily tasks running properly.',
    explanation: [
      'In banks, hospitals, schools, and data centres, computer operators watch system screens, run scheduled jobs, load backups, and spot hardware or software alerts early so work does not stop unexpectedly.',
    ],
    highlight: 'operator',
  },
  {
    id: 'policymaker',
    label: 'Policymaker',
    role: 'Decision Maker',
    definition:
      'A person or leader who makes policies that guide the safe use and development of computer systems.',
    explanation: [
      'A policy is an official set of rules and guidelines. Policymakers decide how organisations and countries protect users’ privacy, keep data secure, prevent misuse, and plan how technology grows responsibly.',
    ],
    highlight: 'policymaker',
  },
];

function ComputerUsersSvg({ highlight }: { highlight: W4HighlightTarget }) {
  const isLit = (targets: W4HighlightTarget[]) => targets.includes(highlight);

  const boxStyle = (active: boolean, accent = '#38bdf8') => ({
    fill: active ? 'rgba(56, 189, 248, 0.18)' : 'rgba(15, 23, 42, 0.88)',
    stroke: active ? accent : 'rgba(148, 163, 184, 0.32)',
    strokeWidth: active ? 2.3 : 1.2,
  });

  const subCardStyle = (active: boolean, accent = '#38bdf8') => ({
    fill: active ? 'rgba(56, 189, 248, 0.26)' : 'rgba(30, 41, 59, 0.85)',
    stroke: active ? accent : 'rgba(148, 163, 184, 0.28)',
    strokeWidth: active ? 2.1 : 1.1,
  });

  const rootLit = isLit(['computer-user']);
  const progLit = isLit(['computer-user', 'programmer', 'system-programmer', 'application-programmer']);
  const sysProgLit = isLit(['computer-user', 'programmer', 'system-programmer']);
  const appProgLit = isLit(['computer-user', 'programmer', 'application-programmer']);
  const opLit = isLit(['computer-user', 'operator']);
  const polLit = isLit(['computer-user', 'policymaker']);

  const lineCol = (active: boolean) => (active ? '#38bdf8' : 'rgba(148, 163, 184, 0.4)');

  return (
    <svg
      viewBox="0 0 820 400"
      role="img"
      aria-label="Diagram of Computer Users, Programmer Types, Computer Operator, and Policymaker"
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
        <marker id="w4-arrow-lit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
        </marker>
        <marker id="w4-arrow-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(148, 163, 184, 0.5)" />
        </marker>
      </defs>

      {/* Root Node: Computer User */}
      <g>
        <rect x="230" y="14" width="360" height="52" rx="12" {...boxStyle(rootLit, '#38bdf8')} />
        <text x="410" y="36" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800" letterSpacing="0.05em">
          COMPUTER USER
        </text>
        <text x="410" y="53" textAnchor="middle" fill="#cbd5e1" fontSize="10">
          A person who uses a computer to perform tasks
        </text>
      </g>

      {/* Branch Connectors from Root */}
      <line x1="410" y1="66" x2="410" y2="84" stroke={lineCol(rootLit)} strokeWidth={rootLit ? 2.2 : 1.4} />
      <line x1="192" y1="84" x2="696" y2="84" stroke={lineCol(rootLit)} strokeWidth={rootLit ? 2.2 : 1.4} />
      <line
        x1="192"
        y1="84"
        x2="192"
        y2="98"
        stroke={lineCol(progLit)}
        strokeWidth={progLit ? 2.2 : 1.4}
        markerEnd={progLit ? 'url(#w4-arrow-lit)' : 'url(#w4-arrow-dim)'}
      />
      <line
        x1="478"
        y1="84"
        x2="478"
        y2="98"
        stroke={lineCol(opLit)}
        strokeWidth={opLit ? 2.2 : 1.4}
        markerEnd={opLit ? 'url(#w4-arrow-lit)' : 'url(#w4-arrow-dim)'}
      />
      <line
        x1="696"
        y1="84"
        x2="696"
        y2="98"
        stroke={lineCol(polLit)}
        strokeWidth={polLit ? 2.2 : 1.4}
        markerEnd={polLit ? 'url(#w4-arrow-lit)' : 'url(#w4-arrow-dim)'}
      />

      {/* Column 1: Computer Programmer + 2 Sub-types */}
      <g>
        <rect x="24" y="98" width="336" height="208" rx="12" {...boxStyle(progLit, '#38bdf8')} />
        <text x="192" y="119" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
          COMPUTER PROGRAMMER
        </text>
        <text x="192" y="135" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
          Writes &amp; tests computer programs
        </text>

        {/* Sub-type 1: System Programmer */}
        <rect x="36" y="148" width="150" height="144" rx="10" {...subCardStyle(sysProgLit, '#38bdf8')} />
        <text x="111" y="170" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
          System
        </text>
        <text x="111" y="185" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
          Programmer
        </text>
        <text x="111" y="209" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          Installs, customizes
        </text>
        <text x="111" y="224" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          &amp; maintains the
        </text>
        <text x="111" y="239" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          operating system
        </text>
        <rect x="52" y="256" width="118" height="22" rx="11" fill="rgba(56, 189, 248, 0.2)" />
        <text x="111" y="271" textAnchor="middle" fill="#bae6fd" fontSize="8.8" fontWeight="700">
          OS Specialist
        </text>

        {/* Sub-type 2: Application Programmer */}
        <rect x="198" y="148" width="150" height="144" rx="10" {...subCardStyle(appProgLit, '#a78bfa')} />
        <text x="273" y="170" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
          Application
        </text>
        <text x="273" y="185" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
          Programmer
        </text>
        <text x="273" y="209" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          Designs &amp; tests
        </text>
        <text x="273" y="224" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          program logic,
        </text>
        <text x="273" y="239" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          and codes programs
        </text>
        <rect x="214" y="256" width="118" height="22" rx="11" fill="rgba(167, 139, 250, 0.22)" />
        <text x="273" y="271" textAnchor="middle" fill="#ddd6fe" fontSize="8.8" fontWeight="700">
          App Builder
        </text>
      </g>

      {/* Column 2: Computer Operator */}
      <g>
        <rect x="378" y="98" width="200" height="208" rx="12" {...boxStyle(opLit, '#34d399')} />
        <text x="478" y="122" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
          COMPUTER OPERATOR
        </text>
        <text x="478" y="138" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="600">
          Runs daily operations
        </text>

        <rect x="394" y="152" width="168" height="140" rx="10" {...subCardStyle(opLit, '#34d399')} />
        <text x="478" y="192" textAnchor="middle" fill="#e2e8f0" fontSize="9.8" fontWeight="600">
          Operates and monitors
        </text>
        <text x="478" y="209" textAnchor="middle" fill="#e2e8f0" fontSize="9.8" fontWeight="600">
          a computer system
        </text>
        <text x="478" y="226" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          to keep tasks on track
        </text>
        <rect x="414" y="252" width="128" height="24" rx="12" fill="rgba(52, 211, 153, 0.2)" />
        <text x="478" y="268" textAnchor="middle" fill="#a7f3d0" fontSize="8.9" fontWeight="700">
          System Monitor
        </text>
      </g>

      {/* Column 3: Policymaker */}
      <g>
        <rect x="596" y="98" width="200" height="208" rx="12" {...boxStyle(polLit, '#fbbf24')} />
        <text x="696" y="122" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
          POLICYMAKER
        </text>
        <text x="696" y="138" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="600">
          Sets rules &amp; standards
        </text>

        <rect x="612" y="152" width="168" height="140" rx="10" {...subCardStyle(polLit, '#fbbf24')} />
        <text x="696" y="192" textAnchor="middle" fill="#e2e8f0" fontSize="9.8" fontWeight="600">
          Makes policies guiding
        </text>
        <text x="696" y="209" textAnchor="middle" fill="#e2e8f0" fontSize="9.8" fontWeight="600">
          the use &amp; development
        </text>
        <text x="696" y="226" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          of computer systems
        </text>
        <rect x="632" y="252" width="128" height="24" rx="12" fill="rgba(251, 191, 36, 0.2)" />
        <text x="696" y="268" textAnchor="middle" fill="#fde68a" fontSize="8.9" fontWeight="700">
          Policy &amp; Rules Guide
        </text>
      </g>

      {/* Connectors down to Computer System */}
      <line
        x1="192"
        y1="306"
        x2="192"
        y2="332"
        stroke={lineCol(progLit)}
        strokeWidth={progLit ? 2 : 1.3}
        markerEnd={progLit ? 'url(#w4-arrow-lit)' : 'url(#w4-arrow-dim)'}
      />
      <line
        x1="478"
        y1="306"
        x2="478"
        y2="332"
        stroke={lineCol(opLit)}
        strokeWidth={opLit ? 2 : 1.3}
        markerEnd={opLit ? 'url(#w4-arrow-lit)' : 'url(#w4-arrow-dim)'}
      />
      <line
        x1="696"
        y1="306"
        x2="696"
        y2="332"
        stroke={lineCol(polLit)}
        strokeWidth={polLit ? 2 : 1.3}
        markerEnd={polLit ? 'url(#w4-arrow-lit)' : 'url(#w4-arrow-dim)'}
      />

      {/* Shared Base: Computer System */}
      <g>
        <rect x="24" y="334" width="772" height="52" rx="11" {...boxStyle(rootLit, '#38bdf8')} />
        <text x="410" y="355" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800" letterSpacing="0.05em">
          COMPUTER SYSTEM (HARDWARE &amp; SOFTWARE)
        </text>
        <text x="410" y="372" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">
          Built by Programmers &middot; Monitored by Operators &middot; Guided by Policymakers
        </text>
      </g>
    </svg>
  );
}

export function ComputerUsersDiagram({ note }: { note: WeeklyLessonNote }) {
  const [selectedId, setSelectedId] = useState<string>('computer-user');

  useEffect(() => {
    setSelectedId('computer-user');
  }, [note.id]);

  const activeItem =
    W4_CONCEPTS.find((item) => item.id === selectedId) ?? W4_CONCEPTS[0];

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
        {W4_CONCEPTS.map((item) => {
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

      {/* Interactive Roles SVG */}
      <div style={{ marginBottom: '0.85rem' }}>
        <ComputerUsersSvg highlight={activeItem.highlight} />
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