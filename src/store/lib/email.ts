import type { OrderRecord } from './orders';
import { STORE } from '../config';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

export function invoiceEmailHtml(o: OrderRecord, link: string) {
  const amount = (o.amount / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 });
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#0f172a">
<h2 style="color:#5b4bff">Payment received — thank you, ${esc(o.name)}!</h2>
<p>Your product is ready:</p>
<p><a href="${esc(link)}" style="background:#5b4bff;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold">Download now</a></p>
<p style="font-size:13px;color:#475569">This link is valid for ${STORE.tokenTtlDays} days. If you lose it, request a new one at ${esc(STORE.siteUrl)}/download/resend.</p>
<table style="width:100%;border-collapse:collapse;font-size:14px;margin-top:18px">
<tr><td colspan="2" style="padding:8px;background:#f1f5f9;font-weight:bold">Invoice / Order summary</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0">Order ID</td><td style="padding:8px;border-bottom:1px solid #e2e8f0">${esc(o.razorpayOrderId)}</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0">Date</td><td style="padding:8px;border-bottom:1px solid #e2e8f0">${(o.paidAt ?? o.createdAt).toISOString().slice(0, 10)}</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0">Product</td><td style="padding:8px;border-bottom:1px solid #e2e8f0">${esc(o.productTitle)}</td></tr>
<tr><td style="padding:8px;font-weight:bold">Amount paid</td><td style="padding:8px;font-weight:bold">₹${amount}</td></tr></table>
<p style="font-size:12px;color:#64748b;margin-top:18px">Support: ${esc(STORE.supportEmail)}</p></div>`;
}

export async function sendEmailDownload(o: OrderRecord, link: string, fetchImpl: typeof fetch = fetch): Promise<{ ok: boolean; error?: string }> {
  const key = process.env.EMAIL_API_KEY, from = process.env.EMAIL_FROM;
  if (!key || !from) return { ok: false, error: 'Email not configured' };
  let last = 'unknown';
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ from, to: [o.email], subject: `Your download is ready — ${o.productTitle}`, html: invoiceEmailHtml(o, link), reply_to: STORE.supportEmail }),
      });
      if (res.ok) return { ok: true };
      last = `HTTP ${res.status}`;
      if (res.status < 500 && res.status !== 429) break;
    } catch (e) { last = e instanceof Error ? e.message : String(e); }
    await new Promise((r) => setTimeout(r, 400 * attempt));
  }
  console.error('[store] email failed:', last);
  return { ok: false, error: last };
}
