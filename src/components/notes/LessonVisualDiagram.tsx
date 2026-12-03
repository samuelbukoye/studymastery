'use client';
import ComputerPurposeDiagram from './diagrams/ComputerPurposeDiagram';

import React, { useEffect, useMemo, useState } from 'react';
import { WeeklyLessonNote } from '@/types/tia';
import { ComponentsFunctionsDiagram } from './diagrams/ComponentsFunctionsDiagram';
import { SystemSoftwareDiagram } from './diagrams/SystemSoftwareDiagram';
import { ComputerUsersDiagram } from './diagrams/ComputerUsersDiagram';
import { ClassificationByTypeDiagram } from './diagrams/ClassificationByTypeDiagram';
import { ComputerSizeDiagram } from './diagrams/ComputerSizeDiagram';
import { ComputerGenerationDiagram } from './diagrams/ComputerGenerationDiagram';
import { Year4LessonDiagram, isYear4Note } from './diagrams/Year4LessonDiagrams';
import { Year6LessonDiagram, isYear6Note } from './diagrams/Year6LessonDiagrams';

type HighlightTarget =
  | 'all-system'
  | 'system-unit'
  | 'peripherals'
  | 'input'
  | 'output'
  | 'storage'
  | 'cpu'
  | 'memory'
  | 'operating-system'
  | 'keyboard'
  | 'mouse'
  | 'monitor'
  | 'printer'
  | 'speakers'
  | 'webcam'
  | 'flash-drive';

interface VisualPartItem {
  id: string;
  label: string;
  role: string;
  definition: string;
  explanation: string[];
  examples?: string;
  highlight: HighlightTarget;
}

const BASE_PARTS: VisualPartItem[] = [
  {
    id: 'computer-system',
    label: 'Computer System',
    role: 'Main Topic',
    definition:
      'A computer system is a system of interconnected components that work together to receive data, process it, store it, and produce information.',
    explanation: [
      'Interconnected means the parts are linked together—by cables or wireless signals—so they can pass information to one another, just like teammates passing a ball so the whole team can score.',
      'A component is an individual working part with its own job. Input parts send data in, the system unit processes and stores it, and output parts show you the finished result.',
    ],
    highlight: 'all-system',
  },
  {
    id: 'system-unit',
    label: 'System Unit',
    role: 'Main Housing',
    definition:
      'The main tower case that houses and protects the core internal parts of a computer.',
    explanation: [
      'Inside this sturdy metal and plastic case sit the motherboard, CPU, memory, and internal storage. On the outside, it provides the power button and ports where external devices plug in.',
    ],
    highlight: 'system-unit',
  },
  {
    id: 'computer-peripherals',
    label: 'Computer Peripherals',
    role: 'Connected Devices',
    definition:
      'External devices connected to a computer system to handle input, output, or extra storage.',
    explanation: [
      'Peripherals sit outside the system unit and expand what the computer can do—helping you enter data, see or hear results, or carry files around.',
    ],
    examples: 'Keyboard, mouse, webcam, monitor, printer, speakers, and flash drive.',
    highlight: 'peripherals',
  },
  {
    id: 'cpu',
    label: 'CPU',
    role: 'Processing',
    definition:
      'The Central Processing Unit — the main chip inside the system unit that carries out instructions and calculations.',
    explanation: [
      'Often called the brain of the computer, the CPU receives data from input devices, follows program instructions step by step, and directs the other components on what to do next.',
    ],
    highlight: 'cpu',
  },
  {
    id: 'memory',
    label: 'Memory',
    role: 'Internal Component',
    definition:
      'Electronic chips inside the system unit that hold instructions and active data so the CPU can reach them quickly.',
    explanation: [
      'Working memory acts like your school desk: it keeps the work you are doing right now within easy reach so the computer runs smoothly without constantly searching long-term storage.',
    ],
    examples: 'RAM (Random Access Memory) for active tasks and ROM (Read-Only Memory) for startup instructions.',
    highlight: 'memory',
  },
  {
    id: 'operating-system',
    label: 'Operating System',
    role: 'System Software',
    definition:
      'The main software that starts the computer, manages its resources, and lets hardware and applications work together.',
    explanation: [
      'Unlike physical parts you can touch, the operating system is software that acts like a manager—showing your desktop, organizing folders, and coordinating every program you open.',
    ],
    examples: 'Microsoft Windows, macOS, ChromeOS, Android, and iOS.',
    highlight: 'operating-system',
  },
  {
    id: 'input',
    label: 'Input',
    role: 'Core Stage',
    definition:
      'The process of sending raw data, instructions, or signals into a computer system.',
    explanation: [
      'A computer cannot act until you give it something to work on. Input devices capture your typing, clicks, voice, or video and deliver them to the system unit for processing.',
    ],
    examples: 'Keyboards, mice, webcams, microphones, and scanners.',
    highlight: 'input',
  },
  {
    id: 'output',
    label: 'Output',
    role: 'Core Stage',
    definition:
      'The finished information a computer produces and presents to the user after processing data.',
    explanation: [
      'Once the CPU finishes working on your data, output devices turn the result into something you can see on a screen, hear as sound, or hold on paper.',
    ],
    examples: 'Monitors, printers, speakers, headphones, and projectors.',
    highlight: 'output',
  },
  {
    id: 'storage',
    label: 'Storage',
    role: 'Core Stage',
    definition:
      'Saving data, files, and programs so they remain safe and can be opened again later.',
    explanation: [
      'While working memory clears when the computer is switched off, storage works like a filing cabinet or school backpack—keeping your documents, pictures, and apps safe until you need them again.',
    ],
    examples: 'Hard Disk Drives (HDD), Solid State Drives (SSD), USB flash drives, and memory cards.',
    highlight: 'storage',
  },
  {
    id: 'keyboard',
    label: 'Keyboard',
    role: 'Input Device',
    definition:
      'An input device arranged with letter, number, symbol, and function keys for entering text and commands.',
    explanation: [
      'Each key you press sends an electrical signal to the system unit so characters appear on screen or shortcuts run immediately.',
    ],
    highlight: 'keyboard',
  },
  {
    id: 'mouse',
    label: 'Mouse',
    role: 'Input Device',
    definition:
      'A hand-held pointing device used to move the cursor, click buttons, select items, and scroll through pages.',
    explanation: [
      'Moving the mouse across a desk guides the pointer on your screen, making it easy to open files, pick menu options, or drag objects into place.',
    ],
    highlight: 'mouse',
  },
  {
    id: 'monitor',
    label: 'Monitor',
    role: 'Output Device',
    definition:
      'A display screen that shows text, images, diagrams, and videos produced by the computer.',
    explanation: [
      'It gives you instant visual feedback so you can read your work, view lessons, and see what every click or keystroke does.',
    ],
    highlight: 'monitor',
  },
  {
    id: 'printer',
    label: 'Printer',
    role: 'Output Device',
    definition:
      'An output device that transfers digital text and pictures from the computer onto paper.',
    explanation: [
      'When you need a physical copy—called a hard copy—to submit in class or keep in a folder, the printer puts ink or toner onto paper for you.',
    ],
    highlight: 'printer',
  },
  {
    id: 'speakers',
    label: 'Speakers',
    role: 'Output Device',
    definition:
      'Output devices that turn digital audio signals from the computer into sound you can hear.',
    explanation: [
      'They let you listen to spoken instructions, educational videos, alerts, and music without needing to wear headphones.',
    ],
    highlight: 'speakers',
  },
  {
    id: 'webcam',
    label: 'Webcam',
    role: 'Input Device',
    definition:
      'A digital camera connected to a computer to capture live video and still photos.',
    explanation: [
      'It records visual scenes and sends them into the computer for online lessons, video calls, or saving photos.',
    ],
    highlight: 'webcam',
  },
  {
    id: 'flash-drive',
    label: 'Flash Drive',
    role: 'Storage Device',
    definition:
      'A small, portable storage device that plugs into a USB port to save and transfer files.',
    explanation: [
      'Because it has no moving parts and fits easily in a pocket or pencil case, it is ideal for carrying projects between home and school.',
    ],
    highlight: 'flash-drive',
  },
];

const EXTRA_GLOSSARY: Record<string, Omit<VisualPartItem, 'id' | 'label'>> = {
  hardware: {
    role: 'Key Term',
    definition: 'All the physical parts of a computer system that you can see and touch.',
    explanation: [
      'Whether a part sits on your desk or inside the system unit, if it is a physical component you can physically handle, it is hardware.',
    ],
    examples: 'Monitor, keyboard, mouse, printer, CPU, and motherboard.',
    highlight: 'all-system',
  },
  software: {
    role: 'Key Term',
    definition: 'The programs and instructions that tell computer hardware what tasks to perform.',
    explanation: [
      'Hardware cannot do useful work on its own; software gives it step-by-step instructions so you can write, draw, calculate, or learn.',
    ],
    examples: 'Operating systems, web browsers, word processors, and learning apps.',
    highlight: 'operating-system',
  },
  data: {
    role: 'Key Term',
    definition: 'Raw facts, numbers, letters, or symbols entered into a computer before processing.',
    explanation: [
      'Data is like ingredients before cooking—on its own it may not tell the full story until the computer organizes and processes it.',
    ],
    examples: 'Unorganized test scores like 14, 18, and 15 before calculating a total or average.',
    highlight: 'input',
  },
  information: {
    role: 'Key Term',
    definition: 'Processed data that has been organized so it is clear and meaningful to people.',
    explanation: [
      'Once the computer sorts or calculates raw data, the useful result you read on screen or paper becomes information.',
    ],
    examples: 'A finished class report showing total scores, percentages, and grades.',
    highlight: 'output',
  },
};
function ComputerSystemDiagram({
  highlight,
  topic,
}: {
  highlight: HighlightTarget;
  topic: string;
}) {
  const isAll = highlight === 'all-system';
  const isPeripherals = isAll || highlight === 'peripherals';

  const suActive = isAll || highlight === 'system-unit' || highlight === 'storage';
  const cpuActive = isAll || highlight === 'system-unit' || highlight === 'cpu';
  const memActive = isAll || highlight === 'system-unit' || highlight === 'memory';
  const osActive = isAll || highlight === 'system-unit' || highlight === 'operating-system';

  const speakersActive = isPeripherals || highlight === 'output' || highlight === 'speakers';
  const monitorActive = isPeripherals || highlight === 'output' || highlight === 'monitor';
  const printerActive = isPeripherals || highlight === 'output' || highlight === 'printer';

  const webcamActive = isPeripherals || highlight === 'input' || highlight === 'webcam';
  const keyboardActive = isPeripherals || highlight === 'input' || highlight === 'keyboard';
  const mouseActive = isPeripherals || highlight === 'input' || highlight === 'mouse';

  const flashActive = isPeripherals || highlight === 'storage' || highlight === 'flash-drive';

  const strokeFor = (active: boolean, activeColor = '#38bdf8') =>
    active ? activeColor : '#475569';
  const widthFor = (active: boolean) => (active ? '2.6' : '1.6');
  const opacityFor = (active: boolean) => (active ? '1' : '0.45');

  return (
    <svg viewBox="0 0 900 330" width="100%" style={{ maxHeight: '320px', display: 'block' }}>
      <defs>
        <linearGradient id="csWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1326" />
          <stop offset="100%" stopColor="#050914" />
        </linearGradient>
        <linearGradient id="csDeskGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="csScreenGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="50%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="csTowerSide" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="65%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
        <linearGradient id="csTowerFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0b1120" />
        </linearGradient>
        <linearGradient id="csMetalCap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>

      {/* Backdrop & Desk */}
      <rect x="0" y="0" width="900" height="236" fill="url(#csWallGrad)" />
      <polygon points="0,236 900,236 900,330 0,330" fill="url(#csDeskGrad)" />
      <line x1="0" y1="236" x2="900" y2="236" stroke="#334155" strokeWidth="2" />

      {/* Ground Shadows */}
      <ellipse cx="225" cy="242" rx="58" ry="7" fill="#020617" opacity="0.75" />
      <ellipse cx="322" cy="243" rx="54" ry="8" fill="#020617" opacity="0.8" />
      <ellipse cx="468" cy="242" rx="74" ry="7" fill="#020617" opacity="0.7" />
      <ellipse cx="435" cy="264" rx="112" ry="8" fill="#020617" opacity="0.7" />
      <ellipse cx="705" cy="242" rx="78" ry="8" fill="#020617" opacity="0.75" />

      {/* Interconnected Lines on Desk */}
      <path d="M 355 215 C 375 245, 395 252, 415 252" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.65" />
      <path d="M 362 210 C 430 225, 515 235, 556 248" fill="none" stroke="#38bdf8" strokeWidth="1.8" opacity="0.65" />

      {/* Speakers */}
      <g opacity={opacityFor(speakersActive)}>
        <rect x="176" y="138" width="42" height="98" rx="7" fill="#1e293b" stroke={strokeFor(speakersActive, '#38bdf8')} strokeWidth={widthFor(speakersActive)} />
        <rect x="181" y="143" width="32" height="88" rx="5" fill="#0f172a" />
        <circle cx="197" cy="164" r="10" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.4" />
        <circle cx="197" cy="164" r="4" fill={speakersActive ? '#38bdf8' : '#475569'} />
        <circle cx="197" cy="202" r="16" fill="#1e293b" stroke="#64748b" strokeWidth="1.6" />
        <circle cx="197" cy="202" r="10" fill="#090d16" stroke="#334155" strokeWidth="1.2" />

        <rect x="226" y="138" width="42" height="98" rx="7" fill="#1e293b" stroke={strokeFor(speakersActive, '#38bdf8')} strokeWidth={widthFor(speakersActive)} />
        <rect x="231" y="143" width="32" height="88" rx="5" fill="#0f172a" />
        <circle cx="247" cy="164" r="10" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.4" />
        <circle cx="247" cy="164" r="4" fill={speakersActive ? '#38bdf8' : '#475569'} />
        <circle cx="247" cy="202" r="16" fill="#1e293b" stroke="#64748b" strokeWidth="1.6" />
        <circle cx="247" cy="202" r="10" fill="#090d16" stroke="#334155" strokeWidth="1.2" />
      </g>

      {/* Tower System Unit + Internal Highlights (CPU, Memory, OS) */}
      <g opacity={opacityFor(suActive || cpuActive || memActive || osActive)}>
        <polygon
          points="282,78 332,66 332,226 282,238"
          fill="url(#csTowerSide)"
          stroke={strokeFor(suActive, '#38bdf8')}
          strokeWidth={widthFor(suActive)}
        />
        <line x1="294" y1="112" x2="320" y2="106" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="294" y1="120" x2="320" y2="114" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="294" y1="128" x2="320" y2="122" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />

        {/* Inside CPU Badge Highlight */}
        <rect
          x="288"
          y="84"
          width="38"
          height="18"
          rx="3"
          fill={highlight === 'cpu' ? '#2563eb' : '#0f172a'}
          stroke={highlight === 'cpu' ? '#93c5fd' : '#475569'}
          strokeWidth={highlight === 'cpu' ? '2.2' : '1'}
        />
        <text x="307" y="96" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="800">CPU</text>

        {/* Inside Memory Badge Highlight */}
        <rect
          x="288"
          y="142"
          width="38"
          height="18"
          rx="3"
          fill={highlight === 'memory' ? '#059669' : '#0f172a'}
          stroke={highlight === 'memory' ? '#6ee7b7' : '#475569'}
          strokeWidth={highlight === 'memory' ? '2.2' : '1'}
        />
        <text x="307" y="154" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="800">RAM</text>

        {/* Inside OS Badge Highlight */}
        <rect
          x="288"
          y="165"
          width="38"
          height="18"
          rx="3"
          fill={highlight === 'operating-system' ? '#0d9488' : '#0f172a'}
          stroke={highlight === 'operating-system' ? '#5eead4' : '#475569'}
          strokeWidth={highlight === 'operating-system' ? '2.2' : '1'}
        />
        <text x="307" y="177" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="800">OS</text>

        <polygon
          points="332,66 374,74 374,234 332,226"
          fill="url(#csTowerFront)"
          stroke={strokeFor(suActive, '#38bdf8')}
          strokeWidth={widthFor(suActive)}
        />
        <polygon points="338,84 368,90 368,104 338,98" fill="#090d16" stroke="#475569" strokeWidth="1.2" />
        <circle cx="353" cy="136" r="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
        <circle cx="353" cy="136" r="2.5" fill="#38bdf8" />
        <rect x="345" y="152" width="16" height="5" rx="1" fill="#020617" stroke="#64748b" strokeWidth="1" />
        {[176, 184, 192, 200, 208, 216].map((y, idx) => (
          <line
            key={y}
            x1="338"
            y1={y + idx * 0.4}
            x2="368"
            y2={y + 3 + idx * 0.4}
            stroke="#475569"
            strokeWidth="2"
          />
        ))}
      </g>

      {/* Widescreen Monitor */}
      <g opacity={opacityFor(monitorActive)}>
        <rect x="454" y="198" width="28" height="34" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
        <ellipse cx="468" cy="234" rx="54" ry="8" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
        <rect
          x="386"
          y="68"
          width="192"
          height="130"
          rx="8"
          fill="#1e293b"
          stroke={strokeFor(monitorActive, '#38bdf8')}
          strokeWidth={widthFor(monitorActive)}
        />
        <rect x="395" y="77" width="174" height="106" rx="4" fill="url(#csScreenGlass)" />
        <polygon points="395,77 485,77 425,183 395,183" fill="#ffffff" opacity="0.06" />
        <rect x="408" y="90" width="76" height="46" rx="4" fill="#0f172a" opacity="0.65" stroke="#7dd3fc" strokeWidth="1" />
        <line x1="416" y1="102" x2="474" y2="102" stroke="#bae6fd" strokeWidth="2" />
        <line x1="416" y1="112" x2="462" y2="112" stroke="#94a3b8" strokeWidth="1.5" />
        <rect x="494" y="90" width="62" height="30" rx="4" fill="#0f172a" opacity="0.65" stroke="#34d399" strokeWidth="1" />
        <rect x="408" y="145" width="148" height="24" rx="4" fill="#0f172a" opacity="0.55" />
        <circle cx="482" cy="190" r="2.2" fill="#38bdf8" />
      </g>

      {/* Webcam */}
      <g opacity={opacityFor(webcamActive)}>
        <ellipse cx="606" cy="182" rx="16" ry="5" fill="#334155" stroke="#64748b" strokeWidth="1.4" />
        <rect x="602" y="164" width="8" height="18" rx="2" fill="#475569" />
        <circle
          cx="606"
          cy="150"
          r="15"
          fill="#1e293b"
          stroke={strokeFor(webcamActive, '#38bdf8')}
          strokeWidth={widthFor(webcamActive)}
        />
        <circle cx="606" cy="150" r="9" fill="#090d16" stroke="#38bdf8" strokeWidth="1.5" />
        <circle cx="606" cy="150" r="4" fill="#0284c7" />
        <circle cx="603" cy="147" r="1.5" fill="#e0f2fe" />
      </g>

      {/* Printer */}
      <g opacity={opacityFor(printerActive)}>
        <polygon points="658,136 676,104 748,104 748,136" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.4" />
        <rect
          x="638"
          y="136"
          width="134"
          height="68"
          rx="8"
          fill="#1e293b"
          stroke={strokeFor(printerActive, '#38bdf8')}
          strokeWidth={widthFor(printerActive)}
        />
        <rect x="646" y="144" width="118" height="20" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
        <circle cx="750" cy="154" r="3" fill="#34d399" />
        <polygon points="664,196 746,196 760,232 650,232" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.4" />
        <line x1="674" y1="208" x2="736" y2="208" stroke="#64748b" strokeWidth="2" />
        <line x1="671" y1="217" x2="728" y2="217" stroke="#94a3b8" strokeWidth="1.6" />
      </g>

      {/* Keyboard */}
      <g opacity={opacityFor(keyboardActive)}>
        <polygon
          points="354,242 522,242 536,274 340,274"
          fill="#1e293b"
          stroke={strokeFor(keyboardActive, '#38bdf8')}
          strokeWidth={widthFor(keyboardActive)}
        />
        <polygon points="362,247 514,247 524,267 352,267" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
        {[0, 1, 2].map((row) =>
          Array.from({ length: 12 }).map((_, col) => (
            <rect
              key={`${row}-${col}`}
              x={364 + col * 12.2 - row * 2}
              y={250 + row * 4.5}
              width="9"
              height="3"
              rx="0.8"
              fill="#475569"
            />
          ))
        )}
      </g>

      {/* Mouse */}
      <g opacity={opacityFor(mouseActive)}>
        <ellipse
          cx="562"
          cy="256"
          rx="15"
          ry="21"
          fill="#334155"
          stroke={strokeFor(mouseActive, '#38bdf8')}
          strokeWidth={widthFor(mouseActive)}
        />
        <line x1="562" y1="236" x2="562" y2="250" stroke="#0f172a" strokeWidth="1.5" />
        <line x1="548" y1="250" x2="576" y2="250" stroke="#0f172a" strokeWidth="1.5" />
        <rect x="560" y="241" width="4" height="7" rx="1.5" fill="#38bdf8" />
      </g>

      {/* Flash Drive */}
      <g opacity={opacityFor(flashActive)}>
        <rect
          x="590"
          y="252"
          width="32"
          height="12"
          rx="3"
          fill="#1e293b"
          stroke={strokeFor(flashActive, '#38bdf8')}
          strokeWidth={widthFor(flashActive)}
        />
        <rect x="622" y="254" width="11" height="8" rx="1.5" fill="url(#csMetalCap)" stroke="#94a3b8" strokeWidth="1" />
        <circle cx="597" cy="258" r="2" fill="#34d399" />
      </g>

      {/* Callout Labels */}
      <rect x="140" y="24" width="128" height="44" rx="10" fill="#0f172a" stroke={suActive ? '#38bdf8' : '#475569'} strokeWidth="1.6" />
      <text x="204" y="43" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">System</text>
      <text x="204" y="60" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">Unit</text>
      <polyline points="268,48 312,68" fill="none" stroke="#93c5fd" strokeWidth="2" />

      <rect x="416" y="14" width="116" height="32" rx="10" fill="#0f172a" stroke={monitorActive ? '#38bdf8' : '#475569'} strokeWidth="1.6" />
      <text x="474" y="35" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">Monitor</text>
      <line x1="474" y1="46" x2="474" y2="68" stroke="#93c5fd" strokeWidth="2" />

      <rect x="598" y="30" width="112" height="34" rx="10" fill="#0f172a" stroke={webcamActive ? '#38bdf8' : '#475569'} strokeWidth="1.6" />
      <text x="654" y="52" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">Webcam</text>
      <polyline points="648,64 616,136" fill="none" stroke="#93c5fd" strokeWidth="2" />

      <rect x="148" y="286" width="116" height="34" rx="10" fill="#0f172a" stroke={speakersActive ? '#38bdf8' : '#475569'} strokeWidth="1.6" />
      <text x="206" y="308" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">Speakers</text>
      <line x1="214" y1="286" x2="226" y2="236" stroke="#93c5fd" strokeWidth="2" />

      <rect x="294" y="286" width="114" height="34" rx="10" fill="#0f172a" stroke={keyboardActive ? '#38bdf8' : '#475569'} strokeWidth="1.6" />
      <text x="351" y="308" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">Keyboard</text>
      <line x1="364" y1="286" x2="386" y2="274" stroke="#93c5fd" strokeWidth="2" />

      <rect x="434" y="286" width="96" height="34" rx="10" fill="#0f172a" stroke={mouseActive ? '#38bdf8' : '#475569'} strokeWidth="1.6" />
      <text x="482" y="308" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">Mouse</text>
      <line x1="504" y1="286" x2="554" y2="272" stroke="#93c5fd" strokeWidth="2" />

      <rect x="556" y="282" width="104" height="40" rx="10" fill="#0f172a" stroke={flashActive ? '#38bdf8' : '#475569'} strokeWidth="1.6" />
      <text x="608" y="299" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="800">Flash</text>
      <text x="608" y="314" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="800">Drive</text>
      <line x1="608" y1="282" x2="608" y2="264" stroke="#93c5fd" strokeWidth="2" />

      <rect x="708" y="246" width="104" height="34" rx="10" fill="#0f172a" stroke={printerActive ? '#38bdf8' : '#475569'} strokeWidth="1.6" />
      <text x="760" y="268" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">Printer</text>
      <line x1="748" y1="246" x2="726" y2="226" stroke="#93c5fd" strokeWidth="2" />

      {/* Active Focus Banner */}
      <text x="450" y="324" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">
        {topic}
      </text>
    </svg>
  );
}

export function LessonVisualDiagram({ note }: { note: WeeklyLessonNote }) {
  if (isYear4Note(note)) {
    return <Year4LessonDiagram note={note} />;
  }

  if (isYear6Note(note)) {
    return <Year6LessonDiagram note={note} />;
  }

  const topicLower = (note.topic ?? '').toLowerCase();

  if (note.id === 'NOTE-Y5-W2' || topicLower.includes('components and functions')) {
    return <ComponentsFunctionsDiagram note={note} />;
  }

  if (note.id === 'NOTE-Y5-W3' || topicLower.includes('system software')) {
    return <SystemSoftwareDiagram note={note} />;
  }

  if (note.id === 'NOTE-Y5-W4' || topicLower.includes('computer users')) {
    return <ComputerUsersDiagram note={note} />;
  }

  if (note.id === 'NOTE-Y5-W5' || topicLower.includes('classification of computers by type')) {
    return <ClassificationByTypeDiagram note={note} />;
  }

  if (note.id === 'NOTE-Y5-W6' || topicLower.includes('classification of computers by size')) {
    return <ComputerSizeDiagram note={note} />;
  }

  if (note.id === 'NOTE-Y5-W7' || topicLower.includes('classification by generation')) {
    return <ComputerGenerationDiagram note={note} />;
  }

  if (note.id === 'NOTE-Y5-W8' || topicLower.includes('classification of computers by purpose')) {
    return <ComputerPurposeDiagram note={note} />;
  }

  return <ComputerSystemLessonDiagram note={note} />;
}
function ComputerSystemLessonDiagram({ note }: { note: WeeklyLessonNote }) {
  const orderedItems = useMemo(() => {
    const noteWords = [...(note.keyVocabulary ?? []), ...(note.newWords ?? [])]
      .map((w) => w.trim())
      .filter(Boolean);

    const priorityOrder = ['computer-system', 'system-unit', 'computer-peripherals'];
    const ordered: VisualPartItem[] = [];
    const seenIds = new Set<string>();

    priorityOrder.forEach((pid) => {
      const found = BASE_PARTS.find((p) => p.id === pid);
      if (found && !seenIds.has(found.id)) {
        seenIds.add(found.id);
        ordered.push(found);
      }
    });

    const topicLower = (note.topic ?? '').toLowerCase();





    BASE_PARTS.forEach((part) => {
      if (seenIds.has(part.id)) return;
      const partLower = part.label.toLowerCase();
      const matchesTopic =
        topicLower.includes(partLower) ||
        partLower.includes(topicLower) ||
        noteWords.some(
          (w) =>
            w.toLowerCase().includes(partLower) ||
            partLower.includes(w.toLowerCase())
        );
      if (matchesTopic) {
        seenIds.add(part.id);
        ordered.push(part);
      }
    });

    noteWords.forEach((word, idx) => {
      const lower = word.toLowerCase();
      const alreadyCovered = Array.from(seenIds).some((id) => {
        const normalizedId = id.replace(/-/g, ' ');
        return normalizedId === lower || normalizedId.includes(lower) || lower.includes(normalizedId);
      });
      if (!alreadyCovered) {
        const glossaryEntry = EXTRA_GLOSSARY[lower];
        if (glossaryEntry) {
          const newId = `glossary-${lower.replace(/[^a-z0-9]+/g, '-')}`;
          seenIds.add(newId);
          ordered.push({
            id: newId,
            label: word,
            ...glossaryEntry,
          });
        }
      }
    });

    BASE_PARTS.forEach((part) => {
      if (!seenIds.has(part.id)) {
        seenIds.add(part.id);
        ordered.push(part);
      }
    });

    return ordered;
  }, [note]);

  const [selectedId, setSelectedId] = useState<string>('computer-system');

  useEffect(() => {
    setSelectedId('computer-system');
  }, [note.id]);

  const activeItem =
    orderedItems.find((item) => item.id === selectedId) ?? orderedItems[0] ?? BASE_PARTS[0];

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

      {/* Pills: Computer System, System Unit, Computer Peripherals, then the rest */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.85rem' }}>
        {orderedItems.map((item) => {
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

      {/* Single Detailed Computer System Illustration with Dynamic Part Highlighting */}
      <div
        style={{
          borderRadius: '12px',
          background: '#060d1b',
          border: '1px solid rgba(125, 211, 252, 0.25)',
          padding: '0.6rem',
          marginBottom: '0.85rem',
          overflowX: 'auto',
        }}
      >
        <ComputerSystemDiagram highlight={activeItem.highlight} topic={note.topic} />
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