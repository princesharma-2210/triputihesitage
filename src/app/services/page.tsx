'use client';
import { useEffect, useState, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { LOCATIONS, HomeService } from '@/types';
import { Star, MapPin, Phone, Wrench, X, SlidersHorizontal } from 'lucide-react';

const CATS = ['Plumber','Electrician','Car Driver','Carpenter','Painter','AC Repair','Cleaning','Pest Control'];

function ServicesInner() {
  const { user } = useAuth();
  const sp = useSearchParams();
  const [items, setItems] = useState<HomeService[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(sp.get('category') || '');
  const [location, setLocation] = useState(sp.get('location') || '');
  const [q, setQ] = useState(sp.get('q') || '');
  const [bookItem, setBookItem] = useState<HomeService | null>(null);
  const [form, setForm] = useState({ name:'', phone:'', location:'Delhi', date:'', notes:'' });
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [sending, setSending] = useState(false);

  const load = async (over?: {category?:string; location?:string; q?:string}) => {
    setLoading(true);
    const params = new URLSearchParams();
    const c = over?.category ?? category; const l = over?.location ?? location; const qq = over?.q ?? q;
    if (c) params.set('category', c);
    if (l) params.set('location', l);
    if (qq) params.set('q', qq);
    const r = await fetch('/api/services?' + params.toString());
    const d = await r.json(); setItems(d.services || []); setLoading(false);
  };
  useEffect(() => { setCategory(sp.get('category')||''); setLocation(sp.get('location')||''); setQ(sp.get('q')||''); load({category: sp.get('category')||'', location: sp.get('location')||'', q: sp.get('q')||''}); /* eslint-disable-next-line */ }, [sp]);
  useEffect(() => { if (user) setForm(f => ({ ...f, name: user.name, phone: user.phone || '' })); }, [user]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!bookItem) return;
    setSending(true); setErr(''); setMsg('');
    const r = await fetch('/api/bookings', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type:'service', itemId: bookItem.id, itemName: bookItem.name, ...form }) });
    const d = await r.json();
    if (!r.ok) { setErr(d.error || 'Failed'); setSending(false); return; }
    setMsg('Booking request submitted! We will confirm shortly.'); setSending(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-brand-800 to-brand-950 text-white">
        <div className="container-main py-10 sm:py-14">
          <span className="text-accent-400 font-semibold text-sm">Trusted Professionals</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2">Home Services</h1>
          <p className="text-slate-300 mt-2 max-w-2xl">Book verified plumbers, electricians, drivers, carpenters and more at your doorstep.</p>
        </div>
      </div>

      <div className="container-main py-8">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-4 mb-6">
          <div className="flex items-center gap-2 mb-3 text-slate-700 font-semibold text-sm"><SlidersHorizontal size={16} /> Filters</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input className="input" placeholder="Search service / keyword..." value={q} onChange={e=>setQ(e.target.value)} />
            <select className="input" value={category} onChange={e=>setCategory(e.target.value)}>
              <option value="">All Categories</option>
              {CATS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="input" value={location} onChange={e=>setLocation(e.target.value)}>
              <option value="">All Cities</option>
              {LOCATIONS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <button onClick={() => load()} className="btn-primary !py-2.5">Apply Filters</button>
          </div>
        </div>

        <p className="text-sm text-slate-500 mb-4">{items.length} services found</p>
        {loading ? <div className="text-slate-500 py-10 text-center">Loading services...</div> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(s => (
              <div key={s.id} className="card overflow-hidden">
                <div className="relative h-48">
                  <Image src={s.image} alt={s.name} fill className="object-cover" />
                  <span className="absolute top-3 left-3 badge bg-white/95 text-slate-800">{s.category}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 text-lg">{s.name}</h3>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-2">{s.description}</p>
                  <div className="flex items-center justify-between mt-3 text-sm">
                    <span className="font-semibold text-brand-700">{s.priceLabel}</span>
                    <span className="flex items-center gap-1 text-amber-500"><Star size={14} fill="currentColor" /> {s.rating} <span className="text-slate-400">({s.reviews})</span></span>
                  </div>
                  <div className="mt-3 text-xs text-slate-500 flex items-center gap-2"><MapPin size={13} /> {s.location === 'All' ? 'All NCR Cities' : s.location} <span className="text-slate-300">|</span> <span className="flex items-center gap-1"><Phone size={12} /> {s.providerName}</span></div>
                  <button onClick={() => { setBookItem(s); setMsg(''); setErr(''); }} className="btn-primary w-full mt-4 !py-2.5"><Wrench size={16} /> Book Service</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {!loading && items.length === 0 && <div className="bg-white rounded-2xl p-10 text-center border border-slate-100 text-slate-500">No services found. Try another filter.</div>}
      </div>

      {bookItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setBookItem(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div><h3 className="font-display text-xl font-bold">Book Service</h3><p className="text-sm text-slate-500">{bookItem.name} • {bookItem.priceLabel}</p></div>
              <button onClick={() => setBookItem(null)} className="p-2 hover:bg-slate-100 rounded-lg"><X size={18} /></button>
            </div>
            {msg ? <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm">{msg}<button onClick={() => setBookItem(null)} className="block mt-2 font-semibold underline">Close</button></div> : (
              <form onSubmit={submit} className="space-y-3">
                <div><label className="label">Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
                <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required /></div>
                <div><label className="label">City</label><select className="input" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
                <div><label className="label">Preferred Date</label><input className="input" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required /></div>
                <div><label className="label">Notes (optional)</label><textarea className="input min-h-[80px]" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Describe your requirement..." /></div>
                {err && <p className="text-sm text-red-600">{err}</p>}
                <button disabled={sending} className="btn-primary w-full">{sending ? 'Submitting...' : 'Confirm Booking'}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ServicesPage() {
  return <Suspense fallback={<div className="container-main py-20 text-center">Loading...</div>}><ServicesInner /></Suspense>;
}
