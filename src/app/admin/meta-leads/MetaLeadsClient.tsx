'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'react-hot-toast';
import MetaToolsPanel from './MetaToolsPanel';
import MetaReports, { monthKey } from './MetaReports';
import { Radio, RefreshCw, Phone, Mail, MapPin, Search, FlaskConical, Volume2, VolumeX, AlertTriangle, Download } from 'lucide-react';

interface MetaLead {
  id: string;
  leadgenId: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  city: string | null;
  formId: string | null;
  formName: string | null;
  adName: string | null;
  adsetName: string | null;
  campaignName: string | null;
  fields: Record<string, string> | null;
  fetchError: string | null;
  status: string;
  notes: string | null;
  isTest: boolean;
  createdAt: string;
}

const STATUSES = ['NEW', 'CONTACTED', 'QUALIFIED', 'JUNK'] as const;
const POLL_MS = 5000;

const statusStyle: Record<string, string> = {
  NEW: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  CONTACTED: 'bg-amber-50 text-amber-700 border-amber-200',
  QUALIFIED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  JUNK: 'bg-slate-100 text-slate-500 border-slate-200',
};

// Fields already shown in their own columns; everything else the visitor filled in the form is listed as "Form answers"
const BASIC_KEYS = new Set([
  'full_name', 'name', 'first_name', 'last_name', 'lead_name', 'customer_name',
  'phone_number', 'phone', 'mobile', 'mobile_number', 'contact', 'contact_number', 'whatsapp_number',
  'email', 'email_address', 'city',
  'id', 'lead_id', 'leadgen_id', 'created_time', 'created', 'date', 'lead_date', 'created_at', 'time',
  'campaign_name', 'campaign', 'ad_name', 'ad', 'adset_name', 'ad_set_name', 'form_name', 'form',
]);

const MAX_ANSWER_COLS = 6;

const human = (k: string) => k.replace(/_/g, ' ').replace(/\s+/g, ' ').trim();

/** [rawQuestionKey, answer] pairs of one lead (basic contact fields excluded). */
function answers(l: MetaLead): [string, string][] {
  if (!l.fields) return [];
  return Object.entries(l.fields)
    .filter(([k, v]) => !BASIC_KEYS.has(k) && v !== null && v !== undefined && String(v).trim() !== '')
    .map(([k, v]) => [k, String(v).replace(/_/g, ' ')] as [string, string]);
}

function beep() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.value = 0.08;
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {
    /* audio not available */
  }
}

export default function MetaLeadsClient() {
  const [leads, setLeads] = useState<MetaLead[]>([]);
  const [newCount, setNewCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [live, setLive] = useState(true);
  const [sound, setSound] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [monthFilter, setMonthFilter] = useState('');
  const [campaignFilter, setCampaignFilter] = useState('');
  const [reportsRefreshKey, setReportsRefreshKey] = useState(0);
  const [flash, setFlash] = useState<Set<string>>(new Set());
  const knownIds = useRef<Set<string>>(new Set());
  const firstLoad = useRef(true);
  const soundRef = useRef(sound);
  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/meta-leads', { cache: 'no-store' });
      if (res.status === 401) {
        setError('Session expired. Please log in again.');
        return;
      }
      const data = await res.json();
      if (!data.success) {
        setError(data.message || 'Could not load leads');
        return;
      }
      setError(null);
      const incoming: MetaLead[] = data.leads;
      const fresh = incoming.filter((l) => !knownIds.current.has(l.id));
      incoming.forEach((l) => knownIds.current.add(l.id));
      if (!firstLoad.current && fresh.length > 0) {
        toast.success(`${fresh.length} new Meta lead${fresh.length > 1 ? 's' : ''}: ${fresh[0].name || fresh[0].phone || 'Unknown'}`);
        if (soundRef.current) beep();
        setFlash(new Set(fresh.map((l) => l.id)));
        setTimeout(() => setFlash(new Set()), 6000);
      }
      firstLoad.current = false;
      setLeads(incoming);
      setNewCount(data.newCount);
    } catch {
      setError('Network error while loading leads');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const first = setTimeout(load, 0);
    if (!live) return () => clearTimeout(first);
    const t = setInterval(() => {
      if (document.visibilityState === 'visible') load();
    }, POLL_MS);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, [live, load]);

  const reloadSilently = useCallback(() => {
    firstLoad.current = true; // do not toast/beep for bulk-added leads
    load();
    setReportsRefreshKey((k) => k + 1);
  }, [load]);

  const handleManualRefresh = useCallback(() => {
    load();
    setReportsRefreshKey((k) => k + 1);
  }, [load]);

  const patch = async (id: string, body: { status?: string; notes?: string }) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...body } : l)));
    const res = await fetch('/api/admin/meta-leads', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...body }),
    });
    if (!res.ok) toast.error('Could not save change');
    else if (body.status) load();
  };

  const sendTest = async () => {
    const res = await fetch('/api/admin/meta-leads', { method: 'POST' });
    if (!res.ok) toast.error('Test lead failed');
    else load();
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      if (statusFilter !== 'ALL' && l.status !== statusFilter) return false;
      if (monthFilter && monthKey(l.createdAt) !== monthFilter) return false;
      if (campaignFilter && ((l.campaignName || '').trim() || '(no campaign name)') !== campaignFilter) return false;
      if (!q) return true;
      return [l.name, l.phone, l.email, l.city, l.campaignName, l.adName, l.formName, ...answers(l).map(([, v]) => v)].some((v) =>
        v?.toLowerCase().includes(q)
      );
    });
  }, [leads, search, statusFilter, monthFilter, campaignFilter]);

  // Exports the leads currently shown (search, status, month and campaign filters applied); each form question gets its own column.
  const exportExcel = async () => {
    try {
      const XLSX = await import('xlsx');
      const questions = [...new Set(filtered.flatMap((l) => answers(l).map(([k]) => k)))];
      const headers = [
        'Received', 'Name', 'Phone', 'Email', 'City', 'Status', 'Notes',
        'Campaign', 'Ad set', 'Ad', 'Form', ...questions.map(human), 'Test lead',
      ];
      const rows = filtered.map((l) => {
        const a = new Map(answers(l));
        return [
          new Date(l.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
          l.name, l.phone, l.email, l.city, l.status, l.notes,
          l.campaignName, l.adsetName, l.adName, l.formName,
          ...questions.map((k) => a.get(k)),
          l.isTest ? 'Yes' : '',
        ].map((v) => v ?? '');
      });
      const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
      ws['!cols'] = headers.map(() => ({ wch: 22 }));
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Meta Leads');
      XLSX.writeFile(wb, `Sikho_Business_Meta_Leads_${new Date().toISOString().split('T')[0]}.xlsx`);
      toast.success(`${filtered.length} leads Excel mein download ho gayi`);
    } catch {
      toast.error('Excel download nahi ho paya');
    }
  };

  // Each form question becomes its own column: the most common questions first, the rest go to "Other answers"
  const answerCols = useMemo(() => {
    const freq = new Map<string, number>();
    for (const l of filtered) for (const [k] of answers(l)) freq.set(k, (freq.get(k) ?? 0) + 1);
    return [...freq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, MAX_ANSWER_COLS)
      .map(([k]) => k);
  }, [filtered]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { ALL: leads.length };
    STATUSES.forEach((s) => (c[s] = leads.filter((l) => l.status === s).length));
    return c;
  }, [leads]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Radio size={20} className={live ? 'text-emerald-500 animate-pulse' : 'text-slate-400'} />
            Meta Leads <span className="text-xs font-bold text-slate-400">(Facebook &amp; Instagram, live)</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Leads from your Meta lead ads appear here within seconds. {newCount} new, {leads.length} total.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSound((s) => !s)}
            title={sound ? 'Mute alert sound' : 'Unmute alert sound'}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
          <button
            onClick={() => setLive((v) => !v)}
            className={`px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
              live ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-white border-slate-200 text-slate-600'
            }`}
          >
            {live ? 'Live: ON' : 'Live: OFF'}
          </button>
          <button
            onClick={handleManualRefresh}
            title="Refresh now"
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <RefreshCw size={15} />
          </button>
          <button
            onClick={exportExcel}
            disabled={filtered.length === 0}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
          >
            <Download size={14} /> Download Excel ({filtered.length})
          </button>
          <button
            onClick={sendTest}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <FlaskConical size={14} /> Send test lead
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
          <AlertTriangle size={14} /> {error}
        </div>
      )}

      <MetaToolsPanel onChanged={reloadSilently} live={live} />

      <MetaReports
        leads={leads}
        monthFilter={monthFilter}
        campaignFilter={campaignFilter}
        live={live}
        refreshKey={reportsRefreshKey}
        onMonth={setMonthFilter}
        onCampaign={setCampaignFilter}
      />

      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-52">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, email, city, campaign..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-indigo-400"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['ALL', ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                statusFilter === s ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {s} ({counts[s] ?? 0})
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Received</th>
                <th className="px-4 py-3">Lead</th>
                <th className="px-4 py-3">Contact</th>
                {answerCols.map((k) => (
                  <th key={k} className="px-4 py-3 min-w-36 max-w-56 normal-case tracking-normal align-bottom" title={human(k)}>
                    <span className="line-clamp-3 text-[10px] font-bold leading-tight">{human(k)}</span>
                  </th>
                ))}
                <th className="px-4 py-3">Other answers</th>
                <th className="px-4 py-3">Campaign / Ad</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading && (
                <tr>
                  <td colSpan={6 + answerCols.length} className="px-4 py-10 text-center text-slate-400">Loading...</td>
                </tr>
              )}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={6 + answerCols.length} className="px-4 py-12 text-center text-slate-400">
                    No Meta leads yet. New leads from your Facebook/Instagram lead ads will show up here automatically.
                  </td>
                </tr>
              )}
              {filtered.map((l) => (
                <tr key={l.id} className={`transition-colors ${flash.has(l.id) ? 'bg-emerald-50' : 'hover:bg-slate-50/80'}`}>
                  <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                    {new Date(l.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-bold text-slate-900">{l.name || 'Unknown'}</p>
                    {l.isTest && <span className="text-[9px] font-bold text-violet-600">TEST</span>}
                    {l.fetchError && (
                      <p className="text-[10px] text-rose-600 max-w-48 truncate" title={l.fetchError}>
                        Details not fetched: {l.fetchError}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3 space-y-0.5">
                    {l.phone && (
                      <a href={`tel:${l.phone}`} className="flex items-center gap-1.5 text-indigo-700 font-semibold hover:underline">
                        <Phone size={11} /> {l.phone}
                      </a>
                    )}
                    {l.email && (
                      <p className="flex items-center gap-1.5 text-slate-600"><Mail size={11} /> {l.email}</p>
                    )}
                    {l.city && (
                      <p className="flex items-center gap-1.5 text-slate-500"><MapPin size={11} /> {l.city}</p>
                    )}
                  </td>
                  {answerCols.map((k) => {
                    const v = l.fields?.[k];
                    return (
                      <td key={k} className="px-4 py-3 text-[11px] font-semibold capitalize text-slate-700">
                        {v ? String(v).replace(/_/g, ' ') : <span className="font-normal text-slate-300">-</span>}
                      </td>
                    );
                  })}
                  <td className="px-4 py-3 min-w-40">
                    {answers(l).filter(([k]) => !answerCols.includes(k)).length === 0 ? (
                      <span className="text-slate-300">-</span>
                    ) : (
                      <dl className="space-y-0.5">
                        {answers(l)
                          .filter(([k]) => !answerCols.includes(k))
                          .map(([k, v]) => (
                            <div key={k} className="text-[11px] leading-snug">
                              <dt className="inline text-slate-400">{human(k)}: </dt>
                              <dd className="inline font-semibold text-slate-700">{v}</dd>
                            </div>
                          ))}
                      </dl>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    <p className="font-semibold">{l.campaignName || '-'}</p>
                    <p className="text-[10px] text-slate-400">{[l.adsetName, l.adName].filter(Boolean).join(' / ')}</p>
                    {l.formName && <p className="text-[10px] text-slate-400">Form: {l.formName}</p>}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={l.status}
                      onChange={(e) => patch(l.id, { status: e.target.value })}
                      className={`px-2 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${statusStyle[l.status] ?? ''}`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <input
                      defaultValue={l.notes ?? ''}
                      onBlur={(e) => e.target.value !== (l.notes ?? '') && patch(l.id, { notes: e.target.value })}
                      placeholder="Add note..."
                      className="w-44 px-2 py-1 rounded-lg border border-slate-200 text-[11px] outline-none focus:border-indigo-400"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
