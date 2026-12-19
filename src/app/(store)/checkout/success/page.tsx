import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Download } from 'lucide-react';
import { prismaRepo } from '@/store/lib/prismaRepo';
import { accessFor } from '@/store/lib/orders';
import { getProduct } from '@/store/data/products';
import PendingPoller from './PendingPoller';
import PurchaseEvent from './PurchaseEvent';

export const metadata: Metadata = { title: 'Thank you — order confirmed', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Success({ searchParams }: { searchParams: Promise<{ order?: string; token?: string }> }) {
  const { order: orderRef, token } = await searchParams;
  const order = token ? await prismaRepo.findByToken(token) : null;
  const ok = order && order.razorpayOrderId === orderRef && order.status === 'paid';
  const product = order ? getProduct(order.productId) : undefined;
  const { files } = ok ? accessFor(order) : { files: [] as string[] };

  return (
    <section className="st-section"><div className="st-container max-w-2xl space-y-5">
      {ok ? (
        <>
          <PurchaseEvent orderId={order.razorpayOrderId} value={order.amount / 100} />
          <div className="st-card p-6 text-center">
            <CheckCircle2 size={44} className="mx-auto" color="#16a34a" />
            <h1 className="st-h1 mt-3 !text-3xl">Payment successful!</h1>
            <p className="st-lead mt-2">Shukriya, {order.name}. Aapka product ready hai.</p>
          </div>
          <div className="st-card space-y-1 p-5 text-sm">
            <p className="font-extrabold">Order summary</p>
            <p>Order ID: <span className="font-mono">{order.razorpayOrderId}</span></p>
            <p>Product: {order.productTitle}</p>
            <p>Amount paid: ₹{(order.amount / 100).toLocaleString('en-IN')}</p>
          </div>
          <Link href={`/download/${order.downloadToken}`} className="st-btn accent w-full !py-4 text-lg"><Download size={20} /> Download now</Link>
          <p className="text-center text-sm text-[var(--st-muted)]">Link aapke email ({order.email}) aur WhatsApp par bhi bheja gaya hai. {files.length > 1 && `${files.length} files milengi.`}</p>
          {product?.isService && <p className="rounded-xl bg-teal-50 p-3 text-sm font-semibold">Setup call ka slot hum WhatsApp par confirm karenge.</p>}
          <div className="st-frame p-5"><p className="relative z-10 font-extrabold">Aur products dekhein</p><Link className="st-btn sm relative z-10 mt-3" href="/products">Browse more</Link></div>
        </>
      ) : orderRef ? (
        <><h1 className="st-h1 !text-3xl">Thank you!</h1><PendingPoller order={orderRef} />
          <Link href="/download/resend" className="st-btn outline">Resend my download link</Link></>
      ) : (
        <><h1 className="st-h1 !text-3xl">Order nahi mila</h1><Link href="/products" className="st-btn">Products dekhein</Link></>
      )}
    </div></section>
  );
}
