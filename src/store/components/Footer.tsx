import Link from 'next/link';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { STORE, whatsappLink } from '../config';

const col = 'space-y-2.5 text-sm text-slate-300';
const lnk = 'transition hover:text-white hover:translate-x-0.5 inline-block';

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden rounded-t-[2.5rem] bg-[var(--st-ink)] text-slate-300">
      <div className="st-blob a" style={{ opacity: 0.25 }} />
      <div className="st-blob b" style={{ opacity: 0.18 }} />
      <div className="st-container relative pt-14">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur md:flex-row md:items-center md:p-10">
          <div>
            <p className="text-2xl font-extrabold text-white md:text-3xl" style={{ fontFamily: 'var(--font-display)' }}>Learn it. Build it. <span className="st-gradient-text">Grow it.</span></p>
            <p className="mt-2 max-w-xl text-slate-300">Practical templates, kits and courses made for Indian small businesses. Pick a skill, follow the guide, and use it today.</p>
          </div>
          <Link href="/products" className="st-btn accent shrink-0">Start learning <ArrowUpRight size={18} /></Link>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="flex items-center gap-2 text-xl font-extrabold text-white" style={{ fontFamily: 'var(--font-display)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.jpg" alt="" width={32} height={32} className="h-8 w-8 rounded-full bg-white object-contain p-0.5" />Sikho<span className="text-[var(--st-accent)]">Business</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed">“Sikho” means <em>learn</em>. We turn what works for real shops and freelancers into simple, ready-to-use resources.</p>
            <div className="mt-4 flex gap-2">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-[var(--st-mint)] hover:text-black"><MessageCircle size={18} /></a>
              <a href={`mailto:${STORE.supportEmail}`} aria-label="Email" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-[var(--st-accent)] hover:text-black"><Mail size={18} /></a>
            </div>
          </div>
          <div>
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-white">Categories</p>
            <ul className={col}>{CATEGORIES.map((c) => <li key={c.slug}><Link className={lnk} href={`/category/${c.slug}`}>{c.name}</Link></li>)}</ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-white">Explore</p>
            <ul className={col}>
              <li><Link className={lnk} href="/products">All products</Link></li><li><Link className={lnk} href="/bundles">Bundles</Link></li>
              <li><Link className={lnk} href="/about">About us</Link></li><li><Link className={lnk} href="/faq">FAQ</Link></li>
              <li><Link className={lnk} href="/contact">Contact</Link></li><li><Link className={lnk} href="/download/resend">Resend my download link</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-white">Legal</p>
            <ul className={col}>
              <li><Link className={lnk} href="/privacy-policy">Privacy policy</Link></li><li><Link className={lnk} href="/terms">Terms &amp; conditions</Link></li>
              <li><Link className={lnk} href="/refund-policy">Refund policy</Link></li><li><Link className={lnk} href="/delivery-policy">Delivery policy</Link></li>
              <li><Link className={lnk} href="/data-deletion">Data deletion</Link></li>
            </ul>
            <p className="mt-5 text-sm">Support: <a className="underline decoration-white/30 hover:text-white" href={`mailto:${STORE.supportEmail}`}>{STORE.supportEmail}</a></p>
          </div>
        </div>

        <p aria-hidden className="select-none text-center font-extrabold leading-none text-white/[0.06]" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 13vw, 10rem)' }}>SIKHOBUSINESS</p>
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-xs text-slate-400 sm:flex-row">
          <span>© {new Date().getFullYear()} SikhoBusiness. All rights reserved.</span>
          <span>Secure payments by Razorpay · Prices in INR</span>
        </div>
      </div>
    </footer>
  );
}
