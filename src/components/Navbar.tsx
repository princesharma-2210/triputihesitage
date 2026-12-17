'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Menu, ChevronDown, User, LogOut, LayoutDashboard, Phone, MapPin } from 'lucide-react';
import { LOCATIONS } from '@/types';

const interiorTypes = ['Modular Kitchen','Modular Wardrobe','Living Room Interior','Bedroom Interior','False Ceiling','Wall Panelling','Customized Furniture','Lighting & Electrical','Flooring & Tiling','Painting & Wallpaper','Commercial Interior','Turnkey Interior'];
const homeServiceTypes = ['Plumber','Electrician','Carpenter','Painter','AC Repair','Cleaning','Pest Control','Car Driver'];
const materialTypes = ['Tiles','Marble','Doors','Bathroom Fittings','Paint','Lighting','Hardware'];
const stayTypes = ['1 BHK','2 BHK','3 BHK','PG'];

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<string | null>(null);
  const [showUser, setShowUser] = useState(false);
  const toggle = (k: string) => setDrop(d => d === k ? null : k);
  const close = () => setDrop(null);

  const Drop = ({ id, label, items }: { id: string; label: string; items: { href: string; label: string }[] }) => (
    <div className="relative">
      <button onClick={() => toggle(id)} className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg flex items-center gap-1">
        {label} <ChevronDown size={15} />
      </button>
      {drop === id && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-100 py-2 max-h-96 overflow-y-auto" onMouseLeave={close}>
          {items.map(it => <Link key={it.label+it.href} href={it.href} className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={close}>{it.label}</Link>)}
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
      <div className="bg-brand-950 text-white text-xs">
        <div className="container-main flex items-center justify-between py-2 gap-2">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
            <span className="flex items-center gap-1 text-brand-200 whitespace-nowrap"><MapPin size={13} /> Serving:</span>
            {LOCATIONS.map(c => <Link key={c} href={`/properties?location=${c}`} className="hover:text-accent-400 whitespace-nowrap transition-colors">{c}</Link>)}
          </div>
          <a href="tel:+918010667756" className="hidden sm:flex items-center gap-1 text-brand-200 hover:text-white whitespace-nowrap"><Phone size={13} /> +91 80106 67756</a>
        </div>
      </div>

      <div className="container-main">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-16 h-14 rounded-xl overflow-hidden">
              <Image src="/logo.png" alt="Tirupati Heritage" width={64} height={56} className="w-full h-full object-contain" />
            </div>
            <div className="leading-tight">
              <div className="font-display font-extrabold text-lg sm:text-xl text-brand-900 tracking-tight">Tirupati<span className="text-accent-500">Heritage</span></div>
              <div className="text-[10px] text-slate-500 -mt-0.5 tracking-wide hidden sm:block">संस्कृति • परम्परा • धरोहर</div>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            <Drop id="res" label="Residential" items={[
              { href: '/properties?category=RESIDENTIAL&purpose=BUY', label: 'Buy' },
              { href: '/properties?category=RESIDENTIAL&purpose=RENT', label: 'Rent' },
              { href: '/list-property?category=RESIDENTIAL', label: 'Sell / List' },
            ]} />
            <Drop id="com" label="Commercial" items={[
              { href: '/properties?category=COMMERCIAL&purpose=BUY', label: 'Buy' },
              { href: '/properties?category=COMMERCIAL&purpose=RENT', label: 'Rent' },
              { href: '/list-property?category=COMMERCIAL', label: 'Sell / List' },
            ]} />
            <Drop id="int" label="Home Interiors" items={interiorTypes.map(t => ({ href: `/interiors?category=${encodeURIComponent(t)}`, label: t }))} />
            <Drop id="svc" label="Home Services" items={homeServiceTypes.map(t => ({ href: `/services?category=${encodeURIComponent(t)}`, label: t }))} />
            <Drop id="mat" label="Materials" items={materialTypes.map(t => ({ href: `/materials?category=${encodeURIComponent(t)}`, label: t }))} />
            <Drop id="stay" label="Home Stay" items={stayTypes.map(t => ({ href: `/homestays?type=${encodeURIComponent(t)}`, label: t }))} />
            <Drop id="more" label="More" items={[
              { href: '/shifting?type=Home%20Shifting', label: 'Home Shifting' },
              { href: '/shifting?type=Office%20Shifting', label: 'Office Shifting' },
              { href: '/shifting?type=Vehicle%20Transport', label: 'Vehicle Transport' },
              { href: '/safety', label: 'Home Safety Products' },
              { href: '/home-loan', label: 'Home Loan' },
            ]} />
            <Link href="/register-provider" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors">Service Provider</Link>
            {!user && <Link href="/login" className="ml-2 btn-primary !py-2.5 !px-4 !text-sm">Login</Link>}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/list-property" className="hidden md:inline-flex btn-accent !py-2.5 !px-4 !text-sm">Post Property <span className="bg-white/20 text-[10px] px-1.5 py-0.5 rounded ml-1">FREE</span></Link>
            {user ? (
              <div className="relative">
                <button onClick={() => setShowUser(!showUser)} className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50">
                  <div className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">{user.name.charAt(0)}</div>
                  <span className="hidden sm:block text-sm font-medium max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                  <ChevronDown size={14} className="text-slate-400" />
                </button>
                {showUser && (
                  <div className="absolute top-full right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-slate-100 py-2" onMouseLeave={() => setShowUser(false)}>
                    <div className="px-4 py-2 border-b border-slate-100 mb-1">
                      <p className="text-sm font-semibold truncate">{user.name}</p>
                      <p className="text-xs text-slate-500 capitalize">{user.role.toLowerCase()}</p>
                    </div>
                    <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setShowUser(false)}><User size={15} /> My Dashboard</Link>
                    {(user.role === 'ADMIN' || user.role === 'SUPERADMIN') && <Link href="/admin" className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setShowUser(false)}><LayoutDashboard size={15} /> Admin Panel</Link>}
                    <button onClick={() => { logout(); setShowUser(false); }} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-red-50 text-red-600"><LogOut size={15} /> Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="xl:hidden btn-primary !py-2.5 !px-4 !text-sm">Login</Link>
            )}
            <button onClick={() => setOpen(!open)} className="xl:hidden p-2 rounded-lg hover:bg-slate-100"><Menu size={22} /></button>
          </div>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-slate-100 bg-white max-h-[80vh] overflow-y-auto">
          <div className="container-main py-4 space-y-1">
            <p className="px-3 pt-1 pb-1 text-xs font-semibold text-slate-400 uppercase">Residential</p>
            <Link href="/properties?category=RESIDENTIAL&purpose=BUY" onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Buy</Link>
            <Link href="/properties?category=RESIDENTIAL&purpose=RENT" onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Rent</Link>
            <Link href="/list-property?category=RESIDENTIAL" onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Sell / List</Link>
            <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-400 uppercase">Commercial</p>
            <Link href="/properties?category=COMMERCIAL&purpose=BUY" onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Buy</Link>
            <Link href="/properties?category=COMMERCIAL&purpose=RENT" onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Rent</Link>
            <Link href="/list-property?category=COMMERCIAL" onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Sell / List</Link>
            <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-400 uppercase">Home Interiors</p>
            {interiorTypes.map(t => <Link key={t} href={`/interiors?category=${encodeURIComponent(t)}`} onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">{t}</Link>)}
            <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-400 uppercase">Home Services</p>
            {homeServiceTypes.map(t => <Link key={t} href={`/services?category=${encodeURIComponent(t)}`} onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">{t}</Link>)}
            <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-400 uppercase">Materials</p>
            {materialTypes.map(t => <Link key={t} href={`/materials?category=${encodeURIComponent(t)}`} onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">{t}</Link>)}
            <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-400 uppercase">Home Stay</p>
            {stayTypes.map(t => <Link key={t} href={`/homestays?type=${encodeURIComponent(t)}`} onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">{t}</Link>)}
            <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-400 uppercase">More</p>
            <Link href="/shifting" onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Home & Office Shifting</Link>
            <Link href="/safety" onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Home Safety Products</Link>
            <Link href="/home-loan" onClick={()=>setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Home Loan</Link>
            <Link href="/register-provider" onClick={()=>setOpen(false)} className="block px-3 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 rounded-lg">Service Provider</Link>
            {!user && <Link href="/login" onClick={()=>setOpen(false)} className="block mt-2 btn-primary !py-2.5 text-center">Login</Link>}
          </div>
        </div>
      )}
    </header>
  );
}
