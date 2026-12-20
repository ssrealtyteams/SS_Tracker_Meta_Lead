'use client';
import { useEffect, useState } from 'react';

export default function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [words.length]);
  return <span className="st-rotor st-gradient-text"><span key={i}>{words[i]}</span></span>;
}
