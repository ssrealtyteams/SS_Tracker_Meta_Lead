import type { Metadata } from 'next';
import ResendForm from './ResendForm';

export const metadata: Metadata = { title: 'Resend my download link', robots: { index: false, follow: false } };

export default function ResendPage() {
  return <section className="st-section"><div className="st-container max-w-xl"><h1 className="st-h1 mb-2 !text-3xl">Resend my download link</h1><p className="st-lead mb-6">Apna email/WhatsApp number aur Order ID daalein — link dobara bhej diya jayega.</p><ResendForm /></div></section>;
}
