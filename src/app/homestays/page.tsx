'use client';
import { useEffect, useState, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { LOCATIONS, HomeStay } from '@/types';
import { Star, MapPin, Users, BedDouble, Bath, X, Bed } from 'lucide-react';

const STAY_TYPES = ['1 BHK','2 BHK','3 BHK','PG'];

function HomeStaysInner() {
  const { user } = useAuth();
  const sp = useSearchParams();
  const [items, setItems] = useState<HomeStay[]>([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState(sp.get('location') || '');
  const [type, setType] = useState(sp.get('type') || '');
  const [q, setQ] = useState(sp.get('q') || '');
  const [min, setMin] = useState(sp.get('min') || '');
  const [max, setMax] = useState(sp.get('max') || '');
  const [bookItem, setBookItem] = useState<HomeStay | null>(null);
  const [form, setForm] = useState({ name:'', phone:'', location:'Delhi', date:'', notes:'' });
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [sending, setSending] = useState(false);

  const load = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (type) params.set('type', type);
    if (q) params.set('q', q);
    if (min) params.set('min', min);
    if (max) params.set('max', max);
    const r = await fetch('/api/homestays?' + params.toString());
    const d = await r.json(); setItems(d.homestays || []); setLoading(false);
  };
  useEffect(() => { setLocation(sp.get('location')||''); setType(sp.get('type')||''); setQ(sp.get('q')||''); setMin(sp.get('min')||''); setMax(sp.get('max')||''); }, [sp]);
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [location, type, min, max, sp]);
  useEffect(() => { if (user) setForm(f => ({ ...f, name: user.name, phone: user.phone || '' })); }, [user]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!bookItem) return;
    setSending(true); setErr(''); setMsg('');
    const r = await fetch('/api/bookings', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type:'homestay', itemId: bookItem.id, itemName: bookItem.title, ...form, location: form.location || bookItem.location }) });
    const d = await r.json();
    if (!r.ok) { setErr(d.error || 'Failed'); setSending(false); return; }
    setMsg('Booking request submitted! Host will confirm shortly.'); setSending(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-rose-700 to-orange-700 text-white">
        <div className="container-main py-10 sm:py-14">
          <span className="text-rose-100 font-semibold text-sm">Stay Like Home</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2">Home Stays</h1>
          <p className="text-rose-100 mt-2 max-w-2xl">Comfortable 1/2/3 BHK homestays, villas and PG across Delhi NCR for short and long stays.</p>
        </div>
      </div>
      <div className="container-main py-8">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <select className="input" value={location} onChange={e=>setLocation(e.target.value)}><option value="">All Cities</option>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select>
          <select className="input" value={type} onChange={e=>setType(e.target.value)}><option value="">All Types</option>{STAY_TYPES.map(t=><option key={t} value={t}>{t}</option>)}</select>
          <input className="input" type="number" placeholder="Min ₹/night" value={min} onChange={e=>setMin(e.target.value)} />
          <input className="input" type="number" placeholder="Max ₹/night" value={max} onChange={e=>setMax(e.target.value)} />
          <button onClick={load} className="btn-primary !py-2.5">Search</button>
        </div>
        <p className="text-sm text-slate-500 mb-4">{items.length} stays found</p>
        {loading ? <div className="text-slate-500 py-10 text-center">Loading...</div> : items.length === 0 ? <div className="bg-white rounded-2xl p-10 text-center border border-slate-100 text-slate-500">No stays found. Try another filter.</div> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(h => (
              <div key={h.id} className="card overflow-hidden">
                <div className="relative h-52">
                  <Image src={h.images[0]} alt={h.title} fill className="object-cover" />
                  <span className="absolute top-3 left-3 badge bg-white/95 text-slate-800">{h.bedrooms} BHK • {h.type}</span>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-slate-900 line-clamp-1">{h.title}</h3>
                    <span className="flex items-center gap-1 text-amber-500 text-sm flex-shrink-0"><Star size={14} fill="currentColor" /> {h.rating}</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1 flex items-center gap-1"><MapPin size={14} /> {h.locality}, {h.location}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-slate-600">
                    <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded"><Users size={13} /> {h.guests}</span>
                    <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded"><BedDouble size={13} /> {h.bedrooms}</span>
                    <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded"><Bath size={13} /> {h.bathrooms}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold text-brand-700 font-display">₹{h.pricePerNight.toLocaleString('en-IN')}<span className="text-xs font-normal text-slate-500">/night</span></span>
                    <button onClick={() => { setBookItem(h); setForm(f=>({...f, location:h.location})); setMsg(''); setErr(''); }} className="btn-primary !py-2 !px-4 !text-sm"><Bed size={15} /> Book</button>
                  </div>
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
              <div><h3 className="font-display text-xl font-bold">Book Stay</h3><p className="text-sm text-slate-500">{bookItem.title}</p></div>
              <button onClick={() => setBookItem(null)} className="p-2 hover:bg-slate-100 rounded-lg"><X size={18} /></button>
            </div>
            {msg ? <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm">{msg}<button onClick={() => setBookItem(null)} className="block mt-2 font-semibold underline">Close</button></div> : (
              <form onSubmit={submit} className="space-y-3">
                <div><label className="label">Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
                <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required /></div>
                <div><label className="label">City</label><select className="input" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
                <div><label className="label">Check-in Date</label><input className="input" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required /></div>
                <div><label className="label">Notes</label><textarea className="input min-h-[80px]" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Guests, special requests..." /></div>
                {err && <p className="text-sm text-red-600">{err}</p>}
                <button disabled={sending} className="btn-primary w-full">{sending ? 'Submitting...' : 'Request Booking'}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function HomeStaysPage() {
  return <Suspense fallback={<div className="container-main py-20 text-center">Loading...</div>}><HomeStaysInner /></Suspense>;
}
