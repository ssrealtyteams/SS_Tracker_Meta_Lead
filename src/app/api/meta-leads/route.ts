import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

const GRAPH_VERSION = 'v21.0';

// GET: Meta webhook verification handshake
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const mode = p.get('hub.mode');
  const token = p.get('hub.verify_token');
  const challenge = p.get('hub.challenge');

  if (mode === 'subscribe' && token && token === process.env.META_VERIFY_TOKEN) {
    return new NextResponse(challenge ?? '', { status: 200 });
  }
  return new NextResponse('Forbidden', { status: 403 });
}

function validSignature(raw: string, header: string | null): boolean {
  const secret = process.env.META_APP_SECRET;
  if (!secret || !header?.startsWith('sha256=')) return false;
  const expected = crypto.createHmac('sha256', secret).update(raw).digest('hex');
  const got = header.slice('sha256='.length);
  const a = Buffer.from(expected);
  const b = Buffer.from(got);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

interface LeadField { name: string; values: string[] }

async function fetchLead(leadgenId: string): Promise<Record<string, string> | null> {
  const accessToken = process.env.META_PAGE_ACCESS_TOKEN;
  if (!accessToken) return null;
  const res = await fetch(
    `https://graph.facebook.com/${GRAPH_VERSION}/${leadgenId}?fields=field_data,created_time&access_token=${encodeURIComponent(accessToken)}`
  );
  if (!res.ok) return null;
  const json = (await res.json()) as { field_data?: LeadField[] };
  const out: Record<string, string> = {};
  for (const f of json.field_data ?? []) out[f.name.toLowerCase()] = f.values?.[0] ?? '';
  return out;
}

// POST: leadgen events from Meta
export async function POST(req: NextRequest) {
  const raw = await req.text();
  if (!validSignature(raw, req.headers.get('x-hub-signature-256'))) {
    return new NextResponse('Invalid signature', { status: 401 });
  }

  try {
    const body = JSON.parse(raw) as {
      entry?: { changes?: { field?: string; value?: { leadgen_id?: string } }[] }[];
    };

    for (const entry of body.entry ?? []) {
      for (const change of entry.changes ?? []) {
        if (change.field !== 'leadgen' || !change.value?.leadgen_id) continue;

        const data = await fetchLead(change.value.leadgen_id);
        if (!data) continue;

        const phone = (data['phone_number'] || data['phone'] || '').replace(/\D/g, '').slice(-10);
        const name = data['full_name'] || data['name'] || 'Meta Lead';
        if (!phone) continue;

        const existing = await prisma.lead.findUnique({ where: { phone } });
        if (existing) {
          await prisma.lead.update({
            where: { phone },
            data: { totalInteractions: { increment: 1 }, latestRemark: 'Re-enquiry via Meta lead ad' },
          });
        } else {
          await prisma.lead.create({
            data: { phone, name, latestRemark: 'New lead from Meta lead ad' },
          });
        }
      }
    }
  } catch (err) {
    console.error('[meta-leads] processing error', err);
  }

  // Always 200 so Meta does not keep retrying
  return NextResponse.json({ received: true });
}
