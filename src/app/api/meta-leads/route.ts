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

interface GraphLead {
  field_data?: { name: string; values: string[] }[];
  created_time?: string;
  ad_id?: string;
  ad_name?: string;
  adset_name?: string;
  campaign_name?: string;
  form_id?: string;
}

async function fetchLead(leadgenId: string): Promise<{ lead?: GraphLead; error?: string }> {
  const accessToken = process.env.META_PAGE_ACCESS_TOKEN;
  if (!accessToken) return { error: 'META_PAGE_ACCESS_TOKEN not set' };

  const base = `https://graph.facebook.com/${GRAPH_VERSION}/${leadgenId}`;
  const tokenQ = `access_token=${encodeURIComponent(accessToken)}`;
  // Try rich fields first; fall back to the basic set if the token lacks ads permission.
  const fieldSets = [
    'field_data,created_time,ad_id,ad_name,adset_name,campaign_name,form_id',
    'field_data,created_time,form_id',
  ];
  let lastError = 'Graph API request failed';
  for (const fields of fieldSets) {
    const res = await fetch(`${base}?fields=${fields}&${tokenQ}`);
    if (res.ok) return { lead: (await res.json()) as GraphLead };
    lastError = `Graph API ${res.status}: ${(await res.text()).slice(0, 300)}`;
  }
  return { error: lastError };
}

function pick(map: Record<string, string>, keys: string[]): string | undefined {
  for (const k of keys) if (map[k]) return map[k];
  return undefined;
}

// POST: leadgen events from Meta
export async function POST(req: NextRequest) {
  const raw = await req.text();
  if (!validSignature(raw, req.headers.get('x-hub-signature-256'))) {
    return new NextResponse('Invalid signature', { status: 401 });
  }

  try {
    const body = JSON.parse(raw) as {
      entry?: { id?: string; changes?: { field?: string; value?: { leadgen_id?: string; page_id?: string; form_id?: string } }[] }[];
    };

    for (const entry of body.entry ?? []) {
      for (const change of entry.changes ?? []) {
        const leadgenId = change.value?.leadgen_id;
        if (change.field !== 'leadgen' || !leadgenId) continue;

        // Idempotent: Meta may retry the same event
        const exists = await prisma.metaLead.findUnique({ where: { leadgenId } });
        if (exists && !exists.fetchError) continue;

        const { lead, error } = await fetchLead(leadgenId);
        const map: Record<string, string> = {};
        for (const f of lead?.field_data ?? []) map[f.name.toLowerCase()] = f.values?.[0] ?? '';

        const data = {
          leadgenId,
          name: pick(map, ['full_name', 'name']) ?? ([map['first_name'], map['last_name']].filter(Boolean).join(' ') || null),
          phone: pick(map, ['phone_number', 'phone'])?.replace(/[^\d+]/g, '') ?? null,
          email: pick(map, ['email']) ?? null,
          city: pick(map, ['city']) ?? null,
          formId: lead?.form_id ?? change.value?.form_id ?? null,
          adId: lead?.ad_id ?? null,
          adName: lead?.ad_name ?? null,
          adsetName: lead?.adset_name ?? null,
          campaignName: lead?.campaign_name ?? null,
          pageId: change.value?.page_id ?? entry.id ?? null,
          fields: lead?.field_data ? (map as object) : undefined,
          fetchError: error ?? null,
          metaCreatedAt: lead?.created_time ? new Date(lead.created_time) : null,
        };
        await prisma.metaLead.upsert({ where: { leadgenId }, create: data, update: data });
      }
    }
  } catch (err) {
    console.error('[meta-leads] processing error', err);
  }

  // Always 200 so Meta does not keep retrying
  return NextResponse.json({ received: true });
}
