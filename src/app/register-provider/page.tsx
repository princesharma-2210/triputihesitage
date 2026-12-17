'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { LOCATIONS } from '@/types';

const SERVICE_OPTIONS = [
  'Home Interiors','Modular Kitchen','Modular Wardrobe','Living Room Interior','Bedroom Interior','False Ceiling','Wall Panelling','Customized Furniture','Lighting & Electrical','Flooring & Tiling','Painting & Wallpaper','Commercial Interior','Turnkey Interior',
  'Plumber','Electrician','Carpenter','Painter','AC Repair','Cleaning','Pest Control','Car Driver',
  'Tiles & Marble','Doors & Windows','Bathroom Fittings','Paint & Wallpaper','Lighting & Hardware',
  'Home Stay','Shifting','Home Safety','Other'
];

function RegisterProviderInner() {
  const sp = useSearchParams();
  const [form, setForm] = useState({ name:'', service:'Plumber', phone:'', email:'', location:'Delhi', experience:'', description:'' });
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [loading, setLoading] = useState(false);

  useEffect(() => {
    const service = sp.get('service');
    const location = sp.get('location');
    // map service slug from hero to readable
    const map: Record<string,string> = { interiors:'Home Interiors','home-services':'Plumber', materials:'Tiles & Marble', homestay:'Home Stay', shifting:'Shifting', safety:'Home Safety' };
    setForm(f => ({ ...f, service: (service && (map[service] || service)) || f.service, location: location || f.location }));
  }, [sp]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setErr(''); setMsg('');
    const r = await fetch('/api/providers', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) });
    const d = await r.json(); setLoading(false);
    if (!r.ok) { setErr(d.error || 'Failed'); return; }
    setMsg('Registration submitted! Admin will review and approve your profile.');
    setForm({ name:'', service: form.service, phone:'', email:'', location: form.location, experience:'', description:'' });
  };

  return (
    <div className="relative min-h-screen py-8 overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src="https://videos.pexels.com/video-files/6473977/6473977-sd_960_540_25fps.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-slate-950/65" />
      <div className="container-main max-w-2xl relative">
        <div className="bg-white/95 backdrop-blur rounded-2xl border border-white/20 shadow-2xl p-6 sm:p-8">
          <span className="inline-block bg-accent-100 text-accent-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">Grow your business with Tirupati Heritage</span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">Register as Service Provider</h1>
          <p className="text-slate-500 mt-1 text-sm">Offer your services to customers across Delhi NCR. Get verified leads and grow faster.</p>
          {msg && <div className="mt-4 bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm">{msg}</div>}
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div><label className="label">Full Name / Business Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className="label">Service</label><select className="input" value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>
                {SERVICE_OPTIONS.map(s=><option key={s} value={s}>{s}</option>)}
              </select></div>
              <div><label className="label">City</label><select className="input" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required /></div>
              <div><label className="label">Email (optional)</label><input className="input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
            </div>
            <div><label className="label">Experience</label><input className="input" value={form.experience} onChange={e=>setForm({...form,experience:e.target.value})} placeholder="e.g. 5 years" /></div>
            <div><label className="label">About your service</label><textarea className="input min-h-[100px]" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Tell customers what you offer..." /></div>
            {err && <p className="text-sm text-red-600">{err}</p>}
            <button disabled={loading} className="btn-primary w-full sm:w-auto">{loading ? 'Submitting...' : 'Register as Provider'}</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function RegisterProviderPage() {
  return <Suspense fallback={<div className="container-main py-20 text-center">Loading...</div>}><RegisterProviderInner /></Suspense>;
}
