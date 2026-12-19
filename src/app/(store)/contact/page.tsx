import type { Metadata } from 'next';
import { Mail, MessageCircle } from 'lucide-react';
import { STORE, whatsappLink } from '@/store/config';

export const metadata: Metadata = { title: 'Contact & Support', description: 'SikhoBusiness support — WhatsApp ya email par help lein. Download link ya payment se jude sawal.', alternates: { canonical: '/contact' } };

export default function ContactPage() {
  return (
    <section className="st-section"><div className="st-container max-w-2xl">
      <h1 className="st-h1 mb-3">Contact &amp; Support</h1>
      <p className="st-lead mb-8">Payment, download ya product ke baare mein koi sawal ho to humse sampark karein. Order ID saath mein bhejein.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <a className="st-card hoverable flex items-center gap-3 p-5" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle color="#16a34a" /><div><p className="font-extrabold">WhatsApp</p><p className="text-sm text-[var(--st-muted)]">Sabse tez jawab</p></div></a>
        <a className="st-card hoverable flex items-center gap-3 p-5" href={`mailto:${STORE.supportEmail}`}><Mail color="#0f766e" /><div><p className="font-extrabold">Email</p><p className="text-sm text-[var(--st-muted)]">{STORE.supportEmail}</p></div></a>
      </div>
    </div></section>
  );
}
