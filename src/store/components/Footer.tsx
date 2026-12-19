import Link from 'next/link';
import { CATEGORIES } from '../data/categories';
import { STORE } from '../config';

export default function Footer() {
  return (
    <footer className="mt-10 bg-slate-900 text-slate-300">
      <div className="st-container grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="text-xl font-extrabold text-white">Sikho<span className="text-teal-400">Business</span></p>
          <p className="mt-3 text-sm leading-relaxed">Chhote business ke liye ready templates, kits aur courses. UPI se pay karo, turant download pao.</p>
          <p className="mt-3 text-sm">Support: <a className="underline" href={`mailto:${STORE.supportEmail}`}>{STORE.supportEmail}</a></p>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Categories</p>
          <ul className="space-y-2 text-sm">
            {CATEGORIES.map((c) => <li key={c.slug}><Link className="hover:text-white" href={`/category/${c.slug}`}>{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Store</p>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/products">All Products</Link></li>
            <li><Link className="hover:text-white" href="/bundles">Bundles</Link></li>
            <li><Link className="hover:text-white" href="/about">About</Link></li>
            <li><Link className="hover:text-white" href="/faq">FAQ</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact</Link></li>
            <li><Link className="hover:text-white" href="/download/resend">Resend my download link</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Legal</p>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link className="hover:text-white" href="/terms">Terms &amp; Conditions</Link></li>
            <li><Link className="hover:text-white" href="/refund-policy">Refund Policy</Link></li>
            <li><Link className="hover:text-white" href="/delivery-policy">Delivery Policy</Link></li>
            <li><Link className="hover:text-white" href="/data-deletion">Data Deletion</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">© {new Date().getFullYear()} SikhoBusiness. All rights reserved. Prices in INR.</div>
    </footer>
  );
}
