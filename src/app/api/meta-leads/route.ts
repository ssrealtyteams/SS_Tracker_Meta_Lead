import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';
import { fetchLeadById, getPageToken, saveLead, toLeadData } from '@/lib/metaLeads';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

// GET: Meta webhook verification handshake
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const token = p.get('hub.verify_token');
  if (p.get('hub.mode') === 'subscribe' && token && token === process.env.META_VERIFY_TOKEN) {
    return new NextResponse(p.get('hub.challenge') ?? '', { status: 200 });
  }
  return new NextResponse('Forbidden', { status: 403 });
}

function validSignature(raw: string, header: string | null): boolean {
  const secret = process.env.META_APP_SECRET;
  if (!secret || !header?.startsWith('sha256=')) return false;
  const expected = crypto.createHmac('sha256', secret).update(raw).digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(header.slice('sha256='.length));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

interface LeadgenValue {
  leadgen_id?: string;
  page_id?: string;
  form_id?: string;
}

// POST: leadgen events from Meta (covers EVERY form / campaign / ad of the subscribed Page)
export async function POST(req: NextRequest) {
  const raw = await req.text();
  if (!validSignature(raw, req.headers.get('x-hub-signature-256'))) {
    return new NextResponse('Invalid signature', { status: 401 });
  }

  let token = '';
  try {
    token = await getPageToken();
  } catch {
    /* handled per lead below */
  }

  try {
    const body = JSON.parse(raw) as { entry?: { id?: string; changes?: { field?: string; value?: LeadgenValue }[] }[] };
    for (const entry of body.entry ?? []) {
      for (const change of entry.changes ?? []) {
        const v = change.value;
        if (change.field !== 'leadgen' || !v?.leadgen_id) continue;
        const pageId = v.page_id ?? entry.id ?? null;

        const existing = await prisma.metaLead.findUnique({ where: { leadgenId: v.leadgen_id } });
        if (existing && !existing.fetchError && existing.phone) continue; // idempotent: Meta retries events

        const { lead, error } = token ? await fetchLeadById(v.leadgen_id, token) : { lead: undefined, error: 'Access token not configured' };
        // Always store the event, even when details could not be fetched, so no lead is ever lost.
        // The daily / manual sync retries the details later.
        await saveLead(toLeadData(v.leadgen_id, lead, { pageId, formId: v.form_id, error: lead ? null : error }));
      }
    }
  } catch (err) {
    console.error('[meta-leads] processing error', err);
  }

  // Always 200 so Meta does not disable the webhook after repeated failures
  return NextResponse.json({ received: true });
}
