'use client';

import React, { useEffect, useState } from 'react';
import { WeeklyLessonNote } from '@/types/tia';
import { DIAGRAM_IMAGES } from '@/data/diagramImageManifest';

type W2HighlightTarget =
  | 'components'
  | 'hardware'
  | 'software'
  | 'five-functions'
  | 'input-unit'
  | 'output-unit'
  | 'storage-unit'
  | 'cpu'
  | 'cu'
  | 'alu'
  | 'main-memory'
  | 'rom'
  | 'ram';

interface W2ConceptItem {
  id: string;
  label: string;
  role: string;
  definition: string;
  explanation: string[];
  examples?: string;
  highlight: W2HighlightTarget;
}


interface W2RealPhoto {
  id: string;
  label: string;
  unit: string;
  targets: W2HighlightTarget[];
  accent: string;
  imageLocal: string;
  imageFallback: string;
}

const W2_REAL_PHOTOS: W2RealPhoto[] = [
  {
    id: 'w2-input',
    label: 'Keyboard & Mouse (Input)',
    unit: 'Input Unit',
    targets: ['components', 'hardware', 'five-functions', 'input-unit'],
    accent: '#38bdf8',
    imageLocal: DIAGRAM_IMAGES.keyboard.local,
    imageFallback: DIAGRAM_IMAGES.keyboard.fallback,
  },
  {
    id: 'w2-output',
    label: 'Monitor & Printer (Output)',
    unit: 'Output Unit',
    targets: ['components', 'hardware', 'five-functions', 'output-unit'],
    accent: '#34d399',
    imageLocal: DIAGRAM_IMAGES.monitor.local,
    imageFallback: DIAGRAM_IMAGES.monitor.fallback,
  },
  {
    id: 'w2-storage',
    label: 'Hard Disk & Flash Drive',
    unit: 'Storage Unit',
    targets: ['components', 'hardware', 'five-functions', 'storage-unit'],
    accent: '#fbbf24',
    imageLocal: DIAGRAM_IMAGES.hardDisk.local,
    imageFallback: DIAGRAM_IMAGES.hardDisk.fallback,
  },
  {
    id: 'w2-cpu',
    label: 'CPU Chip (CU & ALU)',
    unit: 'Processing (CPU)',
    targets: ['components', 'hardware', 'five-functions', 'cpu', 'cu', 'alu'],
    accent: '#f87171',
    imageLocal: DIAGRAM_IMAGES.cpu.local,
    imageFallback: DIAGRAM_IMAGES.cpu.fallback,
  },
  {
    id: 'w2-ram',
    label: 'RAM (Temporary Memory)',
    unit: 'Main Memory',
    targets: ['components', 'hardware', 'main-memory', 'ram'],
    accent: '#a78bfa',
    imageLocal: DIAGRAM_IMAGES.ramModule.local,
    imageFallback: DIAGRAM_IMAGES.ramModule.fallback,
  },
  {
    id: 'w2-rom',
    label: 'ROM Chip (Startup Memory)',
    unit: 'Main Memory',
    targets: ['components', 'hardware', 'main-memory', 'rom'],
    accent: '#f472b6',
    imageLocal: DIAGRAM_IMAGES.romChip.local,
    imageFallback: DIAGRAM_IMAGES.romChip.fallback,
  },
];
const W2_CONCEPTS: W2ConceptItem[] = [
  {
    id: 'components',
    label: 'Components of a Computer',
    role: 'Main Topic',
    definition:
      'A complete working computer system is made up of two major components: Hardware and Software.',
    explanation: [
      'Hardware provides the physical body of the computer—the parts you can see, hold, and connect together.',
      'Software provides the invisible instructions that tell that hardware what to do. Neither one can do useful work on its own; they must work together as a pair.',
    ],
    highlight: 'components',
  },
  {
    id: 'hardware',
    label: 'Hardware',
    role: 'Major Component',
    definition:
      'All the physical parts of a computer system that you can see and touch.',
    explanation: [
      'Hardware is grouped into four major units—the Input Unit, Output Unit, Storage Unit, and Central Processing Unit (CPU)—along with Main Memory inside the system unit.',
    ],
    examples: 'Keyboard, mouse, scanner, monitor, printer, hard drive, CPU, RAM, and ROM.',
    highlight: 'hardware',
  },
  {
    id: 'software',
    label: 'Software',
    role: 'Major Component',
    definition:
      'The sets of programs and step-by-step instructions that tell computer hardware how to perform tasks.',
    explanation: [
      'You cannot hold software in your hand, yet without it a computer is just a quiet box of metal and plastic. Software guides the CPU to start up, open files, calculate scores, and display your lessons.',
    ],
    examples: 'Operating systems (Windows, macOS), web browsers, word processors, and learning apps.',
    highlight: 'software',
  },
  {
    id: 'five-functions',
    label: 'Five Major Functions',
    role: 'Core Process',
    definition:
      'Every computer performs five major functions: Input, Storage, Processing, Control, and Output.',
    explanation: [
      'First, Input accepts raw data and instructions into the computer. Storage keeps that data and those instructions safely ready for use.',
      'Next, Processing works on the stored data while Control directs and coordinates every operation in the right order. Finally, Output communicates the finished results to you as meaningful information.',
    ],
    highlight: 'five-functions',
  },
  {
    id: 'input-unit',
    label: 'Input Unit',
    role: 'Hardware Unit',
    definition:
      'The hardware unit that accepts raw data and instructions from the user and sends them into the computer.',
    explanation: [
      'Before the CPU can process anything, input devices translate your typing, clicks, or scanned pages into electronic signals the computer can understand.',
    ],
    examples: 'Keyboard, mouse, scanner, microphone, and webcam.',
    highlight: 'input-unit',
  },
  {
    id: 'output-unit',
    label: 'Output Unit',
    role: 'Hardware Unit',
    definition:
      'The hardware unit that communicates processed results from the computer as useful information.',
    explanation: [
      'After the CPU finishes processing your data, output devices turn those electronic results into words and pictures on a screen, sound from speakers, or printed pages on paper.',
    ],
    examples: 'Monitor, printer, speakers, and projector.',
    highlight: 'output-unit',
  },
  {
    id: 'storage-unit',
    label: 'Storage Unit',
    role: 'Hardware Unit',
    definition:
      'The hardware unit that saves data, files, and programs permanently so they can be used again later.',
    explanation: [
      'Unlike temporary working memory that clears when power goes off, storage devices keep your documents, lessons, and pictures safe even after the computer is shut down.',
    ],
    examples: 'Hard drive, USB flash drive, CD, and DVD.',
    highlight: 'storage-unit',
  },
  {
    id: 'cpu',
    label: 'CPU',
    role: 'Hardware Unit',
    definition:
      'The Central Processing Unit — the main processor inside the computer that processes data and controls operations.',
    explanation: [
      'Often called the brain of the computer, the CPU carries out program instructions at high speed. It contains two key internal sections working closely together: the Control Unit (CU) and the Arithmetic Logic Unit (ALU).',
    ],
    highlight: 'cpu',
  },
  {
    id: 'cu',
    label: 'Control Unit (CU)',
    role: 'Part of CPU',
    definition:
      'The part of the CPU that retrieves and interprets instructions and controls the operations of the computer.',
    explanation: [
      'To retrieve means to fetch or bring back stored instructions from memory so they are ready to use. To interpret means to read and understand what each instruction is asking the computer to do.',
      'Like a traffic officer at a busy junction, the Control Unit does not do the maths itself—instead, it directs data between input, memory, the ALU, storage, and output in the right order.',
    ],
    highlight: 'cu',
  },
  {
    id: 'alu',
    label: 'Arithmetic Logic Unit (ALU)',
    role: 'Part of CPU',
    definition:
      'The part of the CPU that performs arithmetic calculations and logical operations, including comparisons.',
    explanation: [
      'Arithmetic means working with numbers through calculations such as addition (+), subtraction (−), multiplication (×), and division (÷).',
      'Logic means comparing values to make a decision—such as checking whether one score is greater than (>), less than (<), or equal to (=) another.',
    ],
    highlight: 'alu',
  },
  {
    id: 'main-memory',
    label: 'Main Memory',
    role: 'Internal Memory',
    definition:
      'The computer’s primary internal memory that sits right beside the CPU to hold startup instructions and active work.',
    explanation: [
      'Main memory works much faster than external storage drives so the CPU does not have to wait. It is divided into two main parts with very different jobs: ROM and RAM.',
    ],
    examples: 'Read-Only Memory (ROM) and Random Access Memory (RAM).',
    highlight: 'main-memory',
  },
  {
    id: 'rom',
    label: 'ROM (Read-Only Memory)',
    role: 'Main Memory',
    definition:
      'Read-Only Memory — permanent main memory that holds the essential instructions needed to start and control the computer.',
    explanation: [
      'ROM is written at the factory and is normally only read by the computer, not erased by everyday tasks. Its contents are not lost when the computer is switched off, so the system always remembers how to boot up.',
    ],
    highlight: 'rom',
  },
  {
    id: 'ram',
    label: 'RAM (Random Access Memory)',
    role: 'Main Memory',
    definition:
      'Random Access Memory — temporary working memory that holds the programs and data you are actively using right now.',
    explanation: [
      'Think of RAM like your school desk while doing classwork: it holds your open book and worksheet within quick reach of the CPU.',
      'Because RAM is temporary memory, its contents are lost when the computer is switched off—which is why you must save important work to the Storage Unit before shutting down.',
    ],
    highlight: 'ram',
  },
];

function ArchitectureSvg({ highlight }: { highlight: W2HighlightTarget }) {
  const isLit = (targets: W2HighlightTarget[]) => targets.includes(highlight);

  const boxStyle = (active: boolean, accent = '#38bdf8') => ({
    fill: active ? 'rgba(56, 189, 248, 0.2)' : 'rgba(15, 23, 42, 0.88)',
    stroke: active ? accent : 'rgba(148, 163, 184, 0.35)',
    strokeWidth: active ? 2.4 : 1.3,
  });

  const subBoxStyle = (active: boolean, accent = '#38bdf8') => ({
    fill: active ? 'rgba(56, 189, 248, 0.26)' : 'rgba(30, 41, 59, 0.85)',
    stroke: active ? accent : 'rgba(148, 163, 184, 0.35)',
    strokeWidth: active ? 2.2 : 1.1,
  });

  const hardwareLit = isLit(['components', 'hardware']);
  const softwareLit = isLit(['components', 'software']);
  const inputLit = isLit(['components', 'hardware', 'five-functions', 'input-unit']);
  const outputLit = isLit(['components', 'hardware', 'five-functions', 'output-unit']);
  const storageLit = isLit(['components', 'hardware', 'five-functions', 'storage-unit']);
  const cpuLit = isLit(['components', 'hardware', 'five-functions', 'cpu', 'cu', 'alu']);
  const cuLit = isLit(['components', 'hardware', 'five-functions', 'cpu', 'cu', 'software']);
  const aluLit = isLit(['components', 'hardware', 'five-functions', 'cpu', 'alu']);
  const memoryLit = isLit(['components', 'hardware', 'main-memory', 'rom', 'ram']);
  const romLit = isLit(['components', 'hardware', 'main-memory', 'rom']);
  const ramLit = isLit(['components', 'hardware', 'main-memory', 'ram']);

  const arrowColor = (active: boolean) => (active ? '#38bdf8' : 'rgba(148, 163, 184, 0.45)');

  return (
    <svg
      viewBox="0 0 820 392"
      role="img"
      aria-label="Interactive diagram of Components and Functions of a Computer System"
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
        <marker id="w2-arrow-lit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
        </marker>
        <marker id="w2-arrow-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(148, 163, 184, 0.55)" />
        </marker>
        <marker id="w2-arrow-soft" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa" />
        </marker>
      </defs>

      {/* Top Row: Two Major Components (Hardware & Software) */}
      <g>
        <rect
          x="24"
          y="14"
          width="376"
          height="42"
          rx="10"
          fill={hardwareLit ? 'rgba(56, 189, 248, 0.22)' : 'rgba(30, 41, 59, 0.65)'}
          stroke={hardwareLit ? '#38bdf8' : 'rgba(148, 163, 184, 0.28)'}
          strokeWidth={hardwareLit ? 2.2 : 1.2}
        />
        <text x="212" y="32" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="800" letterSpacing="0.05em">
          HARDWARE
        </text>
        <text x="212" y="47" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
          Physical units you can see and touch
        </text>

        <rect
          x="420"
          y="14"
          width="376"
          height="42"
          rx="10"
          fill={softwareLit ? 'rgba(167, 139, 250, 0.24)' : 'rgba(30, 41, 59, 0.65)'}
          stroke={softwareLit ? '#a78bfa' : 'rgba(148, 163, 184, 0.28)'}
          strokeWidth={softwareLit ? 2.2 : 1.2}
          strokeDasharray={softwareLit ? 'none' : '5 3'}
        />
        <text x="608" y="32" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="800" letterSpacing="0.05em">
          SOFTWARE
        </text>
        <text x="608" y="47" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
          Programs &amp; instructions guiding hardware
        </text>
      </g>

      {/* Software Instruction Flow Dashed Line to CPU Control Unit */}
      <path
        d="M 608 56 L 608 66 L 334 66 L 334 114"
        fill="none"
        stroke={softwareLit ? '#a78bfa' : 'rgba(167, 139, 250, 0.28)'}
        strokeWidth={softwareLit ? 2.2 : 1.2}
        strokeDasharray="5 4"
        markerEnd={softwareLit ? 'url(#w2-arrow-soft)' : undefined}
      />

      {/* Left: INPUT UNIT */}
      <g>
        <rect x="24" y="84" width="164" height="202" rx="12" {...boxStyle(inputLit)} />
        <text x="106" y="108" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
          INPUT UNIT
        </text>
        <text x="106" y="124" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
          Accepts data &amp; instructions
        </text>

        {[
          { label: 'Keyboard', y: 144 },
          { label: 'Mouse', y: 184 },
          { label: 'Scanner', y: 224 },
        ].map((item) => (
          <g key={item.label}>
            <rect
              x="42"
              y={item.y}
              width="128"
              height="28"
              rx="8"
              fill={inputLit ? 'rgba(56, 189, 248, 0.22)' : 'rgba(30, 41, 59, 0.85)'}
              stroke={inputLit ? 'rgba(125, 211, 252, 0.7)' : 'rgba(148, 163, 184, 0.25)'}
              strokeWidth="1"
            />
            <text x="106" y={item.y + 18} textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="600">
              {item.label}
            </text>
          </g>
        ))}
      </g>

      {/* Arrow: Input Unit -> System Core */}
      <line
        x1="188"
        y1="152"
        x2="246"
        y2="152"
        stroke={arrowColor(inputLit || cpuLit)}
        strokeWidth={inputLit ? 2.6 : 1.6}
        markerEnd={inputLit || cpuLit ? 'url(#w2-arrow-lit)' : 'url(#w2-arrow-dim)'}
      />
      <text x="217" y="144" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="600">
        Data
      </text>

      {/* Center Container: Processing, Memory & Storage Core */}
      <rect
        x="248"
        y="74"
        width="324"
        height="304"
        rx="14"
        fill="rgba(15, 23, 42, 0.45)"
        stroke="rgba(148, 163, 184, 0.2)"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />

      {/* CPU Block */}
      <g>
        <rect x="260" y="84" width="300" height="116" rx="12" {...boxStyle(cpuLit)} />
        <text x="410" y="104" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
          CPU (Central Processing Unit)
        </text>

        {/* Control Unit (CU) */}
        <rect x="272" y="114" width="132" height="74" rx="9" {...subBoxStyle(cuLit, '#38bdf8')} />
        <text x="338" y="134" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
          Control Unit (CU)
        </text>
        <text x="338" y="152" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          Retrieves &amp; interprets
        </text>
        <text x="338" y="167" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          Controls operations
        </text>

        {/* Arithmetic Logic Unit (ALU) */}
        <rect x="416" y="114" width="132" height="74" rx="9" {...subBoxStyle(aluLit, '#38bdf8')} />
        <text x="482" y="134" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
          ALU
        </text>
        <text x="482" y="152" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          Arithmetic (+ − × ÷)
        </text>
        <text x="482" y="167" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
          Logic (&lt; = &gt;)
        </text>
      </g>

      {/* Arrows: CPU <-> Main Memory */}
      <line
        x1="362"
        y1="200"
        x2="362"
        y2="222"
        stroke={arrowColor(cpuLit || memoryLit)}
        strokeWidth={cpuLit || memoryLit ? 2.1 : 1.4}
        markerEnd={cpuLit || memoryLit ? 'url(#w2-arrow-lit)' : 'url(#w2-arrow-dim)'}
        markerStart={cpuLit || memoryLit ? 'url(#w2-arrow-lit)' : 'url(#w2-arrow-dim)'}
      />
      <line
        x1="458"
        y1="200"
        x2="458"
        y2="222"
        stroke={arrowColor(cpuLit || memoryLit)}
        strokeWidth={cpuLit || memoryLit ? 2.1 : 1.4}
        markerEnd={cpuLit || memoryLit ? 'url(#w2-arrow-lit)' : 'url(#w2-arrow-dim)'}
        markerStart={cpuLit || memoryLit ? 'url(#w2-arrow-lit)' : 'url(#w2-arrow-dim)'}
      />

      {/* Main Memory Block (ROM & RAM) */}
      <g>
        <rect x="260" y="224" width="300" height="72" rx="12" {...boxStyle(memoryLit)} />
        <text x="410" y="242" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
          MAIN MEMORY
        </text>

        {/* ROM */}
        <rect x="272" y="250" width="132" height="36" rx="8" {...subBoxStyle(romLit, '#34d399')} />
        <text x="338" y="265" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
          ROM
        </text>
        <text x="338" y="279" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">
          Permanent · Startup
        </text>

        {/* RAM */}
        <rect x="416" y="250" width="132" height="36" rx="8" {...subBoxStyle(ramLit, '#fbbf24')} />
        <text x="482" y="265" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
          RAM
        </text>
        <text x="482" y="279" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">
          Temporary · Active
        </text>
      </g>

      {/* Arrow: Main Memory <-> Storage Unit */}
      <line
        x1="410"
        y1="296"
        x2="410"
        y2="316"
        stroke={arrowColor(storageLit || memoryLit)}
        strokeWidth={storageLit || memoryLit ? 2.2 : 1.5}
        markerEnd={storageLit || memoryLit ? 'url(#w2-arrow-lit)' : 'url(#w2-arrow-dim)'}
        markerStart={storageLit || memoryLit ? 'url(#w2-arrow-lit)' : 'url(#w2-arrow-dim)'}
      />

      {/* Storage Unit Block */}
      <g>
        <rect x="260" y="318" width="300" height="48" rx="11" {...boxStyle(storageLit)} />
        <text x="410" y="338" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
          STORAGE UNIT
        </text>
        <text x="410" y="355" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">
          Hard Drive · USB Flash Drive · CD &amp; DVD
        </text>
      </g>

      {/* Arrow: System Core -> Output Unit */}
      <line
        x1="572"
        y1="152"
        x2="630"
        y2="152"
        stroke={arrowColor(outputLit || cpuLit)}
        strokeWidth={outputLit ? 2.6 : 1.6}
        markerEnd={outputLit || cpuLit ? 'url(#w2-arrow-lit)' : 'url(#w2-arrow-dim)'}
      />
      <text x="601" y="144" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="600">
        Info
      </text>

      {/* Right: OUTPUT UNIT */}
      <g>
        <rect x="632" y="84" width="164" height="202" rx="12" {...boxStyle(outputLit)} />
        <text x="714" y="108" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
          OUTPUT UNIT
        </text>
        <text x="714" y="124" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
          Communicates information
        </text>

        {[
          { label: 'Monitor', y: 156 },
          { label: 'Printer', y: 202 },
        ].map((item) => (
          <g key={item.label}>
            <rect
              x="650"
              y={item.y}
              width="128"
              height="30"
              rx="8"
              fill={outputLit ? 'rgba(56, 189, 248, 0.22)' : 'rgba(30, 41, 59, 0.85)'}
              stroke={outputLit ? 'rgba(125, 211, 252, 0.7)' : 'rgba(148, 163, 184, 0.25)'}
              strokeWidth="1"
            />
            <text x="714" y={item.y + 19} textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="600">
              {item.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function ComponentsFunctionsDiagram({ note }: { note: WeeklyLessonNote }) {
  const [selectedId, setSelectedId] = useState<string>('components');

  useEffect(() => {
    setSelectedId('components');
  }, [note.id]);

  const activeItem =
    W2_CONCEPTS.find((item) => item.id === selectedId) ?? W2_CONCEPTS[0];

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
        {W2_CONCEPTS.map((item) => {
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

      {/* Interactive Architecture SVG */}
      <div style={{ marginBottom: '0.85rem' }}>
        <ArchitectureSvg highlight={activeItem.highlight} />
      </div>

      {/* Pedagogical Concept Card */}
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
          Real-Life Hardware &amp; Memory Examples
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '0.55rem',
          }}
        >
          {W2_REAL_PHOTOS.map((photo) => {
            const lit = photo.targets.includes(activeItem.highlight);
            return (
              <div
                key={photo.id}
                style={{
                  padding: '0.45rem',
                  borderRadius: '10px',
                  border: lit ? '1.8px solid ' + photo.accent : '1px solid rgba(148, 163, 184, 0.2)',
                  background: lit ? 'rgba(30, 41, 59, 0.92)' : 'rgba(15, 23, 42, 0.55)',
                  opacity: lit ? 1 : 0.45,
                  transition: 'opacity 0.2s ease',
                }}
              >
                <img
                  src={photo.imageLocal}
                  alt={photo.label}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fb === '1') return;
                    img.dataset.fb = '1';
                    img.src = photo.imageFallback;
                  }}
                  style={{
                    width: '100%',
                    height: '80px',
                    objectFit: 'contain',
                    background: '#050a14',
                    borderRadius: '7px',
                    display: 'block',
                    marginBottom: '0.35rem',
                  }}
                />
                <div style={{ fontSize: '0.68rem', fontWeight: 800, color: photo.accent }}>
                  {photo.unit}
                </div>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#f8fafc', lineHeight: 1.25 }}>
                  {photo.label}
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
    </div>
  );
}