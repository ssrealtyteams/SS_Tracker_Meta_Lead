import type { Metadata } from 'next';
import Link from 'next/link';
import { Download } from 'lucide-react';
import { prismaRepo } from '@/store/lib/prismaRepo';
import { accessFor } from '@/store/lib/orders';

export const metadata: Metadata = { title: 'Your downloads', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const MSG = { unpaid: 'Payment abhi confirm nahi hua.', expired: 'Yeh link expire ho gaya hai.', limit: 'Download limit poori ho gayi hai.' } as const;

export default async function DownloadPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const order = await prismaRepo.findByToken(token);
  if (!order) return <section className="st-section"><div className="st-container max-w-xl"><h1 className="st-h1 !text-3xl">Link sahi nahi hai</h1><p className="st-lead mt-2">Link check karein ya naya link mangwayein.</p><Link className="st-btn mt-4" href="/download/resend">Resend my link</Link></div></section>;
  const { files, result } = accessFor(order);
  return (
    <section className="st-section"><div className="st-container max-w-xl space-y-4">
      <h1 className="st-h1 !text-3xl">{order.productTitle}</h1>
      {result.ok ? (
        <>
          <p className="st-lead">Neeche se apni files download karein. Link {order.tokenExpiresAt?.toLocaleDateString('en-IN')} tak valid hai.</p>
          {files.length === 0 && <p className="st-card p-4">Is order mein koi file nahi — hum WhatsApp par aapse sampark karenge.</p>}
          <ul className="space-y-3">
            {files.map((k) => (
              <li key={k}><a className="st-card hoverable flex items-center justify-between gap-3 p-4 font-bold" href={`/api/store/download?token=${encodeURIComponent(token)}&key=${encodeURIComponent(k)}`}>
                <span className="truncate">{k.split('/').pop()}</span><Download size={20} color="#0f766e" /></a></li>
            ))}
          </ul>
        </>
      ) : (
        <><p className="st-card p-4 font-semibold">{MSG[result.reason]}</p><Link className="st-btn" href="/download/resend">Resend my link</Link></>
      )}
    </div></section>
  );
}
