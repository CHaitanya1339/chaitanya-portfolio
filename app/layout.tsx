import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import PointerGlow from '../components/PointerGlow';
import './globals.css';

export const metadata: Metadata = { title: 'Allamsetti Chaitanya — Full Stack & Generative AI Engineer', description: 'Full stack engineer building performant storefronts and privacy-first AI systems in Hyderabad.' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PointerGlow />
        {children}
      </body>
    </html>
  );
}
