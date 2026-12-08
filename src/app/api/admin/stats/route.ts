import { NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = getSession();
  if (!session || (session.role !== 'ADMIN' && session.role !== 'SUPERADMIN')) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const db = getDB();
  return NextResponse.json({
    stats: {
      users: db.users.length,
      properties: db.properties.length,
      bookings: db.bookings.length,
      orders: db.orders.length,
      inquiries: db.inquiries.length,
      providers: db.serviceProviders.length,
      listings: db.listingRequests.length,
    }
  });
}
