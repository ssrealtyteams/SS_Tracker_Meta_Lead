'use client';

import { FormEvent, useState } from 'react';
import toast from 'react-hot-toast';

export default function ChangePasswordCard() {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (next !== confirm) return void toast.error('Dono naye password match nahi kar rahe.');
    setSaving(true);
    try {
      const res = await fetch('/api/admin/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ current, next }),
      });
      const data = await res.json();
      if (!data.ok) return void toast.error(data.error || 'Password change nahi hua.');
      setCurrent('');
      setNext('');
      setConfirm('');
      toast.success('Password badal gaya.');
    } catch {
      toast.error('Password change nahi hua. Dobara try karein.');
    } finally {
      setSaving(false);
    }
  }

  const fields = [
    { label: 'Current password', value: current, set: setCurrent, auto: 'current-password' },
    { label: 'Naya password (min 10)', value: next, set: setNext, auto: 'new-password' },
    { label: 'Naya password dobara', value: confirm, set: setConfirm, auto: 'new-password' },
  ];

  return (
    <form onSubmit={submit} className="mx-4 sm:mx-6 my-6 max-w-md space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <h2 className="text-base font-bold text-slate-900">Change Admin Password</h2>
      {fields.map((f) => (
        <label key={f.label} className="block text-xs font-bold text-slate-600">
          {f.label}
          <input
            type="password"
            required
            autoComplete={f.auto}
            value={f.value}
            onChange={(e) => f.set(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-900"
          />
        </label>
      ))}
      <button type="submit" disabled={saving} className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white disabled:opacity-60 cursor-pointer">
        {saving ? 'Saving...' : 'Update Password'}
      </button>
    </form>
  );
}
