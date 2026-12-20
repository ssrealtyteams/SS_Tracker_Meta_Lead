'use client';
import { useEffect, useRef, type ReactNode } from 'react';

/** Fades/slides children in when they scroll into view. Visible by default (no-JS safe). */
export default function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // already on screen
    el.classList.add('st-pre');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('st-in'); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className} style={{ ['--d' as string]: `${delay}ms` }}>{children}</div>;
}
