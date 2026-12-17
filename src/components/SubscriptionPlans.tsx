'use client';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { CheckCircle2, Crown } from 'lucide-react';

const plans = [
  { name: 'GOLD', price: '₹999/mo', color: 'border-amber-300 bg-amber-50', badge: 'bg-amber-100 text-amber-800', features: ['Get customer leads', 'Basic priority', 'City-wise leads', 'Email support'] },
  { name: 'DIAMOND', price: '₹2,499/mo', color: 'border-sky-300 bg-sky-50', badge: 'bg-sky-100 text-sky-800', features: ['Higher lead priority', 'More lead volume', 'City + service targeting', 'Priority support'] },
  { name: 'PLATINUM', price: '₹4,999/mo', color: 'border-violet-300 bg-violet-50', badge: 'bg-violet-100 text-violet-800', features: ['Top priority leads', 'First access to new inquiries', 'All cities & services', 'Dedicated support'] },
];

export default function SubscriptionPlans() {
  const { user } = useAuth();
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState('');

  const subscribe = async (plan: string) => {
    if (!user) { window.location.href = '/login?next=/'; return; }
    setLoading(plan); setMsg('');
    const r = await fetch('/api/subscriptions', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ plan, service: 'All', location: 'All', name: user.name, phone: user.phone }) });
    const d = await r.json();
    setLoading('');
    if (!r.ok) { setMsg(d.error || 'Failed'); return; }
    setMsg(`${plan} plan activated! You will receive leads by priority.`);
  };

  return (
    <section id="subscriptions" className="container-main py-12 sm:py-16 scroll-mt-24">
      <div className="text-center mb-10">
        <span className="text-brand-600 font-semibold text-sm">For Service Providers & Partners</span>
        <h2 className="section-title mt-1">Subscription Plans</h2>
        <p className="section-sub mx-auto">Subscribe to receive customer leads. Priority: Platinum → Diamond → Gold.</p>
      </div>
      {msg && <div className="mb-6 bg-emerald-50 text-emerald-800 p-3 rounded-xl text-sm text-center">{msg}</div>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map(p => (
          <div key={p.name} className={`rounded-2xl border-2 ${p.color} p-6 shadow-soft`}>
            <div className="flex items-center justify-between">
              <span className={`badge ${p.badge}`}>{p.name}</span>
              <Crown size={20} className="text-slate-400" />
            </div>
            <div className="mt-4 text-3xl font-extrabold text-slate-900 font-display">{p.price}</div>
            <ul className="mt-5 space-y-2">
              {p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle2 size={16} className="text-emerald-500" /> {f}</li>)}
            </ul>
            <button onClick={() => subscribe(p.name)} disabled={loading===p.name} className="btn-primary w-full mt-6">{loading===p.name ? 'Activating...' : `Choose ${p.name}`}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
