import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

// Crawlers, scrapers and scripted HTTP clients (real phone/desktop browsers never send these)
const BOT_UA = /bot|crawl|spider|slurp|scrap|headless|phantom|python|curl|wget|httpclient|okhttp|axios|node-fetch|go-http|java\/|libwww|preview|facebookexternalhit|bingpreview/i;

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Private pages: refuse bots outright
  if (BOT_UA.test(request.headers.get('user-agent') ?? '')) {
    return new NextResponse('Forbidden', { status: 403, headers: { 'X-Robots-Tag': 'noindex, nofollow' } });
  }

  // Check for auth token
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // Protect /admin routes — redirect to login if not authenticated
  if (pathname.startsWith('/admin')) {
    if (!token) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Redirect authenticated users away from /login
  if (pathname === '/login' && token) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/login', '/attendance/:path*', '/site-report/:path*'],
};
