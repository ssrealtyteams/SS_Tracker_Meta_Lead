import { NextResponse } from 'next/server';
import { verifyPaymentSignature } from '@/store/lib/razorpay';
import { fulfilOrder } from '@/store/lib/orders';
import { prismaRepo } from '@/store/lib/prismaRepo';
import { liveNotifier } from '@/store/lib/notifier';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: sig } = b as Record<string, string>;
  if (!verifyPaymentSignature(orderId, paymentId, sig, process.env.RAZORPAY_KEY_SECRET || '')) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }
  const r = await fulfilOrder(prismaRepo, liveNotifier, orderId, paymentId);
  if (!r.found || !r.order?.downloadToken) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  return NextResponse.json({ ok: true, token: r.order.downloadToken });
}
