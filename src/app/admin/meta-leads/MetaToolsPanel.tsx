'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'react-hot-toast';
import { CheckCircle2, AlertTriangle, XCircle, CloudDownload, BellRing, FileSpreadsheet, ChevronDown, ChevronUp } from 'lucide-react';

interface Health {
  configured: Record<string, boolean>;
  token?: { valid: boolean; type?: string; neverExpires?: boolean; expiresAt?: string | null; scopes?: string[]; error?: string };
  subscription?: { subscribed: boolean; fields?: string[]; error?: string };
  stats: { total: number; failedFetch: number; lastLeadAt: string | null };
  warnings: string[];
}

const AUTO_SYNC_MS = 2 * 60 * 1000;

export default function MetaToolsPanel({
  onChanged,
  live = true,
}: {
  onChanged: (silent: boolean) => void;
  live?: boolean;
}) {
  const [health, setHealth] = useState<Health | null>(null);
  const [open, setOpen] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const loadHealth = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/meta-leads/health', { cache: 'no-store' });
      if (res.ok) setHealth(await res.json());
    } catch {
      /* ignore */
    }
  }, []);

  const sync = useCallback(
    async (silent: boolean) => {
      if (!silent) setBusy('sync');
      try {
        const res = await fetch('/api/admin/meta-leads/sync', { method: 'POST' });
        const r = await res.json();
        if (r.ok) {
          if (!silent) toast.success(`Synced: ${r.created} new, ${r.updated + r.retried} updated (${r.fetched} checked in ${r.forms} forms)`);
          else if (r.created > 0) toast.success(`${r.created} missed lead(s) recovered from Meta`);
          onChanged(true);
        } else if (!silent) toast.error(r.error || 'Sync failed');
      } catch {
        if (!silent) toast.error('Sync failed');
      } finally {
        if (!silent) setBusy(null);
        loadHealth();
      }
    },
    [loadHealth, onChanged]
  );

  useEffect(() => {
    const t0 = setTimeout(() => {
      loadHealth();
      sync(true);
    }, 0);
    if (!live) return () => clearTimeout(t0);
    const t = setInterval(() => {
      if (document.visibilityState === 'visible') sync(true);
    }, AUTO_SYNC_MS);
    return () => {
      clearTimeout(t0);
      clearInterval(t);
    };
  }, [live, loadHealth, sync]);

  const subscribe = async () => {
    setBusy('sub');
    const r = await (await fetch('/api/admin/meta-leads/subscribe', { method: 'POST' })).json();
    if (r.ok) toast.success('Page subscribed to new lead events');
    else toast.error(r.error || 'Subscribe failed');
    setBusy(null);
    loadHealth();
  };

  const importFile = async (file: File) => {
    setBusy('import');
    try {
      const XLSX = await import('xlsx');
      const wb = XLSX.read(await file.arrayBuffer(), { type: 'array', cellDates: true });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { raw: false, defval: '' });
      if (rows.length === 0) {
        toast.error('The file has no rows');
        return;
      }
      let inserted = 0;
      let duplicates = 0;
      let skipped = 0;
      for (let i = 0; i < rows.length; i += 500) {
        const res = await fetch('/api/admin/meta-leads/import', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ rows: rows.slice(i, i + 500) }),
        });
        const r = await res.json();
        if (!r.success) throw new Error(r.message || 'Import failed');
        inserted += r.inserted;
        duplicates += r.duplicates;
        skipped += r.skipped;
      }
      toast.success(`Imported ${inserted} leads (${duplicates} already present, ${skipped} skipped)`);
      onChanged(true);
      loadHealth();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Import failed');
    } finally {
      setBusy(null);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const tokenOk = health?.token?.valid;
  const subOk = health?.subscription?.subscribed;
  const chip = (ok: boolean | undefined, label: string, detail?: string) => (
    <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
      {ok === undefined ? (
        <AlertTriangle size={15} className="mt-0.5 shrink-0 text-amber-500" />
      ) : ok ? (
        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-500" />
      ) : (
        <XCircle size={15} className="mt-0.5 shrink-0 text-rose-500" />
      )}
      <div>
        <p className="text-[11px] font-bold text-slate-800">{label}</p>
        {detail && <p className="text-[10px] text-slate-500">{detail}</p>}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between px-4 py-3 cursor-pointer">
        <span className="text-xs font-extrabold text-slate-800">
          Connection health &amp; tools
          {health && health.warnings.length > 0 && (
            <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700">{health.warnings.length} warning(s)</span>
          )}
        </span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {open && (
        <div className="space-y-3 border-t border-slate-100 p-4">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {chip(
              tokenOk,
              'Access token',
              health?.token
                ? health.token.valid
                  ? health.token.neverExpires
                    ? 'Valid, never expires'
                    : `Valid until ${new Date(health.token.expiresAt!).toLocaleDateString('en-IN')}`
                  : health.token.error || 'Invalid or expired'
                : health?.configured.token
                  ? 'Add META_APP_ID to check expiry'
                  : 'Not configured'
            )}
            {chip(
              subOk,
              'New-lead subscription',
              health?.subscription ? (subOk ? 'Page subscribed: every new campaign is covered' : health.subscription.error || 'Page not subscribed') : 'Needs META_PAGE_ID + token'
            )}
            {chip(health ? health.configured.appSecret && health.configured.verifyToken : undefined, 'Webhook secrets', 'META_APP_SECRET + META_VERIFY_TOKEN')}
            {chip(
              health ? health.stats.failedFetch === 0 : undefined,
              `${health?.stats.total ?? 0} real leads stored`,
              health?.stats.lastLeadAt ? `Last: ${new Date(health.stats.lastLeadAt).toLocaleString('en-IN')}` : 'None yet'
            )}
          </div>

          {health && health.warnings.length > 0 && (
            <ul className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] font-medium text-amber-800">
              {health.warnings.map((w) => (
                <li key={w}>• {w}</li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              disabled={!!busy}
              onClick={() => sync(false)}
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
            >
              <CloudDownload size={14} /> {busy === 'sync' ? 'Syncing...' : 'Sync from Meta (all past leads)'}
            </button>
            <button
              disabled={!!busy}
              onClick={subscribe}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              <BellRing size={14} /> {busy === 'sub' ? 'Subscribing...' : 'Subscribe Page'}
            </button>
            <button
              disabled={!!busy}
              onClick={() => fileRef.current?.click()}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              <FileSpreadsheet size={14} /> {busy === 'import' ? 'Importing...' : 'Import Excel / CSV'}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])}
            />
          </div>
          <p className="text-[10px] text-slate-400">
            Auto-sync runs every 2 minutes while this page is open and once every night, so a missed webhook never loses a lead. Excel
            columns recognised: name, phone, email, city, campaign, ad, form, created time (Meta export works as is). Duplicates are skipped.
          </p>
        </div>
      )}
    </div>
  );
}
