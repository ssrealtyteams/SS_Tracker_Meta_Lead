import { Sparkles } from 'lucide-react';

export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-[var(--st-border)] bg-white py-4" aria-hidden>
      <div className="st-marquee">
        {row.map((t, i) => (
          <span key={i} className="mx-6 flex items-center gap-6 whitespace-nowrap text-lg font-extrabold text-[var(--st-ink)]" style={{ fontFamily: 'var(--font-display)' }}>
            {t}<Sparkles size={18} color="#ffb300" />
          </span>
        ))}
      </div>
    </div>
  );
}
