import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

const STATUSES = ['NEW', 'CONTACTED', 'QUALIFIED', 'JUNK'];

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  return !!session?.user;
}

// GET: list leads (optionally only those newer than ?since=ISO) + counters
export async function GET(req: NextRequest) {
  if (!(await requireAdmin())) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

  const since = req.nextUrl.searchParams.get('since');
  const where = since ? { createdAt: { gt: new Date(since) } } : {};
  try {
    const [leads, total, newCount] = await Promise.all([
      prisma.metaLead.findMany({ where, orderBy: { createdAt: 'desc' }, take: 10000 }),
      prisma.metaLead.count(),
      prisma.metaLead.count({ where: { status: 'NEW' } }),
    ]);
    return NextResponse.json({ success: true, leads, total, newCount, serverTime: new Date().toISOString() });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: err instanceof Error ? err.message : 'Database error' },
      { status: 500 }
    );
  }
}

// PATCH: update status / notes of a lead
export async function PATCH(req: NextRequest) {
  if (!(await requireAdmin())) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

  const { id, status, notes } = (await req.json()) as { id?: string; status?: string; notes?: string };
  if (!id) return NextResponse.json({ success: false, message: 'id required' }, { status: 400 });
  if (status !== undefined && !STATUSES.includes(status)) {
    return NextResponse.json({ success: false, message: 'Invalid status' }, { status: 400 });
  }
  const lead = await prisma.metaLead.update({
    where: { id },
    data: { ...(status !== undefined ? { status } : {}), ...(notes !== undefined ? { notes } : {}) },
  });
  return NextResponse.json({ success: true, lead });
}

// POST: create a TEST lead so the live feed can be verified without Meta
export async function POST() {
  if (!(await requireAdmin())) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

  const n = Math.floor(1000 + Math.random() * 9000);
  const lead = await prisma.metaLead.create({
    data: {
      leadgenId: `test_${Date.now()}`,
      name: `Test Lead ${n}`,
      phone: `98${Math.floor(10000000 + Math.random() * 89999999)}`,
      email: `test${n}@example.com`,
      city: 'Test City',
      campaignName: 'Test Campaign',
      isTest: true,
    },
  });
  return NextResponse.json({ success: true, lead });
}
