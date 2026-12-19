import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Download, QrCode, ShieldCheck, Smartphone, Zap } from 'lucide-react';
import { CATEGORIES } from '@/store/data/categories';
import { PRODUCTS, productsByCategory } from '@/store/data/products';
import { TESTIMONIALS } from '@/store/data/testimonials';
import { ProductVisual, HeroVisual } from '@/store/components/Covers';
import ProductCard, { PriceTag } from '@/store/components/ProductCard';
import CategoryIcon from '@/store/components/CategoryIcon';
import FaqList, { faqJsonLd } from '@/store/components/Faq';
import JsonLd from '@/store/components/JsonLd';
import { STORE } from '@/store/config';

export const metadata: Metadata = {
  title: 'SikhoBusiness — GST Billing Excel, WhatsApp Scripts, Canva Posters & Courses',
  description: 'Chhote business ke liye ready templates: GST bill format Excel, udhaar khata, festival posters, WhatsApp business messages, project report, resume. UPI se pay, instant download.',
  alternates: { canonical: '/' },
};

const HOME_FAQ = [
  { q: 'Product kaise milta hai?', a: 'Razorpay se UPI/card/netbanking se pay karte hi download link screen par aata hai, aur email + WhatsApp par bhi bheja jata hai.' },
  { q: 'Kya templates edit ho sakte hain?', a: 'Haan. Excel/Sheets/Word/Canva templates poori tarah editable hain — apna naam, logo aur rate daalo.' },
  { q: 'Agar link kho jaye?', a: 'Footer mein “Resend my download link” se email ya phone aur order ID daalkar dobara mangwa sakte ho.' },
  { q: 'Refund policy kya hai?', a: 'Digital product hone ki wajah se download ke baad refund nahi, par file kharab ho ya na mile to hum theek karte hain ya refund dete hain.' },
];

export default function HomePage() {
  const featured = PRODUCTS.find((p) => p.id === 'all-in-one-business-bundle')!;
  const heroItems = ['staff-salary-attendance-sheet', 'festival-post-canva-pack', 'whatsapp-business-message-scripts-500', 'business-plan-template-word-excel', 'hindi-ai-prompts-for-business-300'].map((id) => PRODUCTS.find((p) => p.id === id)!);
  const best = PRODUCTS.filter((p) => !p.isBundle && p.badge && p.badge !== 'Course').slice(0, 6);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Organization', name: 'SikhoBusiness', url: STORE.siteUrl, logo: `${STORE.siteUrl}/logo.jpg`, email: STORE.supportEmail }} />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />

      <section className="st-section !pb-8">
        <div className="st-container">
          <div className="st-frame dark grid items-center gap-8 p-6 md:grid-cols-2 md:p-12">
            <div className="relative z-10">
              <span className="st-eyebrow">Instant download · UPI payment</span>
              <h1 className="st-h1 mt-4">Business ka kaam <span style={{ color: '#fcd34d' }}>aasan</span> banao — ready templates se</h1>
              <p className="st-lead mt-4">GST bill, udhaar khata, festival posters, WhatsApp scripts, project report aur courses — sab Hinglish mein, sab editable. Pay karo, 1 minute mein download.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/products" className="st-btn accent">Browse products <ArrowRight size={18} /></Link>
                <Link href={`/product/${featured.slug}`} className="st-btn outline">All-in-One Bundle</Link>
              </div>
              <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-5 text-center sm:text-left">
                {[[String(PRODUCTS.length), 'Products & bundles'], ['₹99', 'Starting price'], ['1 min', 'To download']].map(([v, l]) => (
                  <div key={l}><dt className="text-2xl font-extrabold text-amber-300 sm:text-3xl">{v}</dt><dd className="text-xs font-semibold text-teal-100 sm:text-sm">{l}</dd></div>
                ))}
              </dl>
            </div>
            <div className="relative z-10"><HeroVisual items={heroItems} chips={[
              { icon: <Zap size={16} color="#f59e0b" />, text: 'Instant download', pos: 'left-0 top-[12%]' },
              { icon: <QrCode size={16} color="#0f766e" />, text: 'UPI se pay', pos: 'right-0 top-[30%]' },
              { icon: <Download size={16} color="#7c3aed" />, text: '₹99 se shuru', pos: 'bottom-[8%] left-[6%]' },
            ]} /></div>
          </div>
        </div>
      </section>

      <section className="st-section !py-6">
        <div className="st-container grid grid-cols-2 gap-3 md:grid-cols-4">
          {[[QrCode, 'UPI / Cards / Netbanking'], [Zap, 'Instant delivery'], [ShieldCheck, 'Secure Razorpay payment'], [Smartphone, 'Email + WhatsApp link']].map(([I, t]) => {
            const Icon = I as typeof Zap;
            return <div key={t as string} className="st-card flex items-center gap-3 p-4 text-sm font-bold"><Icon size={22} color="#0f766e" />{t as string}</div>;
          })}
        </div>
      </section>

      <section className="st-section">
        <div className="st-container">
          <h2 className="st-h2 mb-2">Categories</h2><p className="st-lead mb-8">Apne kaam ke hisaab se chuniye.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c) => {
              const n = productsByCategory(c.slug).length;
              return (
                <Link key={c.slug} href={`/category/${c.slug}`} className="st-card hoverable group relative flex flex-col gap-4 overflow-hidden p-6"
                  style={{ background: `linear-gradient(145deg, #fff 40%, ${c.accent}14)`, borderTop: `4px solid ${c.accent}` }}>
                  <div className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rounded-full opacity-[.12]" style={{ background: c.accent }} />
                  <CategoryIcon c={c} solid />
                  <div>
                    <p className="text-lg font-extrabold">{c.name}</p>
                    <p className="mt-1 text-sm text-[var(--st-muted)]">{c.short}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: `${c.accent}1a`, color: c.accent }}>{n} products</span>
                    <span className="flex items-center gap-1 text-sm font-bold transition group-hover:translate-x-1" style={{ color: c.accent }}>Explore <ArrowRight size={16} /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="st-section alt">
        <div className="st-container">
          <div className="mb-8 flex items-end justify-between gap-4"><h2 className="st-h2">Bestsellers &amp; new</h2><Link href="/products" className="text-sm font-bold" style={{ color: 'var(--st-primary)' }}>Sab dekhein →</Link></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{best.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      <section className="st-section">
        <div className="st-container">
          <h2 className="st-h2 mb-8 text-center">Kaise kaam karta hai</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[[QrCode, '1. Product chuniye & pay karein', 'UPI, card ya netbanking — secure Razorpay checkout.'], [Zap, '2. Turant confirmation', 'Payment verify hote hi order confirm ho jata hai.'], [Download, '3. Instant download', 'Link screen par, email par aur WhatsApp par — teeno jagah.']].map(([I, t, d]) => {
              const Icon = I as typeof Zap;
              return <div key={t as string} className="st-card p-6"><Icon size={26} color="#0f766e" /><p className="mt-3 font-extrabold">{t as string}</p><p className="mt-1 text-sm text-[var(--st-muted)]">{d as string}</p></div>;
            })}
          </div>
        </div>
      </section>

      <section className="st-section !pt-0">
        <div className="st-container">
          <div className="st-frame dark grid items-center gap-6 p-6 md:grid-cols-2 md:p-10">
            <div className="relative z-10">
              <span className="st-eyebrow">Featured bundle</span>
              <h2 className="st-h2 mt-3">{featured.title}</h2>
              <p className="st-lead mt-2">{featured.shortDescription}</p>
              <div className="my-4"><PriceTag p={featured} big /></div>
              <Link href={`/product/${featured.slug}`} className="st-btn accent">See what&apos;s inside <ArrowRight size={18} /></Link>
            </div>
            <div className="relative z-10"><ProductVisual p={featured} className="!bg-white/10 !bg-none" /></div>
          </div>
        </div>
      </section>

      <section className="st-section alt">
        <div className="st-container">
          <h2 className="st-h2 mb-2">Customers kya kehte hain</h2>
          <p className="mb-6 text-sm font-semibold text-amber-700">Placeholder content — asli reviews yahan lagenge (src/store/data/testimonials.ts).</p>
          <div className="grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <figure key={i} className="st-card p-5">
                {t.isPlaceholder && <span className="st-badge mb-2">Sample</span>}
                <blockquote className="text-sm text-[var(--st-muted)]">“{t.text}”</blockquote>
                <figcaption className="mt-3 text-sm font-bold">{t.name} <span className="font-normal text-slate-500">· {t.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="st-section">
        <div className="st-container max-w-3xl"><h2 className="st-h2 mb-5">FAQ</h2><FaqList items={HOME_FAQ} /></div>
      </section>

      <section className="st-section !pt-0">
        <div className="st-container"><div className="st-frame dark p-8 text-center md:p-12">
          <div className="relative z-10"><h2 className="st-h2">Aaj hi apna business organised karein</h2><p className="st-lead mt-2">₹99 se shuru. Turant download.</p>
            <Link href="/products" className="st-btn accent mt-5">Products dekhein <ArrowRight size={18} /></Link></div>
        </div></div>
      </section>
    </>
  );
}
