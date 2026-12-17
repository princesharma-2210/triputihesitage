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
  { value: 'home-loan', label: 'Home Loan' },
];

const SUBTYPES: Record<string, string[]> = {
  interiors: ['Modular Kitchen','Modular Wardrobe','Living Room Interior','Bedroom Interior','False Ceiling','Wall Panelling','Customized Furniture','Lighting & Electrical','Flooring & Tiling','Painting & Wallpaper','Commercial Interior','Turnkey Interior'],
  'home-services': ['Plumber','Electrician','Carpenter','Painter','AC Repair','Cleaning','Pest Control','Car Driver'],
  materials: ['Tiles','Marble','Doors','Bathroom Fittings','Paint','Lighting','Hardware'],
  homestay: ['1 BHK','2 BHK','3 BHK','PG'],
  shifting: ['Home Shifting','Office Shifting','Vehicle Transport','Local Delivery'],
  safety: ['Fire Safety','CCTV & Security','Door Locks','Alarms','Safety Gear'],
  'home-loan': ['Home Loan Eligibility','Home Loan Balance Transfer','Loan Against Property','Plot / Construction Loan'],
};

export default function HeroSearch() {
  const router = useRouter();
  const [service, setService] = useState('residential');
  const [lookingFor, setLookingFor] = useState('BUY'); // for property: BUY/RENT/SELL; for others: subtype or SERVICE_PROVIDER
  const [ptype, setPtype] = useState('');
  const [location, setLocation] = useState('');
  const [q, setQ] = useState('');

  const isProperty = service === 'residential' || service === 'commercial';
  const subtypes = SUBTYPES[service] || [];

  const propertyTypes = useMemo(() => {
    if (service === 'residential') return ['FLAT', 'HOUSE', 'PLOT'];
    if (service === 'commercial') return ['OFFICE', 'SHOP', 'COMMERCIAL'];
    return [];
  }, [service]);

  const onServiceChange = (v: string) => {
    setService(v);
    setPtype('');
    setQ('');
    if (v === 'residential' || v === 'commercial') setLookingFor('BUY');
    else setLookingFor('');
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isProperty) {
      if (lookingFor === 'SELL') {
        const params = new URLSearchParams();
        params.set('category', service === 'residential' ? 'RESIDENTIAL' : 'COMMERCIAL');
        if (ptype) params.set('type', ptype);
        if (location) params.set('location', location);
        if (q) params.set('locality', q);
        router.push('/list-property?' + params.toString());
        return;
      }
      const params = new URLSearchParams();
      params.set('category', service === 'residential' ? 'RESIDENTIAL' : 'COMMERCIAL');
      if (lookingFor) params.set('purpose', lookingFor);
      if (ptype) params.set('type', ptype);
      if (location) params.set('location', location);
      if (q) params.set('q', q);
      router.push('/properties?' + params.toString());
      return;
    }

    // non-property services
    if (lookingFor === 'SERVICE_PROVIDER') {
      const params = new URLSearchParams();
      params.set('service', service);
      if (location) params.set('location', location);
      router.push('/register-provider?' + params.toString());
      return;
    }

    const map: Record<string, string> = { interiors: '/interiors', 'home-services': '/services', materials: '/materials', homestay: '/homestays', shifting: '/shifting', safety: '/safety', 'home-loan': '/home-loan' };
    const base = map[service] || '/';
    const params = new URLSearchParams();
    if (lookingFor) {
      if (service === 'homestay') params.set('type', lookingFor);
      else if (service === 'home-loan') params.set('service', lookingFor);
      else params.set('category', lookingFor);
    }
    if (location) params.set('location', location);
    if (q) params.set('q', q);
    router.push(base + (params.toString() ? `?${params.toString()}` : ''));
  };

  return (
    <form onSubmit={submit} className="mt-8 bg-white rounded-2xl shadow-2xl p-3 sm:p-4 max-w-5xl">
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${isProperty ? 'lg:grid-cols-6' : 'lg:grid-cols-5'} gap-3`}>
        <div>
          <label className="text-xs font-semibold text-slate-500 mb-1 block">Service</label>
          <select value={service} onChange={e => onServiceChange(e.target.value)} className="input !py-2.5">
            {SERVICES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 mb-1 block">Looking For</label>
          <select value={lookingFor} onChange={e => setLookingFor(e.target.value)} className="input !py-2.5">
            {isProperty ? (
              <>
                <option value="BUY">Buy</option>
                <option value="RENT">Rent</option>
                <option value="SELL">Sell</option>
              </>
            ) : (
              <>
                <option value="">All {SERVICES.find(s=>s.value===service)?.label}</option>
                {subtypes.map(t => <option key={t} value={t}>{t}</option>)}
                <option value="SERVICE_PROVIDER">Service Provider</option>
              </>
            )}
          </select>
        </div>
        {isProperty && (
          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1 block">Property Type</label>
            <select value={ptype} onChange={e => setPtype(e.target.value)} className="input !py-2.5">
              <option value="">All Types</option>
              {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        )}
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
      {!isProperty && <p className="text-xs text-slate-500 mt-2">Choose a sub-type or select “Service Provider” to register as a provider for this service.</p>}
    </form>
  );
}
