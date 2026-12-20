import type { Metadata } from 'next';
import Link from 'next/link';
import { Download } from 'lucide-react';
import { prismaRepo } from '@/store/lib/prismaRepo';
import { accessFor } from '@/store/lib/orders';

export const metadata: Metadata = { title: 'Your downloads', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const MSG = { unpaid: 'Your payment has not been confirmed yet.', expired: 'This link has expired.', limit: 'The download limit has been reached.' } as const;

export default async function DownloadPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const order = await prismaRepo.findByToken(token);
  if (!order) return <section className="st-section"><div className="st-container max-w-xl"><h1 className="st-h1 !text-3xl">This link isn’t valid</h1><p className="st-lead mt-2">Check the link or request a new one.</p><Link className="st-btn mt-4" href="/download/resend">Resend my link</Link></div></section>;
  const { files, result } = accessFor(order);
  return (
    <section className="st-section"><div className="st-container max-w-xl space-y-4">
      <h1 className="st-h1 !text-3xl">{order.productTitle}</h1>
      {result.ok ? (
        <>
          <p className="st-lead">Download your files below. This link is valid until {order.tokenExpiresAt?.toLocaleDateString('en-IN')}.</p>
          {files.length === 0 && <p className="st-card p-4">This order has no files — we will contact you on WhatsApp.</p>}
          <ul className="space-y-3">
            {files.map((k) => (
              <li key={k}><a className="st-card hoverable flex items-center justify-between gap-3 p-4 font-bold" href={`/api/store/download?token=${encodeURIComponent(token)}&key=${encodeURIComponent(k)}`}>
                <span className="truncate">{k.split('/').pop()}</span><Download size={20} color="#5b4bff" /></a></li>
            ))}
          </ul>
        </>
      ) : (
        <><p className="st-card p-4 font-semibold">{MSG[result.reason]}</p><Link className="st-btn" href="/download/resend">Resend my link</Link></>
      )}
    </div></section>
  );
}
