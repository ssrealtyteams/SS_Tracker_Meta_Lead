import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    '192.168.1.64',
    '192.168.1.64:3000',
    '192.168.1.8',
    '192.168.1.8:3000',
    '192.168.1.*',
    '192.168.*.*',
    'localhost:3000',
    '127.0.0.1:3000',
    '*.local',
    '*.trycloudflare.com',
    '*.loca.lt',
  ],
  // Internal pages must never appear in search results
  async headers() {
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet' }];
    return ['/admin/:path*', '/attendance/:path*', '/login', '/site-report/:path*'].map((source) => ({ source, headers: noindex }));
  },
  experimental: {
    agentUpgrade: 'security',
    serverActions: {
      bodySizeLimit: '10mb',
      allowedOrigins: ['*'],
    },
  },
};

export default nextConfig;
