import type { ReactNode } from 'react';
import type { MockupType } from '../data/products';

// Reusable, image-free product mockups (pure CSS/SVG). No third-party logos are used.
export type MockupProps = { title: string; accent?: string; badge?: string; children?: ReactNode; className?: string };

const shade = (hex: string, a: number) => `${hex}${Math.round(a * 255).toString(16).padStart(2, '0')}`;

function Stage({ accent = '#0f766e', badge, children, className = '' }: { accent?: string; badge?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl ${className}`}
      style={{ background: `radial-gradient(circle at 30% 20%, ${shade(accent, 0.22)}, transparent 60%), linear-gradient(135deg, #f8fafc, ${shade(accent, 0.12)})` }}>
      <div className="absolute -bottom-10 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full blur-2xl" style={{ background: shade(accent, 0.35) }} />
      <div className="relative st-float">{children}</div>
      {badge && <span className="st-badge absolute left-3 top-3 shadow-md">{badge}</span>}
    </div>
  );
}

const Bar = ({ w, c = '#e2e8f0', h = 6 }: { w: string; c?: string; h?: number }) => <div style={{ width: w, height: h, background: c, borderRadius: 4 }} />;

export function LaptopMockup({ title, accent = '#0f766e', badge, children, className }: MockupProps) {
  const rows = Array.from({ length: 6 });
  return (
    <Stage accent={accent} badge={badge} className={className}>
      <div style={{ perspective: 900 }}>
        <div style={{ transform: 'rotateY(-12deg) rotateX(4deg)' }}>
          <div className="w-44 rounded-t-xl border-[5px] border-slate-800 bg-white shadow-2xl sm:w-60" role="img" aria-label={`${title} laptop preview`}>
            {children ?? (
              <div>
                <div className="flex items-center gap-1 px-2 py-1" style={{ background: accent }}>
                  <span className="h-1.5 w-1.5 rounded-full bg-white/70" /><span className="truncate text-[7px] font-bold text-white sm:text-[9px]">{title}</span>
                </div>
                <div className="grid grid-cols-4 text-[6px] sm:text-[8px]">
                  {['Item', 'Qty', 'Rate', 'Total'].map((h) => <div key={h} className="border-b border-r border-slate-200 bg-slate-100 px-1 py-0.5 font-bold">{h}</div>)}
                  {rows.flatMap((_, r) => ['Name ' + (r + 1), String(r + 2), '₹' + (r + 1) * 50, '₹' + (r + 2) * (r + 1) * 50].map((v, c) => (
                    <div key={`${r}-${c}`} className="border-b border-r border-slate-100 px-1 py-0.5" style={c === 3 ? { color: accent, fontWeight: 700 } : undefined}>{v}</div>
                  )))}
                </div>
              </div>
            )}
          </div>
          <div className="h-2 w-48 rounded-b-xl bg-slate-700 sm:w-[16.5rem]" style={{ marginLeft: -6 }} />
        </div>
      </div>
    </Stage>
  );
}

export function PhoneMockup({ title, accent = '#16a34a', badge, children, className }: MockupProps) {
  return (
    <Stage accent={accent} badge={badge} className={className}>
      <div style={{ transform: 'rotate(6deg)' }}>
        <div className="w-28 rounded-[1.4rem] border-[5px] border-slate-800 bg-white shadow-2xl sm:w-32" role="img" aria-label={`${title} phone preview`}>
          {children ?? (
            <div className="min-h-[9.5rem] sm:min-h-[11rem]">
              <div className="rounded-t-xl px-2 py-1.5 text-[8px] font-bold text-white" style={{ background: accent }}><span className="line-clamp-1">{title}</span></div>
              <div className="space-y-1.5 p-2" style={{ background: shade(accent, 0.08) }}>
                <div className="w-4/5 rounded-lg rounded-tl-none bg-white p-1.5 shadow"><Bar w="90%" /><div className="mt-1" /><Bar w="60%" /></div>
                <div className="ml-auto w-4/5 rounded-lg rounded-tr-none p-1.5 shadow" style={{ background: shade(accent, 0.28) }}><Bar w="85%" c="#fff" /><div className="mt-1" /><Bar w="50%" c="#fff" /></div>
                <div className="w-3/4 rounded-lg rounded-tl-none bg-white p-1.5 shadow"><Bar w="80%" /></div>
                <div className="ml-auto w-2/3 rounded-lg rounded-tr-none p-1.5 shadow" style={{ background: shade(accent, 0.28) }}><Bar w="70%" c="#fff" /></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Stage>
  );
}

export function TabletMockup({ title, accent = '#db2777', badge, children, className }: MockupProps) {
  const tones = [accent, '#f59e0b', '#0f766e', '#7c3aed', '#2563eb', '#ea580c'];
  return (
    <Stage accent={accent} badge={badge} className={className}>
      <div style={{ transform: 'rotate(-4deg)' }}>
        <div className="w-48 rounded-2xl border-[6px] border-slate-800 bg-white p-2 shadow-2xl sm:w-60" role="img" aria-label={`${title} poster pack preview`}>
          {children ?? (
            <div className="grid grid-cols-3 gap-1.5">
              {tones.map((t, i) => (
                <div key={i} className="flex aspect-[3/4] flex-col justify-between rounded-md p-1" style={{ background: `linear-gradient(160deg, ${t}, ${shade(t, 0.55)})` }}>
                  <Bar w="70%" c="#ffffffcc" h={4} /><div><Bar w="90%" c="#ffffffaa" h={3} /><div className="mt-0.5" /><Bar w="55%" c="#ffffff88" h={3} /></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Stage>
  );
}

export function BookMockup({ title, accent = '#2563eb', badge, children, className }: MockupProps) {
  return (
    <Stage accent={accent} badge={badge} className={className}>
      <div style={{ perspective: 800 }}>
        <div className="relative h-40 w-28 sm:h-48 sm:w-36" style={{ transform: 'rotateY(-24deg) rotateX(3deg)', transformStyle: 'preserve-3d' }} role="img" aria-label={`${title} book cover`}>
          <div className="absolute inset-y-0 -left-2 w-3 rounded-l-sm" style={{ background: shade(accent, 0.7), transform: 'rotateY(-60deg)', transformOrigin: 'right' }} />
          <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-r-md rounded-l-sm p-3 text-white shadow-2xl" style={{ background: `linear-gradient(150deg, ${accent}, #0f172a)` }}>
            {children ?? (<>
              <div className="h-1 w-8 rounded bg-amber-400" />
              <p className="text-[11px] font-extrabold leading-tight sm:text-sm">{title}</p>
              <p className="text-[8px] uppercase tracking-widest opacity-80">SikhoBusiness</p>
            </>)}
          </div>
        </div>
      </div>
    </Stage>
  );
}

export function BundleBoxMockup({ title, accent = '#0f766e', badge, children, className }: MockupProps) {
  return (
    <Stage accent={accent} badge={badge} className={className}>
      <div className="relative h-36 w-52 sm:h-44 sm:w-64" role="img" aria-label={`${title} bundle preview`}>
        <div className="absolute bottom-0 left-4 h-24 w-32 rounded-lg shadow-xl" style={{ background: `linear-gradient(135deg, ${shade(accent, 0.85)}, #0f172a)`, transform: 'rotate(-6deg)' }} />
        <div className="absolute bottom-2 right-3 h-24 w-28 rounded-lg shadow-xl" style={{ background: 'linear-gradient(135deg,#f59e0b,#b45309)', transform: 'rotate(7deg)' }} />
        <div className="absolute left-1/2 top-2 flex h-28 w-24 -translate-x-1/2 flex-col justify-between rounded-lg bg-white p-2 shadow-2xl sm:h-32 sm:w-28">
          {children ?? (<>
            <div className="h-1.5 w-8 rounded" style={{ background: accent }} />
            <p className="line-clamp-3 text-[9px] font-extrabold leading-tight sm:text-[10px]">{title}</p>
            <div className="flex gap-0.5">{[accent, '#f59e0b', '#7c3aed'].map((c) => <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />)}</div>
          </>)}
        </div>
      </div>
    </Stage>
  );
}

export function CourseMockup({ title, accent = '#0f766e', badge, children, className }: MockupProps) {
  return (
    <Stage accent={accent} badge={badge} className={className}>
      <div className="w-52 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl sm:w-64" role="img" aria-label={`${title} course preview`} style={{ transform: 'rotate(-3deg)' }}>
        {children ?? (<>
          <div className="relative flex h-24 items-center justify-center sm:h-28" style={{ background: `linear-gradient(135deg, ${accent}, #0f172a)` }}>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90"><div className="ml-1 h-0 w-0 border-y-[7px] border-l-[12px] border-y-transparent" style={{ borderLeftColor: accent }} /></div>
            <div className="absolute bottom-1.5 left-2 right-2 h-1 rounded bg-white/30"><div className="h-1 w-1/3 rounded bg-amber-400" /></div>
          </div>
          <div className="space-y-1 p-2">
            {['Module 1', 'Module 2', 'Module 3'].map((m, i) => (
              <div key={m} className="flex items-center gap-1.5 rounded-md bg-slate-50 px-1.5 py-1 text-[8px] font-semibold text-slate-600">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[7px] text-white" style={{ background: accent }}>{i + 1}</span>{m}
              </div>
            ))}
          </div>
        </>)}
      </div>
    </Stage>
  );
}

export function ProductMockup({ type, ...props }: MockupProps & { type: MockupType }) {
  switch (type) {
    case 'laptop': return <LaptopMockup {...props} />;
    case 'phone': return <PhoneMockup {...props} />;
    case 'tablet': return <TabletMockup {...props} />;
    case 'book': return <BookMockup {...props} />;
    case 'course': return <CourseMockup {...props} />;
    default: return <BundleBoxMockup {...props} />;
  }
}
