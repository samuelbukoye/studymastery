'use client';

import React from 'react';
import { LessonNotesPortal } from './notes/LessonNotesPortal';

export default function HomePage() {
  return <LessonNotesPortal initialYear={4} requireAuthOnHome />;
}
