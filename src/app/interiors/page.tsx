'use client';
import { useEffect, useState, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { LOCATIONS, InteriorService } from '@/types';
import { Star, X, Paintbrush } from 'lucide-react';

const CATS = ['Modular Kitchen','Modular Wardrobe','Living Room Interior','Bedroom Interior','False Ceiling','Wall Panelling','Customized Furniture','Lighting & Electrical','Flooring & Tiling','Painting & Wallpaper','Commercial Interior','Turnkey Interior'];

function InteriorsInner() {
  const { user } = useAuth();
  const sp = useSearchParams();
  const [items, setItems] = useState<InteriorService[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(sp.get('category') || '');
  const [location, setLocation] = useState(sp.get('location') || '');
  const [q, setQ] = useState(sp.get('q') || '');
  const [bookItem, setBookItem] = useState<InteriorService | null>(null);
  const [form, setForm] = useState({ name:'', phone:'', location:'Delhi', date:'', notes:'' });
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [sending, setSending] = useState(false);

  const load = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (location) params.set('location', location);
    if (q) params.set('q', q);
    const r = await fetch('/api/interior?' + params.toString());
    const d = await r.json(); setItems(d.interiors || []); setLoading(false);
  };
  useEffect(() => { setCategory(sp.get('category')||''); setLocation(sp.get('location')||''); setQ(sp.get('q')||''); }, [sp]);
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [category, location, sp]);
  useEffect(() => { if (user) setForm(f => ({ ...f, name: user.name, phone: user.phone || '' })); }, [user]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!bookItem) return;
    setSending(true); setErr(''); setMsg('');
    const r = await fetch('/api/bookings', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type:'interior', itemId: bookItem.id, itemName: bookItem.title, ...form }) });
    const d = await r.json();
    if (!r.ok) { setErr(d.error || 'Failed'); setSending(false); return; }
    setMsg('Consultation request submitted! Our team will contact you soon.'); setSending(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-pink-700 to-rose-900 text-white">
        <div className="container-main py-10 sm:py-14">
          <span className="text-pink-200 font-semibold text-sm">Design & Execution</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2">Home Interiors</h1>
          <p className="text-pink-100 mt-2 max-w-2xl">From modular kitchens to turnkey interiors - get expert design and hassle-free execution.</p>
        </div>
      </div>
      <div className="container-main py-8">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input className="input" placeholder="Search interior service..." value={q} onChange={e=>setQ(e.target.value)} />
          <select className="input" value={category} onChange={e=>setCategory(e.target.value)}><option value="">All Categories</option>{CATS.map(c=><option key={c} value={c}>{c}</option>)}</select>
          <select className="input" value={location} onChange={e=>setLocation(e.target.value)}><option value="">All Cities</option>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select>
          <button onClick={load} className="btn-primary !py-2.5">Search</button>
        </div>
        <p className="text-sm text-slate-500 mb-4">{items.length} services found</p>

        {loading ? <div className="text-slate-500 py-10 text-center">Loading...</div> : items.length === 0 ? <div className="bg-white rounded-2xl p-10 text-center border border-slate-100 text-slate-500">No interior services found. Try another filter.</div> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map(s => (
              <div key={s.id} className="card overflow-hidden flex flex-col sm:flex-row">
                <div className="relative h-56 sm:h-auto sm:w-56 flex-shrink-0">
                  <Image src={s.image} alt={s.title} fill className="object-cover" />
                </div>
                <div className="p-5 flex-1">
                  <span className="text-xs font-semibold text-pink-600">{s.category}</span>
                  <h3 className="font-display text-xl font-bold text-slate-900 mt-1">{s.title}</h3>
                  <p className="text-sm text-slate-500 mt-2">{s.description}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3 text-sm">
                    <span className="font-semibold text-slate-900">{s.priceRange}</span>
                    <span className="flex items-center gap-1 text-amber-500"><Star size={14} fill="currentColor" /> {s.rating} ({s.reviews})</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">By {s.provider} • {s.location === 'All' ? 'All NCR' : s.location}</p>
                  <button onClick={() => { setBookItem(s); setMsg(''); setErr(''); }} className="btn-primary mt-4 !py-2.5"><Paintbrush size={16} /> Get Free Consultation</button>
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
              <div><h3 className="font-display text-xl font-bold">Request Consultation</h3><p className="text-sm text-slate-500">{bookItem.title}</p></div>
              <button onClick={() => setBookItem(null)} className="p-2 hover:bg-slate-100 rounded-lg"><X size={18} /></button>
            </div>
            {msg ? <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm">{msg}<button onClick={() => setBookItem(null)} className="block mt-2 font-semibold underline">Close</button></div> : (
              <form onSubmit={submit} className="space-y-3">
                <div><label className="label">Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
                <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required /></div>
                <div><label className="label">City</label><select className="input" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
                <div><label className="label">Preferred Date</label><input className="input" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required /></div>
                <div><label className="label">Requirements</label><textarea className="input min-h-[80px]" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Tell us about your space..." /></div>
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

export default function InteriorsPage() {
  return <Suspense fallback={<div className="container-main py-20 text-center">Loading...</div>}><InteriorsInner /></Suspense>;
}
