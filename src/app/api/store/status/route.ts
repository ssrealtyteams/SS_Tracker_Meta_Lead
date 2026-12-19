import { NextResponse } from 'next/server';
import { prismaRepo } from '@/store/lib/prismaRepo';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Tells the success page whether the webhook has confirmed the payment yet (never returns the token).
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get('order') || '';
  const o = id ? await prismaRepo.findByRazorpayOrderId(id) : null;
  return NextResponse.json({ paid: o?.status === 'paid' });
}
