'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Menu, ChevronDown, User, LogOut, LayoutDashboard, Phone, MapPin } from 'lucide-react';
import { LOCATIONS } from '@/types';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<string | null>(null);
  const [showUser, setShowUser] = useState(false);

  const toggle = (k: string) => setDrop(d => d === k ? null : k);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
      <div className="bg-brand-950 text-white text-xs">
        <div className="container-main flex items-center justify-between py-2 gap-2">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
            <span className="flex items-center gap-1 text-brand-200 whitespace-nowrap"><MapPin size={13} /> Serving:</span>
            {LOCATIONS.map(c => (
              <Link key={c} href={`/properties?location=${c}`} className="hover:text-accent-400 whitespace-nowrap transition-colors">{c}</Link>
            ))}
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

          <nav className="hidden lg:flex items-center gap-1">
            {/* Residential */}
            <div className="relative">
              <button onClick={() => toggle('res')} className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg flex items-center gap-1">
                Residential <ChevronDown size={15} />
              </button>
              {drop === 'res' && (
                <div className="absolute top-full left-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-slate-100 py-2" onMouseLeave={() => setDrop(null)}>
                  <Link href="/properties?category=RESIDENTIAL&purpose=BUY" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Buy</Link>
                  <Link href="/properties?category=RESIDENTIAL&purpose=RENT" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Rent</Link>
                  <Link href="/list-property" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Sell / List</Link>
                </div>
              )}
            </div>

            {/* Commercial */}
            <div className="relative">
              <button onClick={() => toggle('com')} className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg flex items-center gap-1">
                Commercial <ChevronDown size={15} />
              </button>
              {drop === 'com' && (
                <div className="absolute top-full left-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-slate-100 py-2" onMouseLeave={() => setDrop(null)}>
                  <Link href="/properties?category=COMMERCIAL&purpose=BUY" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Buy</Link>
                  <Link href="/properties?category=COMMERCIAL&purpose=RENT" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Rent</Link>
                  <Link href="/list-property" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Sell / List</Link>
                </div>
              )}
            </div>

            <Link href="/interiors" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors">Home Interiors</Link>
            <Link href="/services" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors">Home Services</Link>
            <Link href="/materials" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors">Materials</Link>
            <Link href="/homestays" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors">Home Stay</Link>

            {/* All Services */}
            <div className="relative">
              <button onClick={() => toggle('all')} className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg flex items-center gap-1">
                All Services <ChevronDown size={15} />
              </button>
              {drop === 'all' && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-100 py-2" onMouseLeave={() => setDrop(null)}>
                  <Link href="/properties?category=RESIDENTIAL" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Residential (Buy/Rent/Sell)</Link>
                  <Link href="/properties?category=COMMERCIAL" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Commercial (Buy/Rent/Sell)</Link>
                  <Link href="/interiors" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Home Interiors</Link>
                  <Link href="/services" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Home Services</Link>
                  <Link href="/materials" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Home Materials</Link>
                  <Link href="/homestays" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Home Stay</Link>
                  <Link href="/shifting" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Home & Office Shifting</Link>
                  <Link href="/safety" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Home Safety</Link>
                  <Link href="/list-property" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>List Your Property</Link>
                  <Link href="/register-provider" className="block px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setDrop(null)}>Register as Provider</Link>
                </div>
              )}
            </div>

            {/* Login after all services */}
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
                    {(user.role === 'ADMIN' || user.role === 'SUPERADMIN') && (
                      <Link href="/admin" className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-slate-50" onClick={() => setShowUser(false)}><LayoutDashboard size={15} /> Admin Panel</Link>
                    )}
                    <button onClick={() => { logout(); setShowUser(false); }} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-red-50 text-red-600"><LogOut size={15} /> Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="lg:hidden btn-primary !py-2.5 !px-4 !text-sm">Login</Link>
            )}
            <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100"><Menu size={22} /></button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-100 bg-white max-h-[80vh] overflow-y-auto">
          <div className="container-main py-4 space-y-1">
            <p className="px-3 pt-1 pb-1 text-xs font-semibold text-slate-400 uppercase">Residential</p>
            <Link href="/properties?category=RESIDENTIAL&purpose=BUY" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Buy</Link>
            <Link href="/properties?category=RESIDENTIAL&purpose=RENT" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Rent</Link>
            <Link href="/list-property" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Sell / List</Link>
            <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-400 uppercase">Commercial</p>
            <Link href="/properties?category=COMMERCIAL&purpose=BUY" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Buy</Link>
            <Link href="/properties?category=COMMERCIAL&purpose=RENT" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 rounded-lg">Rent</Link>
            <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-400 uppercase">All Services</p>
            <Link href="/interiors" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 rounded-lg">Home Interiors</Link>
            <Link href="/services" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 rounded-lg">Home Services</Link>
            <Link href="/materials" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 rounded-lg">Home Materials</Link>
            <Link href="/homestays" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 rounded-lg">Home Stay</Link>
            <Link href="/shifting" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 rounded-lg">Home & Office Shifting</Link>
            <Link href="/safety" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 rounded-lg">Home Safety</Link>
            <Link href="/list-property" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-semibold text-accent-600 hover:bg-accent-50 rounded-lg">+ Post Property Free</Link>
            <Link href="/register-provider" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 rounded-lg">Register as Service Provider</Link>
            {!user && <Link href="/login" onClick={() => setOpen(false)} className="block mt-2 btn-primary !py-2.5 text-center">Login</Link>}
          </div>
        </div>
      )}
    </header>
  );
}
