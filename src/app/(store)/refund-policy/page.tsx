import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Refund Policy', description: 'SikhoBusiness refund aur cancellation policy for digital products.', alternates: { canonical: '/refund-policy' } };

export default function RefundPolicy() {
  return (
    <section className="st-section"><div className="st-container max-w-3xl st-prose">
      <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm font-semibold text-amber-800">Draft — publish karne se pehle legal review zaroori hai.</p>
      <h1 className="st-h1 mb-6">Refund Policy</h1>
      <p>Hamare products digital hain jo payment ke turant baad deliver ho jaate hain. Isliye download link milne ke baad aam taur par refund ya cancellation nahi hota.</p>
      <h2>Refund kab milega</h2>
      <ul><li>Payment kat gaya par 24 ghante mein product/link nahi mila</li><li>File corrupt hai ya khul nahi rahi aur hum use theek nahi kar paaye</li><li>Galti se ek hi product do baar kharida gaya (download se pehle)</li></ul>
      <h2>Refund kab nahi milega</h2>
      <ul><li>Product pasand nahi aaya ya zaroorat nahi rahi</li><li>Download ke baad “mind change”</li></ul>
      <h2>Kaise request karein</h2>
      <p>Order ID ke saath support email ya WhatsApp par likhein. Approved refund 5–7 working din mein original payment method par aata hai.</p>
      <h2>Done-with-you service</h2>
      <p>Call fix hone se pehle cancel karne par refund hoga; call ho jaane ke baad nahi.</p>
    </div></section>
  );
}
