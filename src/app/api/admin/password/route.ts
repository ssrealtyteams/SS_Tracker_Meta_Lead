import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { compare, hash } from 'bcryptjs';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

const fail = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: NextRequest) {
  const email = (await getServerSession(authOptions))?.user?.email;
  if (!email) return fail('Unauthorized', 401);

  const body = await req.json().catch(() => null);
  const current = typeof body?.current === 'string' ? body.current : '';
  const next = typeof body?.next === 'string' ? body.next : '';
  if (next.length < 10) return fail('Naya password kam se kam 10 characters ka hona chahiye.');
  if (next === current) return fail('Naya password purane se alag hona chahiye.');

  const user = await prisma.adminUser.findUnique({ where: { email } });
  if (!user || !(await compare(current, user.password))) return fail('Current password galat hai.');

  await prisma.adminUser.update({ where: { email }, data: { password: await hash(next, 12) } });
  return NextResponse.json({ ok: true });
}
