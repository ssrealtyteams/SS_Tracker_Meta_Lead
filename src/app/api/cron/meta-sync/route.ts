import { NextRequest, NextResponse } from 'next/server';
import { syncMetaLeads } from '@/lib/metaLeads';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// Called daily by Vercel Cron (and can be called by any external cron) with: Authorization: Bearer <CRON_SECRET>
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
    return new NextResponse('Unauthorized', { status: 401 });
  }
  return NextResponse.json(await syncMetaLeads());
}
