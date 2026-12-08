'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { LOCATIONS, ShiftService } from '@/types';
import { Star, Truck, CheckCircle2, X } from 'lucide-react';

export default function ShiftingPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<ShiftService[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookItem, setBookItem] = useState<ShiftService | null>(null);
  const [form, setForm] = useState({ name:'', phone:'', location:'Delhi', date:'', notes:'' });
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [sending, setSending] = useState(false);

  useEffect(() => { (async () => {
    const r = await fetch('/api/shifting'); const d = await r.json(); setItems(d.services || []); setLoading(false);
  })(); }, []);
  useEffect(() => { if (user) setForm(f => ({ ...f, name: user.name, phone: user.phone || '' })); }, [user]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!bookItem) return;
    setSending(true); setErr(''); setMsg('');
    const r = await fetch('/api/bookings', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type:'shift', itemId: bookItem.id, itemName: bookItem.title, ...form }) });
    const d = await r.json();
    if (!r.ok) { setErr(d.error || 'Failed'); setSending(false); return; }
    setMsg('Shifting request submitted! Our team will call you to confirm.'); setSending(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-orange-600 to-amber-700 text-white">
        <div className="container-main py-10 sm:py-14">
          <span className="text-orange-100 font-semibold text-sm">Safe & Reliable</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2">Home & Office Shifting</h1>
          <p className="text-orange-100 mt-2 max-w-2xl">Hassle-free packing, moving and transport services across Delhi NCR.</p>
        </div>
      </div>
      <div className="container-main py-8">
        {loading ? <div className="text-slate-500 py-10 text-center">Loading...</div> : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map(s => (
              <div key={s.id} className="card overflow-hidden">
                <div className="relative h-48"><Image src={s.image} alt={s.title} fill className="object-cover" /></div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-orange-600">{s.type}</span>
                  <h3 className="font-display text-xl font-bold text-slate-900 mt-1">{s.title}</h3>
                  <p className="text-sm text-slate-500 mt-2">{s.description}</p>
                  <ul className="mt-3 space-y-1.5">
                    {s.features.map(f => <li key={f} className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle2 size={15} className="text-emerald-500" /> {f}</li>)}
                  </ul>
                  <div className="flex items-center justify-between mt-4">
                    <span className="font-bold text-brand-700">{s.priceLabel}</span>
                    <span className="flex items-center gap-1 text-amber-500 text-sm"><Star size={14} fill="currentColor" /> {s.rating}</span>
                  </div>
                  <button onClick={() => { setBookItem(s); setMsg(''); setErr(''); }} className="btn-primary w-full mt-4 !py-2.5"><Truck size={16} /> Book Shifting</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {bookItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setBookItem(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div><h3 className="font-display text-xl font-bold">Book Shifting</h3><p className="text-sm text-slate-500">{bookItem.title}</p></div>
              <button onClick={() => setBookItem(null)} className="p-2 hover:bg-slate-100 rounded-lg"><X size={18} /></button>
            </div>
            {msg ? <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm">{msg}<button onClick={() => setBookItem(null)} className="block mt-2 font-semibold underline">Close</button></div> : (
              <form onSubmit={submit} className="space-y-3">
                <div><label className="label">Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
                <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required /></div>
                <div><label className="label">City</label><select className="input" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
                <div><label className="label">Preferred Date</label><input className="input" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required /></div>
                <div><label className="label">Details</label><textarea className="input min-h-[80px]" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Pickup/drop location, BHK size..." /></div>
                {err && <p className="text-sm text-red-600">{err}</p>}
                <button disabled={sending} className="btn-primary w-full">{sending ? 'Submitting...' : 'Submit Request'}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
