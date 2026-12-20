import { NextResponse } from 'next/server';
import { prismaRepo } from '@/store/lib/prismaRepo';
import { accessFor, downloadUrl, newToken, tokenExpiry } from '@/store/lib/orders';
import { liveNotifier } from '@/store/lib/notifier';

export const runtime = 'nodejs';

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), arr = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  arr.push(now); hits.set(ip, arr);
  return arr.length > 5;
}

// Always answers the same message so nobody can probe which emails/orders exist.
export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'x';
  if (limited(ip)) return NextResponse.json({ error: 'Too many requests. Please try again in a minute.' }, { status: 429 });
  const b = (await req.json().catch(() => ({}))) as { contact?: string; orderId?: string };
  const contact = String(b.contact ?? '').trim().toLowerCase(), ref = String(b.orderId ?? '').trim();
  const generic = NextResponse.json({ ok: true, message: 'If the details are correct, the download link has been sent to your email and WhatsApp.' });
  if (!contact || !ref) return generic;

  let o = await prismaRepo.findPaidForResend(ref);
  if (!o) return generic;
  const digits = contact.replace(/\D/g, '').slice(-10);
  if (!(o.email === contact || (digits.length === 10 && o.phone === digits))) return generic;

  if (!accessFor(o).result.ok) o = (await prismaRepo.rotateToken(o.id, newToken(), tokenExpiry(new Date()))) ?? o;
  if (o.downloadToken) await liveNotifier.deliver(o, downloadUrl(o.downloadToken)).catch(() => undefined);
  return generic;
}
