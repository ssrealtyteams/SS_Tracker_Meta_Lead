import type { MetadataRoute } from 'next';

// The store, home page and legal pages may be crawled; internal and paid-delivery pages may not.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/attendance', '/login', '/site-report', '/api/', '/download/', '/checkout/'] }],
    sitemap: `${(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sikhobusiness.com').replace(/\/$/, '')}/sitemap.xml`,
  };
}
