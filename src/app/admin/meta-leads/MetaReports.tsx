'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BarChart3, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';

export interface ReportLead {
  status: string;
  campaignName: string | null;
  createdAt: string;
}

interface Campaign {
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

interface Props {
  leads: ReportLead[];
  monthFilter: string;
  campaignFilter: string;
  live?: boolean;
  refreshKey?: number;
  onMonth: (m: string) => void;
  onCampaign: (c: string) => void;
}

const CAMPAIGN_POLL_MS = 30_000;

export const monthKey = (iso: string) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
  }).format(new Date(iso));

const monthLabel = (k: string) => {
  const [y, m] = k.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-IN', {
    timeZone: 'UTC',
    month: 'long',
    year: 'numeric',
  });
};

const fmtDate = (iso: string | number | null) =>
  iso ? new Date(iso).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium' }) : '-';

const stateStyle = (s: string) =>
  s === 'ACTIVE'
    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
    : s === 'PAUSED'
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-slate-100 text-slate-500 border-slate-200';

export default function MetaReports({
  leads,
  monthFilter,
  campaignFilter,
  live = true,
  refreshKey = 0,
  onMonth,
  onCampaign,
}: Props) {
  const [open, setOpen] = useState(true);
  const [campaigns, setCampaigns] = useState<Campaign[] | null>(null);
  const [campErrors, setCampErrors] = useState<string[]>([]);
  const [loadingCamp, setLoadingCamp] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchingRef = useRef(false);
  const lastFetchAtRef = useRef(0);
  const prevLeadCountRef = useRef<number | null>(null);

  const loadCampaigns = useCallback(async () => {
    if (fetchingRef.current) return;
    fetchingRef.current = true;
    setLoadingCamp(true);
    try {
      const res = await fetch('/api/admin/meta-leads/campaigns', { cache: 'no-store' });
      const r = await res.json();
      setCampaigns(r.campaigns ?? []);
      setCampErrors(r.errors ?? (r.error ? [r.error] : []));
      lastFetchAtRef.current = Date.now();
      setLastUpdated(
        new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    } catch {
      setCampErrors(['Could not reach Meta for the campaign list']);
    } finally {
      fetchingRef.current = false;
      setLoadingCamp(false);
    }
  }, []);

  // Initial load + explicit refreshKey trigger (from top Refresh button or Sync/Import)
  useEffect(() => {
    const t = setTimeout(loadCampaigns, 0);
    return () => clearTimeout(t);
  }, [loadCampaigns, refreshKey]);

  // Periodic live polling for campaign status, spend & active count + tab visibility resume
  useEffect(() => {
    if (!live) return;
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        loadCampaigns();
      }
    }, CAMPAIGN_POLL_MS);

    const onVisibility = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastFetchAtRef.current > 15_000) {
        loadCampaigns();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [live, loadCampaigns]);

  // Auto-refresh campaign metrics whenever stored lead count changes (e.g. live webhook / sync)
  useEffect(() => {
    if (prevLeadCountRef.current === null) {
      prevLeadCountRef.current = leads.length;
      return;
    }
    if (prevLeadCountRef.current === leads.length) return;
    prevLeadCountRef.current = leads.length;
    const t = setTimeout(loadCampaigns, 300);
    return () => clearTimeout(t);
  }, [leads.length, loadCampaigns]);

  const months = useMemo(() => {
    const m = new Map<string, { total: number; NEW: number; CONTACTED: number; QUALIFIED: number; JUNK: number }>();
    for (const l of leads) {
      const k = monthKey(l.createdAt);
      const row = m.get(k) ?? { total: 0, NEW: 0, CONTACTED: 0, QUALIFIED: 0, JUNK: 0 };
      row.total++;
      if (l.status in row) row[l.status as 'NEW']++;
      m.set(k, row);
    }
    return [...m.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [leads]);

  const maxMonth = Math.max(1, ...months.map(([, r]) => r.total));

  // Campaigns found in stored leads, joined with live Meta status by trimmed campaign name
  const rows = useMemo(() => {
    const stored = new Map<string, { count: number; first: string; last: string }>();
    for (const l of leads) {
      const name = (l.campaignName || '').trim() || '(no campaign name)';
      const s = stored.get(name);
      if (!s) stored.set(name, { count: 1, first: l.createdAt, last: l.createdAt });
      else {
        s.count++;
        if (l.createdAt < s.first) s.first = l.createdAt;
        if (l.createdAt > s.last) s.last = l.createdAt;
      }
    }
    const liveMap = new Map((campaigns ?? []).map((c) => [c.name.trim(), c]));
    const names = new Set<string>([...stored.keys(), ...liveMap.keys()]);
    return [...names]
      .map((name) => ({ name, stored: stored.get(name), live: liveMap.get(name) }))
      .sort((a, b) => {
        const ra = a.live?.effectiveStatus === 'ACTIVE' ? 0 : 1;
        const rb = b.live?.effectiveStatus === 'ACTIVE' ? 0 : 1;
        return ra - rb || (b.stored?.last ?? '').localeCompare(a.stored?.last ?? '');
      });
  }, [leads, campaigns]);

  const activeCount = (campaigns ?? []).filter((c) => c.effectiveStatus === 'ACTIVE').length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between px-4 py-3 cursor-pointer">
        <span className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
          <BarChart3 size={14} /> Reports: month-wise leads &amp; campaigns
          {campaigns && (
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
              {activeCount} active campaign(s)
            </span>
          )}
        </span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {open && (
        <div className="grid gap-4 border-t border-slate-100 p-4 lg:grid-cols-2">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Leads per month</p>
              {monthFilter && (
                <button onClick={() => onMonth('')} className="text-[10px] font-bold text-indigo-600 cursor-pointer">
                  Clear month filter
                </button>
              )}
            </div>
            <div className="max-h-72 overflow-y-auto rounded-xl border border-slate-100">
              <table className="w-full text-left text-[11px]">
                <thead className="sticky top-0 bg-slate-50 text-[10px] uppercase text-slate-500">
                  <tr>
                    <th className="px-3 py-2">Month</th>
                    <th className="px-3 py-2">Leads</th>
                    <th className="px-3 py-2">New</th>
                    <th className="px-3 py-2">Contacted</th>
                    <th className="px-3 py-2">Qualified</th>
                    <th className="px-3 py-2">Junk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {months.map(([k, r]) => (
                    <tr
                      key={k}
                      onClick={() => onMonth(monthFilter === k ? '' : k)}
                      className={`cursor-pointer hover:bg-slate-50 ${monthFilter === k ? 'bg-indigo-50' : ''}`}
                    >
                      <td className="px-3 py-2 font-semibold text-slate-800">{monthLabel(k)}</td>
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          <span className="w-8 font-bold text-slate-900">{r.total}</span>
                          <span className="block h-1.5 rounded-full bg-indigo-400" style={{ width: `${(r.total / maxMonth) * 70}px` }} />
                        </div>
                      </td>
                      <td className="px-3 py-2 text-indigo-700">{r.NEW}</td>
                      <td className="px-3 py-2 text-amber-700">{r.CONTACTED}</td>
                      <td className="px-3 py-2 text-emerald-700">{r.QUALIFIED}</td>
                      <td className="px-3 py-2 text-slate-500">{r.JUNK}</td>
                    </tr>
                  ))}
                  {months.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-3 py-6 text-center text-slate-400">
                        No leads yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="mt-1 text-[10px] text-slate-400">Click a month to filter the lead list below.</p>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Campaigns (live status from Meta)</p>
              <div className="flex items-center gap-2.5">
                {campaignFilter && (
                  <button onClick={() => onCampaign('')} className="text-[10px] font-bold text-indigo-600 cursor-pointer">
                    Clear campaign filter
                  </button>
                )}
                {lastUpdated && (
                  <span className="text-[10px] text-slate-400 font-medium">
                    {live ? 'Auto • ' : ''}
                    {lastUpdated}
                  </span>
                )}
                <button onClick={loadCampaigns} title="Refresh campaign status" className="text-slate-500 hover:text-slate-800 cursor-pointer">
                  <RefreshCw size={12} className={loadingCamp ? 'animate-spin' : ''} />
                </button>
              </div>
            </div>
            {campErrors.length > 0 && (
              <ul className="mb-2 space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-2 text-[10px] font-medium text-amber-800">
                {campErrors.map((e) => (
                  <li key={e}>• {e}</li>
                ))}
              </ul>
            )}
            <div className="max-h-72 overflow-y-auto rounded-xl border border-slate-100">
              <table className="w-full text-left text-[11px]">
                <thead className="sticky top-0 bg-slate-50 text-[10px] uppercase text-slate-500">
                  <tr>
                    <th className="px-3 py-2">Campaign</th>
                    <th className="px-3 py-2">Status</th>
                    <th className="px-3 py-2">Leads</th>
                    <th className="px-3 py-2">Period</th>
                    <th className="px-3 py-2">Spend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((r) => (
                    <tr
                      key={r.name}
                      onClick={() => onCampaign(campaignFilter === r.name ? '' : r.name)}
                      className={`cursor-pointer hover:bg-slate-50 ${campaignFilter === r.name ? 'bg-indigo-50' : ''}`}
                    >
                      <td className="px-3 py-2 font-semibold text-slate-800">{r.name}</td>
                      <td className="px-3 py-2">
                        {r.live ? (
                          <span className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${stateStyle(r.live.effectiveStatus)}`}>
                            {r.live.effectiveStatus}
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400">{campaigns ? 'not in ad account' : '...'}</span>
                        )}
                      </td>
                      <td className="px-3 py-2">
                        <span className="font-bold text-slate-900">{r.stored?.count ?? 0}</span>
                        {r.live?.leads != null && r.live.leads !== (r.stored?.count ?? 0) && (
                          <span className="block text-[10px] font-medium text-slate-400">Meta: {r.live.leads}</span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2 text-slate-500">
                        {r.stored ? `${fmtDate(r.stored.first)} - ${fmtDate(r.stored.last)}` : fmtDate(r.live?.startTime ?? null)}
                      </td>
                      <td className="px-3 py-2 text-slate-600">{r.live?.spend != null ? `₹${Math.round(r.live.spend).toLocaleString('en-IN')}` : '-'}</td>
                    </tr>
                  ))}
                  {rows.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-3 py-6 text-center text-slate-400">
                        No campaigns found yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="mt-1 text-[10px] text-slate-400">
              Status comes live from Meta (ACTIVE means the ad is running now) and auto-refreshes every 30s. Click a campaign to filter the lead list below.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
