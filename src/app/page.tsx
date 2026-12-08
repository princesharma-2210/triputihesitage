import Link from 'next/link';
import Image from 'next/image';
import { getDB } from '@/lib/db';
import { LOCATIONS } from '@/types';
import { Search, MapPin, Building2, Home, Key, Paintbrush, Wrench, Package, BedDouble, Truck, ShieldCheck, ArrowRight, Star, BadgeCheck, Phone, Users, Hammer } from 'lucide-react';

export const dynamic = 'force-dynamic';

const categories = [
  { name: 'Buy Property', desc: 'Flats, houses & plots', href: '/properties?purpose=BUY', icon: Home, color: 'bg-blue-50 text-brand-700' },
  { name: 'Rent Property', desc: 'Homes for every budget', href: '/properties?purpose=RENT', icon: Key, color: 'bg-emerald-50 text-emerald-700' },
  { name: 'Commercial', desc: 'Offices & shops', href: '/properties?category=COMMERCIAL', icon: Building2, color: 'bg-violet-50 text-violet-700' },
  { name: 'Home Interiors', desc: 'Design your dream home', href: '/interiors', icon: Paintbrush, color: 'bg-pink-50 text-pink-700' },
  { name: 'Home Services', desc: 'Plumber, electrician & more', href: '/services', icon: Wrench, color: 'bg-amber-50 text-amber-700' },
  { name: 'Home Materials', desc: 'Tiles, marble, fittings', href: '/materials', icon: Package, color: 'bg-cyan-50 text-cyan-700' },
  { name: 'Home Stay', desc: 'Stay like Airbnb', href: '/homestays', icon: BedDouble, color: 'bg-rose-50 text-rose-700' },
  { name: 'Shifting', desc: 'Home & office moving', href: '/shifting', icon: Truck, color: 'bg-orange-50 text-orange-700' },
  { name: 'Home Safety', desc: 'Fire & security products', href: '/safety', icon: ShieldCheck, color: 'bg-red-50 text-red-700' },
];

export default function HomePage() {
  const db = getDB();
  const featured = db.properties.filter(p => p.featured).slice(0, 6);
  const services = db.homeServices.slice(0, 4);
  const interiors = db.interiorServices.slice(0, 3);
  const stays = db.homeStays.filter(h => h.featured).slice(0, 3);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=80" alt="Luxury home" fill className="object-cover opacity-30" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/40" />
        </div>
        <div className="container-main relative py-14 sm:py-20 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-white/10 text-accent-300 border border-white/10 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium mb-5 backdrop-blur">
              <BadgeCheck size={16} /> Trusted Property & Home Services Platform
            </span>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Find Your Perfect
              <span className="text-accent-400 block">Home & Services</span>
            </h1>
            <p className="text-slate-300 mt-4 sm:mt-6 text-base sm:text-lg max-w-2xl">
              Buy, sell, rent properties and get all home services in one place. Serving Delhi, Noida, Ghaziabad, Faridabad & Gurugram.
            </p>

            {/* Search Box */}
            <div className="mt-8 bg-white rounded-2xl shadow-2xl p-3 sm:p-4 max-w-4xl">
              <form action="/properties" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-500 mb-1 block">Looking For</label>
                  <select name="purpose" className="input !py-2.5">
                    <option value="BUY">Buy</option>
                    <option value="RENT">Rent</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 mb-1 block">Property Type</label>
                  <select name="type" className="input !py-2.5">
                    <option value="">All Types</option>
                    <option value="FLAT">Flat</option>
                    <option value="HOUSE">House</option>
                    <option value="PLOT">Plot</option>
                    <option value="OFFICE">Office</option>
                    <option value="SHOP">Shop</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 mb-1 block">City</label>
                  <select name="location" className="input !py-2.5">
                    <option value="">All Cities</option>
                    {LOCATIONS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="text-xs font-semibold text-slate-500 mb-1 block">Search</label>
                  <input name="q" placeholder="Locality, project..." className="input !py-2.5" />
                </div>
                <div className="flex items-end">
                  <button type="submit" className="btn-accent w-full !py-2.5"><Search size={18} /> Search</button>
                </div>
              </form>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <span className="text-slate-400">Popular:</span>
              {['2 BHK in Noida', 'Office in Gurugram', 'Plot in Faridabad', 'Villa in Delhi'].map(t => (
                <span key={t} className="text-slate-300 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white border-b border-slate-100">
        <div className="container-main py-6 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { num: '10K+', label: 'Happy Customers' },
            { num: '5K+', label: 'Properties Listed' },
            { num: '500+', label: 'Verified Providers' },
            { num: '5', label: 'Cities Covered' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-brand-700 font-display">{s.num}</div>
              <div className="text-xs sm:text-sm text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-main py-12 sm:py-16">
        <div className="text-center mb-10">
          <h2 className="section-title">Everything Your Home Needs</h2>
          <p className="section-sub mx-auto">One platform for property, services, interiors, materials and more.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map(c => {
            const Icon = c.icon;
            return (
              <Link key={c.name} href={c.href} className="card p-4 sm:p-5 text-center group hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl ${c.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon size={26} />
                </div>
                <h3 className="font-semibold text-slate-900 text-sm sm:text-base">{c.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{c.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="bg-slate-100/70 py-12 sm:py-16">
        <div className="container-main">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-brand-600 font-semibold text-sm">Handpicked for you</span>
              <h2 className="section-title mt-1">Featured Properties</h2>
              <p className="section-sub">Explore verified properties across Delhi NCR.</p>
            </div>
            <Link href="/properties" className="hidden sm:inline-flex items-center gap-2 text-brand-700 font-semibold hover:gap-3 transition-all">View All <ArrowRight size={18} /></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map(p => (
              <Link key={p.id} href={`/properties/${p.id}`} className="card overflow-hidden group">
                <div className="relative h-52">
                  <Image src={p.images[0]} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="badge bg-brand-600 text-white">{p.purpose === 'BUY' ? 'For Sale' : 'For Rent'}</span>
                    {p.verified && <span className="badge bg-emerald-500 text-white">Verified</span>}
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="badge bg-white/95 text-slate-800">{p.type}</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-slate-900 line-clamp-1 group-hover:text-brand-700 transition-colors">{p.title}</h3>
                  </div>
                  <p className="text-slate-500 text-sm mt-1 flex items-center gap-1"><MapPin size={14} /> {p.locality}, {p.location}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-slate-600">
                    {p.bedrooms && <span className="bg-slate-100 px-2 py-1 rounded">{p.bedrooms} BHK</span>}
                    <span className="bg-slate-100 px-2 py-1 rounded">{p.area} sq.ft</span>
                    {p.furnished && <span className="bg-slate-100 px-2 py-1 rounded">{p.furnished}</span>}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-brand-700 font-display">{p.priceLabel}</span>
                    <span className="text-sm text-brand-600 font-medium flex items-center gap-1">View <ArrowRight size={15} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href="/properties" className="btn-outline">View All Properties</Link>
          </div>
        </div>
      </section>

      {/* CITIES */}
      <section className="container-main py-12 sm:py-16">
        <div className="text-center mb-10">
          <h2 className="section-title">Explore by City</h2>
          <p className="section-sub mx-auto">We are currently serving these 5 prime locations in NCR.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { name: 'Delhi', img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80' },
            { name: 'Noida', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80' },
            { name: 'Ghaziabad', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80' },
            { name: 'Faridabad', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80' },
            { name: 'Gurugram', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80' },
          ].map(city => (
            <Link key={city.name} href={`/properties?location=${city.name}`} className="relative h-40 sm:h-52 rounded-2xl overflow-hidden group shadow-card">
              <Image src={city.img} alt={city.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-white font-bold text-lg font-display">{city.name}</h3>
                <p className="text-white/80 text-xs">View Properties</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* HOME SERVICES */}
      <section className="bg-brand-950 text-white py-12 sm:py-16">
        <div className="container-main">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-accent-400 font-semibold text-sm">Trusted professionals</span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display mt-1">Home Services at Your Doorstep</h2>
              <p className="text-slate-300 mt-2">Book verified plumbers, electricians, drivers and more.</p>
            </div>
            <Link href="/services" className="hidden sm:inline-flex items-center gap-2 text-accent-400 font-semibold">View All <ArrowRight size={18} /></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map(s => (
              <Link key={s.id} href="/services" className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors group">
                <div className="relative h-40">
                  <Image src={s.image} alt={s.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <span className="text-xs text-accent-400 font-semibold">{s.category}</span>
                  <h3 className="font-semibold mt-1">{s.name}</h3>
                  <div className="flex items-center justify-between mt-3 text-sm">
                    <span className="text-slate-300">{s.priceLabel}</span>
                    <span className="flex items-center gap-1 text-amber-400"><Star size={14} fill="currentColor" /> {s.rating}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INTERIORS + HOMESTAY */}
      <section className="container-main py-12 sm:py-16">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <div className="flex items-end justify-between mb-6">
              <div>
                <span className="text-brand-600 font-semibold text-sm">Transform your space</span>
                <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">Home Interiors</h2>
              </div>
              <Link href="/interiors" className="text-brand-700 font-semibold text-sm flex items-center gap-1">View All <ArrowRight size={16} /></Link>
            </div>
            <div className="space-y-4">
              {interiors.map(i => (
                <Link key={i.id} href="/interiors" className="card flex gap-4 p-3 sm:p-4 group">
                  <div className="relative w-28 h-28 sm:w-36 sm:h-28 rounded-xl overflow-hidden flex-shrink-0">
                    <Image src={i.image} alt={i.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs text-brand-600 font-semibold">{i.category}</span>
                    <h3 className="font-semibold text-slate-900 mt-0.5 line-clamp-1">{i.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{i.description}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs">
                      <span className="font-semibold text-slate-800">{i.priceRange}</span>
                      <span className="flex items-center gap-1 text-amber-500"><Star size={12} fill="currentColor" /> {i.rating}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between mb-6">
              <div>
                <span className="text-brand-600 font-semibold text-sm">Stay comfortable</span>
                <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">Home Stays</h2>
              </div>
              <Link href="/homestays" className="text-brand-700 font-semibold text-sm flex items-center gap-1">View All <ArrowRight size={16} /></Link>
            </div>
            <div className="space-y-4">
              {stays.map(h => (
                <Link key={h.id} href="/homestays" className="card flex gap-4 p-3 sm:p-4 group">
                  <div className="relative w-28 h-28 sm:w-36 sm:h-28 rounded-xl overflow-hidden flex-shrink-0">
                    <Image src={h.images[0]} alt={h.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs text-accent-600 font-semibold">{h.type} • {h.location}</span>
                    <h3 className="font-semibold text-slate-900 mt-0.5 line-clamp-1">{h.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{h.guests} guests • {h.bedrooms} bed • {h.bathrooms} bath</p>
                    <div className="flex items-center gap-3 mt-2 text-xs">
                      <span className="font-semibold text-slate-800">₹{h.pricePerNight.toLocaleString('en-IN')}/night</span>
                      <span className="flex items-center gap-1 text-amber-500"><Star size={12} fill="currentColor" /> {h.rating}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-slate-50 py-12 sm:py-16 border-y border-slate-100">
        <div className="container-main">
          <div className="text-center mb-10">
            <h2 className="section-title">Why Choose Trupti Heritage?</h2>
            <p className="section-sub mx-auto">A complete home ecosystem built for trust, convenience and quality.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BadgeCheck, title: 'Verified Listings', desc: 'Every property and service provider is checked for authenticity.' },
              { icon: Users, title: 'Expert Support', desc: 'Dedicated assistance for buying, renting and home services.' },
              { icon: ShieldCheck, title: 'Safe & Trusted', desc: 'Secure platform with transparent pricing and genuine reviews.' },
              { icon: Hammer, title: 'End-to-End Home Needs', desc: 'From property to interiors, materials, shifting and safety.' },
            ].map(f => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-soft text-center">
                  <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-700 flex items-center justify-center mx-auto mb-4"><Icon size={26} /></div>
                  <h3 className="font-semibold text-slate-900 font-display">{f.title}</h3>
                  <p className="text-sm text-slate-500 mt-2">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-main py-12 sm:py-16">
        <div className="bg-gradient-to-r from-brand-700 to-brand-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold font-display">Own a property or provide a service?</h2>
            <p className="text-brand-100 mt-3 max-w-2xl">List your property, home interior service, or register as a service provider and reach thousands of customers across Delhi NCR.</p>
            <div className="flex flex-wrap gap-4 mt-6">
              <Link href="/list-property" className="btn-accent">Post Property Free</Link>
              <Link href="/register-provider" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-5 py-3 rounded-xl transition-all">Register as Provider</Link>
            </div>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-2xl p-6 backdrop-blur w-full lg:w-auto">
            <p className="text-sm text-brand-100 mb-2">Need help?</p>
            <p className="text-2xl font-bold font-display">+91 99990 00001</p>
            <p className="text-sm text-brand-200 mt-1">hello@truptiheritage.com</p>
            <a href="tel:+919999000001" className="mt-4 inline-flex items-center gap-2 text-accent-400 font-semibold"><Phone size={18} /> Call Now</a>
          </div>
        </div>
      </section>
    </div>
  );
}
