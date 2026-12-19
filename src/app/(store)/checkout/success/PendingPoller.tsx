'use client';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

// Payment succeeded in Razorpay but the webhook hasn't confirmed yet: poll quietly.
export default function PendingPoller({ order }: { order: string }) {
  const [paid, setPaid] = useState(false);
  useEffect(() => {
    let n = 0;
    const t = setInterval(async () => {
      n++;
      try { const r = await (await fetch(`/api/store/status?order=${encodeURIComponent(order)}`)).json(); if (r.paid) { setPaid(true); clearInterval(t); } } catch { /* retry */ }
      if (n > 40) clearInterval(t);
    }, 3000);
    return () => clearInterval(t);
  }, [order]);
  return paid
    ? <p className="rounded-xl bg-green-50 p-4 font-bold text-green-800">Payment confirm ho gaya! Download link aapke email aur WhatsApp par bhej diya gaya hai. Neeche “Resend link” se bhi mangwa sakte hain.</p>
    : <p className="flex items-center gap-2 rounded-xl bg-amber-50 p-4 font-semibold text-amber-800"><Loader2 className="animate-spin" size={18} /> Payment confirm ho raha hai… page band na karein. Link email aur WhatsApp par bhi aayega.</p>;
}
