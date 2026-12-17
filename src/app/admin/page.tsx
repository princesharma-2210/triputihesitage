'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Booking, Inquiry, ListingRequest, Order, Property, ServiceProvider, Subscription, Lead } from '@/types';
import { LOCATIONS } from '@/types';
import { Users, Building2, Calendar, Package, MessageSquare, UserCheck, ClipboardList, Shield, Plus, Trash2, Pencil, Crown, Target } from 'lucide-react';

type UserRow = { id:string; name:string; email:string; phone:string; role:string; status:string; createdAt:string };

const emptyProp = { title:'', purpose:'BUY', category:'RESIDENTIAL', type:'FLAT', location:'Delhi', locality:'', price:'', priceLabel:'', bedrooms:'', bathrooms:'', area:'', furnished:'', constructionStatus:'READY_TO_MOVE', postedByType:'OWNER', description:'', ownerName:'', ownerPhone:'', image:'' };

export default function AdminPage() {
  const { user, loading } = useAuth();
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState<Record<string, number> | null>(null);
  const [visitsByDate, setVisitsByDate] = useState<{date:string;count:number}[]>([]);
  const [recentUsers, setRecentUsers] = useState<UserRow[]>([]);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [providers, setProviders] = useState<ServiceProvider[]>([]);
  const [listings, setListings] = useState<ListingRequest[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [err, setErr] = useState('');
  const [showPropForm, setShowPropForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [propForm, setPropForm] = useState({ ...emptyProp });
  const [newUser, setNewUser] = useState({ name:'', email:'', phone:'', password:'', role:'ADMIN' });
  const [msg, setMsg] = useState('');

  const loadAll = async () => {
    setErr('');
    try {
      const [s, u, p, b, o, i, pr, l, subs] = await Promise.all([
        fetch('/api/admin/stats').then(r=>r.json()),
        fetch('/api/admin/users').then(r=>r.json()),
        fetch('/api/properties').then(r=>r.json()),
        fetch('/api/bookings').then(r=>r.json()),
        fetch('/api/orders').then(r=>r.json()),
        fetch('/api/inquiries').then(r=>r.json()),
        fetch('/api/providers').then(r=>r.json()),
        fetch('/api/listings').then(r=>r.json()),
        fetch('/api/subscriptions').then(r=>r.json()),
      ]);
      if (s.error) throw new Error(s.error);
      setStats(s.stats); setVisitsByDate(s.visitsByDate || []); setRecentUsers(s.recentUsers || []);
      setUsers(u.users||[]); setProperties(p.properties||[]); setBookings(b.bookings||[]); setOrders(o.orders||[]); setInquiries(i.inquiries||[]); setProviders(pr.providers||[]); setListings(l.listings||[]); setSubscriptions(subs.subscriptions||[]); setLeads(subs.leads||[]);
    } catch (e: unknown) { const m = e instanceof Error ? e.message : 'Failed to load admin data'; setErr(m); }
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
  const saveProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    const payload = { ...propForm, price: Number(propForm.price||0), area: Number(propForm.area||0), bedrooms: propForm.bedrooms?Number(propForm.bedrooms):undefined, bathrooms: propForm.bathrooms?Number(propForm.bathrooms):undefined, images: propForm.image ? [propForm.image] : undefined };
    const url = editingId ? `/api/properties/${editingId}` : '/api/properties';
    const method = editingId ? 'PATCH' : 'POST';
    const r = await fetch(url, { method, headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    const d = await r.json();
    if (!r.ok) { alert(d.error || 'Failed'); return; }
    setMsg(editingId ? 'Property updated.' : 'Property added.');
    setShowPropForm(false); setEditingId(null); setPropForm({ ...emptyProp }); await loadAll();
  };
  const startEdit = (p: Property) => {
    setEditingId(p.id);
    setPropForm({ title:p.title, purpose:p.purpose, category:p.category, type:p.type, location:p.location, locality:p.locality, price:String(p.price), priceLabel:p.priceLabel, bedrooms:p.bedrooms?String(p.bedrooms):'', bathrooms:p.bathrooms?String(p.bathrooms):'', area:String(p.area), furnished:p.furnished||'', constructionStatus:p.constructionStatus||'READY_TO_MOVE', postedByType:p.postedByType||'OWNER', description:p.description, ownerName:p.ownerName, ownerPhone:p.ownerPhone, image:(p.images&&p.images[0])||'' });
    setShowPropForm(true); setTab('properties');
  };
  const createUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await fetch('/api/admin/users', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(newUser) });
    const d = await r.json();
    if (!r.ok) { alert(d.error || 'Failed'); return; }
    setNewUser({ name:'', email:'', phone:'', password:'', role:'ADMIN' }); setMsg('User created.'); await loadAll();
  };
  const deleteUser = async (id: string) => {
    if (!confirm('Remove this user?')) return;
    const r = await fetch(`/api/admin/users?id=${id}`, { method:'DELETE' });
    const d = await r.json().catch(()=>({}));
    if (!r.ok) { alert(d.error || 'Failed'); return; }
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
    { key:'subscriptions', label:'Subscriptions', icon: Crown },
    { key:'leads', label:'Leads', icon: Target },
    { key:'users', label:'Users', icon: Users },
  ];
  const maxVisit = Math.max(1, ...visitsByDate.map(v=>v.count));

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
        {msg && <div className="mb-4 bg-emerald-50 text-emerald-700 p-3 rounded-xl text-sm">{msg}</div>}

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-5">
          {tabs.map(t => { const Icon=t.icon; return (
            <button key={t.key} onClick={()=>setTab(t.key)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap border ${tab===t.key?'bg-brand-600 text-white border-brand-600':'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}>
              <Icon size={16} /> {t.label}
            </button>
          ); })}
        </div>

        {tab === 'overview' && stats && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label:'Users', value:stats.users }, { label:'Properties', value:stats.properties }, { label:'Bookings', value:stats.bookings }, { label:'Orders', value:stats.orders },
                { label:'Inquiries', value:stats.inquiries }, { label:'Providers', value:stats.providers }, { label:'Listing Requests', value:stats.listings }, { label:'Visits Today', value:stats.visitsToday ?? 0 },
              ].map(s => (
                <div key={s.label} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
                  <p className="text-slate-500 text-sm">{s.label}</p>
                  <p className="text-3xl font-bold text-slate-900 mt-1 font-display">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
                <h3 className="font-display font-bold text-slate-900 mb-1">User Visits (Last 7 Days)</h3>
                <p className="text-xs text-slate-500 mb-4">Total tracked visits: {stats.visitsTotal ?? 0}</p>
                {visitsByDate.length === 0 ? <p className="text-sm text-slate-500">No visit data yet. Visits are tracked when users log in.</p> : (
                  <div className="flex items-end gap-2 h-44">
                    {visitsByDate.map(v => (
                      <div key={v.date} className="flex-1 flex flex-col items-center gap-1">
                        <span className="text-[10px] text-slate-600 font-medium">{v.count}</span>
                        <div className="w-full bg-brand-100 rounded-t-md relative" style={{height: '140px'}}>
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-600 to-brand-400 rounded-t-md" style={{height: `${Math.max(6, (v.count/maxVisit)*140)}px`}} />
                        </div>
                        <span className="text-[10px] text-slate-500">{v.date.slice(5)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
                <h3 className="font-display font-bold text-slate-900 mb-4">Recent Users</h3>
                <div className="space-y-3">
                  {recentUsers.map(u => (
                    <div key={u.id} className="flex items-center justify-between gap-3 border-b border-slate-50 pb-2 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                      <div className="text-right">
                        <span className="badge bg-slate-100 text-slate-700">{u.role}</span>
                        <p className="text-[10px] text-slate-400 mt-1">{u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-IN') : ''}</p>
                      </div>
                    </div>
                  ))}
                  {recentUsers.length === 0 && <p className="text-sm text-slate-500">No users yet.</p>}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'properties' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-600">Total: {properties.length}</p>
              <button onClick={() => { setShowPropForm(v=>!v); setEditingId(null); setPropForm({ ...emptyProp }); }} className="btn-primary !py-2.5 !px-4 !text-sm"><Plus size={16} /> Add Property</button>
            </div>

            {showPropForm && (
              <form onSubmit={saveProperty} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2 font-semibold text-slate-900">{editingId ? 'Edit Property' : 'Add New Property'}</div>
                <input className="input sm:col-span-2" placeholder="Title" value={propForm.title} onChange={e=>setPropForm({...propForm,title:e.target.value})} required />
                <select className="input" value={propForm.purpose} onChange={e=>setPropForm({...propForm,purpose:e.target.value})}><option value="BUY">Buy/Sell</option><option value="RENT">Rent</option></select>
                <select className="input" value={propForm.category} onChange={e=>setPropForm({...propForm,category:e.target.value})}><option value="RESIDENTIAL">Residential</option><option value="COMMERCIAL">Commercial</option></select>
                <select className="input" value={propForm.type} onChange={e=>setPropForm({...propForm,type:e.target.value})}>{['FLAT','HOUSE','PLOT','OFFICE','SHOP','COMMERCIAL'].map(t=><option key={t} value={t}>{t}</option>)}</select>
                <select className="input" value={propForm.location} onChange={e=>setPropForm({...propForm,location:e.target.value})}>{LOCATIONS.map(c=><option key={c} value={c}>{c}</option>)}</select>
                <input className="input" placeholder="Locality" value={propForm.locality} onChange={e=>setPropForm({...propForm,locality:e.target.value})} required />
                <input className="input" placeholder="Price (number)" type="number" value={propForm.price} onChange={e=>setPropForm({...propForm,price:e.target.value})} required />
                <input className="input" placeholder="Price label (e.g. ₹50 Lac)" value={propForm.priceLabel} onChange={e=>setPropForm({...propForm,priceLabel:e.target.value})} />
                <input className="input" placeholder="Area sq.ft" type="number" value={propForm.area} onChange={e=>setPropForm({...propForm,area:e.target.value})} />
                <input className="input" placeholder="Bedrooms" type="number" value={propForm.bedrooms} onChange={e=>setPropForm({...propForm,bedrooms:e.target.value})} />
                <input className="input" placeholder="Bathrooms" type="number" value={propForm.bathrooms} onChange={e=>setPropForm({...propForm,bathrooms:e.target.value})} />
                <select className="input" value={propForm.furnished} onChange={e=>setPropForm({...propForm,furnished:e.target.value})}><option value="">Furnished status</option><option>Furnished</option><option>Semi-Furnished</option><option>Unfurnished</option></select>
                <select className="input" value={propForm.constructionStatus} onChange={e=>setPropForm({...propForm,constructionStatus:e.target.value})}><option value="READY_TO_MOVE">Ready to Move</option><option value="UNDER_CONSTRUCTION">Under Construction</option><option value="NEW_LAUNCH">New Launch</option></select>
                <select className="input" value={propForm.postedByType} onChange={e=>setPropForm({...propForm,postedByType:e.target.value})}><option value="OWNER">Owner</option><option value="BUILDER">Builder</option><option value="DEALER">Dealer</option></select>
                <input className="input" placeholder="Owner name" value={propForm.ownerName} onChange={e=>setPropForm({...propForm,ownerName:e.target.value})} />
                <input className="input" placeholder="Owner phone" value={propForm.ownerPhone} onChange={e=>setPropForm({...propForm,ownerPhone:e.target.value})} />
                <input className="input sm:col-span-2" placeholder="Image URL" value={propForm.image} onChange={e=>setPropForm({...propForm,image:e.target.value})} />
                <textarea className="input sm:col-span-2 min-h-[90px]" placeholder="Description" value={propForm.description} onChange={e=>setPropForm({...propForm,description:e.target.value})} />
                <div className="sm:col-span-2 flex gap-2">
                  <button className="btn-primary !py-2.5">{editingId ? 'Update Property' : 'Create Property'}</button>
                  <button type="button" onClick={()=>{setShowPropForm(false); setEditingId(null);}} className="btn-outline !py-2.5">Cancel</button>
                </div>
              </form>
            )}

            <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[760px]">
                  <thead className="bg-slate-50 text-slate-600"><tr><th className="text-left p-3">Title</th><th className="text-left p-3">City</th><th className="text-left p-3">Purpose</th><th className="text-left p-3">Price</th><th className="text-left p-3">Status</th><th className="text-left p-3">Actions</th></tr></thead>
                  <tbody>{properties.map(p => (
                    <tr key={p.id} className="border-t border-slate-100">
                      <td className="p-3"><Link href={`/properties/${p.id}`} className="text-brand-700 hover:underline font-medium">{p.title}</Link><div className="text-xs text-slate-500">{p.type} • {p.ownerName}</div></td>
                      <td className="p-3">{p.location}</td><td className="p-3">{p.purpose}</td><td className="p-3">{p.priceLabel}</td><td className="p-3">{p.status}</td>
                      <td className="p-3"><div className="flex gap-3">
                        <button onClick={()=>startEdit(p)} className="text-brand-700 hover:underline text-xs font-medium inline-flex items-center gap-1"><Pencil size={13}/>Edit</button>
                        <button onClick={()=>delProperty(p.id)} className="text-red-600 hover:underline text-xs font-medium inline-flex items-center gap-1"><Trash2 size={13}/>Delete</button>
                      </div></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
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

        {tab === 'subscriptions' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">Subscriptions ({subscriptions.length})</span>
                <span className="text-xs text-slate-500">Lead priority: PLATINUM → DIAMOND → GOLD</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[820px]">
                  <thead className="bg-slate-50 text-slate-600"><tr><th className="text-left p-3">Partner</th><th className="text-left p-3">Plan</th><th className="text-left p-3">Service</th><th className="text-left p-3">City</th><th className="text-left p-3">Phone</th><th className="text-left p-3">Status</th><th className="text-left p-3">Action</th></tr></thead>
                  <tbody>{subscriptions.map(sub => (
                    <tr key={sub.id} className="border-t border-slate-100">
                      <td className="p-3 font-medium">{sub.userName}<div className="text-xs text-slate-500">{new Date(sub.createdAt).toLocaleDateString('en-IN')}</div></td>
                      <td className="p-3"><span className={`badge ${sub.plan==='PLATINUM'?'bg-violet-100 text-violet-800':sub.plan==='DIAMOND'?'bg-sky-100 text-sky-800':'bg-amber-100 text-amber-800'}`}>{sub.plan}</span></td>
                      <td className="p-3">{sub.service}</td><td className="p-3">{sub.location}</td><td className="p-3">{sub.phone}</td>
                      <td className="p-3"><span className={`badge ${sub.active?'bg-emerald-100 text-emerald-800':'bg-slate-100 text-slate-600'}`}>{sub.active ? 'ACTIVE' : 'INACTIVE'}</span></td>
                      <td className="p-3"><button onClick={()=>patch('/api/subscriptions',{id:sub.id,active:!sub.active})} className="text-brand-700 hover:underline text-xs font-medium">{sub.active ? 'Deactivate' : 'Activate'}</button></td>
                    </tr>
                  ))}</tbody>
                </table>
                {subscriptions.length===0 && <div className="p-6 text-sm text-slate-500">No subscriptions yet.</div>}
              </div>
            </div>
          </div>
        )}

        {tab === 'leads' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">Assigned Leads ({leads.length})</span>
                <span className="text-xs text-slate-500">Customer details routed by subscription priority</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[900px]">
                  <thead className="bg-slate-50 text-slate-600"><tr><th className="text-left p-3">Property</th><th className="text-left p-3">Customer</th><th className="text-left p-3">Assigned To</th><th className="text-left p-3">Plan</th><th className="text-left p-3">Date</th><th className="text-left p-3">Status</th></tr></thead>
                  <tbody>{leads.map(ld => (
                    <tr key={ld.id} className="border-t border-slate-100">
                      <td className="p-3 font-medium">{ld.propertyTitle}<div className="text-xs text-slate-500">{ld.propertyId}</div></td>
                      <td className="p-3">{ld.customerName}<div className="text-xs text-slate-500">{ld.customerPhone}{ld.customerEmail ? ` • ${ld.customerEmail}` : ''}</div></td>
                      <td className="p-3">{ld.assignedToName}</td>
                      <td className="p-3"><span className={`badge ${ld.plan==='PLATINUM'?'bg-violet-100 text-violet-800':ld.plan==='DIAMOND'?'bg-sky-100 text-sky-800':'bg-amber-100 text-amber-800'}`}>{ld.plan}</span></td>
                      <td className="p-3 text-xs text-slate-500">{new Date(ld.createdAt).toLocaleString('en-IN')}</td>
                      <td className="p-3"><select className="border border-slate-200 rounded-lg px-2 py-1 text-xs" value={ld.status} onChange={e=>patch('/api/inquiries',{leadId:ld.id,status:e.target.value})}>
                        {['NEW','CONTACTED','CLOSED'].map(s=><option key={s} value={s}>{s}</option>)}
                      </select></td>
                    </tr>
                  ))}</tbody>
                </table>
                {leads.length===0 && <div className="p-6 text-sm text-slate-500">No leads yet. Leads appear when a customer submits a property inquiry.</div>}
              </div>
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div className="space-y-4">
            {user.role === 'SUPERADMIN' && (
              <form onSubmit={createUser} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2 font-semibold text-slate-900">Add User / Admin (Super Admin only)</div>
                <input className="input" placeholder="Name" value={newUser.name} onChange={e=>setNewUser({...newUser,name:e.target.value})} required />
                <input className="input" placeholder="Email" type="email" value={newUser.email} onChange={e=>setNewUser({...newUser,email:e.target.value})} required />
                <input className="input" placeholder="Phone" value={newUser.phone} onChange={e=>setNewUser({...newUser,phone:e.target.value})} />
                <input className="input" placeholder="Password" type="password" value={newUser.password} onChange={e=>setNewUser({...newUser,password:e.target.value})} required />
                <select className="input" value={newUser.role} onChange={e=>setNewUser({...newUser,role:e.target.value})}><option value="USER">USER</option><option value="ADMIN">ADMIN</option><option value="SUPERADMIN">SUPERADMIN</option></select>
                <div className="flex items-end"><button className="btn-primary !py-2.5">Create User</button></div>
              </form>
            )}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
              <div className="p-4 border-b border-slate-100 font-semibold">Users ({users.length}) {user.role !== 'SUPERADMIN' && <span className="text-xs font-normal text-slate-500 ml-2">(role/status changes: super admin only)</span>}</div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[800px]">
                  <thead className="bg-slate-50 text-slate-600"><tr><th className="text-left p-3">Name</th><th className="text-left p-3">Email</th><th className="text-left p-3">Phone</th><th className="text-left p-3">Role</th><th className="text-left p-3">Status</th><th className="text-left p-3">Action</th></tr></thead>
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
                      <td className="p-3">
                        {user.role === 'SUPERADMIN' && u.role !== 'SUPERADMIN' ? (
                          <button onClick={()=>deleteUser(u.id)} className="text-red-600 hover:underline text-xs font-medium inline-flex items-center gap-1"><Trash2 size={13}/>Remove</button>
                        ) : <span className="text-xs text-slate-400">-</span>}
                      </td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
