import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/store/data/products';
import { CATEGORIES } from '@/store/data/categories';
import { STORE } from '@/store/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, priority: number) => ({ url: `${STORE.siteUrl}${p}`, lastModified: new Date(), priority });
  return [
    u('/', 1), u('/products', 0.9), u('/bundles', 0.8),
    ...CATEGORIES.map((c) => u(`/category/${c.slug}`, 0.8)),
    ...PRODUCTS.filter((p) => p.isActive).map((p) => u(`/product/${p.slug}`, 0.7)),
    u('/about', 0.4), u('/contact', 0.4), u('/faq', 0.5),
    u('/privacy-policy', 0.2), u('/terms', 0.2), u('/refund-policy', 0.2), u('/delivery-policy', 0.2),
  ];
}
