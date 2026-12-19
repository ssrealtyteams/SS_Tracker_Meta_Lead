import Link from 'next/link';
import { ChevronDown, Menu, ShoppingBag } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--st-border)] bg-white/90 backdrop-blur">
      <div className="st-container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-lg" aria-label="SikhoBusiness home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.jpg" alt="" width={36} height={36} className="h-9 w-9 rounded-xl object-contain" />
          <span>Sikho<span style={{ color: 'var(--st-primary)' }}>Business</span></span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex" aria-label="Main">
          <Link href="/products" className="hover:text-[var(--st-primary)]">All Products</Link>
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 hover:text-[var(--st-primary)]">Categories <ChevronDown size={16} /></summary>
            <div className="st-card absolute left-0 top-9 w-64 p-2">
              {CATEGORIES.map((c) => (
                <Link key={c.slug} href={`/category/${c.slug}`} className="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--st-tint)]">{c.name}</Link>
              ))}
            </div>
          </details>
          <Link href="/bundles" className="hover:text-[var(--st-primary)]">Bundles</Link>
          <Link href="/faq" className="hover:text-[var(--st-primary)]">FAQ</Link>
          <Link href="/contact" className="hover:text-[var(--st-primary)]">Contact</Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block"><Link href="/products" className="st-btn sm"><ShoppingBag size={16} /> Buy Now</Link></div>
          <details className="relative md:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-xl border border-[var(--st-border)]" aria-label="Open menu"><Menu size={20} /></summary>
            <div className="st-card absolute right-0 top-12 w-72 p-2">
              <Link href="/products" className="block rounded-lg px-3 py-2 font-semibold hover:bg-[var(--st-tint)]">All Products</Link>
              <Link href="/bundles" className="block rounded-lg px-3 py-2 font-semibold hover:bg-[var(--st-tint)]">Bundles</Link>
              <p className="px-3 pt-2 text-xs font-bold uppercase tracking-wider text-slate-400">Categories</p>
              {CATEGORIES.map((c) => (
                <Link key={c.slug} href={`/category/${c.slug}`} className="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--st-tint)]">{c.name}</Link>
              ))}
              <Link href="/faq" className="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--st-tint)]">FAQ</Link>
              <Link href="/contact" className="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--st-tint)]">Contact</Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
