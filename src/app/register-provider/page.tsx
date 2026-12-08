'use client';
import { useState } from 'react';
import { LOCATIONS } from '@/types';

export default function RegisterProviderPage() {
  const [form, setForm] = useState({ name:'', service:'Plumber', phone:'', email:'', location:'Delhi', experience:'', description:'' });
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setErr(''); setMsg('');
    const r = await fetch('/api/providers', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) });
    const d = await r.json(); setLoading(false);
    if (!r.ok) { setErr(d.error || 'Failed'); return; }
    setMsg('Registration submitted! Admin will review and approve your profile.');
    setForm({ name:'', service:'Plumber', phone:'', email:'', location:'Delhi', experience:'', description:'' });
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="container-main max-w-2xl">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6 sm:p-8">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">Register as Service Provider</h1>
          <p className="text-slate-500 mt-1 text-sm">Offer your services (plumber, electrician, driver, interiors, etc.) to customers across Delhi NCR.</p>
          {msg && <div className="mt-4 bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm">{msg}</div>}
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div><label className="label">Full Name / Business Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className="label">Service</label><select className="input" value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>
                {['Plumber','Electrician','Car Driver','Carpenter','Painter','AC Repair','Cleaning','Pest Control','Interior Designer','Shifting','Other'].map(s=><option key={s} value={s}>{s}</option>)}
              </select></div>
              <div><label className="label">City</label><select className="input" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required /></div>
              <div><label className="label">Email (optional)</label><input className="input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
            </div>
            <div><label className="label">Experience</label><input className="input" value={form.experience} onChange={e=>setForm({...form,experience:e.target.value})} placeholder="e.g. 5 years" /></div>
            <div><label className="label">About your service</label><textarea className="input min-h-[100px]" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} /></div>
            {err && <p className="text-sm text-red-600">{err}</p>}
            <button disabled={loading} className="btn-primary">{loading ? 'Submitting...' : 'Register'}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
