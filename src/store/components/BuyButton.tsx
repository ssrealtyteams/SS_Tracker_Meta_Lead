'use client';
import { useState } from 'react';
import { Lock, X, Zap } from 'lucide-react';

declare global { interface Window { Razorpay?: new (o: Record<string, unknown>) => { open: () => void; on: (e: string, cb: (r: unknown) => void) => void } } }

type Props = { productId: string; title: string; price: number; label?: string; className?: string };

function loadRazorpay(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((res) => {
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => res(true);
    s.onerror = () => res(false);
    document.body.appendChild(s);
  });
}

export default function BuyButton({ productId, title, price, label = 'Buy now', className = 'st-btn accent' }: Props) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [f, setF] = useState({ name: '', email: '', phone: '' });

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    setErr('');
    if (f.name.trim().length < 2) return setErr('Please enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Enter a valid email — your download link will be sent there.');
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, '').slice(-10))) return setErr('Enter a 10-digit WhatsApp number.');
    setBusy(true);
    try {
      const ok = await loadRazorpay();
      if (!ok) throw new Error('The payment window could not load. Check your internet and try again.');
      const r = await fetch('/api/store/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productId, ...f }) });
      const o = await r.json();
      if (!r.ok) throw new Error(o.error || 'Could not create the order.');
      const rz = new window.Razorpay!({
        key: o.keyId, amount: o.amount, currency: o.currency, order_id: o.orderId, name: 'SikhoBusiness', description: title,
        prefill: { name: f.name, email: f.email, contact: f.phone },
        theme: { color: '#5b4bff' },
        modal: { ondismiss: () => setBusy(false) },
        handler: async (resp: Record<string, string>) => {
          try {
            const v = await fetch('/api/store/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(resp) });
            const d = await v.json();
            if (!v.ok) throw new Error(d.error || 'Verification failed');
            window.location.href = `/checkout/success?order=${encodeURIComponent(resp.razorpay_order_id)}&token=${encodeURIComponent(d.token)}`;
          } catch {
            // Webhook is the source of truth: send the buyer to a page that waits for it.
            window.location.href = `/checkout/success?order=${encodeURIComponent(resp.razorpay_order_id)}`;
          }
        },
      });
      rz.on('payment.failed', () => { setErr('Payment failed. Please try again.'); setBusy(false); });
      rz.open();
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Something went wrong.');
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}><Zap size={18} /> {label}</button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-3 sm:items-center" role="dialog" aria-modal="true" aria-label="Checkout">
          <form onSubmit={pay} className="st-card w-full max-w-md space-y-3 p-5">
            <div className="flex items-start justify-between gap-3">
              <div><p className="font-extrabold">{title}</p><p className="text-sm text-[var(--st-muted)]">₹{price.toLocaleString('en-IN')} · instant delivery</p></div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="rounded-lg p-1 hover:bg-slate-100"><X size={20} /></button>
            </div>
            <label className="block text-sm font-semibold">Full name<input className="st-input mt-1" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required /></label>
            <label className="block text-sm font-semibold">Email (your download link is sent here)<input className="st-input mt-1" type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required /></label>
            <label className="block text-sm font-semibold">WhatsApp number<input className="st-input mt-1" type="tel" inputMode="numeric" autoComplete="tel" placeholder="98XXXXXXXX" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} required /></label>
            {err && <p role="alert" className="rounded-lg bg-rose-50 p-2 text-sm font-semibold text-rose-700">{err}</p>}
            <button className="st-btn w-full" disabled={busy}><Lock size={16} /> {busy ? 'Please wait…' : `Pay ₹${price.toLocaleString('en-IN')} securely`}</button>
            <p className="text-center text-xs text-slate-500">UPI, card, netbanking — secure Razorpay checkout</p>
          </form>
        </div>
      )}
    </>
  );
}
