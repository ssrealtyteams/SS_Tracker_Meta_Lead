import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Download, QrCode, ShieldCheck, Smartphone, Zap } from 'lucide-react';
import { CATEGORIES } from '@/store/data/categories';
import { PRODUCTS, productsByCategory } from '@/store/data/products';
import { TESTIMONIALS } from '@/store/data/testimonials';
import { BundleBoxMockup } from '@/store/components/Mockups';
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
  const best = PRODUCTS.filter((p) => !p.isBundle && p.badge && p.badge !== 'Course').slice(0, 6);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Organization', name: 'SikhoBusiness', url: STORE.siteUrl, logo: `${STORE.siteUrl}/logo.jpg`, email: STORE.supportEmail }} />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />

      <section className="st-section !pb-8">
        <div className="st-container">
          <div className="st-frame grid items-center gap-8 p-6 md:grid-cols-2 md:p-12">
            <div className="relative z-10">
              <span className="st-eyebrow">Instant download · UPI payment</span>
              <h1 className="st-h1 mt-4">Business ka kaam <span style={{ color: 'var(--st-primary)' }}>aasan</span> banao — ready templates se</h1>
              <p className="st-lead mt-4">GST bill, udhaar khata, festival posters, WhatsApp scripts, project report aur courses — sab Hinglish mein, sab editable. Pay karo, 1 minute mein download.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/products" className="st-btn">Browse products <ArrowRight size={18} /></Link>
                <Link href={`/product/${featured.slug}`} className="st-btn outline">All-in-One Bundle</Link>
              </div>
            </div>
            <div className="relative z-10"><BundleBoxMockup title={featured.title} badge="Best Value" className="!bg-white/60" /></div>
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/category/${c.slug}`} className="st-card hoverable flex items-center gap-4 p-5">
                <CategoryIcon c={c} />
                <div><p className="font-extrabold">{c.name}</p><p className="text-sm text-[var(--st-muted)]">{c.short} · {productsByCategory(c.slug).length} products</p></div>
              </Link>
            ))}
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
          <div className="st-frame grid items-center gap-6 p-6 md:grid-cols-2 md:p-10">
            <div className="relative z-10">
              <span className="st-eyebrow">Featured bundle</span>
              <h2 className="st-h2 mt-3">{featured.title}</h2>
              <p className="st-lead mt-2">{featured.shortDescription}</p>
              <div className="my-4"><PriceTag p={featured} big /></div>
              <Link href={`/product/${featured.slug}`} className="st-btn accent">See what&apos;s inside <ArrowRight size={18} /></Link>
            </div>
            <div className="relative z-10"><BundleBoxMockup title={featured.title} className="!bg-white/60" /></div>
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
        <div className="st-container"><div className="st-frame p-8 text-center md:p-12">
          <div className="relative z-10"><h2 className="st-h2">Aaj hi apna business organised karein</h2><p className="st-lead mt-2">₹99 se shuru. Turant download.</p>
            <Link href="/products" className="st-btn accent mt-5">Products dekhein <ArrowRight size={18} /></Link></div>
        </div></div>
      </section>
    </>
  );
}
