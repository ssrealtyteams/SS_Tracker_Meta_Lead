import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Refund Policy', description: 'SikhoBusiness refund and cancellation policy for digital products.', alternates: { canonical: '/refund-policy' } };

export default function RefundPolicy() {
  return (
    <section className="st-section"><div className="st-container max-w-3xl st-prose">
      <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm font-semibold text-amber-800">Draft — please have this reviewed by a legal professional before publishing.</p>
      <h1 className="st-h1 mb-6">Refund Policy</h1>
      <p>Our products are digital and delivered immediately after payment. Once a download link has been issued, orders are generally not refundable or cancellable.</p>
      <h2>When you will get a refund</h2>
      <ul><li>You were charged but did not receive the product or link within 24 hours</li><li>The file is corrupt or will not open and we could not fix it</li><li>You accidentally bought the same product twice (before downloading)</li></ul>
      <h2>When a refund is not available</h2>
      <ul><li>You changed your mind or no longer need the product</li><li>You have already downloaded the files</li></ul>
      <h2>How to request one</h2>
      <p>Email or WhatsApp us with your order ID. Approved refunds reach your original payment method in 5–7 working days.</p>
      <h2>Done-with-you service</h2>
      <p>You can cancel for a full refund before a call is scheduled. Once the call has taken place, the service is not refundable.</p>
    </div></section>
  );
}
