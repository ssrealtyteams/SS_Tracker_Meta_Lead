import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpenCheck, Download, Globe2, MousePointerClick, PenLine, QrCode, Rocket, ShieldCheck, Zap } from 'lucide-react';
import { CATEGORIES } from '@/store/data/categories';
import { PRODUCTS, productsByCategory } from '@/store/data/products';
import { TESTIMONIALS } from '@/store/data/testimonials';
import { ProductVisual, HeroVisual } from '@/store/components/Covers';
import ProductCard, { PriceTag } from '@/store/components/ProductCard';
import CategoryIcon from '@/store/components/CategoryIcon';
import FaqList, { faqJsonLd } from '@/store/components/Faq';
import JsonLd from '@/store/components/JsonLd';
import Reveal from '@/store/components/Reveal';
import RotatingWord from '@/store/components/RotatingWord';
import CountUp from '@/store/components/CountUp';
import Marquee from '@/store/components/Marquee';
import { STORE } from '@/store/config';

export const metadata: Metadata = {
  title: 'SikhoBusiness — Learn it. Build it. Grow it.',
  description: 'Practical business templates, kits and courses for Indian small businesses: GST billing sheets, WhatsApp sales scripts, Canva posters, AI prompts, project reports and more. Pay via UPI, download instantly.',
  alternates: { canonical: '/' },
};

const HOME_FAQ = [
  { q: 'How do I get my product?', a: 'Pay securely with UPI, card or netbanking. The moment payment is confirmed, your download link appears on screen and is also sent to your email and WhatsApp.' },
  { q: 'Can I edit the templates?', a: 'Yes. Excel, Sheets, Word and Canva templates are fully editable — add your name, logo and rates.' },
  { q: 'What if I lose my link?', a: 'Use “Resend my download link” in the footer. Enter your email or phone and your order ID and we will send it again.' },
  { q: 'What is your refund policy?', a: 'Digital products are not refundable after download, but if a file is broken or never arrives we will fix it or refund you. See the Refund Policy for details.' },
];

const SKILLS = ['GST Billing', 'WhatsApp Selling', 'Canva Posters', 'Instagram Reels', 'AI Prompts', 'Business Plans', 'Loan Reports', 'Resumes', 'Freelancing', 'Google Maps Growth'];

export default function HomePage() {
  const featured = PRODUCTS.find((p) => p.id === 'all-in-one-business-bundle')!;
  const heroItems = ['staff-salary-attendance-sheet', 'festival-post-canva-pack', 'whatsapp-business-message-scripts-500', 'business-plan-template-word-excel', 'hindi-ai-prompts-for-business-300'].map((id) => PRODUCTS.find((p) => p.id === id)!);
  const best = PRODUCTS.filter((p) => !p.isBundle && p.badge && p.badge !== 'Course').slice(0, 6);
  const minPrice = Math.min(...PRODUCTS.map((p) => p.price));

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Organization', name: 'SikhoBusiness', url: STORE.siteUrl, logo: `${STORE.siteUrl}/logo.jpg`, email: STORE.supportEmail }} />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />

      {/* ── Hero ── */}
      <section className="st-hero -mt-24 pb-16 pt-36 md:pb-24 md:pt-40">
        <div className="st-blob a" /><div className="st-blob b" /><div className="st-blob c" />
        <div className="st-container grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <span className="st-eyebrow"><span className="st-pulse" /> Learn by doing · Instant download</span>
            <h1 className="st-h1 mt-5 !text-[clamp(2.4rem,6vw,4.4rem)]">
              Learn <RotatingWord words={['GST billing', 'WhatsApp selling', 'social marketing', 'AI for business', 'freelancing']} />,<br />
              <span className="st-mark">grow your business.</span>
            </h1>
            <p className="st-lead mt-6 max-w-xl !text-[#c9c6ff]">
              <strong className="text-white">Sikho</strong> means <em>learn</em>. Get practical templates, step-by-step kits and video courses made for Indian shopkeepers, founders and freelancers — download in a minute, use them today.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="st-btn accent !px-7 !py-4">Start learning <ArrowRight size={18} /></Link>
              <Link href="/bundles" className="st-btn outline !border-white/40 !px-7 !py-4 !text-white hover:!bg-white/10">See bundles</Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-6">
              {[[<CountUp key="a" to={PRODUCTS.length} />, 'Resources'], [<CountUp key="b" to={minPrice} prefix="₹" />, 'Starting at'], [<span key="c">1 min</span>, 'To download']].map(([v, l], i) => (
                <div key={i}><dt className="text-2xl font-extrabold text-[var(--st-accent)] sm:text-3xl" style={{ fontFamily: 'var(--font-display)' }}>{v}</dt><dd className="text-xs font-semibold text-[#b8b4f5] sm:text-sm">{l as string}</dd></div>
              ))}
            </dl>
          </div>
          <HeroVisual items={heroItems} chips={[
            { icon: <Zap size={16} color="#f59e0b" />, text: 'Instant download', pos: 'left-0 top-[10%]' },
            { icon: <QrCode size={16} color="#5b4bff" />, text: 'Pay with UPI', pos: 'right-0 top-[28%]' },
            { icon: <BookOpenCheck size={16} color="#16a34a" />, text: 'Step-by-step guides', pos: 'bottom-[6%] left-[4%]' },
          ]} />
        </div>
      </section>

      <Marquee items={SKILLS} />

      {/* ── How you learn ── */}
      <section className="st-section">
        <div className="st-container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="st-eyebrow">How it works</span>
            <h2 className="st-h2 mt-4">From “I don’t know how” to <span className="st-mark">done</span> in three steps</h2>
          </Reveal>
          <div className="relative mt-14 grid gap-6 md:grid-cols-3">
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-9 hidden border-t-2 border-dashed border-[#c9c2ff] md:block" aria-hidden />
            {[
              [MousePointerClick, '01', 'Pick a skill', 'Browse by what you need — billing, marketing, sales, planning or career — and choose the kit that fits.'],
              [PenLine, '02', 'Follow the guide', 'Every kit comes with clear, step-by-step instructions in simple English and Hinglish. Edit it to match your business.'],
              [Rocket, '03', 'Apply it today', 'Send your first GST bill, post your first poster, message your first lead. Learn by doing, not by watching.'],
            ].map(([I, n, t, d], i) => {
              const Icon = I as typeof Rocket;
              return (
                <Reveal key={n as string} delay={i * 120}>
                  <div className="st-card relative h-full p-7">
                    <span className="relative z-10 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-3xl bg-[var(--st-ink)] text-[var(--st-accent)] shadow-xl"><Icon size={30} /></span>
                    <span className="absolute right-6 top-5 text-5xl font-extrabold text-[var(--st-tint-2)]" style={{ fontFamily: 'var(--font-display)' }}>{n as string}</span>
                    <p className="mt-5 text-xl font-extrabold" style={{ fontFamily: 'var(--font-display)' }}>{t as string}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--st-muted)]">{d as string}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="st-section alt">
        <div className="st-container">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div><span className="st-eyebrow">Browse by topic</span><h2 className="st-h2 mt-4">What do you want to <span className="st-mark">learn</span> today?</h2></div>
            <Link href="/products" className="text-sm font-extrabold text-[var(--st-primary)]">View all products →</Link>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => {
              const n = productsByCategory(c.slug).length;
              return (
                <Reveal key={c.slug} delay={(i % 3) * 90}>
                  <Link href={`/category/${c.slug}`} className="st-card hoverable group relative flex h-full flex-col gap-4 overflow-hidden p-6"
                    style={{ background: `linear-gradient(145deg, #fff 45%, ${c.accent}16)`, borderTop: `4px solid ${c.accent}` }}>
                    <div className="pointer-events-none absolute -bottom-8 -right-8 h-36 w-36 rounded-full opacity-[.12] transition-transform duration-500 group-hover:scale-150" style={{ background: c.accent }} />
                    <CategoryIcon c={c} solid />
                    <div><p className="text-lg font-extrabold" style={{ fontFamily: 'var(--font-display)' }}>{c.name}</p><p className="mt-1 text-sm text-[var(--st-muted)]">{c.short}</p></div>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="rounded-full px-3 py-1 text-xs font-extrabold" style={{ background: `${c.accent}1a`, color: c.accent }}>{n} {n === 1 ? 'resource' : 'resources'}</span>
                      <span className="flex items-center gap-1 text-sm font-extrabold transition group-hover:translate-x-1" style={{ color: c.accent }}>Explore <ArrowRight size={16} /></span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Bestsellers ── */}
      <section className="st-section">
        <div className="st-container">
          <Reveal className="mb-10 flex items-end justify-between gap-4">
            <div><span className="st-eyebrow">Learner favourites</span><h2 className="st-h2 mt-4">Start with these</h2></div>
            <Link href="/products" className="text-sm font-extrabold text-[var(--st-primary)]">See everything →</Link>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{best.map((p, i) => <Reveal key={p.id} delay={(i % 3) * 90}><ProductCard p={p} /></Reveal>)}</div>
        </div>
      </section>

      {/* ── Featured bundle ── */}
      <section className="st-section !pt-0">
        <div className="st-container">
          <Reveal>
            <div className="st-frame dark grid items-center gap-8 p-7 md:grid-cols-2 md:p-12">
              <div className="relative z-10">
                <span className="st-eyebrow">Best value</span>
                <h2 className="st-h2 mt-4">{featured.title}</h2>
                <p className="st-lead mt-3">{featured.shortDescription} Learn everything, pay once.</p>
                <div className="my-5"><PriceTag p={featured} big /></div>
                <Link href={`/product/${featured.slug}`} className="st-btn accent">See what’s inside <ArrowRight size={18} /></Link>
              </div>
              <div className="relative z-10"><ProductVisual p={featured} className="!bg-white/10 !bg-none" /></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Why Sikho ── */}
      <section className="st-section alt">
        <div className="st-container">
          <Reveal className="mx-auto max-w-2xl text-center"><span className="st-eyebrow">Why SikhoBusiness</span><h2 className="st-h2 mt-4">Built for how Indian businesses <span className="st-mark">actually work</span></h2></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [BookOpenCheck, 'Learn by doing', 'No theory dumps. Every resource is something you use on day one.', '#5b4bff'],
              [Globe2, 'Made for India', 'GST, UPI, WhatsApp, festivals and Hindi-English phrasing built in.', '#16a34a'],
              [PenLine, 'Fully editable', 'Add your logo, rates and brand colours. It’s yours to customise.', '#db2777'],
              [ShieldCheck, 'Safe & instant', 'Secure Razorpay checkout and a private download link in seconds.', '#f59e0b'],
            ].map(([I, t, d, c], i) => {
              const Icon = I as typeof Zap;
              return (
                <Reveal key={t as string} delay={i * 90}>
                  <div className="st-card h-full p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${c}1f`, color: c as string }}><Icon size={24} /></span>
                    <p className="mt-4 text-lg font-extrabold" style={{ fontFamily: 'var(--font-display)' }}>{t as string}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--st-muted)]">{d as string}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Reviews (placeholder) ── */}
      <section className="st-section">
        <div className="st-container">
          <Reveal><h2 className="st-h2">What learners say</h2>
            <p className="mb-8 mt-2 text-sm font-bold text-amber-700">Placeholder content — real reviews will appear here (edit src/store/data/testimonials.ts).</p></Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={i * 100}>
                <figure className="st-card h-full p-6">
                  {t.isPlaceholder && <span className="st-badge mb-3">Sample</span>}
                  <blockquote className="text-[var(--st-muted)]">“{t.text}”</blockquote>
                  <figcaption className="mt-4 text-sm font-extrabold">{t.name} <span className="font-medium text-slate-500">· {t.role}</span></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="st-section alt">
        <div className="st-container max-w-3xl"><Reveal><h2 className="st-h2 mb-6">Questions, answered</h2><FaqList items={HOME_FAQ} /></Reveal></div>
      </section>

      {/* ── Final CTA ── */}
      <section className="st-section">
        <div className="st-container">
          <Reveal>
            <div className="st-frame dark p-9 text-center md:p-16">
              <div className="relative z-10 mx-auto max-w-2xl">
                <h2 className="st-h2 !text-[clamp(1.9rem,4.5vw,3.2rem)]">The best time to learn something new is <span className="st-gradient-text">today</span>.</h2>
                <p className="st-lead mt-3">Resources from ₹{minPrice}. Download instantly and put them to work.</p>
                <Link href="/products" className="st-btn accent mt-7 !px-8 !py-4"><Download size={18} /> Start learning</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
