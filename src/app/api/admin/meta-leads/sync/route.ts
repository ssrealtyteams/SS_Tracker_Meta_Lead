import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { syncMetaLeads } from '@/lib/metaLeads';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function POST() {
  if (!(await getServerSession(authOptions))?.user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json(await syncMetaLeads());
}
