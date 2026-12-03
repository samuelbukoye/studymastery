'use client';

import React, { useEffect, useState } from 'react';
import { QuizSection } from '@/data/year5Quizzes';

interface Props {
  section: QuizSection | null;
  studentName: string;
  onClose: () => void;
  onComplete: (sectionKey: string, score: number, total: number) => void;
}

export function TopicQuizModal({ section, studentName, onClose, onComplete }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmittedAnswer, setIsSubmittedAnswer] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmittedAnswer(false);
    setCorrectCount(0);
    setFinished(false);
  }, [section]);

  if (!section) return null;

  const total = section.questions.length;
  const question = section.questions[currentIndex];
  const isCorrect = selectedOption === question.correctIndex;

  const handleCheckAnswer = () => {
    if (selectedOption === null || isSubmittedAnswer) return;
    setIsSubmittedAnswer(true);
    if (selectedOption === question.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < total) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setIsSubmittedAnswer(false);
    } else {
      setFinished(true);
      onComplete(section.key, correctCount, total);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmittedAnswer(false);
    setCorrectCount(0);
    setFinished(false);
  };

  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="topic-quiz-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'rgba(2, 6, 23, 0.82)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '640px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: '#0f172a',
          color: '#f8fafc',
          border: '1px solid rgba(56, 189, 248, 0.35)',
          borderRadius: '16px',
          padding: '1.4rem 1.5rem',
          boxShadow: '0 24px 48px rgba(0, 0, 0, 0.5)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '0.75rem',
            borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
            paddingBottom: '0.85rem',
            marginBottom: '1.1rem',
          }}
        >
          <div>
            <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {studentName} &middot; {total} Questions
            </div>
            <h2 id="topic-quiz-title" style={{ margin: '0.2rem 0 0', fontSize: '1.15rem', fontWeight: 800 }}>
              {section.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quiz"
            style={{
              background: 'rgba(148, 163, 184, 0.16)',
              color: '#e2e8f0',
              border: '1px solid rgba(148, 163, 184, 0.3)',
              borderRadius: '8px',
              padding: '0.35rem 0.65rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Close
          </button>
        </div>

        {finished ? (
          <div style={{ textAlign: 'center', padding: '1rem 0.5rem' }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>
              Quiz Complete
            </div>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: pct >= 70 ? '#34d399' : '#fbbf24', margin: '0.35rem 0' }}>
              {correctCount} / {total}
            </div>
            <div style={{ fontSize: '0.95rem', color: '#cbd5e1', marginBottom: '1.25rem' }}>
              You scored <strong>{pct}%</strong>. Your score has been saved to your Last 10 Quiz History.
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleRestart}
                style={{
                  background: '#1d4ed8',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '0.6rem 1.1rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Practice Again
              </button>
              <button
                type="button"
                onClick={onClose}
                style={{
                  background: 'rgba(148, 163, 184, 0.16)',
                  color: '#f8fafc',
                  border: '1px solid rgba(148, 163, 184, 0.35)',
                  borderRadius: '10px',
                  padding: '0.6rem 1.1rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Back to Lesson Note
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: '#94a3b8', fontWeight: 700, marginBottom: '0.6rem' }}>
              <span>Question {currentIndex + 1} of {total}</span>
              <span>Score so far: {correctCount}/{total}</span>
            </div>

            <div style={{ fontSize: '1.02rem', fontWeight: 700, lineHeight: 1.5, marginBottom: '1rem', color: '#f8fafc' }}>
              {question.prompt}
            </div>

            <div style={{ display: 'grid', gap: '0.55rem', marginBottom: '1rem' }}>
              {question.options.map((opt, idx) => {
                const letters = ['A', 'B', 'C', 'D'];
                const isSelected = selectedOption === idx;
                const isRightOption = idx === question.correctIndex;

                let borderColor = isSelected ? '#38bdf8' : 'rgba(148, 163, 184, 0.28)';
                let bg = isSelected ? 'rgba(56, 189, 248, 0.16)' : 'rgba(15, 23, 42, 0.65)';

                if (isSubmittedAnswer) {
                  if (isRightOption) {
                    borderColor = '#10b981';
                    bg = 'rgba(16, 185, 129, 0.2)';
                  } else if (isSelected && !isRightOption) {
                    borderColor = '#f43f5e';
                    bg = 'rgba(244, 63, 94, 0.2)';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isSubmittedAnswer}
                    onClick={() => setSelectedOption(idx)}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.65rem',
                      textAlign: 'left',
                      padding: '0.7rem 0.9rem',
                      borderRadius: '10px',
                      border: '1px solid ' + borderColor,
                      background: bg,
                      color: '#f8fafc',
                      fontSize: '0.92rem',
                      lineHeight: 1.45,
                      cursor: isSubmittedAnswer ? 'default' : 'pointer',
                    }}
                  >
                    <span style={{ fontWeight: 800, color: '#7dd3fc', minWidth: '1.3rem' }}>{letters[idx]}.</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {isSubmittedAnswer && (
              <div
                style={{
                  padding: '0.75rem 0.9rem',
                  borderRadius: '10px',
                  marginBottom: '1rem',
                  background: isCorrect ? 'rgba(16, 185, 129, 0.14)' : 'rgba(244, 63, 94, 0.14)',
                  border: isCorrect ? '1px solid rgba(52, 211, 153, 0.4)' : '1px solid rgba(251, 113, 133, 0.4)',
                  fontSize: '0.88rem',
                  lineHeight: 1.5,
                }}
              >
                <div style={{ fontWeight: 800, color: isCorrect ? '#6ee7b7' : '#fda4af', marginBottom: '0.2rem' }}>
                  {isCorrect ? 'Correct!' : 'Not quite — review the takeaway note:'}
                </div>
                <div style={{ color: '#e2e8f0' }}>{question.explanation}</div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
              {!isSubmittedAnswer ? (
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleCheckAnswer}
                  style={{
                    background: selectedOption === null ? 'rgba(148, 163, 184, 0.25)' : '#1d4ed8',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '0.6rem 1.15rem',
                    fontWeight: 700,
                    cursor: selectedOption === null ? 'not-allowed' : 'pointer',
                  }}
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  style={{
                    background: '#059669',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '0.6rem 1.15rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {currentIndex + 1 < total ? 'Next Question →' : 'Finish & Save Score'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
