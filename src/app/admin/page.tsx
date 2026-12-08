'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Booking, Inquiry, ListingRequest, Order, Property, ServiceProvider } from '@/types';
import { Users, Building2, Calendar, Package, MessageSquare, UserCheck, ClipboardList, Shield } from 'lucide-react';

type UserRow = { id:string; name:string; email:string; phone:string; role:string; status:string; createdAt:string };

export default function AdminPage() {
  const { user, loading } = useAuth();
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState<Record<string, number> | null>(null);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [providers, setProviders] = useState<ServiceProvider[]>([]);
  const [listings, setListings] = useState<ListingRequest[]>([]);
  const [err, setErr] = useState('');

  const loadAll = async () => {
    setErr('');
    try {
      const [s, u, p, b, o, i, pr, l] = await Promise.all([
        fetch('/api/admin/stats').then(r=>r.json()),
        fetch('/api/admin/users').then(r=>r.json()),
        fetch('/api/properties').then(r=>r.json()),
        fetch('/api/bookings').then(r=>r.json()),
        fetch('/api/orders').then(r=>r.json()),
        fetch('/api/inquiries').then(r=>r.json()),
        fetch('/api/providers').then(r=>r.json()),
        fetch('/api/listings').then(r=>r.json()),
      ]);
      if (s.error) throw new Error(s.error);
      setStats(s.stats); setUsers(u.users||[]); setProperties(p.properties||[]); setBookings(b.bookings||[]); setOrders(o.orders||[]); setInquiries(i.inquiries||[]); setProviders(pr.providers||[]); setListings(l.listings||[]);
    } catch (e: unknown) { const msg = e instanceof Error ? e.message : 'Failed to load admin data'; setErr(msg); }
  };

  useEffect(() => { if (user && (user.role==='ADMIN'||user.role==='SUPERADMIN')) loadAll(); }, [user]);

  const patch = async (url: string, body: Record<string, unknown>) => {
    const r = await fetch(url, { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
    if (!r.ok) { const d = await r.json().catch(()=>({})); alert(d.error || 'Action failed'); }
    await loadAll();
  };
  const delProperty = async (id: string) => {
    if (!confirm('Delete this property?')) return;
    const r = await fetch(`/api/properties/${id}`, { method:'DELETE' });
    if (!r.ok) { const d = await r.json().catch(()=>({})); alert(d.error || 'Delete failed'); }
    await loadAll();
  };

  if (loading) return <div className="container-main py-20 text-center text-slate-500">Loading...</div>;
  if (!user) return <div className="container-main py-20 text-center"><h1 className="text-2xl font-bold font-display">Login required</h1><Link href="/login" className="btn-primary mt-4">Login</Link></div>;
  if (user.role !== 'ADMIN' && user.role !== 'SUPERADMIN') return <div className="container-main py-20 text-center"><h1 className="text-2xl font-bold font-display">Access denied</h1><p className="text-slate-500 mt-2">Admin or Super Admin role required.</p><Link href="/dashboard" className="btn-primary mt-4">Go to Dashboard</Link></div>;

  const tabs = [
    { key:'overview', label:'Overview', icon: Shield },
    { key:'properties', label:'Properties', icon: Building2 },
    { key:'bookings', label:'Bookings', icon: Calendar },
    { key:'orders', label:'Orders', icon: Package },
    { key:'inquiries', label:'Inquiries', icon: MessageSquare },
    { key:'providers', label:'Providers', icon: UserCheck },
    { key:'listings', label:'Listings', icon: ClipboardList },
    { key:'users', label:'Users', icon: Users },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-6 sm:py-8">
      <div className="container-main">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">Admin Panel</h1>
            <p className="text-slate-500 text-sm mt-1">Manage properties, bookings, orders, users and providers.</p>
          </div>
          <div className="text-sm text-slate-600 bg-white border border-slate-100 rounded-xl px-4 py-2">Signed in as <span className="font-semibold">{user.name}</span> ({user.role})</div>
        </div>

        {err && <div className="mb-4 bg-red-50 text-red-700 p-3 rounded-xl text-sm">{err}</div>}

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-5">
          {tabs.map(t => { const Icon=t.icon; return (
            <button key={t.key} onClick={()=>setTab(t.key)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap border ${tab===t.key?'bg-brand-600 text-white border-brand-600':'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}>
              <Icon size={16} /> {t.label}
            </button>
          ); })}
        </div>

        {tab === 'overview' && stats && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label:'Users', value:stats.users }, { label:'Properties', value:stats.properties }, { label:'Bookings', value:stats.bookings }, { label:'Orders', value:stats.orders },
              { label:'Inquiries', value:stats.inquiries }, { label:'Providers', value:stats.providers }, { label:'Listing Requests', value:stats.listings },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
                <p className="text-slate-500 text-sm">{s.label}</p>
                <p className="text-3xl font-bold text-slate-900 mt-1 font-display">{s.value}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'properties' && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
            <div className="p-4 border-b border-slate-100 font-semibold">All Properties ({properties.length})</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[700px]">
                <thead className="bg-slate-50 text-slate-600"><tr><th className="text-left p-3">Title</th><th className="text-left p-3">City</th><th className="text-left p-3">Purpose</th><th className="text-left p-3">Price</th><th className="text-left p-3">Status</th><th className="text-left p-3">Action</th></tr></thead>
                <tbody>{properties.map(p => (
                  <tr key={p.id} className="border-t border-slate-100">
                    <td className="p-3"><Link href={`/properties/${p.id}`} className="text-brand-700 hover:underline font-medium">{p.title}</Link><div className="text-xs text-slate-500">{p.type} • {p.ownerName}</div></td>
                    <td className="p-3">{p.location}</td><td className="p-3">{p.purpose}</td><td className="p-3">{p.priceLabel}</td><td className="p-3">{p.status}</td>
                    <td className="p-3"><button onClick={()=>delProperty(p.id)} className="text-red-600 hover:underline text-xs font-medium">Delete</button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'bookings' && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
            <div className="p-4 border-b border-slate-100 font-semibold">Bookings ({bookings.length})</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[800px]">
                <thead className="bg-slate-50 text-slate-600"><tr><th className="text-left p-3">Service</th><th className="text-left p-3">Customer</th><th className="text-left p-3">City</th><th className="text-left p-3">Date</th><th className="text-left p-3">Status</th><th className="text-left p-3">Update</th></tr></thead>
                <tbody>{bookings.map(b => (
                  <tr key={b.id} className="border-t border-slate-100">
                    <td className="p-3"><div className="font-medium">{b.itemName}</div><div className="text-xs text-slate-500">{b.type}</div></td>
                    <td className="p-3">{b.userName}<div className="text-xs text-slate-500">{b.userPhone}</div></td>
                    <td className="p-3">{b.location}</td>
                    <td className="p-3">{new Date(b.date).toLocaleDateString('en-IN')}</td>
                    <td className="p-3"><span className="badge bg-slate-100 text-slate-700">{b.status}</span></td>
                    <td className="p-3"><select className="border border-slate-200 rounded-lg px-2 py-1 text-xs" value={b.status} onChange={e=>patch('/api/bookings',{id:b.id,status:e.target.value})}>
                      {['PENDING','CONFIRMED','COMPLETED','CANCELLED'].map(s=><option key={s} value={s}>{s}</option>)}
                    </select></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
            <div className="p-4 border-b border-slate-100 font-semibold">Orders ({orders.length})</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[800px]">
                <thead className="bg-slate-50 text-slate-600"><tr><th className="text-left p-3">Order</th><th className="text-left p-3">Customer</th><th className="text-left p-3">Total</th><th className="text-left p-3">Status</th><th className="text-left p-3">Update</th></tr></thead>
                <tbody>{orders.map(o => (
                  <tr key={o.id} className="border-t border-slate-100">
                    <td className="p-3"><div className="font-medium">#{o.id.slice(-6).toUpperCase()}</div><div className="text-xs text-slate-500">{o.items.map(i=>`${i.name} x${i.qty}`).join(', ')}</div></td>
                    <td className="p-3">{o.userName}<div className="text-xs text-slate-500">{o.userPhone} • {o.location}</div></td>
                    <td className="p-3 font-semibold">₹{o.total.toLocaleString('en-IN')}</td>
                    <td className="p-3"><span className="badge bg-slate-100 text-slate-700">{o.status}</span></td>
                    <td className="p-3"><select className="border border-slate-200 rounded-lg px-2 py-1 text-xs" value={o.status} onChange={e=>patch('/api/orders',{id:o.id,status:e.target.value})}>
                      {['PLACED','CONFIRMED','SHIPPED','DELIVERED','CANCELLED'].map(s=><option key={s} value={s}>{s}</option>)}
                    </select></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'inquiries' && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
            <div className="p-4 border-b border-slate-100 font-semibold">Property Inquiries ({inquiries.length})</div>
            <div className="divide-y divide-slate-100">
              {inquiries.map(i => (
                <div key={i.id} className="p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <p className="font-medium text-slate-900">{i.propertyTitle}</p>
                    <span className="text-xs text-slate-400">{new Date(i.createdAt).toLocaleString('en-IN')}</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">{i.userName} • {i.userPhone} {i.userEmail ? `• ${i.userEmail}` : ''}</p>
                  <p className="text-sm text-slate-500 mt-1">{i.message}</p>
                </div>
              ))}
              {inquiries.length===0 && <div className="p-6 text-sm text-slate-500">No inquiries yet.</div>}
            </div>
          </div>
        )}

        {tab === 'providers' && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
            <div className="p-4 border-b border-slate-100 font-semibold">Service Providers ({providers.length})</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[750px]">
                <thead className="bg-slate-50 text-slate-600"><tr><th className="text-left p-3">Name</th><th className="text-left p-3">Service</th><th className="text-left p-3">City</th><th className="text-left p-3">Phone</th><th className="text-left p-3">Status</th><th className="text-left p-3">Action</th></tr></thead>
                <tbody>{providers.map(p => (
                  <tr key={p.id} className="border-t border-slate-100">
                    <td className="p-3 font-medium">{p.name}<div className="text-xs text-slate-500">{p.experience}</div></td>
                    <td className="p-3">{p.service}</td><td className="p-3">{p.location}</td><td className="p-3">{p.phone}</td>
                    <td className="p-3"><span className="badge bg-slate-100 text-slate-700">{p.status}</span></td>
                    <td className="p-3"><select className="border border-slate-200 rounded-lg px-2 py-1 text-xs" value={p.status} onChange={e=>patch('/api/providers',{id:p.id,status:e.target.value})}>
                      {['PENDING','APPROVED','REJECTED'].map(s=><option key={s} value={s}>{s}</option>)}
                    </select></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'listings' && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
            <div className="p-4 border-b border-slate-100 font-semibold">Listing Requests ({listings.length})</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[700px]">
                <thead className="bg-slate-50 text-slate-600"><tr><th className="text-left p-3">Title</th><th className="text-left p-3">Kind</th><th className="text-left p-3">City</th><th className="text-left p-3">Contact</th><th className="text-left p-3">Status</th><th className="text-left p-3">Action</th></tr></thead>
                <tbody>{listings.map(l => (
                  <tr key={l.id} className="border-t border-slate-100">
                    <td className="p-3 font-medium">{l.title}<div className="text-xs text-slate-500">{l.price}</div></td>
                    <td className="p-3">{l.kind}</td><td className="p-3">{l.location}</td><td className="p-3">{l.contactName}<div className="text-xs text-slate-500">{l.contactPhone}</div></td>
                    <td className="p-3"><span className="badge bg-slate-100 text-slate-700">{l.status}</span></td>
                    <td className="p-3"><select className="border border-slate-200 rounded-lg px-2 py-1 text-xs" value={l.status} onChange={e=>patch('/api/listings',{id:l.id,status:e.target.value})}>
                      {['PENDING','APPROVED','REJECTED'].map(s=><option key={s} value={s}>{s}</option>)}
                    </select></td>
                  </tr>
                ))}</tbody>
              </table>
              {listings.length===0 && <div className="p-6 text-sm text-slate-500">No listing requests.</div>}
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
            <div className="p-4 border-b border-slate-100 font-semibold">Users ({users.length}) {user.role !== 'SUPERADMIN' && <span className="text-xs font-normal text-slate-500 ml-2">(role changes: super admin only)</span>}</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[750px]">
                <thead className="bg-slate-50 text-slate-600"><tr><th className="text-left p-3">Name</th><th className="text-left p-3">Email</th><th className="text-left p-3">Phone</th><th className="text-left p-3">Role</th><th className="text-left p-3">Status</th></tr></thead>
                <tbody>{users.map(u => (
                  <tr key={u.id} className="border-t border-slate-100">
                    <td className="p-3 font-medium">{u.name}</td><td className="p-3">{u.email}</td><td className="p-3">{u.phone}</td>
                    <td className="p-3">
                      {user.role === 'SUPERADMIN' ? (
                        <select className="border border-slate-200 rounded-lg px-2 py-1 text-xs" value={u.role} onChange={e=>patch('/api/admin/users',{id:u.id,role:e.target.value})}>
                          {['USER','ADMIN','SUPERADMIN'].map(r=><option key={r} value={r}>{r}</option>)}
                        </select>
                      ) : <span className="badge bg-slate-100 text-slate-700">{u.role}</span>}
                    </td>
                    <td className="p-3">
                      {user.role === 'SUPERADMIN' ? (
                        <select className="border border-slate-200 rounded-lg px-2 py-1 text-xs" value={u.status} onChange={e=>patch('/api/admin/users',{id:u.id,status:e.target.value})}>
                          {['ACTIVE','SUSPENDED'].map(s=><option key={s} value={s}>{s}</option>)}
                        </select>
                      ) : <span className="badge bg-slate-100 text-slate-700">{u.status}</span>}
                    </td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
