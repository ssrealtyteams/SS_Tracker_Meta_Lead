import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Noto_Sans_Devanagari, Bricolage_Grotesque } from 'next/font/google';
import './store.css';
import Header from '@/store/components/Header';
import Footer from '@/store/components/Footer';
import WhatsAppButton from '@/store/components/WhatsAppButton';
import Analytics from '@/store/components/Analytics';
import { STORE } from '@/store/config';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });
const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap', weight: ['600', '700', '800'] });
const devanagari = Noto_Sans_Devanagari({ subsets: ['devanagari'], variable: '--font-devanagari', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(STORE.siteUrl),
  title: { default: 'SikhoBusiness — Learn it. Build it. Grow it. Business templates, kits & courses', template: '%s | SikhoBusiness' },
  description: 'Learn by doing: GST billing sheets, WhatsApp sales scripts, Canva posters, AI prompts, business plans and courses for Indian small businesses. Pay via UPI, download instantly.',
  openGraph: { siteName: 'SikhoBusiness', type: 'website', locale: 'en_IN' },
};

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`store-root ${jakarta.variable} ${devanagari.variable} ${display.variable}`}>
      <Header />
      <main className="flex-1 pt-24">{children}</main>
      <Footer />
      <WhatsAppButton />
      <Analytics />
    </div>
  );
}
