'use client';
import { useEffect, useState, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { LOCATIONS, Material } from '@/types';
import { Star, X, ShoppingBag } from 'lucide-react';

const CATS = ['Tiles','Marble','Doors','Bathroom Fittings','Paint','Lighting','Hardware'];

function MaterialsInner() {
  const { user } = useAuth();
  const sp = useSearchParams();
  const [items, setItems] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(sp.get('category') || '');
  const [q, setQ] = useState(sp.get('q') || '');
  const [min, setMin] = useState(sp.get('min') || '');
  const [max, setMax] = useState(sp.get('max') || '');
  const [buyItem, setBuyItem] = useState<Material | null>(null);
  const [form, setForm] = useState({ name:'', phone:'', address:'', location:'Delhi', qty:1 });
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [sending, setSending] = useState(false);

  const load = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (q) params.set('q', q);
    if (min) params.set('min', min);
    if (max) params.set('max', max);
    const r = await fetch('/api/materials?' + params.toString());
    const d = await r.json(); setItems(d.materials || []); setLoading(false);
  };
  useEffect(() => {
    setCategory(sp.get('category') || ''); setQ(sp.get('q') || ''); setMin(sp.get('min') || ''); setMax(sp.get('max') || '');
  }, [sp]);
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [category, min, max, sp]);
  useEffect(() => { if (user) setForm(f => ({ ...f, name: user.name, phone: user.phone || '' })); }, [user]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!buyItem) return;
    setSending(true); setErr(''); setMsg('');
    const payload = {
      ...form,
      total: buyItem.price * form.qty,
      items: [{ itemId: buyItem.id, name: buyItem.name, price: buyItem.price, qty: form.qty, image: buyItem.image, type: 'material' as const }],
    };
    const r = await fetch('/api/orders', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    const d = await r.json();
    if (!r.ok) { setErr(d.error || 'Failed'); setSending(false); return; }
    setMsg('Order placed successfully! We will contact you for delivery.'); setSending(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-cyan-700 to-teal-900 text-white">
        <div className="container-main py-10 sm:py-14">
          <span className="text-cyan-200 font-semibold text-sm">Quality Materials</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2">Home Materials</h1>
          <p className="text-cyan-100 mt-2 max-w-2xl">Tiles, marble, doors, bathroom fittings and more - quality materials for your home.</p>
        </div>
      </div>
      <div className="container-main py-8">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input className="input" placeholder="Search material..." value={q} onChange={e=>setQ(e.target.value)} />
          <select className="input" value={category} onChange={e=>setCategory(e.target.value)}><option value="">All Categories</option>{CATS.map(c=><option key={c} value={c}>{c}</option>)}</select>
          <input className="input" type="number" placeholder="Min ₹" value={min} onChange={e=>setMin(e.target.value)} />
          <input className="input" type="number" placeholder="Max ₹" value={max} onChange={e=>setMax(e.target.value)} />
          <button onClick={load} className="btn-primary !py-2.5">Search</button>
        </div>
        <p className="text-sm text-slate-500 mb-4">{items.length} materials found</p>

        {loading ? <div className="text-slate-500 py-10 text-center">Loading...</div> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map(m => (
              <div key={m.id} className="card overflow-hidden">
                <div className="relative h-44">
                  <Image src={m.image} alt={m.name} fill className="object-cover" />
                  <span className="absolute top-3 left-3 badge bg-white/95 text-slate-800">{m.category}</span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-slate-500">{m.brand}</p>
                  <h3 className="font-semibold text-slate-900 mt-0.5 line-clamp-2">{m.name}</h3>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-2">{m.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-bold text-brand-700">{m.priceLabel}</span>
                    <span className="flex items-center gap-1 text-amber-500 text-sm"><Star size={13} fill="currentColor" /> {m.rating}</span>
                  </div>
                  <button onClick={() => { setBuyItem(m); setMsg(''); setErr(''); setForm(f=>({...f, qty:1})); }} className="btn-primary w-full mt-4 !py-2.5"><ShoppingBag size={16} /> Buy / Order</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {!loading && items.length === 0 && <div className="bg-white rounded-2xl p-10 text-center border border-slate-100 text-slate-500">No materials found. Try another filter.</div>}
      </div>

      {buyItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setBuyItem(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div><h3 className="font-display text-xl font-bold">Place Order</h3><p className="text-sm text-slate-500">{buyItem.name}</p></div>
              <button onClick={() => setBuyItem(null)} className="p-2 hover:bg-slate-100 rounded-lg"><X size={18} /></button>
            </div>
            {msg ? <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm">{msg}<button onClick={() => setBuyItem(null)} className="block mt-2 font-semibold underline">Close</button></div> : (
              <form onSubmit={submit} className="space-y-3">
                <div className="bg-slate-50 rounded-xl p-3 text-sm flex justify-between"><span>{buyItem.priceLabel}</span><span className="font-semibold">Total: ₹{(buyItem.price * form.qty).toLocaleString('en-IN')}</span></div>
                <div><label className="label">Quantity ({buyItem.unit})</label><input className="input" type="number" min={1} value={form.qty} onChange={e=>setForm({...form,qty:Math.max(1, Number(e.target.value))})} /></div>
                <div><label className="label">Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
                <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required /></div>
                <div><label className="label">Delivery Address</label><textarea className="input min-h-[70px]" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} required /></div>
                <div><label className="label">City</label><select className="input" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
                {err && <p className="text-sm text-red-600">{err}</p>}
                <button disabled={sending} className="btn-primary w-full">{sending ? 'Placing...' : 'Place Order'}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function MaterialsPage() {
  return <Suspense fallback={<div className="container-main py-20 text-center">Loading...</div>}><MaterialsInner /></Suspense>;
}
