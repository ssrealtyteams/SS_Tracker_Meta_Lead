import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Noto_Sans_Devanagari } from 'next/font/google';
import './store.css';
import Header from '@/store/components/Header';
import Footer from '@/store/components/Footer';
import WhatsAppButton from '@/store/components/WhatsAppButton';
import Analytics from '@/store/components/Analytics';
import { STORE } from '@/store/config';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });
const devanagari = Noto_Sans_Devanagari({ subsets: ['devanagari'], variable: '--font-devanagari', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(STORE.siteUrl),
  title: { default: 'SikhoBusiness — Business Templates, Kits & Courses (Instant Download)', template: '%s | SikhoBusiness' },
  description: 'GST billing Excel, WhatsApp scripts, Canva posters, AI prompts, business plans & courses for Indian small businesses. Pay via UPI, get instant download.',
  openGraph: { siteName: 'SikhoBusiness', type: 'website', locale: 'en_IN' },
};

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`store-root ${jakarta.variable} ${devanagari.variable}`}>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
      <Analytics />
    </div>
  );
}
