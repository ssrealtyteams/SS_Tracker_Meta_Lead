import { NextResponse } from 'next/server';
import { buildOrderRequest, InvalidOrderError, PriceTamperError } from '@/store/lib/pricing';
import { createRazorpayOrder } from '@/store/lib/razorpay';
import { prismaRepo } from '@/store/lib/prismaRepo';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Bad request' }, { status: 400 }); }
  try {
    const { product, amountPaise, name, email, phone } = buildOrderRequest(body as never);
    const rz = await createRazorpayOrder(amountPaise, `sb_${Date.now()}`, { productId: product.id });
    await prismaRepo.create({ razorpayOrderId: rz.id, productId: product.id, productTitle: product.title, name, email, phone, amount: amountPaise });
    return NextResponse.json({ orderId: rz.id, amount: rz.amount, currency: rz.currency, keyId: process.env.RAZORPAY_KEY_ID });
  } catch (e) {
    if (e instanceof PriceTamperError) return NextResponse.json({ error: 'Price mismatch.' }, { status: 400 });
    if (e instanceof InvalidOrderError) return NextResponse.json({ error: e.message }, { status: 400 });
    console.error('[store] order create failed', e);
    return NextResponse.json({ error: 'Could not create the order. Please try again shortly.' }, { status: 500 });
  }
}
