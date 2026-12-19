import { NextResponse } from 'next/server';
import { prismaRepo } from '@/store/lib/prismaRepo';
import { accessFor } from '@/store/lib/orders';
import { signedUrlForKey } from '@/store/lib/s3sign';

export const runtime = 'nodejs';

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const token = sp.get('token') || '', key = sp.get('key') || '';
  const order = token ? await prismaRepo.findByToken(token) : null;
  if (!order) return NextResponse.json({ error: 'Invalid link' }, { status: 404 });
  const { files, result, limit } = accessFor(order);
  if (!result.ok) return NextResponse.json({ error: result.reason === 'expired' ? 'Link expired' : result.reason === 'limit' ? 'Download limit reached' : 'Payment pending' }, { status: 403 });
  if (!files.includes(key)) return NextResponse.json({ error: 'File not part of this order' }, { status: 403 });
  const url = signedUrlForKey(key);
  if (!url) return NextResponse.json({ error: 'File storage is not configured yet.' }, { status: 503 });
  if (!(await prismaRepo.incrementDownloadIfBelow(order.id, limit))) return NextResponse.json({ error: 'Download limit reached' }, { status: 403 });
  return NextResponse.redirect(url, 302);
}
