import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { Prisma } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { cleanPhone } from '@/lib/metaLeads';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const norm = (h: string) => h.toLowerCase().trim().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
const first = (m: Record<string, string>, keys: string[]) => {
  for (const k of keys) if (m[k]) return m[k];
  return undefined;
};

// POST { rows: Record<string,string>[] } parsed from an Excel/CSV export (e.g. Meta Ads Manager lead export)
export async function POST(req: NextRequest) {
  if (!(await getServerSession(authOptions))?.user) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

  const { rows } = (await req.json()) as { rows?: Record<string, unknown>[] };
  if (!Array.isArray(rows) || rows.length === 0) return NextResponse.json({ success: false, message: 'No rows' }, { status: 400 });

  const data: Prisma.MetaLeadCreateManyInput[] = [];
  let skipped = 0;
  for (const row of rows) {
    const m: Record<string, string> = {};
    for (const [k, v] of Object.entries(row)) if (v !== null && v !== undefined && String(v).trim() !== '') m[norm(k)] = String(v).trim();

    const phone = cleanPhone(first(m, ['phone_number', 'phone', 'mobile', 'mobile_number', 'contact', 'contact_number', 'whatsapp_number']));
    const name = first(m, ['full_name', 'name', 'lead_name', 'customer_name']) ?? ([m['first_name'], m['last_name']].filter(Boolean).join(' ') || undefined);
    if (!phone && !name) {
      skipped++;
      continue;
    }
    const created = first(m, ['created_time', 'created', 'date', 'lead_date', 'created_at', 'time']);
    const when = created ? new Date(created) : undefined;
    const valid = when && !isNaN(when.getTime()) ? when : undefined;
    const campaignName = first(m, ['campaign_name', 'campaign']);
    const metaId = first(m, ['id', 'lead_id', 'leadgen_id'])?.replace(/^l:/i, '');
    const leadgenId = metaId || 'imp_' + crypto.createHash('sha1').update([phone, name, created, campaignName].join('|')).digest('hex').slice(0, 24);

    data.push({
      leadgenId,
      name: name ?? null,
      phone,
      email: first(m, ['email', 'email_address']) ?? null,
      city: first(m, ['city', 'location']) ?? null,
      formName: first(m, ['form_name', 'form']) ?? null,
      adName: first(m, ['ad_name', 'ad']) ?? null,
      adsetName: first(m, ['adset_name', 'ad_set_name']) ?? null,
      campaignName: campaignName ?? null,
      fields: m as Prisma.InputJsonValue,
      status: 'NEW',
      metaCreatedAt: valid ?? null,
      ...(valid ? { createdAt: valid } : {}),
    });
  }

  let inserted = 0;
  for (let i = 0; i < data.length; i += 200) {
    const r = await prisma.metaLead.createMany({ data: data.slice(i, i + 200), skipDuplicates: true });
    inserted += r.count;
  }
  return NextResponse.json({ success: true, received: rows.length, inserted, duplicates: data.length - inserted, skipped });
}
