'use client';
import { useState } from 'react';

export default function ResendForm() {
  const [f, setF] = useState({ contact: '', orderId: '' });
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg('');
    try { const r = await fetch('/api/store/resend', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) }); const d = await r.json(); setMsg(d.message || d.error || 'Done'); }
    catch { setMsg('Network error. Dobara try karein.'); } finally { setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="st-card space-y-3 p-5">
      <label className="block text-sm font-semibold">Email ya WhatsApp number<input className="st-input mt-1" value={f.contact} onChange={(e) => setF({ ...f, contact: e.target.value })} required /></label>
      <label className="block text-sm font-semibold">Order ID (email mein, jaise order_XXXX)<input className="st-input mt-1" value={f.orderId} onChange={(e) => setF({ ...f, orderId: e.target.value })} required /></label>
      <button className="st-btn w-full" disabled={busy}>{busy ? 'Sending…' : 'Send my link again'}</button>
      {msg && <p role="status" className="rounded-lg bg-teal-50 p-3 text-sm font-semibold text-teal-800">{msg}</p>}
    </form>
  );
}
