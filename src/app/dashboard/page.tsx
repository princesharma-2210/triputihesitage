'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Booking, Order, Inquiry, Property, Lead, Subscription } from '@/types';
import { Package, Calendar, MessageSquare, Home, LogOut, LayoutDashboard, Crown, Target } from 'lucide-react';

export default function DashboardPage() {
  const { user, loading, logout } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [myProps, setMyProps] = useState<Property[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [tab, setTab] = useState<'bookings'|'orders'|'inquiries'|'properties'|'leads'>('bookings');

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [b, o, i, p, sub] = await Promise.all([
        fetch('/api/bookings').then(r=>r.json()).catch(()=>({bookings:[]})),
        fetch('/api/orders').then(r=>r.json()).catch(()=>({orders:[]})),
        fetch('/api/inquiries').then(r=>r.json()).catch(()=>({inquiries:[]})),
        fetch('/api/properties').then(r=>r.json()).catch(()=>({properties:[]})),
        fetch('/api/subscriptions').then(r=>r.json()).catch(()=>({subscriptions:[], leads:[]})),
      ]);
      setBookings(b.bookings || []);
      setOrders(o.orders || []);
      setInquiries(i.inquiries || []);
      setLeads(sub.leads || []);
      setSubscriptions(sub.subscriptions || []);
      setMyProps((p.properties || []).filter((x: Property) => x.postedBy === user.id));
    })();
  }, [user]);

  if (loading) return <div className="container-main py-20 text-center text-slate-500">Loading...</div>;
  if (!user) return <div className="container-main py-20 text-center"><h1 className="text-2xl font-bold font-display">Login required</h1><p className="text-slate-500 mt-2">Please login to view your dashboard.</p><Link href="/login" className="btn-primary mt-4">Login</Link></div>;

  const tabs = [
    { key: 'bookings', label: 'Bookings', icon: Calendar, count: bookings.length },
    { key: 'orders', label: 'Orders', icon: Package, count: orders.length },
    { key: 'inquiries', label: 'Inquiries', icon: MessageSquare, count: inquiries.length },
    { key: 'properties', label: 'My Properties', icon: Home, count: myProps.length },
    { key: 'leads', label: 'Leads', icon: Target, count: leads.length },
  ] as const;

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="container-main">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900">Hello, {user.name.split(' ')[0]} 👋</h1>
            <p className="text-slate-500 text-sm mt-1">{user.email} • <span className="capitalize">{user.role.toLowerCase()}</span></p>
          </div>
          <div className="flex gap-2">
            {(user.role === 'ADMIN' || user.role === 'SUPERADMIN') && <Link href="/admin" className="btn-outline !py-2.5 !px-4 !text-sm"><LayoutDashboard size={16} /> Admin Panel</Link>}
            <button onClick={logout} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-sm font-medium"><LogOut size={16} /> Logout</button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {tabs.map(t => { const Icon=t.icon; return (
            <button key={t.key} onClick={() => setTab(t.key)} className={`rounded-2xl border p-4 text-left transition-all ${tab===t.key ? 'bg-brand-600 text-white border-brand-600 shadow-md' : 'bg-white border-slate-100 hover:border-brand-200'}`}>
              <Icon size={20} className={tab===t.key ? 'text-white' : 'text-brand-600'} />
              <div className={`text-2xl font-bold mt-2 ${tab===t.key ? 'text-white' : 'text-slate-900'}`}>{t.count}</div>
              <div className={`text-xs mt-0.5 ${tab===t.key ? 'text-brand-100' : 'text-slate-500'}`}>{t.label}</div>
            </button>
          ); })}
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 sm:p-6">
          {tab === 'bookings' && (
            <div>
              <h2 className="font-display text-lg font-bold mb-4">My Bookings</h2>
              {bookings.length === 0 ? <p className="text-slate-500 text-sm">No bookings yet. <Link href="/services" className="text-brand-600 font-medium">Explore services</Link></p> : (
                <div className="space-y-3">{bookings.map(b => (
                  <div key={b.id} className="border border-slate-100 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-slate-900">{b.itemName || b.type}</p>
                      <p className="text-sm text-slate-500">{b.type} • {b.location} • {new Date(b.date).toLocaleDateString('en-IN')} {b.notes ? `• ${b.notes}` : ''}</p>
                    </div>
                    <span className={`badge self-start ${b.status==='CONFIRMED'?'bg-emerald-100 text-emerald-700':b.status==='COMPLETED'?'bg-blue-100 text-blue-700':b.status==='CANCELLED'?'bg-red-100 text-red-700':'bg-amber-100 text-amber-700'}`}>{b.status}</span>
                  </div>
                ))}</div>
              )}
            </div>
          )}
          {tab === 'orders' && (
            <div>
              <h2 className="font-display text-lg font-bold mb-4">My Orders</h2>
              {orders.length === 0 ? <p className="text-slate-500 text-sm">No orders yet. <Link href="/materials" className="text-brand-600 font-medium">Shop materials</Link></p> : (
                <div className="space-y-3">{orders.map(o => (
                  <div key={o.id} className="border border-slate-100 rounded-xl p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-slate-900">Order #{o.id.slice(-6).toUpperCase()}</p>
                        <p className="text-sm text-slate-500">{o.items.map(it=>`${it.name} x${it.qty}`).join(', ')}</p>
                        <p className="text-xs text-slate-400 mt-1">{o.address}, {o.location}</p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-bold text-brand-700">₹{o.total.toLocaleString('en-IN')}</p>
                        <span className={`badge mt-1 ${o.status==='DELIVERED'?'bg-emerald-100 text-emerald-700':o.status==='CANCELLED'?'bg-red-100 text-red-700':'bg-amber-100 text-amber-700'}`}>{o.status}</span>
                      </div>
                    </div>
                  </div>
                ))}</div>
              )}
            </div>
          )}
          {tab === 'inquiries' && (
            <div>
              <h2 className="font-display text-lg font-bold mb-4">My Inquiries</h2>
              {inquiries.length === 0 ? <p className="text-slate-500 text-sm">No inquiries yet.</p> : (
                <div className="space-y-3">{inquiries.map(i => (
                  <div key={i.id} className="border border-slate-100 rounded-xl p-4">
                    <p className="font-semibold text-slate-900">{i.propertyTitle}</p>
                    <p className="text-sm text-slate-500 mt-1">{i.message || 'No message'}</p>
                    <p className="text-xs text-slate-400 mt-2">{new Date(i.createdAt).toLocaleString('en-IN')} • {i.status}</p>
                  </div>
                ))}</div>
              )}
            </div>
          )}
          {tab === 'properties' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-lg font-bold">My Properties</h2>
                <Link href="/list-property" className="btn-primary !py-2 !px-4 !text-sm">Post Property</Link>
              </div>
              {myProps.length === 0 ? <p className="text-slate-500 text-sm">You haven&apos;t posted any property yet.</p> : (
                <div className="space-y-3">{myProps.map(p => (
                  <Link key={p.id} href={`/properties/${p.id}`} className="block border border-slate-100 rounded-xl p-4 hover:bg-slate-50">
                    <div className="flex items-center justify-between gap-2">
                      <div><p className="font-semibold text-slate-900">{p.title}</p><p className="text-sm text-slate-500">{p.locality}, {p.location} • {p.purpose}</p></div>
                      <span className="badge bg-slate-100 text-slate-700">{p.status}</span>
                    </div>
                  </Link>
                ))}</div>
              )}
            </div>
          )}
          {tab === 'leads' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="font-display text-lg font-bold">Assigned Leads</h2>
                <div className="flex items-center gap-2 text-xs">
                  <Crown size={14} className="text-amber-500" />
                  {subscriptions.filter(x=>x.active).length > 0 ? (
                    <span>Active plan: {subscriptions.filter(x=>x.active).map(x=>x.plan).join(', ')}</span>
                  ) : (
                    <Link href="/#subscriptions" className="text-brand-600 font-medium">Subscribe to receive leads</Link>
                  )}
                </div>
              </div>
              {leads.length === 0 ? <p className="text-slate-500 text-sm">No leads assigned yet. Subscribe to a plan and leads will be routed to you by priority.</p> : (
                <div className="space-y-3">{leads.map(l => (
                  <div key={l.id} className="border border-slate-100 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-slate-900">{l.propertyTitle || l.propertyId}</p>
                      <p className="text-sm text-slate-500">{l.customerName} • {l.customerPhone}{l.customerEmail ? ` • ${l.customerEmail}` : ''}</p>
                      <p className="text-xs text-slate-400 mt-1">{new Date(l.createdAt).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`badge ${l.plan==='PLATINUM'?'bg-violet-100 text-violet-800':l.plan==='DIAMOND'?'bg-sky-100 text-sky-800':'bg-amber-100 text-amber-800'}`}>{l.plan}</span>
                      <span className="badge bg-slate-100 text-slate-700">{l.status}</span>
                    </div>
                  </div>
                ))}</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
