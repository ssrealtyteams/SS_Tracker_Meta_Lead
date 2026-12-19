import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, Download, ShieldCheck, Zap } from 'lucide-react';
import { PRODUCTS, getProduct, productsByCategory } from '@/store/data/products';
import { getCategory } from '@/store/data/categories';
import { ProductMockup } from '@/store/components/Mockups';
import { PriceTag } from '@/store/components/ProductCard';
import ProductCard from '@/store/components/ProductCard';
import BuyButton from '@/store/components/BuyButton';
import FaqList, { faqJsonLd } from '@/store/components/Faq';
import JsonLd from '@/store/components/JsonLd';
import OfferCountdown from '@/store/components/OfferCountdown';
import { STORE } from '@/store/config';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.filter((p) => p.isActive).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: p.seoTitle, description: p.seoDescription, alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: p.seoTitle, description: p.seoDescription, type: 'website', url: `/product/${p.slug}` } };
}

export default async function ProductPage({ params }: P) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const cat = getCategory(p.category);
  const related = productsByCategory(p.category).filter((x) => x.id !== p.id && !x.isBundle).slice(0, 3);
  const bundle = PRODUCTS.find((b) => b.isBundle && b.id !== p.id && b.includedProductIds.includes(p.id));
  const included = p.includedProductIds.map((id) => PRODUCTS.find((x) => x.id === id)).filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Product', name: p.title, description: p.shortDescription, category: cat?.name,
    brand: { '@type': 'Brand', name: 'SikhoBusiness' }, sku: p.id, url: `${STORE.siteUrl}/product/${p.slug}`,
    offers: { '@type': 'Offer', price: p.price, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: `${STORE.siteUrl}/product/${p.slug}`, ...(p.offerEndsAt ? { priceValidUntil: p.offerEndsAt.slice(0, 10) } : {}) },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={faqJsonLd(p.faqs)} />
      <section className="st-section !pb-8">
        <div className="st-container grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="lg:sticky lg:top-24">
            <ProductMockup type={p.mockupType} title={p.title} accent={cat?.accent} badge={p.badge} className="!aspect-[4/3] !rounded-3xl" />
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-bold text-[var(--st-muted)]">
              <div className="st-card p-2"><Zap className="mx-auto mb-1" size={18} color="#0f766e" />Instant delivery</div>
              <div className="st-card p-2"><ShieldCheck className="mx-auto mb-1" size={18} color="#0f766e" />Secure payment</div>
              <div className="st-card p-2"><Download className="mx-auto mb-1" size={18} color="#0f766e" />Email + WhatsApp</div>
            </div>
          </div>
          <div>
            <Link href={`/category/${p.category}`} className="st-eyebrow">{cat?.name}</Link>
            <h1 className="st-h1 mt-3 !text-[clamp(1.7rem,4vw,2.6rem)]">{p.title}</h1>
            <p className="mt-2 text-lg font-semibold" style={{ color: 'var(--st-primary)' }}>{p.subtitle}</p>
            <p className="st-lead mt-3">{p.shortDescription}</p>
            <div className="mt-5 space-y-3"><PriceTag p={p} big /><OfferCountdown endsAt={p.offerEndsAt} /></div>
            <div className="mt-5 hidden sm:block"><BuyButton productId={p.id} title={p.title} price={p.price} label={`Buy Now — ₹${p.price.toLocaleString('en-IN')}`} className="st-btn accent !px-8 !py-4 text-lg" /></div>
            <p className="mt-3 text-sm text-[var(--st-muted)]">Payment ke turant baad download link screen, email aur WhatsApp par. Format: {p.format}.</p>

            <h2 className="st-h2 mt-10 !text-2xl">Andar kya milega</h2>
            <ul className="mt-4 space-y-2">{p.whatsInside.map((i) => <li key={i} className="flex gap-2"><CheckCircle2 size={20} className="mt-0.5 shrink-0" color="#0f766e" />{i}</li>)}</ul>
            {included.length > 0 && p.isBundle && <p className="mt-3 text-sm font-semibold text-[var(--st-muted)]">Is bundle mein {included.length} products shamil hain — sab ek hi download page par.</p>}

            <h2 className="st-h2 mt-8 !text-2xl">Yeh kiske liye hai</h2>
            <ul className="mt-3 space-y-2">{p.whoIsItFor.map((i) => <li key={i} className="flex gap-2"><CheckCircle2 size={20} className="mt-0.5 shrink-0" color="#f59e0b" />{i}</li>)}</ul>

            <h2 className="st-h2 mt-8 !text-2xl">Fayde</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">{p.benefits.map((b) => <div key={b} className="st-card p-4 text-sm font-semibold">{b}</div>)}</div>
          </div>
        </div>
      </section>

      {bundle && (
        <section className="st-section !py-6"><div className="st-container">
          <div className="st-frame flex flex-col gap-3 p-6 md:flex-row md:items-center md:justify-between"><div className="relative z-10"><p className="font-extrabold">Is product ke saath aur bhi milega</p><p className="text-sm text-[var(--st-muted)]">{bundle.title} mein yeh product shamil hai — poora bundle ₹{bundle.price.toLocaleString('en-IN')}.</p></div>
            <Link href={`/product/${bundle.slug}`} className="st-btn relative z-10">See bundle</Link></div>
        </div></section>
      )}

      <section className="st-section alt"><div className="st-container max-w-3xl">
        <h2 className="st-h2 mb-5">Aksar pooche jaane wale sawal</h2>
        <FaqList items={p.faqs} />
      </div></section>

      {related.length > 0 && (
        <section className="st-section"><div className="st-container">
          <h2 className="st-h2 mb-6">Related products</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
        </div></section>
      )}

      {/* Sticky mobile buy bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[var(--st-border)] bg-white p-3 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] sm:hidden">
        <div><p className="st-price !text-xl">₹{p.price.toLocaleString('en-IN')}</p>{p.mrp > p.price && <p className="st-mrp text-xs">₹{p.mrp.toLocaleString('en-IN')}</p>}</div>
        <BuyButton productId={p.id} title={p.title} price={p.price} label="Buy Now" className="st-btn accent flex-1" />
      </div>
    </>
  );
}
