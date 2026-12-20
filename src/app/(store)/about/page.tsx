import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'About SikhoBusiness', description: 'SikhoBusiness creates practical templates, kits and courses for small business owners — simple, ready to use and built for India.', alternates: { canonical: '/about' } };

export default function AboutPage() {
  return (
    <section className="st-section"><div className="st-container max-w-3xl st-prose">
      <span className="st-eyebrow">About us</span>
      <h1 className="st-h1 mb-6 mt-4">“Sikho” means <span className="st-mark">learn</span>.</h1>
      <p>SikhoBusiness exists for one reason: shopkeepers, freelancers and first-time founders should spend their time growing, not building templates from scratch.</p>
      <p>We turn what works in real Indian businesses into simple, ready-to-use resources you can learn from and apply the same day.</p>
      <h2>What we make</h2>
      <ul><li>Billing, khata and stock templates for Excel and Google Sheets</li><li>Editable Canva posters and reels for marketing</li><li>WhatsApp sales scripts and follow-up systems</li><li>Business plans, project reports and career kits</li><li>Video masterclasses</li></ul>
      <h2>Our promise</h2>
      <p>Clear prices, instant delivery, and real people on WhatsApp if you get stuck.</p>
      <p><Link href="/products" className="st-btn">Start learning</Link></p>
    </div></section>
  );
}
