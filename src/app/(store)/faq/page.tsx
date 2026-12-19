import type { Metadata } from 'next';
import FaqList, { faqJsonLd } from '@/store/components/Faq';
import JsonLd from '@/store/components/JsonLd';

export const metadata: Metadata = { title: 'FAQ — Payment, Download, Refund', description: 'SikhoBusiness ke products, payment, instant download, refund aur support ke baare mein aksar pooche jaane wale sawal.', alternates: { canonical: '/faq' } };

const ITEMS = [
  { q: 'Payment kaise karein?', a: 'Product page par Buy Now dabayein, naam/email/WhatsApp daalein aur Razorpay se UPI, card ya netbanking se pay karein.' },
  { q: 'Product kab milega?', a: 'Payment verify hote hi turant. Download button screen par aata hai aur link email + WhatsApp par bhi jata hai.' },
  { q: 'Download link kaam nahi kar raha?', a: 'Link 7 din valid rehta hai aur har file 5 baar download ho sakti hai. “Resend my download link” par jaakar naya link mangwa lein, ya WhatsApp par help lein.' },
  { q: 'Kya main files edit kar sakta hoon?', a: 'Haan, templates editable hain. Apne business ke liye use kar sakte ho; dobara bechna ya share karna allowed nahi hai (Terms dekhein).' },
  { q: 'Refund milega?', a: 'Digital product ke download ke baad refund nahi hota. File corrupt ho ya delivery na ho to hum fix/refund karte hain — Refund Policy dekhein.' },
  { q: 'Invoice milega?', a: 'Haan, order confirmation email mein invoice details hoti hain. GST invoice chahiye to support se sampark karein.' },
];

export default function FaqPage() {
  return (
    <section className="st-section"><div className="st-container max-w-3xl">
      <JsonLd data={faqJsonLd(ITEMS)} />
      <h1 className="st-h1 mb-6">Frequently Asked Questions</h1>
      <FaqList items={ITEMS} />
    </div></section>
  );
}
