'use client';
import { useEffect, useState } from 'react';

// Renders ONLY when a real offer end date exists in the product data.
export default function OfferCountdown({ endsAt }: { endsAt?: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!endsAt) return;
    const end = new Date(endsAt).getTime();
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [endsAt]);
  if (!endsAt || left === null || left <= 0) return null;
  const d = Math.floor(left / 864e5), h = Math.floor((left % 864e5) / 36e5), m = Math.floor((left % 36e5) / 6e4), s = Math.floor((left % 6e4) / 1e3);
  return <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm font-bold text-amber-800">Offer ends in {d}d {h}h {m}m {s}s</p>;
}
