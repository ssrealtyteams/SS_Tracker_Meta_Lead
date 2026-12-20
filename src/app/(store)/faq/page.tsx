import type { Metadata } from 'next';
import FaqList, { faqJsonLd } from '@/store/components/Faq';
import JsonLd from '@/store/components/JsonLd';

export const metadata: Metadata = { title: 'FAQ — Payment, Download & Refunds', description: 'Answers about SikhoBusiness products, payment, instant download, refunds and support.', alternates: { canonical: '/faq' } };

const ITEMS = [
  { q: 'How do I pay?', a: 'Click Buy now on any product, enter your name, email and WhatsApp number, then pay with UPI, card or netbanking through Razorpay.' },
  { q: 'When will I receive my product?', a: 'Instantly. As soon as payment is verified, the download page opens and the link is also sent to your email and WhatsApp.' },
  { q: 'My download link is not working.', a: 'Links are valid for 7 days and each file can be downloaded 5 times. Use “Resend my download link” to get a fresh one, or message us on WhatsApp.' },
  { q: 'Can I edit the files?', a: 'Yes, templates are editable. You may use them for your own business; reselling or sharing the files is not allowed (see Terms).' },
  { q: 'Can I get a refund?', a: 'Digital products are not refundable after download. If a file is corrupt or delivery fails, we will fix it or refund you — see the Refund Policy.' },
  { q: 'Will I get an invoice?', a: 'Yes, your order confirmation email includes an invoice summary. Contact support if you need a GST invoice.' },
];

export default function FaqPage() {
  return (
    <section className="st-section"><div className="st-container max-w-3xl">
      <JsonLd data={faqJsonLd(ITEMS)} />
      <h1 className="st-h1 mb-6">Frequently asked questions</h1>
      <FaqList items={ITEMS} />
    </div></section>
  );
}
