'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './notes.module.css';
import { ALL_WEEKLY_NOTES } from '@/data/ictCurriculumData';
import { LessonVisualDiagram } from '@/components/notes/LessonVisualDiagram';
import { TopicQuizModal } from '@/components/notes/TopicQuizModal';
import { QuizSection, YEAR5_QUIZZES_BY_NOTE } from '@/data/year5Quizzes';
import { YEAR4_QUIZZES_BY_NOTE } from '@/data/year4Quizzes';
import { YEAR6_QUIZZES_BY_NOTE } from '@/data/year6Quizzes';

const ALL_QUIZZES_BY_NOTE: Record<string, QuizSection[]> = {
  ...YEAR4_QUIZZES_BY_NOTE,
  ...YEAR5_QUIZZES_BY_NOTE,
  ...YEAR6_QUIZZES_BY_NOTE,
};
import {
  authenticatePasscode,
  LoggedInSession,
  STUDENTS_ROSTER,
} from '@/data/studentsRoster';
import { AdminPerformancePanel } from '@/components/notes/AdminPerformancePanel';
import {
  deleteNoteOverrideFromCloud,
  fetchAllNoteOverridesFromCloud,
  fetchStudentQuizAttempts,
  isFirebaseConfigured,
  saveNoteOverrideToCloud,
  saveQuizAttemptToCloud,
} from '@/lib/performanceStore';
import { WeeklyLessonNote, YearGroup } from '@/types/tia';

const SESSION_STORAGE_KEY = 'studymastery_active_session_v3';
const QUIZ_HISTORY_STORAGE_KEY = 'studymastery_quiz_history_v2';
const NOTE_OVERRIDES_STORAGE_KEY = 'studymastery_note_overrides_v1';

interface NoteOverride {
  topic?: string;
  takeawayContent?: string;
}

interface QuizAttemptRecord {
  score: number;
  total: number;
}

const GENERATION_QUIZ_ROWS: Array<{ key: string; label: string }> = [
  { key: 'gen-1', label: '1st Generation' },
  { key: 'gen-2', label: '2nd Generation' },
  { key: 'gen-3', label: '3rd Generation' },
  { key: 'gen-4', label: '4th Generation' },
  { key: 'gen-5', label: '5th Generation' },
];

function getScoreBadgeStyle(score: number, total: number): React.CSSProperties {
  const ratio = total > 0 ? score / total : 0;
  if (ratio < 0.5) {
    return {
      color: '#fda4af',
      background: 'rgba(244, 63, 94, 0.16)',
      border: '1px solid rgba(251, 113, 133, 0.45)',
    };
  }
  if (ratio < 0.8) {
    return {
      color: '#fcd34d',
      background: 'rgba(245, 158, 11, 0.16)',
      border: '1px solid rgba(251, 191, 36, 0.45)',
    };
  }
  return {
    color: '#6ee7b7',
    background: 'rgba(16, 185, 129, 0.16)',
    border: '1px solid rgba(52, 211, 153, 0.45)',
  };
}

function GenerationTakeawayView({ content }: { content: string }) {
  const [selectedGen, setSelectedGen] = useState<'all' | '1' | '2' | '3' | '4' | '5'>('all');

  const items = useMemo(() => {
    const genConfig: Record<'1' | '2' | '3' | '4' | '5', { label: string; heading: string }> = {
      '1': { label: '1st Gen', heading: '1. FIRST GENERATION COMPUTERS' },
      '2': { label: '2nd Gen', heading: '2. SECOND GENERATION COMPUTERS' },
      '3': { label: '3rd Gen', heading: '3. THIRD GENERATION COMPUTERS' },
      '4': { label: '4th Gen', heading: '4. FOURTH GENERATION COMPUTERS' },
      '5': { label: '5th Gen', heading: '5. FIFTH GENERATION COMPUTERS' },
    };

    const detectGenKey = (line: string): '1' | '2' | '3' | '4' | '5' | null => {
      const t = line.trim();
      if (/^classification\s+(by|of\s+computers\s+by)\s+generation/i.test(t)) return null;
      if (/^(?:1\.\s*)?(?:first|1st)[\s-]+generation\b/i.test(t) || /^1\.\s*(?:first|1st)\b/i.test(t)) return '1';
      if (/^(?:2\.\s*)?(?:second|2nd)[\s-]+generation\b/i.test(t) || /^2\.\s*(?:second|2nd)\b/i.test(t)) return '2';
      if (/^(?:3\.\s*)?(?:third|3rd)[\s-]+generation\b/i.test(t) || /^3\.\s*(?:third|3rd)\b/i.test(t)) return '3';
      if (/^(?:4\.\s*)?(?:fourth|4th)[\s-]+generation\b/i.test(t) || /^4\.\s*(?:fourth|4th)\b/i.test(t)) return '4';
      if (/^(?:5\.\s*)?(?:fifth|5th)[\s-]+generation\b/i.test(t) || /^5\.\s*(?:fifth|5th)\b/i.test(t)) return '5';
      return null;
    };

    const cleanParenEdges = (s: string): string => {
      let out = s.trim();
      if ((out.startsWith('(') && !out.includes(')')) || (out.endsWith(')') && !out.includes('('))) {
        out = out.replace(/^\(+|\)+$/g, '').trim();
      }
      return out.replace(/^\(\s*\)$/, '').trim();
    };

    const capitalizeFirst = (s: string) => {
      const t = cleanParenEdges(s);
      return t ? t.charAt(0).toUpperCase() + t.slice(1) : t;
    };

    const splitNumberedOrCommaList = (text: string): string[] => {
      const cleaned = cleanParenEdges(text.replace(/\.$/, '').trim());
      if (!cleaned) return [];
      const inlineNumbered = cleaned.match(/(?:^|\s)\d+\.\s+[^0-9]+?(?=(?:\s+\d+\.\s+)|$)/g);
      if (inlineNumbered && inlineNumbered.length > 1) {
        return inlineNumbered
          .map((part) => capitalizeFirst(part.replace(/^\s*\d+\.\s*/, '').replace(/[;,]\s*$/, '').trim()))
          .filter(Boolean);
      }
      return cleaned
        .split(/,\s*(?:and\s+)?|\s+and\s+/i)
        .map((part) => capitalizeFirst(part.replace(/^\d+\.\s*/, '').trim()))
        .filter(Boolean);
    };

    type ChapterData = {
      key: '1' | '2' | '3' | '4' | '5';
      label: string;
      heading: string;
      date: string;
      intro: string;
      features: string[];
      examples: string[];
    };

    const parseIntoMap = (srcText: string, targetMap: Map<'1' | '2' | '3' | '4' | '5', ChapterData>) => {
      const normalizedSrc = srcText.replace(
        /\s+(?=(?:[1-5]\.\s*)?(?:FIRST|SECOND|THIRD|FOURTH|FIFTH|1ST|2ND|3RD|4TH|5TH)[\s-]+GENERATION\b)/gi,
        '\n'
      );
      const rawLines = normalizedSrc.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

      let activeKey: '1' | '2' | '3' | '4' | '5' | null = null;
      let mode: 'intro' | 'features' | 'examples' = 'intro';

      const getChapter = (k: '1' | '2' | '3' | '4' | '5'): ChapterData => {
        let ch = targetMap.get(k);
        if (!ch) {
          ch = { key: k, label: genConfig[k].label, heading: genConfig[k].heading, date: '', intro: '', features: [], examples: [] };
          targetMap.set(k, ch);
        }
        return ch;
      };

      for (const line of rawLines) {
        const detected = detectGenKey(line);
        const isHeadingCandidate =
          detected !== null &&
          !/^\d+\.\s+(they|it|used|very|smaller|larger|faster|slower|more|less|use|are|were)\b/i.test(line);

        if (detected && isHeadingCandidate) {
          activeKey = detected;
          mode = 'intro';
          const ch = getChapter(detected);
          const parenMatch = line.match(/\(([^)]+)\)/);
          if (parenMatch && !ch.date) ch.date = parenMatch[1].trim();

          const inlineMatch = line.match(/^(?:[1-5]\.\s*)?([^(]+?)\s*(?:\(([^)]+)\))?\s*:\s*(.+)$/);
          if (inlineMatch) {
            if (inlineMatch[2] && !ch.date) ch.date = inlineMatch[2].trim();
            const restText = inlineMatch[3].trim();
            const egMatch = restText.match(/\(e\.g\.,?\s*([^)]+)\)/i);
            if (egMatch) {
              for (const ex of splitNumberedOrCommaList(egMatch[1])) {
                if (!ch.examples.includes(ex)) ch.examples.push(ex);
              }
            }
            const withoutEg = cleanParenEdges(restText.replace(/\s*\(e\.g\.,?\s*[^)]+\)/i, '').trim());
            const dotIdx = withoutEg.indexOf('. ');
            if (dotIdx >= 0) {
              const firstSent = cleanParenEdges(withoutEg.slice(0, dotIdx + 1).trim());
              const secondPart = withoutEg.slice(dotIdx + 2).trim();
              if (!ch.intro) ch.intro = firstSent;
              for (const f of splitNumberedOrCommaList(secondPart)) {
                if (!ch.features.includes(f)) ch.features.push(f);
              }
            } else if (!ch.intro) {
              ch.intro = withoutEg;
            }
          }
          continue;
        }

        if (!activeKey) continue;
        const ch = getChapter(activeKey);
        if (/^date\s*:/i.test(line)) { ch.date = line.replace(/^date\s*:\s*/i, '').trim(); continue; }
        if (/^features?\b/i.test(line)) {
          mode = 'features';
          const afterColon = line.replace(/^features?(?:\s+of\s+[^:]+)?\s*:?\s*/i, '').trim();
          if (afterColon) for (const f of splitNumberedOrCommaList(afterColon)) if (!ch.features.includes(f)) ch.features.push(f);
          continue;
        }
        if (/^(examples?|e\.g\.)\b/i.test(line)) {
          mode = 'examples';
          const afterColon = line.replace(/^(?:examples?|e\.g\.)(?:\s+of\s+[^:]+)?\s*:?\s*/i, '').trim();
          if (afterColon) for (const ex of splitNumberedOrCommaList(afterColon)) if (!ch.examples.includes(ex)) ch.examples.push(ex);
          continue;
        }
        const egInline = line.match(/\b(?:examples?|e\.g\.?)\s*:?\s*(.+)$/i);
        if (egInline && mode !== 'examples') {
          const beforeEg = cleanParenEdges(line.slice(0, egInline.index).replace(/\([^)]*$/, '').trim());
          if (beforeEg && !ch.intro) ch.intro = beforeEg;
          for (const ex of splitNumberedOrCommaList(egInline[1])) if (!ch.examples.includes(ex)) ch.examples.push(ex);
          continue;
        }
        if (/^\d+\.\s+/.test(line)) {
          const itemText = capitalizeFirst(line.replace(/^\d+\.\s+/, '').trim());
          if (mode === 'examples') { if (!ch.examples.includes(itemText)) ch.examples.push(itemText); }
          else { mode = 'features'; if (!ch.features.includes(itemText)) ch.features.push(itemText); }
          continue;
        }
        if (!ch.intro) {
          const parenEg = line.match(/\(e\.g\.,?\s*([^)]+)\)/i);
          if (parenEg) for (const ex of splitNumberedOrCommaList(parenEg[1])) if (!ch.examples.includes(ex)) ch.examples.push(ex);
          ch.intro = cleanParenEdges(line.replace(/\s*\(e\.g\.,?\s*[^)]+\)/i, '').trim());
        } else if (mode === 'examples') {
          for (const ex of splitNumberedOrCommaList(line)) if (!ch.examples.includes(ex)) ch.examples.push(ex);
        } else {
          for (const f of splitNumberedOrCommaList(line)) if (!ch.features.includes(f)) ch.features.push(f);
        }
      }
    };

    const map = new Map<'1' | '2' | '3' | '4' | '5', ChapterData>();
    parseIntoMap(content, map);

    const fallbackText = "CLASSIFICATION BY GENERATION\r\n1. FIRST GENERATION (1940–1956): Used vacuum tubes (e.g., ENIAC). Very large, generated much heat, used lots of electricity, expensive, slower and less reliable.\r\n2. SECOND GENERATION (1956–1963): Used transistors (e.g., IBM 1401). Smaller, more reliable, generated less heat, used less electricity, and faster than first generation.\r\n3. THIRD GENERATION (1965–1971): Used Integrated Circuits (ICs) (e.g., IBM System/360). Smaller, faster, more reliable, required less maintenance, and less expensive to operate.";
    if (fallbackText && (!map.has('1') || !map.has('2') || !map.has('3'))) {
      const fbMap = new Map<'1' | '2' | '3' | '4' | '5', ChapterData>();
      parseIntoMap(fallbackText, fbMap);
      for (const k of ['1', '2', '3'] as const) {
        if (!map.has(k) && fbMap.has(k)) map.set(k, fbMap.get(k)!);
      }
    }

    const order: Array<'1' | '2' | '3' | '4' | '5'> = ['1', '2', '3', '4', '5'];
    return order.map((k) => map.get(k)).filter((item): item is ChapterData => Boolean(item));
  }, [content]);

  if (items.length === 0) return <div className={styles.takeawayBody}>{content}</div>;
  const visible = selectedGen === 'all' ? items : items.filter((item) => item.key === selectedGen);

  return (
    <div>
      {items.length > 1 && (
        <div role="tablist" aria-label="Filter computer generations" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1rem' }}>
          <button type="button" role="tab" aria-selected={selectedGen === 'all'} onClick={() => setSelectedGen('all')} style={{ padding: '0.35rem 0.75rem', borderRadius: '999px', border: selectedGen === 'all' ? '1px solid #38bdf8' : '1px solid rgba(148, 163, 184, 0.35)', background: selectedGen === 'all' ? 'rgba(56, 189, 248, 0.18)' : 'rgba(15, 23, 42, 0.45)', color: selectedGen === 'all' ? '#e0f2fe' : '#cbd5e1', fontWeight: selectedGen === 'all' ? 700 : 500, fontSize: '0.82rem', cursor: 'pointer' }}>All Generations</button>
          {items.map((item) => {
            const isActive = selectedGen === item.key;
            return (
              <button key={item.key} type="button" role="tab" aria-selected={isActive} onClick={() => setSelectedGen(item.key)} style={{ padding: '0.35rem 0.75rem', borderRadius: '999px', border: isActive ? '1px solid #38bdf8' : '1px solid rgba(148, 163, 184, 0.35)', background: isActive ? 'rgba(56, 189, 248, 0.18)' : 'rgba(15, 23, 42, 0.45)', color: isActive ? '#e0f2fe' : '#cbd5e1', fontWeight: isActive ? 700 : 500, fontSize: '0.82rem', cursor: 'pointer' }}>{item.label}</button>
            );
          })}
        </div>
      )}
      <div style={{ display: 'grid', gap: '1rem' }}>
        {visible.map((item) => (
          <article key={item.key} style={{ padding: '1rem 1.15rem', borderRadius: '10px', border: '1px solid rgba(148, 163, 184, 0.25)', background: 'rgba(15, 23, 42, 0.35)' }}>
            <h4 style={{ margin: '0 0 0.25rem 0', fontWeight: 700, color: '#7dd3fc', fontSize: '1rem', letterSpacing: '0.02em' }}>{item.heading}</h4>
            {item.date && <div style={{ fontSize: '0.86rem', color: '#94a3b8', fontWeight: 600, marginBottom: '0.35rem' }}>{item.date}</div>}
            {item.intro && <p style={{ margin: '0 0 0.75rem 0', lineHeight: 1.55, fontSize: '0.93rem' }}>{item.intro}</p>}
            {item.features.length > 0 && (
              <div style={{ marginBottom: '0.75rem' }}>
                <div style={{ fontWeight: 700, color: '#93c5fd', fontSize: '0.92rem', marginBottom: '0.25rem' }}>Features</div>
                <ol style={{ margin: 0, paddingLeft: '1.3rem', lineHeight: 1.65, fontSize: '0.91rem' }}>
                  {item.features.map((feat, idx) => <li key={idx}>{feat}</li>)}
                </ol>
              </div>
            )}
            {item.examples.length > 0 && (
              <div style={{ paddingTop: '0.5rem', borderTop: '1px solid rgba(148, 163, 184, 0.16)', fontSize: '0.91rem' }}>
                <div style={{ fontWeight: 700, color: '#93c5fd', marginBottom: '0.25rem' }}>Examples</div>
                <ol style={{ margin: 0, paddingLeft: '1.3rem', lineHeight: 1.65 }}>
                  {item.examples.map((ex, idx) => <li key={idx}>{ex}</li>)}
                </ol>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export function LessonNotesPortal({
  initialYear,
  requireAuthOnHome = false,
}: {
  initialYear: YearGroup;
  requireAuthOnHome?: boolean;
}) {
  const router = useRouter();
  const navigatingRef = useRef(false);
  const [session, setSession] = useState<LoggedInSession | null>(null);
  const [authLoaded, setAuthLoaded] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [expandedNoteId, setExpandedNoteId] = useState<string | null>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (!expandedNoteId) return;
    const el = cardRefs.current[expandedNoteId];
    if (!el) return;
    const rafId = window.requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [expandedNoteId]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [quizHistory, setQuizHistory] = useState<Record<string, QuizAttemptRecord[]>>({});
  const [activeQuizModal, setActiveQuizModal] = useState<{ noteId: string; section: QuizSection } | null>(null);
  const [noteOverrides, setNoteOverrides] = useState<Record<string, NoteOverride>>({});
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [draftTopic, setDraftTopic] = useState<string>('');
  const [draftContent, setDraftContent] = useState<string>('');
  const [saveNotice, setSaveNotice] = useState<string>('');
  const [adminTab, setAdminTab] = useState<'performance' | 'notes'>('performance');

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LoggedInSession;
        if (parsed && parsed.id && parsed.yearGroup) {
          setSession(parsed);
        }
      }
    } catch {
      // ignore
    }
    try {
      const rawHist = window.localStorage.getItem(QUIZ_HISTORY_STORAGE_KEY);
      if (rawHist) {
        setQuizHistory(JSON.parse(rawHist) as Record<string, QuizAttemptRecord[]>);
      }
    } catch {
      // ignore
    }
    try {
      const rawOv = window.localStorage.getItem(NOTE_OVERRIDES_STORAGE_KEY);
      if (rawOv) {
        setNoteOverrides(JSON.parse(rawOv) as Record<string, NoteOverride>);
      }
    } catch {
      // ignore
    }
    setAuthLoaded(true);
  }, []);

  useEffect(() => {
    if (!authLoaded || !session || navigatingRef.current) return;
    if (requireAuthOnHome) {
      navigatingRef.current = true;
      router.replace('/notes/' + session.yearGroup);
      return;
    }
    if (session.role === 'student' && session.yearGroup !== initialYear) {
      navigatingRef.current = true;
      router.replace('/notes/' + session.yearGroup);
    }
  }, [authLoaded, session, requireAuthOnHome, initialYear, router]);

  const activeYear: YearGroup =
    session?.role === 'student' ? session.yearGroup : initialYear;

  const isAdmin = session?.role === 'admin';

  const yearNotes = useMemo(() => {
    const rawYearNotes = ALL_WEEKLY_NOTES
      .filter((n) => n.yearGroup === activeYear)
      .sort((a, b) => a.week - b.week)
      .map((n) => {
        const ov = noteOverrides[n.id];
        if (!ov) return n;
        return {
          ...n,
          topic: ov.topic !== undefined ? ov.topic : n.topic,
          takeawayContent: ov.takeawayContent !== undefined ? ov.takeawayContent : n.takeawayContent,
        };
      });

    const isGenMain = (n: WeeklyLessonNote) =>
      n.id === 'NOTE-Y5-W7' || n.topic.toLowerCase().includes('classification by generation');

    const isFourthOrFifthGen = (n: WeeklyLessonNote) => {
      const t = n.topic.toLowerCase();
      return (
        !isGenMain(n) &&
        (t.includes('fourth-generation') ||
          t.includes('fourth generation') ||
          t.includes('fifth-generation') ||
          t.includes('fifth generation'))
      );
    };

    const mainGenNote = rawYearNotes.find(isGenMain);
    const extraGenNotes = rawYearNotes.filter(isFourthOrFifthGen);

    const mergedNotes = rawYearNotes
      .filter((n) => !isFourthOrFifthGen(n))
      .map((n) => {
        if (!mainGenNote || n.id !== mainGenNote.id || extraGenNotes.length === 0) {
          return n;
        }
        if (noteOverrides[n.id]?.takeawayContent !== undefined) {
          return n;
        }
        const extraBlocks = extraGenNotes
          .map((genNote) => {
            const cleanTopic = genNote.topic.trim();
            const cleanBody = (genNote.takeawayContent ?? '').trim();
            return cleanBody ? cleanTopic + '\n' + cleanBody : cleanTopic;
          })
          .filter(Boolean)
          .join('\n\n');

        return {
          ...n,
          topic: noteOverrides[n.id]?.topic ?? 'Classification by Generation (1st – 5th Generations)',
          takeawayContent: extraBlocks
            ? (n.takeawayContent ?? '').trim() + '\n\n' + extraBlocks
            : n.takeawayContent,
        };
      });

    const q = searchQuery.trim().toLowerCase();
    return mergedNotes.filter((n) => {
      if (!q) return true;
      return (
        n.topic.toLowerCase().includes(q) ||
        n.takeawayContent.toLowerCase().includes(q) ||
        (n.aspect ?? '').toLowerCase().includes(q)
      );
    });
  }, [activeYear, searchQuery, noteOverrides]);

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const account = authenticatePasscode(passcodeInput);
    if (!account) {
      setLoginError('Invalid 5-character passcode. Please check and try again.');
      return;
    }
    setLoginError('');
    setPasscodeInput('');
    navigatingRef.current = true;
    setSession(account);
    try {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(account));
    } catch {
      // ignore
    }
    router.push('/notes/' + account.yearGroup);
  };

  const handleLogout = () => {
    navigatingRef.current = true;
    setSession(null);
    setExpandedNoteId(null);
    setEditingNoteId(null);
    try {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
    router.push('/');
  };

  const toggleNote = (noteId: string) => {
    setExpandedNoteId((prev) => {
      const next = prev === noteId ? null : noteId;
      if (next !== noteId && editingNoteId) {
        setEditingNoteId(null);
      }
      return next;
    });
  };

  const beginEditNote = (note: WeeklyLessonNote) => {
    setExpandedNoteId(note.id);
    setEditingNoteId(note.id);
    setDraftTopic(note.topic);
    setDraftContent(note.takeawayContent);
  };

  const saveEditNote = (noteId: string) => {
    const overridePayload: NoteOverride = {
      topic: draftTopic.trim() || 'Untitled Lesson Note',
      takeawayContent: draftContent,
    };
    const nextOverrides: Record<string, NoteOverride> = {
      ...noteOverrides,
      [noteId]: overridePayload,
    };
    setNoteOverrides(nextOverrides);
    try {
      window.localStorage.setItem(NOTE_OVERRIDES_STORAGE_KEY, JSON.stringify(nextOverrides));
    } catch {
      // ignore
    }
    saveNoteOverrideToCloud(noteId, overridePayload);
    setEditingNoteId(null);
    setSaveNotice(isFirebaseConfigured() ? 'Saved note updates to cloud.' : 'Saved note updates locally.');
    setTimeout(() => setSaveNotice(''), 3000);
  };

  const resetEditNote = (noteId: string) => {
    const nextOverrides = { ...noteOverrides };
    delete nextOverrides[noteId];
    setNoteOverrides(nextOverrides);
    try {
      window.localStorage.setItem(NOTE_OVERRIDES_STORAGE_KEY, JSON.stringify(nextOverrides));
    } catch {
      // ignore
    }
    deleteNoteOverrideFromCloud(noteId);
    setEditingNoteId(null);
    setSaveNotice('Restored original lesson note.');
    setTimeout(() => setSaveNotice(''), 3000);
  };

  const getLastTenScores = (noteId: string, subKey = 'main'): QuizAttemptRecord[] => {
    const ownerKey = (session?.id ?? 'guest') + ':' + noteId + ':' + subKey;
    const list = quizHistory[ownerKey];
    return Array.isArray(list) ? list.slice(-10) : [];
  };

  const recordQuizResult = (noteId: string, sectionKey: string, score: number, total: number) => {
    const ownerKey = (session?.id ?? 'guest') + ':' + noteId + ':' + sectionKey;
    setQuizHistory((prev) => {
      const existing = Array.isArray(prev[ownerKey]) ? prev[ownerKey] : [];
      const updated = [...existing, { score, total }].slice(-10);
      const nextMap = { ...prev, [ownerKey]: updated };
      try {
        window.localStorage.setItem(QUIZ_HISTORY_STORAGE_KEY, JSON.stringify(nextMap));
      } catch {
        // ignore
      }
      return nextMap;
    });
    if (session) {
      const matchedNote = ALL_WEEKLY_NOTES.find((n) => n.id === noteId);
      const matchedSec = (ALL_QUIZZES_BY_NOTE[noteId] ?? []).find((s) => s.key === sectionKey);
      const studentRecord = STUDENTS_ROSTER.find((s) => s.id === session.id);
      saveQuizAttemptToCloud(session, {
        admissionNo: studentRecord?.admissionNo,
        noteId,
        noteTopic: matchedNote?.topic ?? noteId,
        sectionKey,
        sectionLabel: matchedSec?.label ?? 'Topic Quiz',
        score,
        total,
      });
    }
  };

  if (!authLoaded) {
    return <main className={styles.page} />;
  }

  return (
    <main className={styles.page}>
      <header className={styles.topHeaderBar}>
        <div className={styles.brandBadge}>
          <span>StudyMastery</span>
          <span style={{ fontSize: '0.76rem', color: '#7dd3fc', fontWeight: 700 }}>
            &middot; Online ICT Notes
          </span>
        </div>

        {session ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
            <span style={{ fontSize: '0.86rem', color: '#e2e8f0', fontWeight: 700 }}>
              {session.fullName}{' '}
              <span style={{ color: '#7dd3fc' }}>
                ({session.role === 'student' ? 'Year ' + session.yearGroup + ' ' + session.arm : 'Admin · View & Edit All'})
              </span>
            </span>
            <button type="button" className={styles.btnSecondary} onClick={handleLogout}>
              Log Out
            </button>
          </div>
        ) : (
          <form onSubmit={handlePasscodeSubmit} className={styles.loginFormInline}>
            <input
              type={showPasscode ? 'text' : 'password'}
              maxLength={5}
              autoCapitalize="characters"
              autoComplete="off"
              spellCheck={false}
              className={styles.passcodeInput}
              placeholder="5-Char Passcode"
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
              aria-label="5-Character Passcode"
            />
            <button
              type="button"
              className={styles.btnSecondary}
              onClick={() => setShowPasscode((v) => !v)}
              style={{ padding: '0.5rem 0.7rem' }}
            >
              {showPasscode ? 'Hide' : 'Show'}
            </button>
            <button type="submit" className={styles.btnPrimary}>
              Login
            </button>
          </form>
        )}

        {loginError && (
          <div style={{ width: '100%', color: '#fda4af', fontSize: '0.82rem', fontWeight: 700 }}>
            {loginError}
          </div>
        )}
      </header>

      {!session ? (
        <section className={styles.heroBanner}>
          <div>
            <span className={styles.eyebrow}>StudyMastery &middot; Student Portal</span>
            <h1 className={styles.heroTitle}>Enter Your 5-Character Passcode to Open Your Notes</h1>
            <p className={styles.heroSub}>
              Sign in using the passcode box in the header above to open your Year 4, Year 5, or Year 6 ICT lesson notes.
            </p>
          </div>
        </section>
      ) : (
        <>
          <section className={styles.heroBanner}>
            <div>
              <span className={styles.eyebrow}>
                StudyMastery &middot; Student Lesson Notes
              </span>
              <h1 className={styles.heroTitle}>Year {activeYear} ICT &mdash; Lesson Notes</h1>
              <p className={styles.heroSub}>
                {session.role === 'student'
                  ? session.fullName + ' · Year ' + session.yearGroup + ' ' + session.arm
                  : 'Admin Mode · Viewing & Editing All Years (4, 5 & 6)'}
              </p>
            </div>

            <div className={styles.yearSwitcher}>
              {([4, 5, 6] as YearGroup[]).map((yr) => {
                const isLocked = session.role === 'student' && session.yearGroup !== yr;
                if (isLocked) {
                  return (
                    <span
                      key={yr}
                      className={styles.yearTabLocked}
                      title={'Locked — You belong to Year ' + session.yearGroup + ' ' + session.arm}
                      aria-disabled="true"
                    >
                      <span aria-hidden="true">&#128274;</span> Year {yr} Notes
                    </span>
                  );
                }
                return (
                  <Link
                    key={yr}
                    href={'/notes/' + yr}
                    className={styles.yearTab + ' ' + (activeYear === yr ? styles.yearTabActive : '')}
                  >
                    Year {yr} Notes
                  </Link>
                );
              })}
            </div>
          </section>

          {isAdmin && (
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginTop: '0.85rem' }}>
              <button
                type="button"
                className={adminTab === 'performance' ? styles.btnPrimary : styles.btnSecondary}
                onClick={() => setAdminTab('performance')}
              >
                Student Performance Dashboard
              </button>
              <button
                type="button"
                className={adminTab === 'notes' ? styles.btnPrimary : styles.btnSecondary}
                onClick={() => setAdminTab('notes')}
              >
                Lesson Notes (View &amp; Edit)
              </button>
            </div>
          )}

          {isAdmin && adminTab === 'performance' ? (
            <AdminPerformancePanel />
          ) : (
            <>
          <div className={styles.toolbar}>
            <input
              type="search"
              className={styles.searchInput}
              placeholder={'Search Year ' + activeYear + ' lesson topics or notes...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {saveNotice && (
              <span style={{ color: '#34d399', fontWeight: 700, fontSize: '0.86rem' }}>
                {saveNotice}
              </span>
            )}
          </div>

          <div className={styles.accordionList}>
            {yearNotes.map((note) => {
              const isOpen = expandedNoteId === note.id;
              const isEditingThis = isAdmin && editingNoteId === note.id;
              const isGenTopic =
                note.id === 'NOTE-Y5-W7' ||
                note.topic.toLowerCase().includes('classification by generation');
              const noteQuizSections = ALL_QUIZZES_BY_NOTE[note.id] ?? [];

              return (
                <section
                  key={note.id}
                  id={'note-card-' + note.id}
                  ref={(el) => {
                    cardRefs.current[note.id] = el;
                  }}
                  tabIndex={-1}
                  style={{ scrollMarginTop: '16px', outline: 'none' }}
                  className={styles.accordionItem + ' ' + (isOpen ? styles.accordionItemOpen : '')}
                >
                  <button
                    type="button"
                    className={styles.accordionTrigger}
                    aria-expanded={isOpen}
                    onClick={() => toggleNote(note.id)}
                  >
                    <div className={styles.accordionTriggerMain}>
                      <div className={styles.accordionWeekMeta}>
                        <span>
                          YEAR {note.yearGroup} &middot; {(note.aspect || 'General ICT').toUpperCase()}
                        </span>
                      </div>
                      <div className={styles.accordionTitle}>{note.topic}</div>
                    </div>
                    <span
                      className={styles.accordionChevron + ' ' + (isOpen ? styles.accordionChevronOpen : '')}
                      aria-hidden="true"
                    >
                      &#9662;
                    </span>
                  </button>

                  {isOpen && (
                    <div className={styles.accordionBody}>
                      <LessonVisualDiagram note={note} />

                      <div className={styles.contentSection}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
                          <h3 className={styles.sectionHeading} style={{ margin: 0 }}>Lesson Takeaway Notes</h3>
                          {isAdmin && !isEditingThis && (
                            <button
                              type="button"
                              className={styles.btnPrimary}
                              onClick={() => beginEditNote(note)}
                            >
                              Edit Note
                            </button>
                          )}
                        </div>

                        {isEditingThis ? (
                          <div>
                            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', marginBottom: '0.3rem' }}>
                              Topic Title
                            </label>
                            <input
                              type="text"
                              className={styles.editInput}
                              value={draftTopic}
                              onChange={(e) => setDraftTopic(e.target.value)}
                            />
                            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', marginBottom: '0.3rem' }}>
                              Lesson Note Content
                            </label>
                            <textarea
                              className={styles.editTextarea}
                              value={draftContent}
                              onChange={(e) => setDraftContent(e.target.value)}
                            />
                            <div style={{ display: 'flex', gap: '0.55rem', marginTop: '0.65rem', flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                className={styles.btnPrimary}
                                onClick={() => saveEditNote(note.id)}
                              >
                                Save Changes
                              </button>
                              <button
                                type="button"
                                className={styles.btnSecondary}
                                onClick={() => setEditingNoteId(null)}
                              >
                                Cancel
                              </button>
                              {noteOverrides[note.id] && (
                                <button
                                  type="button"
                                  className={styles.btnSecondary}
                                  onClick={() => resetEditNote(note.id)}
                                >
                                  Reset to Default
                                </button>
                              )}
                            </div>
                          </div>
                        ) : isGenTopic ? (
                          <GenerationTakeawayView content={note.takeawayContent} />
                        ) : (
                          <div className={styles.takeawayBody}>{note.takeawayContent}</div>
                        )}
                      </div>

                      {noteQuizSections.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginTop: '0.95rem' }}>
                          {noteQuizSections.map((qSec) => (
                            <button
                              key={qSec.key}
                              type="button"
                              className={styles.btnPrimary}
                              onClick={() => setActiveQuizModal({ noteId: note.id, section: qSec })}
                            >
                              {noteQuizSections.length > 1
                                ? 'Take ' + qSec.label + ' Quiz (' + qSec.questions.length + ' Qs)'
                                : 'Take Topic Quiz (' + qSec.questions.length + ' Qs)'}
                            </button>
                          ))}
                        </div>
                      )}

                      <div className={styles.quizHistoryPanel}>
                        <div className={styles.quizHistoryTitle}>
                          Last 10 Quiz Results
                        </div>

                        {isGenTopic ? (
                          GENERATION_QUIZ_ROWS.map((row) => {
                            const scores = getLastTenScores(note.id, row.key);
                            const qSec = noteQuizSections.find((s) => s.key === row.key);
                            const defaultTotal = qSec ? qSec.questions.length : 5;
                            return (
                              <div key={row.key} className={styles.quizHistoryRow}>
                                <span className={styles.quizHistoryLabel}>{row.label}</span>
                                <div className={styles.quizScorePills}>
                                  {scores.length === 0 ? (
                                    <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                                      No attempts yet (0/{defaultTotal})
                                    </span>
                                  ) : (
                                    scores.map((rec, idx) => (
                                      <span
                                        key={row.key + '-' + idx}
                                        style={{
                                          fontSize: '0.78rem',
                                          fontWeight: 800,
                                          padding: '0.18rem 0.5rem',
                                          borderRadius: '999px',
                                          ...getScoreBadgeStyle(rec.score, rec.total),
                                        }}
                                      >
                                        {rec.score}/{rec.total}
                                      </span>
                                    ))
                                  )}
                                </div>
                              </div>
                            );
                          })
                        ) : (
                          (() => {
                            const scores = getLastTenScores(note.id, 'main');
                            const defaultTotal = noteQuizSections[0] ? noteQuizSections[0].questions.length : 5;
                            return (
                              <div className={styles.quizHistoryRow}>
                                <span className={styles.quizHistoryLabel}>Topic Quiz</span>
                                <div className={styles.quizScorePills}>
                                  {scores.length === 0 ? (
                                    <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                                      No attempts yet (0/{defaultTotal})
                                    </span>
                                  ) : (
                                    scores.map((rec, idx) => (
                                      <span
                                        key={'main-' + idx}
                                        style={{
                                          fontSize: '0.78rem',
                                          fontWeight: 800,
                                          padding: '0.18rem 0.5rem',
                                          borderRadius: '999px',
                                          ...getScoreBadgeStyle(rec.score, rec.total),
                                        }}
                                      >
                                        {rec.score}/{rec.total}
                                      </span>
                                    ))
                                  )}
                                </div>
                              </div>
                            );
                          })()
                        )}
                      </div>
                    </div>
                  )}
                </section>
              );
            })}

            {yearNotes.length === 0 && (
              <div style={{ padding: '1rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                No lesson notes match your search.
              </div>
            )}
          </div>
            </>
          )}
        </>
      )}

      <TopicQuizModal
        section={activeQuizModal?.section ?? null}
        studentName={session?.fullName ?? 'Student'}
        onClose={() => setActiveQuizModal(null)}
        onComplete={(sectionKey, score, total) => {
          if (activeQuizModal) {
            recordQuizResult(activeQuizModal.noteId, sectionKey, score, total);
          }
        }}
      />
    </main>
  );
}
