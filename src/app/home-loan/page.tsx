'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { LOCATIONS } from '@/types';
import { Home, CheckCircle2, IndianRupee, ShieldCheck } from 'lucide-react';

const LOAN_TYPES = ['Home Loan Eligibility','Home Loan Balance Transfer','Loan Against Property','Plot / Construction Loan'];

function HomeLoanInner() {
  const { user } = useAuth();
  const sp = useSearchParams();
  const [form, setForm] = useState({ name:'', phone:'', location:'Delhi', loanType: sp.get('service') || LOAN_TYPES[0], amount:'', notes:'' });
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [sending, setSending] = useState(false);

  useEffect(() => {
    const s = sp.get('service'); const loc = sp.get('location');
    setForm(f => ({ ...f, loanType: s || f.loanType, location: loc || f.location }));
  }, [sp]);
  useEffect(() => { if (user) setForm(f => ({ ...f, name: user.name, phone: user.phone || '' })); }, [user]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setSending(true); setErr(''); setMsg('');
    const r = await fetch('/api/bookings', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({
      type: 'loan', itemId: 'home-loan', itemName: `${form.loanType} - Home Loan Assistance`,
      name: form.name, phone: form.phone, location: form.location, date: new Date().toISOString().slice(0,10), notes: `Amount: ${form.amount || 'N/A'}. ${form.notes || ''}`,
    }) });
    const d = await r.json();
    setSending(false);
    if (!r.ok) { setErr(d.error || 'Failed'); return; }
    setMsg('Home loan request submitted! Our loan partner will call you shortly.');
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-emerald-700 to-teal-900 text-white">
        <div className="container-main py-10 sm:py-14">
          <span className="text-emerald-200 font-semibold text-sm">Easy Home Financing</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2">Home Loan Assistance</h1>
          <p className="text-emerald-100 mt-2 max-w-2xl">Get the best home loan rates, eligibility checks and balance transfer assistance across Delhi NCR.</p>
        </div>
      </div>

      <div className="container-main py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-card p-6">
          <h2 className="font-display text-xl font-bold text-slate-900">Request a Callback</h2>
          {msg && <div className="mt-4 bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm">{msg}</div>}
          <form onSubmit={submit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className="label">Full Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
              <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required /></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className="label">Loan Type</label><select className="input" value={form.loanType} onChange={e=>setForm({...form,loanType:e.target.value})}>{LOAN_TYPES.map(t=><option key={t} value={t}>{t}</option>)}</select></div>
              <div><label className="label">City</label><select className="input" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
            </div>
            <div><label className="label">Loan Amount Required (₹)</label><input className="input" type="number" placeholder="e.g. 5000000" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} required /></div>
            <div><label className="label">Notes (optional)</label><textarea className="input min-h-[90px]" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Property budget, salary, existing loans..." /></div>
            {err && <p className="text-sm text-red-600">{err}</p>}
            <button disabled={sending} className="btn-primary">{sending ? 'Submitting...' : 'Request Callback'}</button>
          </form>
        </div>

        <div className="space-y-4">
          {[
            { icon: Home, title: 'Lowest Interest Rates', text: 'Compare offers from leading banks & NBFCs and get the best rate for your profile.' },
            { icon: IndianRupee, title: 'Free Eligibility Check', text: 'Know how much loan you qualify for before you finalize a property.' },
            { icon: ShieldCheck, title: 'End-to-End Support', text: 'From documentation to disbursal, our partner handles it all for you.' },
          ].map(x => { const Icon = x.icon; return (
            <div key={x.title} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center"><Icon size={20} /></div>
              <h3 className="font-semibold text-slate-900 mt-3">{x.title}</h3>
              <p className="text-sm text-slate-500 mt-1">{x.text}</p>
            </div>
          ); })}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
            <h3 className="font-semibold text-slate-900 mb-2">Why choose us?</h3>
            <ul className="space-y-2">
              {['100% free consultation','Verified bank partners','Quick approval support','Transparent process'].map(t => (
                <li key={t} className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle2 size={16} className="text-emerald-500" /> {t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomeLoanPage() {
  return <Suspense fallback={<div className="container-main py-20 text-center">Loading...</div>}><HomeLoanInner /></Suspense>;
}
