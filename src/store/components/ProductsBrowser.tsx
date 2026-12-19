'use client';
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { Product } from '../data/products';
import type { Category } from '../data/categories';
import ProductCard from './ProductCard';

export default function ProductsBrowser({ products, categories, initialCategory = 'all' }: { products: Product[]; categories: Pick<Category, 'slug' | 'name'>[]; initialCategory?: string }) {
  const [cat, setCat] = useState(initialCategory);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<'popular' | 'low' | 'high'>('popular');

  const list = useMemo(() => {
    let l = products.filter((p) => (cat === 'all' || p.category === cat) && (!q || `${p.title} ${p.subtitle} ${p.shortDescription}`.toLowerCase().includes(q.toLowerCase())));
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price);
    if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price);
    if (sort === 'popular') l = [...l].sort((a, b) => Number(!!b.badge) - Number(!!a.badge));
    return l;
  }, [products, cat, q, sort]);

  const tab = (slug: string, name: string) => (
    <button key={slug} onClick={() => setCat(slug)} aria-pressed={cat === slug}
      className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold transition ${cat === slug ? 'border-[var(--st-primary)] bg-[var(--st-primary)] text-white' : 'border-[var(--st-border)] bg-white hover:border-[var(--st-primary)]'}`}>{name}</button>
  );

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="st-input !pl-10" placeholder="Search — GST bill, WhatsApp, resume…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
        </div>
        <select className="st-input md:!w-56" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort products">
          <option value="popular">Sort: Popular</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option>
        </select>
      </div>
      <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2" role="group" aria-label="Categories">
        {tab('all', 'All')}{categories.map((c) => tab(c.slug, c.name))}
      </div>
      {list.length === 0 ? <p className="st-card p-8 text-center text-[var(--st-muted)]">Kuch nahi mila. Doosra shabd try karein.</p> : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      )}
    </div>
  );
}
