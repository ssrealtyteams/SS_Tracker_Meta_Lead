'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

const LINKS = [{ href: '/products', label: 'Products' }, { href: '/bundles', label: 'Bundles' }, { href: '/faq', label: 'FAQ' }, { href: '/contact', label: 'Contact' }];

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [cats, setCats] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { setOpen(false); setCats(false); }, [path]);

  const dark = path === '/' && !scrolled; // transparent over the dark hero
  const text = dark ? 'text-white' : 'text-[var(--st-ink)]';
  const glass = dark ? 'border-white/20 bg-white/10' : 'border-[var(--st-border)] bg-white/70 shadow-[0_10px_40px_-12px_rgba(40,30,120,.25)]';

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <div className={`mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border pl-4 pr-2 backdrop-blur-xl transition-all duration-300 ${glass} ${text}`}>
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold" style={{ fontFamily: 'var(--font-display)' }} aria-label="SikhoBusiness home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.jpg" alt="" width={32} height={32} className="h-8 w-8 rounded-full bg-white object-contain p-0.5" />
          <span>Sikho<span style={{ color: dark ? '#ffc83d' : 'var(--st-primary)' }}>Business</span></span>
        </Link>

        <nav className="hidden items-center gap-1 text-sm font-bold md:flex" aria-label="Main">
          <div className="relative" onMouseEnter={() => setCats(true)} onMouseLeave={() => setCats(false)}>
            <button className="flex items-center gap-1 rounded-full px-4 py-2 hover:bg-black/5" aria-expanded={cats} onClick={() => setCats((v) => !v)}>Categories <ChevronDown size={15} /></button>
            {cats && (
              <div className="absolute left-0 top-full w-72 pt-3">
                <div className="rounded-3xl border border-[var(--st-border)] bg-white/90 p-2 text-[var(--st-ink)] shadow-2xl backdrop-blur-xl">
                  {CATEGORIES.map((c) => (
                    <Link key={c.slug} href={`/category/${c.slug}`} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm hover:bg-[var(--st-tint)]">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.accent }} />{c.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {LINKS.map((l) => <Link key={l.href} href={l.href} className={`rounded-full px-4 py-2 hover:bg-black/5 ${path === l.href ? 'bg-black/5' : ''}`}>{l.label}</Link>)}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/products" className="hidden items-center gap-1 rounded-full bg-[var(--st-accent)] px-5 py-2.5 text-sm font-extrabold text-[#1b1500] transition hover:scale-105 sm:inline-flex">Start learning <ArrowUpRight size={16} /></Link>
          <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-5xl rounded-3xl border border-[var(--st-border)] bg-white/90 p-3 text-[var(--st-ink)] shadow-2xl backdrop-blur-xl md:hidden">
          {LINKS.map((l) => <Link key={l.href} href={l.href} className="block rounded-2xl px-4 py-3 font-bold hover:bg-[var(--st-tint)]">{l.label}</Link>)}
          <p className="px-4 pt-3 text-xs font-extrabold uppercase tracking-wider text-slate-400">Categories</p>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm hover:bg-[var(--st-tint)]"><span className="h-2.5 w-2.5 rounded-full" style={{ background: c.accent }} />{c.name}</Link>
          ))}
          <Link href="/products" className="st-btn accent mt-3 w-full">Start learning</Link>
        </div>
      )}
    </header>
  );
}
