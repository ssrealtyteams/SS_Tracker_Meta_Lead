import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CATEGORIES, getCategory } from '@/store/data/categories';
import { PRODUCTS, productsByCategory } from '@/store/data/products';
import ProductCard from '@/store/components/ProductCard';
import CategoryIcon from '@/store/components/CategoryIcon';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = getCategory((await params).slug);
  if (!c) return {};
  return { title: `${c.name} Templates & Kits`, description: c.intro, alternates: { canonical: `/category/${c.slug}` } };
}

export default async function CategoryPage({ params }: P) {
  const c = getCategory((await params).slug);
  if (!c) notFound();
  const items = productsByCategory(c.slug);
  const bundle = PRODUCTS.find((p) => p.isBundle && p.id === 'all-in-one-business-bundle');
  return (
    <>
      <section className="st-section">
        <div className="st-container">
          <div className="st-frame p-6 md:p-10">
            <div className="relative z-10 max-w-3xl">
              <CategoryIcon c={c} />
              <h1 className="st-h1 mt-4">{c.name}</h1>
              <p className="st-lead mt-3">{c.intro}</p>
            </div>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          {c.slug !== 'courses-bundles' && bundle && (
            <div className="st-card mt-10 flex flex-col items-start gap-3 p-6 md:flex-row md:items-center md:justify-between">
              <div><p className="font-extrabold">Want everything in one go?</p><p className="text-sm text-[var(--st-muted)]">{bundle.title} — categories 1–5 — every resource from categories 1–5 at a big saving.</p></div>
              <Link href={`/product/${bundle.slug}`} className="st-btn">See the bundle</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
