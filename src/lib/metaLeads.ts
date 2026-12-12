import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';

const GRAPH = 'https://graph.facebook.com/v21.0';

export const LEAD_FIELDS_RICH = 'id,created_time,field_data,ad_id,ad_name,adset_name,campaign_name,form_id';
export const LEAD_FIELDS_BASIC = 'id,created_time,field_data,form_id';

export interface GraphLead {
  id?: string;
  field_data?: { name: string; values: string[] }[];
  created_time?: string;
  ad_id?: string;
  ad_name?: string;
  adset_name?: string;
  campaign_name?: string;
  form_id?: string;
}

export function metaEnv() {
  return {
    token: process.env.META_PAGE_ACCESS_TOKEN || '',
    pageId: process.env.META_PAGE_ID || '',
    appId: process.env.META_APP_ID || '',
    appSecret: process.env.META_APP_SECRET || '',
  };
}

export class GraphError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

export async function graph<T = Record<string, unknown>>(
  path: string,
  params: Record<string, string> = {},
  method: 'GET' | 'POST' = 'GET'
): Promise<T> {
  const url = path.startsWith('http') ? new URL(path) : new URL(`${GRAPH}/${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url, { method, cache: 'no-store' });
  const text = await res.text();
  if (!res.ok) {
    let msg = text.slice(0, 300);
    try {
      msg = (JSON.parse(text) as { error?: { message?: string } }).error?.message ?? msg;
    } catch {
      /* keep raw text */
    }
    throw new GraphError(`Graph ${res.status}: ${msg}`, res.status);
  }
  return JSON.parse(text) as T;
}

/**
 * Returns a Page access token. If META_PAGE_ACCESS_TOKEN is a System User / user token,
 * exchanging it for the page token (which never expires when derived from a long-lived
 * or system-user token) is done here. If it already is a page token, it is used as is.
 */
export async function getPageToken(): Promise<string> {
  const { token, pageId } = metaEnv();
  if (!token) throw new Error('META_PAGE_ACCESS_TOKEN is not set');
  if (!pageId) return token;
  try {
    const r = await graph<{ access_token?: string }>(pageId, { fields: 'access_token', access_token: token });
    return r.access_token || token;
  } catch {
    return token;
  }
}

function pick(map: Record<string, string>, keys: string[]): string | undefined {
  for (const k of keys) if (map[k]) return map[k];
  return undefined;
}

export function cleanPhone(v?: string | null): string | null {
  if (!v) return null;
  const c = v.replace(/^p:/i, '').replace(/[^\d+]/g, '');
  return c || null;
}

export function toLeadData(
  leadgenId: string,
  lead: GraphLead | undefined,
  extra: { pageId?: string | null; formId?: string | null; formName?: string | null; error?: string | null }
) {
  const map: Record<string, string> = {};
  for (const f of lead?.field_data ?? []) map[f.name.toLowerCase()] = f.values?.[0] ?? '';
  const first = [map['first_name'], map['last_name']].filter(Boolean).join(' ');
  return {
    leadgenId,
    name: pick(map, ['full_name', 'name']) ?? (first || null),
    phone: cleanPhone(pick(map, ['phone_number', 'phone', 'mobile_number'])),
    email: pick(map, ['email']) ?? null,
    city: pick(map, ['city']) ?? null,
    formId: lead?.form_id ?? extra.formId ?? null,
    formName: extra.formName ?? null,
    adId: lead?.ad_id ?? null,
    adName: lead?.ad_name ?? null,
    adsetName: lead?.adset_name ?? null,
    campaignName: lead?.campaign_name ?? null,
    pageId: extra.pageId ?? null,
    fields: lead?.field_data ? (map as Prisma.InputJsonValue) : undefined,
    fetchError: extra.error ?? null,
    metaCreatedAt: lead?.created_time ? new Date(lead.created_time) : null,
  };
}

export interface ExistingInfo {
  fetchError: string | null;
  phone: string | null;
  hasFields: boolean;
  campaignName: string | null;
  formName: string | null;
  adName: string | null;
}

/** One query that tells which leads are already stored and which of them lack details. */
export async function loadExistingIndex(): Promise<Map<string, ExistingInfo>> {
  const rows = await prisma.metaLead.findMany({
    select: { leadgenId: true, fetchError: true, phone: true, campaignName: true, formName: true, adName: true, fields: true },
  });
  const map = new Map<string, ExistingInfo>();
  for (const r of rows) {
    map.set(r.leadgenId, {
      fetchError: r.fetchError,
      phone: r.phone,
      hasFields: r.fields !== null,
      campaignName: r.campaignName,
      formName: r.formName,
      adName: r.adName,
    });
  }
  return map;
}

/**
 * Insert or refresh a lead. Never overwrites status / notes that an admin has set.
 * An already stored lead is refreshed only when it lacks details that Meta now provides
 * (form answers, campaign / ad / form name) or its earlier fetch failed.
 */
export async function saveLead(data: ReturnType<typeof toLeadData>, known?: Map<string, ExistingInfo>) {
  const existing: ExistingInfo | null | undefined = known
    ? known.get(data.leadgenId)
    : await prisma.metaLead
        .findUnique({
          where: { leadgenId: data.leadgenId },
          select: { fetchError: true, phone: true, campaignName: true, formName: true, adName: true, fields: true },
        })
        .then((r) => (r ? { ...r, hasFields: r.fields !== null } : null));

  if (!existing) {
    await prisma.metaLead.create({ data: { ...data, createdAt: data.metaCreatedAt ?? undefined } });
    known?.set(data.leadgenId, {
      fetchError: data.fetchError,
      phone: data.phone,
      hasFields: data.fields !== undefined,
      campaignName: data.campaignName,
      formName: data.formName,
      adName: data.adName,
    });
    return 'created' as const;
  }

  const needsRefresh =
    !!existing.fetchError ||
    !existing.phone ||
    (!existing.hasFields && data.fields !== undefined) ||
    (!existing.campaignName && !!data.campaignName) ||
    (!existing.formName && !!data.formName) ||
    (!existing.adName && !!data.adName);
  if (!needsRefresh) return 'unchanged' as const;

  // write only values Meta actually returned, so nothing already stored is blanked out
  const update: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    if (v !== null && v !== undefined && k !== 'leadgenId') update[k] = v;
  }
  update.fetchError = data.fetchError;
  await prisma.metaLead.update({ where: { leadgenId: data.leadgenId }, data: update as Prisma.MetaLeadUpdateInput });
  return 'updated' as const;
}

export async function fetchLeadById(leadgenId: string, token: string): Promise<{ lead?: GraphLead; error?: string }> {
  let error = 'Graph API request failed';
  for (const fields of [LEAD_FIELDS_RICH, LEAD_FIELDS_BASIC]) {
    try {
      return { lead: await graph<GraphLead>(leadgenId, { fields, access_token: token }) };
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    }
  }
  return { error };
}

interface Page<T> {
  data?: T[];
  paging?: { next?: string };
}

async function* paged<T>(first: string, params: Record<string, string>, maxPages = 50): AsyncGenerator<T> {
  let next: string | undefined = first;
  let p = params;
  for (let i = 0; i < maxPages && next; i++) {
    const page: Page<T> = await graph<Page<T>>(next, p);
    for (const item of page.data ?? []) yield item;
    next = page.paging?.next;
    p = {}; // `next` already carries all query params
  }
}

export interface SyncResult {
  ok: boolean;
  error?: string;
  forms: number;
  fetched: number;
  created: number;
  updated: number;
  retried: number;
  tookMs: number;
}

/** Pull every lead of every lead form of the page from Meta and store the missing ones. */
export async function syncMetaLeads(): Promise<SyncResult> {
  const started = Date.now();
  const res: SyncResult = { ok: false, forms: 0, fetched: 0, created: 0, updated: 0, retried: 0, tookMs: 0 };
  const { pageId } = metaEnv();
  try {
    if (!pageId) throw new Error('META_PAGE_ID is not set');
    const token = await getPageToken();
    const known = await loadExistingIndex();

    for await (const form of paged<{ id: string; name?: string }>(`${GRAPH}/${pageId}/leadgen_forms`, {
      fields: 'id,name,status',
      limit: '100',
      access_token: token,
    })) {
      res.forms++;
      const extra = { pageId, formId: form.id, formName: form.name ?? null };
      const handle = async (lead: GraphLead) => {
        if (!lead.id) return;
        res.fetched++;
        const r = await saveLead(toLeadData(lead.id, lead, extra), known);
        if (r === 'created') res.created++;
        if (r === 'updated') res.updated++;
      };
      try {
        for await (const lead of paged<GraphLead>(`${GRAPH}/${form.id}/leads`, { fields: LEAD_FIELDS_RICH, limit: '100', access_token: token })) {
          await handle(lead);
        }
      } catch {
        // rich fields may be refused for tokens without ads permission: retry this form with basic fields
        for await (const lead of paged<GraphLead>(`${GRAPH}/${form.id}/leads`, { fields: LEAD_FIELDS_BASIC, limit: '100', access_token: token })) {
          await handle(lead);
        }
      }
    }

    // Re-try leads that arrived by webhook but whose details could not be fetched earlier
    const failed = await prisma.metaLead.findMany({ where: { fetchError: { not: null }, isTest: false }, take: 50 });
    for (const f of failed) {
      const { lead, error } = await fetchLeadById(f.leadgenId, token);
      if (lead) {
        await saveLead(toLeadData(f.leadgenId, lead, { pageId: f.pageId, formId: f.formId, formName: f.formName }));
        res.retried++;
      } else if (error && error !== f.fetchError) {
        await prisma.metaLead.update({ where: { id: f.id }, data: { fetchError: error } });
      }
    }
    res.ok = true;
  } catch (e) {
    res.error = e instanceof Error ? e.message : String(e);
  }
  res.tookMs = Date.now() - started;
  return res;
}

export interface Health {
  configured: { token: boolean; pageId: boolean; appId: boolean; appSecret: boolean; verifyToken: boolean; cronSecret: boolean };
  token?: { valid: boolean; type?: string; neverExpires?: boolean; expiresAt?: string | null; scopes?: string[]; error?: string };
  subscription?: { subscribed: boolean; fields?: string[]; error?: string };
  stats: { total: number; failedFetch: number; lastLeadAt: string | null };
  warnings: string[];
}

const REQUIRED_SCOPES = ['leads_retrieval', 'pages_show_list', 'pages_manage_metadata', 'pages_read_engagement'];

export async function metaHealth(): Promise<Health> {
  const e = metaEnv();
  const configured = {
    token: !!e.token,
    pageId: !!e.pageId,
    appId: !!e.appId,
    appSecret: !!e.appSecret,
    verifyToken: !!process.env.META_VERIFY_TOKEN,
    cronSecret: !!process.env.CRON_SECRET,
  };
  const warnings: string[] = [];
  if (!configured.token) warnings.push('META_PAGE_ACCESS_TOKEN is missing: new leads cannot be fetched from Meta.');
  if (!configured.pageId) warnings.push('META_PAGE_ID is missing: sync and subscription checks are disabled.');
  if (!configured.appSecret) warnings.push('META_APP_SECRET is missing: webhook signature check will reject every Meta request.');
  if (!configured.verifyToken) warnings.push('META_VERIFY_TOKEN is missing: Meta cannot verify the webhook.');
  if (!configured.cronSecret) warnings.push('CRON_SECRET is missing: the daily automatic sync is disabled.');

  const [total, failedFetch, last] = await Promise.all([
    prisma.metaLead.count({ where: { isTest: false } }),
    prisma.metaLead.count({ where: { fetchError: { not: null }, isTest: false } }),
    prisma.metaLead.findFirst({ where: { isTest: false }, orderBy: { createdAt: 'desc' }, select: { createdAt: true } }),
  ]);
  if (failedFetch > 0) warnings.push(`${failedFetch} lead(s) arrived but their details could not be fetched. Press "Sync from Meta" to retry.`);

  const health: Health = {
    configured,
    stats: { total, failedFetch, lastLeadAt: last?.createdAt.toISOString() ?? null },
    warnings,
  };

  if (configured.token && configured.appId && configured.appSecret) {
    try {
      const r = await graph<{ data: { is_valid: boolean; type?: string; expires_at?: number; data_access_expires_at?: number; scopes?: string[]; error?: { message?: string } } }>('debug_token', {
        input_token: e.token,
        access_token: `${e.appId}|${e.appSecret}`,
      });
      const d = r.data;
      const neverExpires = !d.expires_at;
      health.token = {
        valid: d.is_valid,
        type: d.type,
        neverExpires,
        expiresAt: neverExpires ? null : new Date(d.expires_at! * 1000).toISOString(),
        scopes: d.scopes,
        error: d.error?.message,
      };
      if (!d.is_valid) warnings.push('The access token is INVALID or expired. Generate a new never-expiring token and update META_PAGE_ACCESS_TOKEN.');
      else if (!neverExpires) {
        const days = Math.round((d.expires_at! * 1000 - Date.now()) / 86400000);
        warnings.push(`The access token expires in ${days} day(s). Use a System User token (never expires) to avoid interruptions.`);
      }
      const missing = REQUIRED_SCOPES.filter((s) => d.scopes && !d.scopes.includes(s));
      if (d.is_valid && missing.length) warnings.push(`Token is missing permissions: ${missing.join(', ')}.`);
    } catch (err) {
      health.token = { valid: false, error: err instanceof Error ? err.message : String(err) };
      warnings.push('Could not check the access token with Meta.');
    }
  } else if (configured.token) {
    warnings.push('Add META_APP_ID (and META_APP_SECRET) to enable token expiry checking.');
  }

  if (configured.token && configured.pageId) {
    try {
      const pt = await getPageToken();
      const r = await graph<{ data?: { id: string; subscribed_fields?: string[] }[] }>(`${e.pageId}/subscribed_apps`, { access_token: pt });
      const mine = (r.data ?? []).find((a) => !e.appId || a.id === e.appId) ?? (r.data ?? [])[0];
      const fields = mine?.subscribed_fields ?? [];
      health.subscription = { subscribed: fields.includes('leadgen'), fields };
      if (!fields.includes('leadgen')) warnings.push('The Page is NOT subscribed to leadgen events. Press "Subscribe Page" so new campaign leads arrive automatically.');
    } catch (err) {
      health.subscription = { subscribed: false, error: err instanceof Error ? err.message : String(err) };
      warnings.push('Could not read the Page subscription status.');
    }
  }
  return health;
}

export interface CampaignInfo {
  id: string;
  name: string;
  accountName: string;
  status: string;
  effectiveStatus: string;
  objective: string | null;
  startTime: string | null;
  spend: number | null;
  leads: number | null;
}

/** Lists the ad campaigns of every ad account the token can see, with live status (ACTIVE / PAUSED ...) and lifetime leads. */
export async function fetchCampaigns(): Promise<{ ok: boolean; campaigns: CampaignInfo[]; errors: string[] }> {
  const { token } = metaEnv();
  const errors: string[] = [];
  const campaigns: CampaignInfo[] = [];
  if (!token) return { ok: false, campaigns, errors: ['META_PAGE_ACCESS_TOKEN is not set'] };

  const accounts: { id: string; name?: string }[] = [];
  const extraAccount = process.env.META_AD_ACCOUNT_ID?.trim();
  if (extraAccount) accounts.push({ id: extraAccount.startsWith('act_') ? extraAccount : `act_${extraAccount}` });
  try {
    for await (const a of paged<{ id: string; name?: string }>(`${GRAPH}/me/adaccounts`, { fields: 'id,name', limit: '50', access_token: token })) {
      if (!accounts.some((x) => x.id === a.id)) accounts.push(a);
    }
  } catch (e) {
    errors.push(`Ad accounts: ${e instanceof Error ? e.message : String(e)}`);
  }
  if (accounts.length === 0 && errors.length === 0) {
    errors.push('No ad account is assigned to the system user. Add your Ad account in Business Settings > System users > Add assets.');
  }

  for (const acc of accounts) {
    try {
      const stats = new Map<string, { spend: number; leads: number }>();
      try {
        for await (const row of paged<{ campaign_id: string; spend?: string; actions?: { action_type: string; value: string }[] }>(
          `${GRAPH}/${acc.id}/insights`,
          { level: 'campaign', fields: 'campaign_id,spend,actions', date_preset: 'maximum', limit: '200', access_token: token },
          10
        )) {
          const lead = (row.actions ?? []).find((a) => a.action_type === 'lead' || a.action_type === 'onsite_conversion.lead_grouped');
          stats.set(row.campaign_id, { spend: Number(row.spend ?? 0), leads: lead ? Number(lead.value) : 0 });
        }
      } catch (e) {
        errors.push(`Insights (${acc.name ?? acc.id}): ${e instanceof Error ? e.message : String(e)}`);
      }
      for await (const c of paged<{ id: string; name: string; status: string; effective_status: string; objective?: string; start_time?: string }>(
        `${GRAPH}/${acc.id}/campaigns`,
        { fields: 'id,name,status,effective_status,objective,start_time', limit: '100', access_token: token },
        10
      )) {
        const s = stats.get(c.id);
        campaigns.push({
          id: c.id,
          name: c.name,
          accountName: acc.name ?? acc.id,
          status: c.status,
          effectiveStatus: c.effective_status,
          objective: c.objective ?? null,
          startTime: c.start_time ?? null,
          spend: s ? s.spend : null,
          leads: s ? s.leads : null,
        });
      }
    } catch (e) {
      errors.push(`Campaigns (${acc.name ?? acc.id}): ${e instanceof Error ? e.message : String(e)}`);
    }
  }
  const rank = (s: string) => (s === 'ACTIVE' ? 0 : s === 'PAUSED' ? 1 : 2);
  campaigns.sort((a, b) => rank(a.effectiveStatus) - rank(b.effectiveStatus) || (b.startTime ?? '').localeCompare(a.startTime ?? ''));
  return { ok: errors.length === 0 || campaigns.length > 0, campaigns, errors };
}

export async function subscribePage(): Promise<{ ok: boolean; error?: string }> {
  try {
    const { pageId } = metaEnv();
    if (!pageId) throw new Error('META_PAGE_ID is not set');
    const token = await getPageToken();
    await graph(`${pageId}/subscribed_apps`, { subscribed_fields: 'leadgen', access_token: token }, 'POST');
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}
