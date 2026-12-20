import type { Metadata } from 'next';
import { Mail, MessageCircle } from 'lucide-react';
import { STORE, whatsappLink } from '@/store/config';

export const metadata: Metadata = { title: 'Contact & Support', description: 'Get help from SikhoBusiness on WhatsApp or email — download links, payments and product questions.', alternates: { canonical: '/contact' } };

export default function ContactPage() {
  return (
    <section className="st-section"><div className="st-container max-w-2xl">
      <h1 className="st-h1 mb-3">Contact &amp; support</h1>
      <p className="st-lead mb-8">Questions about a payment, a download or a product? Reach out and include your order ID.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <a className="st-card hoverable flex items-center gap-3 p-5" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle color="#16a34a" /><div><p className="font-extrabold">WhatsApp</p><p className="text-sm text-[var(--st-muted)]">Fastest reply</p></div></a>
        <a className="st-card hoverable flex items-center gap-3 p-5" href={`mailto:${STORE.supportEmail}`}><Mail color="#5b4bff" /><div><p className="font-extrabold">Email</p><p className="text-sm text-[var(--st-muted)]">{STORE.supportEmail}</p></div></a>
      </div>
    </div></section>
  );
}
