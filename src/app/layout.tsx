import React from 'react';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { DeveloperSupportFooter } from '../components/DeveloperSupportFooter';

export const metadata: Metadata = {
  title: 'StudyMastery · Student Lesson Notes',
  description: 'Focused visual ICT lesson notes for students',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <div
          style={{
            minWidth: 'var(--site-min-width)',
            width: '100%',
            minHeight: '100vh',
            paddingBottom: '78px',
          }}
        >
          {children}
        </div>
        <DeveloperSupportFooter />
      </body>
    </html>
  );
}