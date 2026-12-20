import type { Metadata } from 'next';
import ProductsBrowser from '@/store/components/ProductsBrowser';
import { PRODUCTS } from '@/store/data/products';
import { CATEGORIES } from '@/store/data/categories';

export const metadata: Metadata = {
  title: 'All Products — Templates, Kits & Courses',
  description: 'GST bill Excel, udhaar khata, festival posters, WhatsApp scripts, resume templates, project reports and more. Instant download, pay by UPI.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  const products = PRODUCTS.filter((p) => p.isActive);
  return (
    <section className="st-section">
      <div className="st-container">
        <h1 className="st-h1 mb-2">All products</h1>
        <p className="st-lead mb-8">{products.length} ready-to-use resources. Pay once, download instantly.</p>
        <ProductsBrowser products={products} categories={CATEGORIES} />
      </div>
    </section>
  );
}
