import React, { Suspense } from 'react';
import { LessonNotesPortal } from '../LessonNotesPortal';
import { YearGroup } from '@/types/tia';

export function generateStaticParams() {
  return [{ year: '4' }, { year: '5' }, { year: '6' }];
}

async function YearNotesResolver({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  const num = Number(String(year ?? '4').replace(/[^0-9]/g, ''));
  const validYear: YearGroup = num >= 1 && num <= 6 ? (num as YearGroup) : 4;
  return <LessonNotesPortal initialYear={validYear} />;
}

export default function YearNotesPage({ params }: { params: Promise<{ year: string }> }) {
  return (
    <Suspense fallback={<div style={{ padding: "2rem" }}>Loading lesson notes...</div>}>
      <YearNotesResolver params={params} />
    </Suspense>
  );
}
