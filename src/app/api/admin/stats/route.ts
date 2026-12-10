import { NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = getSession();
  if (!session || (session.role !== 'ADMIN' && session.role !== 'SUPERADMIN')) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const db = getDB();
  const today = new Date().toISOString().slice(0,10);
  const todayVisits = db.visits.filter(v => v.date === today).length;
  // last 7 days visits
  const map: Record<string, number> = {};
  for (const v of db.visits) map[v.date] = (map[v.date] || 0) + 1;
  const visitsByDate = Object.entries(map).sort((a,b)=>a[0].localeCompare(b[0])).slice(-7).map(([date,count])=>({date,count}));
  const recentUsers = [...db.users].sort((a,b)=> (b.createdAt||'').localeCompare(a.createdAt||'')).slice(0,5).map(({password: _pw, ...u}) => { void _pw; return u; });
  return NextResponse.json({
    stats: {
      users: db.users.length,
      properties: db.properties.length,
      bookings: db.bookings.length,
      orders: db.orders.length,
      inquiries: db.inquiries.length,
      providers: db.serviceProviders.length,
      listings: db.listingRequests.length,
      visitsToday: todayVisits,
      visitsTotal: db.visits.length,
    },
    visitsByDate,
    recentUsers,
  });
}
