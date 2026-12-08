import { NextRequest, NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const db = getDB();
  const items = (session.role === 'ADMIN' || session.role === 'SUPERADMIN') ? db.bookings : db.bookings.filter(b => b.userId === session.userId);
  return NextResponse.json({ bookings: items });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const session = getSession();
  if (!body.itemId || !body.name || !body.phone || !body.location || !body.date) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }
  const db = getDB();
  const booking = {
    id: 'bk' + Date.now(),
    type: body.type || 'service',
    itemId: body.itemId,
    itemName: body.itemName || '',
    userId: session?.userId || 'guest',
    userName: body.name,
    userPhone: body.phone,
    location: body.location,
    date: body.date,
    notes: body.notes || '',
    status: 'PENDING' as const,
    createdAt: new Date().toISOString(),
  };
  db.bookings.unshift(booking);
  saveDB(db);
  return NextResponse.json({ booking });
}

export async function PATCH(req: NextRequest) {
  const session = getSession();
  if (!session || (session.role !== 'ADMIN' && session.role !== 'SUPERADMIN')) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const { id, status } = await req.json();
  const db = getDB();
  const b = db.bookings.find(x => x.id === id);
  if (!b) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  b.status = status;
  saveDB(db);
  return NextResponse.json({ booking: b });
}
