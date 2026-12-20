import type { Metadata } from 'next';
import ResendForm from './ResendForm';

export const metadata: Metadata = { title: 'Resend my download link', robots: { index: false, follow: false } };

export default function ResendPage() {
  return <section className="st-section"><div className="st-container max-w-xl"><h1 className="st-h1 mb-2 !text-3xl">Resend my download link</h1><p className="st-lead mb-6">Enter your email or WhatsApp number and your order ID, and we will send the link again.</p><ResendForm /></div></section>;
}
