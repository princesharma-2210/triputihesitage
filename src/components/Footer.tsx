import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { LOCATIONS } from '@/types';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container-main py-12 sm:py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-lg font-display">T</div>
            <div className="font-display font-extrabold text-xl text-white">Trupti<span className="text-accent-500">Heritage</span></div>
          </div>
          <p className="text-sm text-slate-400 mb-4 max-w-xs">Your trusted partner for property, home services, interiors, and everything your home needs in Delhi NCR.</p>
          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2"><Phone size={14} className="text-accent-500" /> +91 99990 00001</p>
            <p className="flex items-center gap-2"><Mail size={14} className="text-accent-500" /> hello@truptiheritage.com</p>
            <p className="flex items-center gap-2"><MapPin size={14} className="text-accent-500" /> Delhi NCR, India</p>
          </div>
          <div className="flex gap-3 mt-4">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-brand-600 flex items-center justify-center transition-colors"><Icon size={16} /></a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 font-display">Property</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/properties?purpose=BUY&category=RESIDENTIAL" className="hover:text-white">Buy Residential</Link></li>
            <li><Link href="/properties?purpose=RENT&category=RESIDENTIAL" className="hover:text-white">Rent Residential</Link></li>
            <li><Link href="/properties?category=COMMERCIAL" className="hover:text-white">Commercial Property</Link></li>
            <li><Link href="/properties?type=PLOT" className="hover:text-white">Plots / Land</Link></li>
            <li><Link href="/list-property" className="hover:text-white">Post Property Free</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 font-display">Services</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/interiors" className="hover:text-white">Home Interiors</Link></li>
            <li><Link href="/services" className="hover:text-white">Home Services</Link></li>
            <li><Link href="/shifting" className="hover:text-white">Home & Office Shifting</Link></li>
            <li><Link href="/homestays" className="hover:text-white">Home Stay</Link></li>
            <li><Link href="/register-provider" className="hover:text-white">Become a Provider</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 font-display">Products</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/materials" className="hover:text-white">Home Materials</Link></li>
            <li><Link href="/materials?category=Tiles" className="hover:text-white">Tiles & Marble</Link></li>
            <li><Link href="/materials?category=Bathroom+Fittings" className="hover:text-white">Bathroom Fittings</Link></li>
            <li><Link href="/safety" className="hover:text-white">Home Safety</Link></li>
            <li><Link href="/safety?category=Fire+Safety" className="hover:text-white">Fire Safety Equipment</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 font-display">Top Cities</h4>
          <ul className="space-y-2.5 text-sm">
            {LOCATIONS.map(c => (
              <li key={c}><Link href={`/properties?location=${c}`} className="hover:text-white">{c}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="container-main py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Trupti Heritage. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms</a>
            <a href="#" className="hover:text-slate-300">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
