import type { CSSProperties } from 'react';
import { PRODUCTS, type Product } from '../data/products';
import { coverTheme, type Pattern } from '../data/covers';

const PATTERN_CSS: Record<Pattern, CSSProperties> = {
  dots: { backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.16) 1.4px, transparent 1.6px)', backgroundSize: '12px 12px' },
  lines: { backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,.09) 0 2px, transparent 2px 11px)' },
  grid: { backgroundImage: 'linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)', backgroundSize: '16px 16px' },
  circles: { backgroundImage: 'radial-gradient(circle at 100% 0, rgba(255,255,255,.16) 0 28%, transparent 29%), radial-gradient(circle at 0 100%, rgba(255,255,255,.12) 0 24%, transparent 25%)' },
  waves: { backgroundImage: 'repeating-radial-gradient(circle at 0 100%, rgba(255,255,255,.09) 0 5px, transparent 5px 13px)' },
};

const shortFormat = (f: string) => f.split(/[+(,/]/)[0].replace(/editable|links?|template/gi, '').trim().slice(0, 14) || 'Digital';

/** A single unique book-style cover. Sizes use cqw of the cover's own width, so it scales anywhere. */
export function BookCover({ p, className = '', style }: { p: Product; className?: string; style?: CSSProperties }) {
  const t = coverTheme(p.slug);
  const Icon = t.icon;
  const radius = '2cqw 5cqw 5cqw 2cqw';
  return (
    <div className={className} style={{ containerType: 'inline-size', borderRadius: '2.2% 5% 5% 2.2%', ...style }}>
      <div className="relative flex h-full w-full flex-col overflow-hidden text-white"
        style={{ background: `linear-gradient(155deg, ${t.from} 0%, ${t.to} 100%)`, padding: '10cqw 9cqw 9cqw 14cqw', borderRadius: radius }}>
        <div className="absolute inset-0" style={PATTERN_CSS[t.pattern]} aria-hidden />
        <div className="absolute inset-y-0 left-0" style={{ width: '7cqw', background: 'linear-gradient(90deg, rgba(0,0,0,.38), rgba(255,255,255,.12) 60%, transparent)' }} aria-hidden />
        <div className="absolute" style={{ right: '-14cqw', top: '-14cqw', width: '46cqw', height: '46cqw', borderRadius: '50%', background: `radial-gradient(closest-side, ${t.tint}55, transparent)` }} aria-hidden />
        <p className="relative font-bold uppercase" style={{ fontSize: '4cqw', letterSpacing: '0.28em', color: t.tint }}>SikhoBusiness</p>
        <div className="relative mt-auto flex flex-col" style={{ gap: '5cqw' }}>
          <span className="flex items-center justify-center rounded-full" style={{ width: '22cqw', height: '22cqw', background: `${t.tint}26`, border: `1cqw solid ${t.tint}`, color: t.tint }}>
            <Icon style={{ width: '11cqw', height: '11cqw' }} strokeWidth={1.8} />
          </span>
          <p className="font-extrabold leading-[1.1]" style={{ fontSize: '9.5cqw', display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden', textShadow: '0 1px 6px rgba(0,0,0,.25)' }}>{p.title}</p>
          <span style={{ height: '1.2cqw', width: '18cqw', background: t.tint, borderRadius: 4 }} />
          <p className="leading-tight opacity-90" style={{ fontSize: '5cqw', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.subtitle}</p>
        </div>
        <div className="relative flex items-center justify-between" style={{ marginTop: '6cqw' }}>
          <span className="rounded-full font-bold uppercase" style={{ fontSize: '3.6cqw', padding: '1.5cqw 4cqw', background: t.tint, color: t.to, letterSpacing: '0.06em' }}>{p.isService ? 'Service' : shortFormat(p.format)}</span>
          <span className="opacity-80" style={{ fontSize: '3.6cqw' }}>Digital Edition</span>
        </div>
      </div>
    </div>
  );
}

/** 3D standing book: cover + spine + page edge. */
function Book3D({ p }: { p: Product }) {
  const d = '7cqw';
  return (
    <div style={{ perspective: '260cqw' }}>
      <div className="relative" style={{ width: '40cqw', height: '54cqw', transformStyle: 'preserve-3d', transform: 'rotateY(-26deg) rotateX(4deg)' }}>
        <BookCover p={p} className="absolute inset-0" style={{ transform: `translateZ(calc(${d} / 2))`, boxShadow: '0 3cqw 6cqw rgba(15,23,42,.35)' }} />
        <div className="absolute" style={{ top: '0.4cqw', bottom: '0.4cqw', width: d, right: `calc(${d} / -2)`, transform: 'rotateY(90deg)', background: 'repeating-linear-gradient(90deg, #fff 0 0.35cqw, #d6dae0 0.35cqw 0.7cqw)', borderRadius: 2 }} />
        <div className="absolute inset-0" style={{ transform: `translateZ(calc(${d} / -2))`, background: coverTheme(p.slug).to, borderRadius: '0.8cqw 2cqw 2cqw 0.8cqw' }} />
      </div>
    </div>
  );
}

export function Stage({ p, badge, children, className = '' }: { p: Product; badge?: string; children: React.ReactNode; className?: string }) {
  const t = coverTheme(p.slug);
  return (
    <div className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl ${className}`}
      style={{ containerType: 'inline-size', background: `radial-gradient(ellipse at 50% 15%, ${t.from}1f, transparent 65%), linear-gradient(180deg, #f8fafc, #eef2f6)` }}>
      <div className="absolute rounded-[50%] blur-xl" style={{ bottom: '7cqw', width: '44cqw', height: '5cqw', background: `${t.to}66` }} />
      <div className="relative st-float" style={{ marginTop: '-1cqw' }}>{children}</div>
      {badge && <span className="st-badge absolute left-3 top-3 shadow-md">{badge}</span>}
    </div>
  );
}

/** Fan of the real covers of included products (bundles). */
function CoverStack({ items }: { items: Product[] }) {
  const n = items.length;
  const w = n > 3 ? 27 : 31;
  return (
    <div className="relative" style={{ width: '64cqw', height: '52cqw' }}>
      {items.map((it, i) => {
        const mid = (n - 1) / 2, off = i - mid;
        return (
          <div key={it.id} className="absolute" style={{ width: `${w}cqw`, aspectRatio: '3 / 4', left: `${32 + off * (n > 3 ? 8.2 : 11) - w / 2}cqw`, top: `${2 + Math.abs(off) * 1.6}cqw`, transform: `rotate(${off * 8}deg)`, zIndex: 10 - Math.abs(Math.round(off * 2)), boxShadow: '0 2cqw 4cqw rgba(15,23,42,.3)', borderRadius: '2cqw 5cqw 5cqw 2cqw' }}>
            <BookCover p={it} className="h-full w-full" />
          </div>
        );
      })}
    </div>
  );
}

const STACK_PICKS: Record<string, string[]> = {
  'all-in-one-business-bundle': ['staff-salary-attendance-sheet', 'festival-post-canva-pack', 'whatsapp-business-message-scripts-500', 'business-plan-template-word-excel', 'hindi-ai-prompts-for-business-300'],
};

export function ProductVisual({ p, className }: { p: Product; className?: string }) {
  let items: Product[] | null = null;
  if (p.isBundle) {
    const ids = STACK_PICKS[p.id] ?? p.includedProductIds.slice(0, 5);
    items = ids.map((id) => PRODUCTS.find((x) => x.id === id)).filter(Boolean) as Product[];
  }
  return (
    <Stage p={p} badge={p.badge} className={className}>
      {items ? <CoverStack items={items} /> : <Book3D p={p} />}
    </Stage>
  );
}

export function CoverStackOf({ items }: { items: Product[] }) { return <CoverStack items={items} />; }

/** Large hero visual: fanned covers on a glow, with floating info chips. */
export function HeroVisual({ items, chips }: { items: Product[]; chips: { icon: React.ReactNode; text: string; pos: string }[] }) {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]" style={{ containerType: 'inline-size', aspectRatio: '1 / 0.92' }}>
      <div className="absolute inset-[8%] rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(251,191,36,.35), rgba(20,184,166,.18) 60%, transparent)' }} />
      <div className="absolute inset-[3%] rounded-[2rem] border border-white/15" style={{ background: 'linear-gradient(160deg, rgba(255,255,255,.12), rgba(255,255,255,.02))', backdropFilter: 'blur(2px)' }} />
      <div className="absolute left-1/2 top-1/2" style={{ transform: 'translate(-50%, -52%) scale(1.42)' }}><div className="st-float"><CoverStack items={items} /></div></div>
      {chips.map((c, i) => (
        <div key={i} className={`absolute z-10 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-extrabold text-slate-800 shadow-xl sm:text-sm ${c.pos}`} style={{ animation: `st-float ${5 + i}s ease-in-out infinite` }}>{c.icon}{c.text}</div>
      ))}
    </div>
  );
}
