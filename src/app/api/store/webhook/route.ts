import { NextResponse } from 'next/server';
import { verifyWebhookSignature } from '@/store/lib/razorpay';
import { fulfilOrder } from '@/store/lib/orders';
import { prismaRepo } from '@/store/lib/prismaRepo';
import { liveNotifier } from '@/store/lib/notifier';

export const runtime = 'nodejs';

// Source of truth for payments: works even if the customer closes the tab before the callback runs.
export async function POST(req: Request) {
  const raw = await req.text();
  if (!verifyWebhookSignature(raw, req.headers.get('x-razorpay-signature'), process.env.RAZORPAY_WEBHOOK_SECRET || '')) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }
  const evt = JSON.parse(raw);
  if (evt.event !== 'payment.captured' && evt.event !== 'order.paid') return NextResponse.json({ ok: true, ignored: evt.event });
  const pay = evt.payload?.payment?.entity;
  const orderId: string | undefined = pay?.order_id ?? evt.payload?.order?.entity?.id;
  if (!orderId || !pay?.id) return NextResponse.json({ ok: true, ignored: 'no payment' });

  const order = await prismaRepo.findByRazorpayOrderId(orderId);
  if (!order) return NextResponse.json({ ok: true, ignored: 'unknown order' });
  if (pay.amount !== order.amount) { console.error('[store] webhook amount mismatch', orderId); return NextResponse.json({ ok: true, ignored: 'amount mismatch' }); }

  await fulfilOrder(prismaRepo, liveNotifier, orderId, pay.id); // throws → 500 → Razorpay retries
  return NextResponse.json({ ok: true });
}
