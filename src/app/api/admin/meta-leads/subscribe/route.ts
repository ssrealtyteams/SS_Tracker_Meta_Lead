import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { subscribePage } from '@/lib/metaLeads';

export const dynamic = 'force-dynamic';

export async function POST() {
  if (!(await getServerSession(authOptions))?.user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json(await subscribePage());
}
