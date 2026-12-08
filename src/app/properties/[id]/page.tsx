'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Property } from '@/types';
import { MapPin, BedDouble, Bath, Square, BadgeCheck, Phone, ArrowLeft, Building2, CheckCircle2 } from 'lucide-react';

export default function PropertyDetailPage() {
  const params = useParams<{ id: string }>();
  const { user } = useAuth();
  const [p, setP] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [msg, setMsg] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle');
  const [err, setErr] = useState('');

  useEffect(() => {
    (async () => {
      const r = await fetch(`/api/properties/${params.id}`);
      const d = await r.json();
      setP(d.property || null);
      setLoading(false);
    })();
  }, [params.id]);

  useEffect(() => {
    if (user) { setName(user.name); setEmail(user.email); setPhone(user.phone || ''); }
  }, [user]);

  const submitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!p) return;
    setStatus('sending'); setErr('');
    const r = await fetch('/api/inquiries', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ propertyId: p.id, propertyTitle: p.title, name, phone, email, message: msg }),
    });
    const d = await r.json();
    if (!r.ok) { setStatus('error'); setErr(d.error || 'Failed to send'); return; }
    setStatus('sent'); setMsg('');
  };

  if (loading) return <div className="container-main py-20 text-center text-slate-500">Loading property...</div>;
  if (!p) return <div className="container-main py-20 text-center"><h1 className="text-2xl font-bold">Property not found</h1><Link href="/properties" className="text-brand-600 mt-3 inline-block">Back to properties</Link></div>;

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="container-main py-4">
        <Link href="/properties" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-brand-700"><ArrowLeft size={16} /> Back to properties</Link>
      </div>

      <div className="container-main pb-12">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            {/* gallery */}
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-card">
              <div className="relative h-64 sm:h-96 lg:h-[480px] bg-slate-100">
                <Image src={p.images[activeImg] || p.images[0]} alt={p.title} fill className="object-cover" priority />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="badge bg-brand-600 text-white">{p.purpose === 'BUY' ? 'For Sale' : 'For Rent'}</span>
                  {p.verified && <span className="badge bg-emerald-500 text-white flex items-center gap-1"><BadgeCheck size={12} /> Verified</span>}
                </div>
              </div>
              {p.images.length > 1 && (
                <div className="p-3 flex gap-2 overflow-x-auto">
                  {p.images.map((img, i) => (
                    <button key={i} onClick={() => setActiveImg(i)} className={`relative w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 ${activeImg === i ? 'border-brand-600' : 'border-transparent'}`}>
                      <Image src={img} alt="" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* details */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className="badge bg-slate-100 text-slate-700">{p.category}</span>
                    <span className="badge bg-slate-100 text-slate-700">{p.type}</span>
                    {p.status !== 'AVAILABLE' && <span className="badge bg-amber-100 text-amber-800">{p.status}</span>}
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">{p.title}</h1>
                  <p className="text-slate-500 mt-2 flex items-center gap-1.5"><MapPin size={16} className="text-brand-600" /> {p.locality}, {p.location}</p>
                </div>
                <div className="sm:text-right">
                  <p className="text-3xl font-extrabold text-brand-700 font-display">{p.priceLabel}</p>
                  {p.purpose === 'RENT' && <p className="text-xs text-slate-500 mt-1">per month</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                {p.bedrooms && <div className="bg-slate-50 rounded-xl p-3 text-center"><BedDouble className="mx-auto text-brand-600 mb-1" size={20} /><p className="text-sm font-semibold">{p.bedrooms} Bedrooms</p></div>}
                {p.bathrooms && <div className="bg-slate-50 rounded-xl p-3 text-center"><Bath className="mx-auto text-brand-600 mb-1" size={20} /><p className="text-sm font-semibold">{p.bathrooms} Bathrooms</p></div>}
                <div className="bg-slate-50 rounded-xl p-3 text-center"><Square className="mx-auto text-brand-600 mb-1" size={20} /><p className="text-sm font-semibold">{p.area} sq.ft</p></div>
                <div className="bg-slate-50 rounded-xl p-3 text-center"><Building2 className="mx-auto text-brand-600 mb-1" size={20} /><p className="text-sm font-semibold">{p.furnished || p.type}</p></div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-3">Description</h2>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">{p.description}</p>
            </div>

            {p.amenities?.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 sm:p-6">
                <h2 className="font-display text-xl font-bold text-slate-900 mb-4">Amenities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {p.amenities.map(a => (
                    <div key={a} className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" /> {a}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* sidebar */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 sm:p-6 sticky top-24">
              <h3 className="font-display text-lg font-bold text-slate-900">Contact Owner</h3>
              <div className="mt-3 mb-5 p-3 bg-slate-50 rounded-xl">
                <p className="font-semibold text-slate-900">{p.ownerName}</p>
                <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1"><Phone size={14} /> {p.ownerPhone}</p>
              </div>

              {status === 'sent' ? (
                <div className="bg-emerald-50 text-emerald-800 rounded-xl p-4 text-sm">
                  <p className="font-semibold">Enquiry sent!</p>
                  <p className="mt-1">The owner/admin will contact you soon.</p>
                  <button onClick={() => setStatus('idle')} className="text-emerald-700 font-medium mt-2 underline">Send another</button>
                </div>
              ) : (
                <form onSubmit={submitInquiry} className="space-y-3">
                  <div><label className="label">Your Name</label><input className="input" value={name} onChange={e=>setName(e.target.value)} required /></div>
                  <div><label className="label">Phone</label><input className="input" value={phone} onChange={e=>setPhone(e.target.value)} required /></div>
                  <div><label className="label">Email</label><input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
                  <div><label className="label">Message</label><textarea className="input min-h-[100px]" value={msg} onChange={e=>setMsg(e.target.value)} placeholder="I'm interested in this property..." /></div>
                  {err && <p className="text-sm text-red-600">{err}</p>}
                  <button type="submit" disabled={status==='sending'} className="btn-primary w-full">{status==='sending' ? 'Sending...' : 'Send Enquiry'}</button>
                  {!user && <p className="text-xs text-slate-500 text-center">You can enquire without login, or <Link href="/login" className="text-brand-600 font-medium">login</Link> for faster follow-up.</p>}
                </form>
              )}

              <a href={`tel:${p.ownerPhone}`} className="btn-outline w-full mt-3"><Phone size={16} /> Call Owner</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
