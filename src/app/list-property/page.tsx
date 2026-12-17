'use client';
import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { LOCATIONS } from '@/types';

function ListPropertyInner() {
  const { user } = useAuth();
  const router = useRouter();
  const sp = useSearchParams();
  const [form, setForm] = useState({
    title:'', purpose:'BUY', category:'RESIDENTIAL', type:'FLAT', location:'Delhi', locality:'', price:'', priceLabel:'',
    bedrooms:'', bathrooms:'', area:'', furnished:'', constructionStatus:'READY_TO_MOVE', postedByType:'OWNER', description:'', ownerName:'', ownerPhone:'', image:''
  });
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [loading, setLoading] = useState(false);

  useEffect(() => {
    const cat = sp.get('category');
    const loc = sp.get('location');
    const type = sp.get('type');
    const locality = sp.get('locality');
    const purpose = sp.get('purpose');
    setForm(f => ({ ...f, category: cat || f.category, location: loc || f.location, type: type || f.type, locality: locality || f.locality, purpose: purpose || f.purpose }));
  }, [sp]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { router.push('/login?next=' + encodeURIComponent('/list-property')); return; }
    setLoading(true); setErr(''); setMsg('');
    const r = await fetch('/api/properties', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({
      ...form,
      price: Number(form.price),
      bedrooms: form.bedrooms ? Number(form.bedrooms) : undefined,
      bathrooms: form.bathrooms ? Number(form.bathrooms) : undefined,
      area: Number(form.area),
      images: form.image ? [form.image] : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80'],
      ownerName: form.ownerName || user.name,
      ownerPhone: form.ownerPhone || user.phone,
    })});
    const d = await r.json();
    setLoading(false);
    if (!r.ok) { setErr(d.error || 'Failed to submit'); return; }
    setMsg('Property submitted successfully! It will appear in listings.');
  };

  return (
    <div className="relative min-h-screen py-8 overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src="https://videos.pexels.com/video-files/7578552/7578552-sd_960_540_30fps.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-slate-950/60" />
      <div className="container-main max-w-3xl relative">
        <div className="bg-white/95 backdrop-blur rounded-2xl border border-white/20 shadow-2xl p-6 sm:p-8">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">Post Your Property</h1>
          <p className="text-slate-500 mt-1 text-sm">List your property for sale or rent across Delhi NCR. Free posting.</p>
          {!user && <div className="mt-4 bg-amber-50 text-amber-800 p-3 rounded-xl text-sm">Please <a href="/login" className="font-semibold underline">login</a> to post a property.</div>}
          {msg ? (
            <div className="mt-6 bg-emerald-50 text-emerald-800 p-4 rounded-xl">
              <p className="font-semibold">{msg}</p>
              <div className="mt-3 flex gap-3 flex-wrap">
                <a href="/properties" className="btn-primary !py-2 !px-4 !text-sm">View Properties</a>
                <button onClick={() => { setMsg(''); }} className="btn-outline !py-2 !px-4 !text-sm">Post Another</button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2"><label className="label">Property Title</label><input className="input" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required placeholder="e.g. 3 BHK Flat in Dwarka" /></div>
              <div><label className="label">Purpose</label><select className="input" value={form.purpose} onChange={e=>setForm({...form,purpose:e.target.value})}><option value="BUY">Sell</option><option value="RENT">Rent</option></select></div>
              <div><label className="label">Category</label><select className="input" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option value="RESIDENTIAL">Residential</option><option value="COMMERCIAL">Commercial</option></select></div>
              <div><label className="label">Property Type</label><select className="input" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>FLAT</option><option>HOUSE</option><option>PLOT</option><option>OFFICE</option><option>SHOP</option><option>COMMERCIAL</option></select></div>
              <div><label className="label">City</label><select className="input" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
              <div><label className="label">Locality</label><input className="input" value={form.locality} onChange={e=>setForm({...form,locality:e.target.value})} required placeholder="Sector / Area" /></div>
              <div><label className="label">Price (number)</label><input className="input" type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required placeholder="e.g. 5000000" /></div>
              <div><label className="label">Price Label</label><input className="input" value={form.priceLabel} onChange={e=>setForm({...form,priceLabel:e.target.value})} placeholder="e.g. ₹50 Lac / ₹25,000/mo" /></div>
              <div><label className="label">Area (sq.ft)</label><input className="input" type="number" value={form.area} onChange={e=>setForm({...form,area:e.target.value})} required /></div>
              <div><label className="label">Furnished</label><select className="input" value={form.furnished} onChange={e=>setForm({...form,furnished:e.target.value})}><option value="">Select</option><option>Furnished</option><option>Semi-Furnished</option><option>Unfurnished</option></select></div>
              <div><label className="label">Construction Status</label><select className="input" value={form.constructionStatus} onChange={e=>setForm({...form,constructionStatus:e.target.value})}><option value="READY_TO_MOVE">Ready to Move</option><option value="UNDER_CONSTRUCTION">Under Construction</option><option value="NEW_LAUNCH">New Launch</option></select></div>
              <div><label className="label">Posted By</label><select className="input" value={form.postedByType} onChange={e=>setForm({...form,postedByType:e.target.value})}><option value="OWNER">Owner</option><option value="BUILDER">Builder</option><option value="DEALER">Dealer</option></select></div>
              <div><label className="label">Bedrooms</label><input className="input" type="number" value={form.bedrooms} onChange={e=>setForm({...form,bedrooms:e.target.value})} /></div>
              <div><label className="label">Bathrooms</label><input className="input" type="number" value={form.bathrooms} onChange={e=>setForm({...form,bathrooms:e.target.value})} /></div>
              <div><label className="label">Owner Name</label><input className="input" value={form.ownerName} onChange={e=>setForm({...form,ownerName:e.target.value})} placeholder={user?.name || ''} /></div>
              <div><label className="label">Owner Phone</label><input className="input" value={form.ownerPhone} onChange={e=>setForm({...form,ownerPhone:e.target.value})} placeholder={user?.phone || ''} /></div>
              <div className="sm:col-span-2"><label className="label">Image URL (optional)</label><input className="input" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} placeholder="https://..." /></div>
              <div className="sm:col-span-2"><label className="label">Description</label><textarea className="input min-h-[120px]" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} required /></div>
              {err && <p className="sm:col-span-2 text-sm text-red-600">{err}</p>}
              <div className="sm:col-span-2"><button disabled={loading} className="btn-primary w-full sm:w-auto">{loading ? 'Submitting...' : 'Submit Property'}</button></div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ListPropertyPage() {
  return <Suspense fallback={<div className="container-main py-20 text-center">Loading...</div>}><ListPropertyInner /></Suspense>;
}
