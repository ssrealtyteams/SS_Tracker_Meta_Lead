import type { MetadataRoute } from 'next';

// The public home page, privacy policy, terms and data-deletion pages may be crawled; internal pages may not.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/attendance', '/login', '/site-report', '/api/'] }],
  };
}
