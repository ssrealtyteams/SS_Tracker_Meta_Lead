import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'About SikhoBusiness', description: 'SikhoBusiness chhote business owners ke liye practical templates, kits aur courses banata hai — Hinglish mein, seedha kaam aane wale.', alternates: { canonical: '/about' } };

export default function AboutPage() {
  return (
    <section className="st-section"><div className="st-container max-w-3xl st-prose">
      <h1 className="st-h1 mb-6">About SikhoBusiness</h1>
      <p>SikhoBusiness ka maqsad simple hai: chhote dukaandar, freelancer aur naye entrepreneurs ko ready-to-use tools dena, taaki woh template banane mein nahi, business badhane mein time lagayein.</p>
      <h2>Hum kya banate hain</h2>
      <ul><li>Billing, khata aur stock ke Excel / Google Sheets templates</li><li>Marketing posters aur reels ke editable Canva templates</li><li>WhatsApp sales scripts aur follow-up systems</li><li>Business plan, project report aur career kits</li><li>Video masterclasses</li></ul>
      <h2>Humara vaada</h2>
      <p>Saaf price, instant delivery, aur kuch problem ho to WhatsApp par seedha support.</p>
      <p><Link href="/products" className="st-btn">Products dekhein</Link></p>
    </div></section>
  );
}
