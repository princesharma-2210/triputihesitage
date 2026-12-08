import { NextRequest, NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const db = getDB();
  const items = (session.role === 'ADMIN' || session.role === 'SUPERADMIN') ? db.orders : db.orders.filter(o => o.userId === session.userId);
  return NextResponse.json({ orders: items });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const session = getSession();
  if (!body.name || !body.phone || !body.address || !body.location || !body.items?.length) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }
  const db = getDB();
  const order = {
    id: 'ord' + Date.now(),
    userId: session?.userId || 'guest',
    userName: body.name,
    userPhone: body.phone,
    address: body.address,
    location: body.location,
    items: body.items,
    total: Number(body.total || 0),
    status: 'PLACED' as const,
    createdAt: new Date().toISOString(),
  };
  db.orders.unshift(order);
  saveDB(db);
  return NextResponse.json({ order });
}

export async function PATCH(req: NextRequest) {
  const session = getSession();
  if (!session || (session.role !== 'ADMIN' && session.role !== 'SUPERADMIN')) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const { id, status } = await req.json();
  const db = getDB();
  const o = db.orders.find(x => x.id === id);
  if (!o) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  o.status = status;
  saveDB(db);
  return NextResponse.json({ order: o });
}
