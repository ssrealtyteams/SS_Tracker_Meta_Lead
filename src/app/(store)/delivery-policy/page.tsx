import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Delivery Policy', description: 'SikhoBusiness digital delivery policy: instant download, email and WhatsApp delivery.', alternates: { canonical: '/delivery-policy' } };

export default function DeliveryPolicy() {
  return (
    <section className="st-section"><div className="st-container max-w-3xl st-prose">
      <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm font-semibold text-amber-800">Draft — please have this reviewed by a legal professional before publishing.</p>
      <h1 className="st-h1 mb-6">Delivery Policy</h1>
      <p>There is no physical shipping. Every product is delivered digitally.</p>
      <h2>How and when</h2>
      <ul><li>The download page opens on screen as soon as payment is verified</li><li>The download link is also sent to your email and WhatsApp number</li><li>Links stay valid for 7 days and each file can be downloaded up to 5 times</li></ul>
      <h2>Didn’t get your link?</h2>
      <p>Check your spam folder, then use “Resend my download link” or contact support. We send email and WhatsApp separately, so if one fails the other still reaches you.</p>
      <h2>Courses and services</h2>
      <p>Video courses are delivered as private streaming or download links. For the Done-with-you setup, we confirm your call slot on WhatsApp after payment.</p>
    </div></section>
  );
}
