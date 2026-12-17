'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { LOCATIONS, Property } from '@/types';
import { MapPin, SlidersHorizontal, Search, X, ArrowRight, BedDouble, Bath, Square } from 'lucide-react';

function PropertiesInner() {
  const sp = useSearchParams();
  const router = useRouter();
  const [items, setItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    purpose: sp.get('purpose') || '',
    category: sp.get('category') || '',
    type: sp.get('type') || '',
    location: sp.get('location') || '',
    q: sp.get('q') || '',
    locality: sp.get('locality') || '',
    min: sp.get('min') || '',
    max: sp.get('max') || '',
    postedBy: sp.get('postedBy') || '',
    minArea: sp.get('minArea') || '',
    maxArea: sp.get('maxArea') || '',
    constructionStatus: sp.get('constructionStatus') || '',
    furnished: sp.get('furnished') || '',
  });

  useEffect(() => {
    setFilters({
      purpose: sp.get('purpose') || '',
      category: sp.get('category') || '',
      type: sp.get('type') || '',
      location: sp.get('location') || '',
      q: sp.get('q') || '',
      locality: sp.get('locality') || '',
      min: sp.get('min') || '',
      max: sp.get('max') || '',
      postedBy: sp.get('postedBy') || '',
      minArea: sp.get('minArea') || '',
      maxArea: sp.get('maxArea') || '',
      constructionStatus: sp.get('constructionStatus') || '',
      furnished: sp.get('furnished') || '',
    });
  }, [sp]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([k,v]) => { if (v) params.set(k, v); });
      ['purpose','category','type','location','q','locality','min','max','postedBy','minArea','maxArea','constructionStatus','furnished'].forEach(k => { const v = sp.get(k); if (v && !params.get(k)) params.set(k,v); });
      const r = await fetch('/api/properties?' + params.toString());
      const d = await r.json();
      setItems(d.properties || []);
      setLoading(false);
    };
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sp]);

  const apply = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k,v]) => { if (v) params.set(k,v); });
    router.push('/properties?' + params.toString());
    setShowFilters(false);
  };
  const clear = () => {
    const empty = { purpose:'', category:'', type:'', location:'', q:'', locality:'', min:'', max:'', postedBy:'', minArea:'', maxArea:'', constructionStatus:'', furnished:'' };
    setFilters(empty); router.push('/properties');
  };

  const FilterBlock = () => (
    <div className="space-y-4">
      <div>
        <label className="label">Search</label>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input !pl-9" placeholder="Project, keyword..." value={filters.q} onChange={e=>setFilters({...filters,q:e.target.value})} />
        </div>
      </div>
      <div><label className="label">Purpose</label><select className="input" value={filters.purpose} onChange={e=>setFilters({...filters,purpose:e.target.value})}><option value="">Buy & Rent</option><option value="BUY">Buy</option><option value="RENT">Rent</option></select></div>
      <div><label className="label">Category</label><select className="input" value={filters.category} onChange={e=>setFilters({...filters,category:e.target.value})}><option value="">All</option><option value="RESIDENTIAL">Residential</option><option value="COMMERCIAL">Commercial</option></select></div>
      <div><label className="label">Property Type</label><select className="input" value={filters.type} onChange={e=>setFilters({...filters,type:e.target.value})}><option value="">All Types</option><option value="FLAT">Flat</option><option value="HOUSE">House</option><option value="PLOT">Plot</option><option value="OFFICE">Office</option><option value="SHOP">Shop</option><option value="COMMERCIAL">Commercial</option></select></div>
      <div><label className="label">City</label><select className="input" value={filters.location} onChange={e=>setFilters({...filters,location:e.target.value})}><option value="">All Cities</option>{LOCATIONS.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
      <div><label className="label">Locality</label><input className="input" placeholder="e.g. Dwarka, Sector 62" value={filters.locality} onChange={e=>setFilters({...filters,locality:e.target.value})} /></div>
      <div>
        <label className="label">Budget</label>
        <div className="grid grid-cols-2 gap-2">
          <input className="input" type="number" placeholder="Min ₹" value={filters.min} onChange={e=>setFilters({...filters,min:e.target.value})} />
          <input className="input" type="number" placeholder="Max ₹" value={filters.max} onChange={e=>setFilters({...filters,max:e.target.value})} />
        </div>
      </div>
      <div>
        <label className="label">Area (sq.ft)</label>
        <div className="grid grid-cols-2 gap-2">
          <input className="input" type="number" placeholder="Min" value={filters.minArea} onChange={e=>setFilters({...filters,minArea:e.target.value})} />
          <input className="input" type="number" placeholder="Max" value={filters.maxArea} onChange={e=>setFilters({...filters,maxArea:e.target.value})} />
        </div>
      </div>
      <div><label className="label">Posted By</label><select className="input" value={filters.postedBy} onChange={e=>setFilters({...filters,postedBy:e.target.value})}><option value="">All</option><option value="OWNER">Owner</option><option value="BUILDER">Builder</option><option value="DEALER">Dealer</option></select></div>
      <div><label className="label">Construction Status</label><select className="input" value={filters.constructionStatus} onChange={e=>setFilters({...filters,constructionStatus:e.target.value})}><option value="">Any</option><option value="READY_TO_MOVE">Ready to Move</option><option value="UNDER_CONSTRUCTION">Under Construction</option><option value="NEW_LAUNCH">New Launch</option></select></div>
      <div><label className="label">Furnishing</label><select className="input" value={filters.furnished} onChange={e=>setFilters({...filters,furnished:e.target.value})}><option value="">Any</option><option value="Furnished">Furnished</option><option value="Semi-Furnished">Semi-Furnished</option><option value="Unfurnished">Unfurnished</option></select></div>
      <div className="flex gap-2"><button onClick={apply} className="btn-primary flex-1 !py-2.5">Apply</button><button onClick={clear} className="btn-outline !py-2.5 !px-4">Clear</button></div>
    </div>
  );

  const activeFilters = Object.values(filters).filter(Boolean);

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-white border-b border-slate-100">
        <div className="container-main py-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">Properties in Delhi NCR</h1>
          <p className="text-slate-500 text-sm mt-1">Find flats, houses, plots and commercial spaces across {LOCATIONS.join(', ')}.</p>
        </div>
      </div>
      <div className="container-main py-6">
        <div className="flex items-center justify-between gap-3 mb-4 lg:hidden">
          <button onClick={() => setShowFilters(true)} className="btn-outline !py-2.5 !px-4 !text-sm"><SlidersHorizontal size={16} /> Filters {activeFilters.length > 0 && <span className="bg-brand-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{activeFilters.length}</span>}</button>
          <p className="text-sm text-slate-500">{items.length} properties</p>
        </div>
        <div className="flex gap-6">
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-slate-900">Filters</h2>
                {activeFilters.length > 0 && <button onClick={clear} className="text-xs text-brand-600 font-medium">Clear all</button>}
              </div>
              <FilterBlock />
            </div>
          </aside>
          <div className="flex-1 min-w-0">
            <div className="hidden lg:flex items-center justify-between mb-4">
              <p className="text-sm text-slate-600"><span className="font-semibold text-slate-900">{items.length}</span> properties found</p>
            </div>
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">{[1,2,3,4,5,6].map(i => <div key={i} className="bg-white rounded-2xl h-80 animate-pulse border border-slate-100" />)}</div>
            ) : items.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-10 text-center">
                <div className="text-5xl mb-3">🏠</div>
                <h3 className="font-semibold text-slate-900 text-lg">No properties found</h3>
                <p className="text-slate-500 text-sm mt-1">Try changing your filters or search in another city.</p>
                <button onClick={clear} className="btn-primary mt-4">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {items.map(p => (
                  <Link key={p.id} href={`/properties/${p.id}`} className="card overflow-hidden group">
                    <div className="relative h-48">
                      <Image src={p.images[0]} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="badge bg-brand-600 text-white">{p.purpose === 'BUY' ? 'For Sale' : 'For Rent'}</span>
                        {p.verified && <span className="badge bg-emerald-500 text-white">Verified</span>}
                      </div>
                      <span className="absolute bottom-3 left-3 badge bg-white/95 text-slate-800">{p.type}</span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-slate-900 line-clamp-1 group-hover:text-brand-700">{p.title}</h3>
                      <p className="text-slate-500 text-sm mt-1 flex items-center gap-1"><MapPin size={14} /> {p.locality}, {p.location}</p>
                      <div className="flex items-center gap-3 mt-3 text-xs text-slate-600">
                        {p.bedrooms && <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded"><BedDouble size={13} /> {p.bedrooms} BHK</span>}
                        {p.bathrooms && <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded"><Bath size={13} /> {p.bathrooms}</span>}
                        <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded"><Square size={13} /> {p.area} sqft</span>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-lg font-bold text-brand-700 font-display">{p.priceLabel}</span>
                        <span className="text-sm text-brand-600 font-medium flex items-center gap-1">Details <ArrowRight size={15} /></span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white p-5 overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-lg">Filters</h2>
              <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-slate-100 rounded-lg"><X size={20} /></button>
            </div>
            <FilterBlock />
          </div>
        </div>
      )}
    </div>
  );
}

export default function PropertiesPage() {
  return <Suspense fallback={<div className="container-main py-20 text-center text-slate-500">Loading properties...</div>}><PropertiesInner /></Suspense>;
}
