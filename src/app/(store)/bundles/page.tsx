import type { Metadata } from 'next';
import ProductCard from '@/store/components/ProductCard';
import { bundlesList } from '@/store/data/products';

export const metadata: Metadata = {
  title: 'Bundles & Combos — Save More',
  description: 'All-in-One Business Bundle, Career Success Bundle, Starter Combo and done-with-you WhatsApp setup. Ek saath kharido, zyada bachao.',
  alternates: { canonical: '/bundles' },
};

export default function BundlesPage() {
  return (
    <section className="st-section">
      <div className="st-container">
        <h1 className="st-h1 mb-2">Bundles &amp; Combos</h1>
        <p className="st-lead mb-8">Ek saath kharidne par bada saving. Saari files ek hi download page par milti hain.</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{bundlesList().map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </div>
    </section>
  );
}
