'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  CloudQuizAttempt,
  isFirebaseConfigured,
  subscribeAllQuizAttempts,
} from '@/lib/performanceStore';
import { ClassArm, STUDENTS_ROSTER } from '@/data/studentsRoster';
import { ALL_WEEKLY_NOTES } from '@/data/ictCurriculumData';
import { YearGroup } from '@/types/tia';

function getPctBadgeStyle(pct: number): React.CSSProperties {
  if (pct < 50) {
    return {
      color: '#fda4af',
      background: 'rgba(244, 63, 94, 0.16)',
      border: '1px solid rgba(251, 113, 133, 0.45)',
    };
  }
  if (pct < 80) {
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

function formatTimestamp(ms: number): string {
  if (!ms) return '?';
  try {
    return new Date(ms).toLocaleString([], {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '?';
  }
}

export function AdminPerformancePanel() {
  const configured = isFirebaseConfigured();
  const [attempts, setAttempts] = useState<CloudQuizAttempt[]>([]);
  const [loading, setLoading] = useState<boolean>(configured);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const [yearFilter, setYearFilter] = useState<'all' | 4 | 5 | 6>('all');
  const [armFilter, setArmFilter] = useState<'all' | ClassArm>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [searchText, setSearchText] = useState<string>('');
  const [viewMode, setViewMode] = useState<'students' | 'attempts'>('students');

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const unsub = subscribeAllQuizAttempts(
      (rows) => {
        setAttempts(rows);
        setLoading(false);
        setErrorMsg('');
      },
      (err) => {
        setLoading(false);
        setErrorMsg(err.message || 'Unable to read quizAttempts from Firestore.');
      }
    );
    return () => unsub();
  }, [configured]);

  const availableTopics = useMemo(() => {
    return ALL_WEEKLY_NOTES.filter(
      (n) =>
        (n.yearGroup === 4 || n.yearGroup === 5 || n.yearGroup === 6) &&
        (yearFilter === 'all' || n.yearGroup === yearFilter)
    ).sort((a, b) => a.yearGroup - b.yearGroup || a.week - b.week);
  }, [yearFilter]);

  const filteredAttempts = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return attempts.filter((a) => {
      if (yearFilter !== 'all' && a.yearGroup !== yearFilter) return false;
      if (armFilter !== 'all' && a.arm !== armFilter) return false;
      if (topicFilter !== 'all' && a.noteId !== topicFilter) return false;
      if (q) {
        const hay = [
          a.studentName,
          a.admissionNo ?? '',
          a.studentId,
          a.noteTopic,
          a.sectionLabel,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [attempts, yearFilter, armFilter, topicFilter, searchText]);

  const studentSummaries = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    const roster = STUDENTS_ROSTER.filter((s) => {
      if (yearFilter !== 'all' && s.yearGroup !== yearFilter) return false;
      if (armFilter !== 'all' && s.arm !== armFilter) return false;
      if (q) {
        const hay = [s.fullName, s.admissionNo, s.id, s.arm].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return roster.map((student) => {
      const mine = filteredAttempts.filter(
        (a) =>
          a.studentId === student.id ||
          a.studentName.trim().toLowerCase() === student.fullName.trim().toLowerCase()
      );
      const count = mine.length;
      const avgPct =
        count > 0
          ? Math.round(mine.reduce((acc, item) => acc + item.percentage, 0) / count)
          : null;
      const bestPct =
        count > 0 ? Math.max(...mine.map((item) => item.percentage)) : null;
      const latest = count > 0 ? mine[0] : null;
      const uniqueTopics = new Set(mine.map((m) => m.noteId)).size;

      return {
        student,
        attemptsCount: count,
        uniqueTopics,
        avgPct,
        bestPct,
        latest,
      };
    });
  }, [filteredAttempts, yearFilter, armFilter, searchText]);

  const kpis = useMemo(() => {
    const totalAttempts = filteredAttempts.length;
    const activeStudents = studentSummaries.filter((s) => s.attemptsCount > 0).length;
    const totalStudents = studentSummaries.length;
    const avgScore =
      totalAttempts > 0
        ? Math.round(
            filteredAttempts.reduce((sum, a) => sum + a.percentage, 0) / totalAttempts
          )
        : 0;
    const masteryCount = filteredAttempts.filter((a) => a.percentage >= 80).length;

    return {
      totalAttempts,
      activeStudents,
      totalStudents,
      avgScore,
      masteryCount,
    };
  }, [filteredAttempts, studentSummaries]);

  const handleExportCsv = () => {
    const escapeCsv = (val: string | number) => {
      const s = String(val ?? '');
      if (s.includes(',') || s.includes('"') || s.includes('\n')) {
        return '"' + s.replace(/"/g, '""') + '"';
      }
      return s;
    };

    const headers = [
      'Student Name',
      'Admission No',
      'Year Group',
      'Arm',
      'Lesson Topic',
      'Quiz Section',
      'Score',
      'Total',
      'Percentage',
      'Submitted At',
    ];

    const lines = [
      headers.join(','),
      ...filteredAttempts.map((a) =>
        [
          escapeCsv(a.studentName),
          escapeCsv(a.admissionNo ?? a.studentId),
          escapeCsv('Year ' + a.yearGroup),
          escapeCsv(a.arm ?? ''),
          escapeCsv(a.noteTopic || a.noteId),
          escapeCsv(a.sectionLabel),
          escapeCsv(a.score),
          escapeCsv(a.total),
          escapeCsv(a.percentage + '%'),
          escapeCsv(formatTimestamp(a.submittedAtMs)),
        ].join(',')
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'studymastery-performance-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      style={{
        marginTop: '1rem',
        padding: '1.15rem',
        borderRadius: '14px',
        background: 'rgba(15, 23, 42, 0.78)',
        border: '1px solid rgba(148, 163, 184, 0.25)',
        color: '#f8fafc',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '0.9rem',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '0.74rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#7dd3fc',
            }}
          >
            Admin Live Analytics &middot; Firebase Firestore
          </div>
          <h2 style={{ margin: '0.15rem 0 0', fontSize: '1.2rem', fontWeight: 800 }}>
            Student Quiz Performance Dashboard
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setViewMode('students')}
            style={{
              padding: '0.45rem 0.85rem',
              borderRadius: '8px',
              border:
                viewMode === 'students'
                  ? '1.5px solid #38bdf8'
                  : '1px solid rgba(148, 163, 184, 0.35)',
              background:
                viewMode === 'students' ? 'rgba(56, 189, 248, 0.22)' : 'rgba(30, 41, 59, 0.7)',
              color: '#f8fafc',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            By Student ({studentSummaries.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('attempts')}
            style={{
              padding: '0.45rem 0.85rem',
              borderRadius: '8px',
              border:
                viewMode === 'attempts'
                  ? '1.5px solid #38bdf8'
                  : '1px solid rgba(148, 163, 184, 0.35)',
              background:
                viewMode === 'attempts' ? 'rgba(56, 189, 248, 0.22)' : 'rgba(30, 41, 59, 0.7)',
              color: '#f8fafc',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            All Attempts ({filteredAttempts.length})
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredAttempts.length === 0}
            style={{
              padding: '0.45rem 0.85rem',
              borderRadius: '8px',
              border: '1px solid rgba(52, 211, 153, 0.5)',
              background:
                filteredAttempts.length === 0
                  ? 'rgba(30, 41, 59, 0.4)'
                  : 'rgba(16, 185, 129, 0.2)',
              color: filteredAttempts.length === 0 ? '#64748b' : '#6ee7b7',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: filteredAttempts.length === 0 ? 'not-allowed' : 'pointer',
            }}
          >
            Export CSV
          </button>
        </div>
      </div>

      {!configured && (
        <div
          style={{
            padding: '0.85rem 1rem',
            borderRadius: '10px',
            background: 'rgba(245, 158, 11, 0.14)',
            border: '1px solid rgba(251, 191, 36, 0.45)',
            color: '#fde68a',
            fontSize: '0.85rem',
            marginBottom: '0.9rem',
            lineHeight: 1.5,
          }}
        >
          <strong>Firebase Keys Not Set Yet:</strong> Add your 6{' '}
          <code>NEXT_PUBLIC_FIREBASE_*</code> values to <code>.env.local</code> (and Vercel
          Environment Variables) to enable live cloud syncing across all student devices.
        </div>
      )}

      {errorMsg && (
        <div
          style={{
            padding: '0.75rem 1rem',
            borderRadius: '10px',
            background: 'rgba(244, 63, 94, 0.16)',
            border: '1px solid rgba(251, 113, 133, 0.45)',
            color: '#fda4af',
            fontSize: '0.84rem',
            marginBottom: '0.9rem',
          }}
        >
          Firestore Notice: {errorMsg}
        </div>
      )}

      {/* KPI Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '0.65rem',
          marginBottom: '0.95rem',
        }}
      >
        <div
          style={{
            padding: '0.8rem',
            borderRadius: '10px',
            background: 'rgba(11, 19, 36, 0.9)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
          }}
        >
          <div style={{ fontSize: '0.74rem', color: '#94a3b8', fontWeight: 700 }}>
            ACTIVE STUDENTS
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#38bdf8', marginTop: '0.2rem' }}>
            {kpis.activeStudents} / {kpis.totalStudents}
          </div>
        </div>

        <div
          style={{
            padding: '0.8rem',
            borderRadius: '10px',
            background: 'rgba(11, 19, 36, 0.9)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
          }}
        >
          <div style={{ fontSize: '0.74rem', color: '#94a3b8', fontWeight: 700 }}>
            TOTAL QUIZ ATTEMPTS
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#f8fafc', marginTop: '0.2rem' }}>
            {kpis.totalAttempts}
          </div>
        </div>

        <div
          style={{
            padding: '0.8rem',
            borderRadius: '10px',
            background: 'rgba(11, 19, 36, 0.9)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
          }}
        >
          <div style={{ fontSize: '0.74rem', color: '#94a3b8', fontWeight: 700 }}>
            AVERAGE SCORE
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fcd34d', marginTop: '0.2rem' }}>
            {kpis.totalAttempts > 0 ? kpis.avgScore + '%' : '?'}
          </div>
        </div>

        <div
          style={{
            padding: '0.8rem',
            borderRadius: '10px',
            background: 'rgba(11, 19, 36, 0.9)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
          }}
        >
          <div style={{ fontSize: '0.74rem', color: '#94a3b8', fontWeight: 700 }}>
            MASTERY SCORES (80%+)
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#34d399', marginTop: '0.2rem' }}>
            {kpis.masteryCount}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
          gap: '0.55rem',
          marginBottom: '0.95rem',
        }}
      >
        <select
          aria-label="Filter by Year Group"
          value={String(yearFilter)}
          onChange={(e) => {
            const val = e.target.value;
            setYearFilter(val === 'all' ? 'all' : (Number(val) as YearGroup & (4 | 5 | 6)));
            setTopicFilter('all');
          }}
          style={{
            padding: '0.5rem 0.65rem',
            borderRadius: '8px',
            background: '#0b1324',
            color: '#f8fafc',
            border: '1px solid rgba(148, 163, 184, 0.35)',
            fontSize: '0.83rem',
          }}
        >
          <option value="all">All Year Groups (4, 5 &amp; 6)</option>
          <option value="4">Year 4 Only</option>
          <option value="5">Year 5 Only</option>
          <option value="6">Year 6 Only</option>
        </select>

        <select
          aria-label="Filter by Class Arm"
          value={armFilter}
          onChange={(e) => setArmFilter(e.target.value as 'all' | ClassArm)}
          style={{
            padding: '0.5rem 0.65rem',
            borderRadius: '8px',
            background: '#0b1324',
            color: '#f8fafc',
            border: '1px solid rgba(148, 163, 184, 0.35)',
            fontSize: '0.83rem',
          }}
        >
          <option value="all">All Arms (Achievers &amp; Trailblazers)</option>
          <option value="Achievers">Achievers</option>
          <option value="Trailblazers">Trailblazers</option>
        </select>

        <select
          aria-label="Filter by Lesson Topic"
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value)}
          style={{
            padding: '0.5rem 0.65rem',
            borderRadius: '8px',
            background: '#0b1324',
            color: '#f8fafc',
            border: '1px solid rgba(148, 163, 184, 0.35)',
            fontSize: '0.83rem',
          }}
        >
          <option value="all">All Lesson Topics</option>
          {availableTopics.map((t) => (
            <option key={t.id} value={t.id}>
              Y{t.yearGroup} W{t.week}: {t.topic}
            </option>
          ))}
        </select>

        <input
          type="search"
          placeholder="Search student name or ID..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{
            padding: '0.5rem 0.65rem',
            borderRadius: '8px',
            background: '#0b1324',
            color: '#f8fafc',
            border: '1px solid rgba(148, 163, 184, 0.35)',
            fontSize: '0.83rem',
          }}
        />
      </div>

      {loading ? (
        <div style={{ padding: '1.2rem', color: '#94a3b8', fontSize: '0.88rem' }}>
          Connecting to Firebase Firestore...
        </div>
      ) : viewMode === 'students' ? (
        <div style={{ overflowX: 'auto', borderRadius: '10px', border: '1px solid rgba(148, 163, 184, 0.2)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(11, 19, 36, 0.95)', borderBottom: '1px solid rgba(148, 163, 184, 0.25)' }}>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Student</th>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Admission No</th>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Class</th>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Attempts</th>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Topics Done</th>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Average</th>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Latest Result</th>
              </tr>
            </thead>
            <tbody>
              {studentSummaries.map(({ student, attemptsCount, uniqueTopics, avgPct, latest }) => (
                <tr
                  key={student.id}
                  style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.12)' }}
                >
                  <td style={{ padding: '0.55rem 0.7rem', fontWeight: 700, color: '#f8fafc' }}>
                    {student.fullName}
                  </td>
                  <td style={{ padding: '0.55rem 0.7rem', color: '#cbd5e1' }}>
                    {student.admissionNo}
                  </td>
                  <td style={{ padding: '0.55rem 0.7rem', color: '#bae6fd' }}>
                    Year {student.yearGroup} {student.arm}
                  </td>
                  <td style={{ padding: '0.55rem 0.7rem', fontWeight: 700 }}>
                    {attemptsCount}
                  </td>
                  <td style={{ padding: '0.55rem 0.7rem', color: '#cbd5e1' }}>
                    {uniqueTopics}
                  </td>
                  <td style={{ padding: '0.55rem 0.7rem' }}>
                    {avgPct === null ? (
                      <span style={{ color: '#64748b' }}>No attempts</span>
                    ) : (
                      <span
                        style={{
                          padding: '0.18rem 0.55rem',
                          borderRadius: '999px',
                          fontWeight: 800,
                          fontSize: '0.76rem',
                          ...getPctBadgeStyle(avgPct),
                        }}
                      >
                        {avgPct}%
                      </span>
                    )}
                  </td>
                  <td style={{ padding: '0.55rem 0.7rem', color: '#cbd5e1' }}>
                    {latest ? (
                      <span>
                        <strong>
                          {latest.score}/{latest.total}
                        </strong>{' '}
                        ({latest.noteTopic || latest.noteId})
                      </span>
                    ) : (
                      <span style={{ color: '#64748b' }}>?</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={{ overflowX: 'auto', borderRadius: '10px', border: '1px solid rgba(148, 163, 184, 0.2)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(11, 19, 36, 0.95)', borderBottom: '1px solid rgba(148, 163, 184, 0.25)' }}>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Date &amp; Time</th>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Student</th>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Class</th>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Lesson Topic</th>
                <th style={{ padding: '0.6rem 0.7rem', color: '#7dd3fc' }}>Score</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttempts.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ padding: '1rem', color: '#94a3b8' }}>
                    No quiz attempts recorded for the selected filters yet.
                  </td>
                </tr>
              ) : (
                filteredAttempts.map((a, idx) => (
                  <tr
                    key={a.id ?? idx}
                    style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.12)' }}
                  >
                    <td style={{ padding: '0.55rem 0.7rem', color: '#94a3b8', whiteSpace: 'nowrap' }}>
                      {formatTimestamp(a.submittedAtMs)}
                    </td>
                    <td style={{ padding: '0.55rem 0.7rem', fontWeight: 700, color: '#f8fafc' }}>
                      {a.studentName}{' '}
                      {a.admissionNo && (
                        <span style={{ color: '#94a3b8', fontWeight: 500 }}>({a.admissionNo})</span>
                      )}
                    </td>
                    <td style={{ padding: '0.55rem 0.7rem', color: '#bae6fd' }}>
                      Year {a.yearGroup} {a.arm ?? ''}
                    </td>
                    <td style={{ padding: '0.55rem 0.7rem', color: '#e2e8f0' }}>
                      {a.noteTopic || a.noteId}{' '}
                      {a.sectionLabel && a.sectionLabel !== 'Topic Quiz' && (
                        <span style={{ color: '#7dd3fc' }}>&middot; {a.sectionLabel}</span>
                      )}
                    </td>
                    <td style={{ padding: '0.55rem 0.7rem' }}>
                      <span
                        style={{
                          padding: '0.18rem 0.55rem',
                          borderRadius: '999px',
                          fontWeight: 800,
                          fontSize: '0.76rem',
                          ...getPctBadgeStyle(a.percentage),
                        }}
                      >
                        {a.score}/{a.total} ({a.percentage}%)
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
