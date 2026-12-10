'use client';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { LOCATIONS } from '@/types';

const SERVICES = [
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'interiors', label: 'Home Interiors' },
  { value: 'home-services', label: 'Home Services' },
  { value: 'materials', label: 'Home Materials' },
  { value: 'homestay', label: 'Home Stay' },
  { value: 'shifting', label: 'Home & Office Shifting' },
  { value: 'safety', label: 'Home Safety' },
];

export default function HeroSearch() {
  const router = useRouter();
  const [service, setService] = useState('residential');
  const [purpose, setPurpose] = useState('BUY');
  const [ptype, setPtype] = useState('');
  const [location, setLocation] = useState('');
  const [q, setQ] = useState('');

  const isProperty = service === 'residential' || service === 'commercial';

  const propertyTypes = useMemo(() => {
    if (service === 'residential') return ['FLAT', 'HOUSE', 'PLOT'];
    if (service === 'commercial') return ['OFFICE', 'SHOP', 'COMMERCIAL'];
    return [];
  }, [service]);

  const onServiceChange = (v: string) => {
    setService(v);
    setPtype('');
    if (v !== 'residential' && v !== 'commercial') {
      setPurpose('');
    } else if (!purpose) {
      setPurpose('BUY');
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isProperty) {
      const map: Record<string, string> = {
        interiors: '/interiors',
        'home-services': '/services',
        materials: '/materials',
        homestay: '/homestays',
        shifting: '/shifting',
        safety: '/safety',
      };
      const base = map[service] || '/';
      const params = new URLSearchParams();
      if (location && (service === 'home-services' || service === 'homestay' || service === 'interiors')) params.set('location', location);
      if (q && (service === 'home-services' || service === 'materials')) params.set('q', q);
      router.push(base + (params.toString() ? `?${params.toString()}` : ''));
      return;
    }
    const params = new URLSearchParams();
    params.set('category', service === 'residential' ? 'RESIDENTIAL' : 'COMMERCIAL');
    if (purpose && purpose !== 'SELL') params.set('purpose', purpose);
    // SELL means list/buy intent from owner side; route to list-property
    if (purpose === 'SELL') { router.push('/list-property'); return; }
    if (ptype) params.set('type', ptype);
    if (location) params.set('location', location);
    if (q) params.set('q', q);
    router.push('/properties?' + params.toString());
  };

  return (
    <form onSubmit={submit} className="mt-8 bg-white rounded-2xl shadow-2xl p-3 sm:p-4 max-w-5xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <div>
          <label className="text-xs font-semibold text-slate-500 mb-1 block">Service</label>
          <select value={service} onChange={e => onServiceChange(e.target.value)} className="input !py-2.5">
            {SERVICES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 mb-1 block">Looking For</label>
          <select value={purpose} onChange={e => setPurpose(e.target.value)} className="input !py-2.5 disabled:bg-slate-100 disabled:text-slate-400" disabled={!isProperty}>
            <option value="BUY">Buy</option>
            <option value="RENT">Rent</option>
            <option value="SELL">Sell</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 mb-1 block">Property Type</label>
          <select value={ptype} onChange={e => setPtype(e.target.value)} className="input !py-2.5 disabled:bg-slate-100 disabled:text-slate-400" disabled={!isProperty}>
            <option value="">All Types</option>
            {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 mb-1 block">City</label>
          <select value={location} onChange={e => setLocation(e.target.value)} className="input !py-2.5">
            <option value="">All Cities</option>
            {LOCATIONS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 mb-1 block">Search</label>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={isProperty ? 'Locality, project...' : 'Keyword...'} className="input !py-2.5" />
        </div>
        <div className="flex items-end">
          <button type="submit" className="btn-accent w-full !py-2.5"><Search size={18} /> Search</button>
        </div>
      </div>
      {!isProperty && <p className="text-xs text-slate-500 mt-2">Looking for & property type apply to Residential/Commercial. For other services, use City/Search.</p>}
    </form>
  );
}
