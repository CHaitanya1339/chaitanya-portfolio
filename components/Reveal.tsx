'use client';

import { LazyMotion, m } from 'motion/react';
import { useCallback, useState, type ReactNode } from 'react';

async function loadFeatures() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Skip the animation runtime unless the visitor enables motion.
  if (reduced.matches) {
    await new Promise<void>(resolve => {
      reduced.addEventListener('change', () => resolve(), { once: true });
    });
  }
  return (await import('./motion-features')).default;
}

export function RevealGroup({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadFeatures} strict>{children}</LazyMotion>;
}

type RevealProps = {
  as: 'article' | 'div' | 'dl' | 'h2' | 'h3' | 'p' | 'table';
  className?: string;
  step?: number;
  children: ReactNode;
};

export function Reveal({ as, className, step = 0, children }: RevealProps) {
  const Element = m[as];
  const [enabled, setEnabled] = useState(false);

  // Never hide server HTML or replay an entrance over content already being read.
  const measure = useCallback((node: HTMLElement | null) => {
    if (!node || !window.IntersectionObserver) return;
    setEnabled(node.getBoundingClientRect().top >= window.innerHeight);
  }, []);

  return (
    <Element
      ref={measure}
      data-reveal=""
      className={className}
      initial={false}
      whileInView={enabled ? { opacity: [0, 1], y: [8, 0] } : undefined}
      viewport={{ once: true, margin: '0px 0px 12px' }}
      transition={{ duration: 0.32, delay: step * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Element>
  );
}
