import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Product } from '../data/products';
import { savingsPct } from '../data/products';
import { getCategory } from '../data/categories';
import { inr } from '../config';
import { ProductMockup } from './Mockups';

export function PriceTag({ p, big = false }: { p: Product; big?: boolean }) {
  const pct = savingsPct(p);
  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className="st-price" style={big ? { fontSize: '2.1rem' } : undefined}>{inr(p.price)}</span>
      {p.mrp > p.price && <span className="st-mrp">{inr(p.mrp)}</span>}
      {pct > 0 && <span className="st-save">{pct}% OFF</span>}
    </div>
  );
}

export default function ProductCard({ p }: { p: Product }) {
  const cat = getCategory(p.category);
  return (
    <Link href={`/product/${p.slug}`} className="st-card hoverable group flex h-full flex-col overflow-hidden">
      <ProductMockup type={p.mockupType} title={p.title} accent={cat?.accent} badge={p.badge} className="!rounded-none" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: cat?.accent }}>{cat?.name}</p>
        <h3 className="text-base font-extrabold leading-snug">{p.title}</h3>
        <p className="text-sm text-[var(--st-muted)]">{p.subtitle}</p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <PriceTag p={p} />
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--st-tint-2)] text-[var(--st-primary)] transition group-hover:bg-[var(--st-primary)] group-hover:text-white"><ArrowRight size={18} /></span>
        </div>
      </div>
    </Link>
  );
}
