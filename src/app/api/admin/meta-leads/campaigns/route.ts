import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { fetchCampaigns } from '@/lib/metaLeads';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// GET: live campaign list from Meta (status, spend, leads). Admin only.
export async function GET() {
  if (!(await getServerSession(authOptions))?.user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json(await fetchCampaigns());
}
