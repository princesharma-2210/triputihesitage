import { NextRequest, NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const db = getDB();
  const items = (session.role === 'ADMIN' || session.role === 'SUPERADMIN') ? db.subscriptions : db.subscriptions.filter(s => s.userId === session.userId);
  return NextResponse.json({ subscriptions: items, leads: (session.role === 'ADMIN' || session.role === 'SUPERADMIN') ? db.leads : db.leads.filter(l => l.assignedToUserId === session.userId) });
}

export async function POST(req: NextRequest) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Login required' }, { status: 401 });
  const body = await req.json();
  const db = getDB();
  const sub = {
    id: 'sub' + Date.now(),
    userId: session.userId,
    userName: body.name || session.name,
    phone: body.phone || '',
    plan: body.plan || 'GOLD',
    service: body.service || 'All',
    location: body.location || 'All',
    active: true,
    createdAt: new Date().toISOString(),
  };
  db.subscriptions.unshift(sub as unknown as import('@/types').Subscription);
  saveDB(db);
  return NextResponse.json({ subscription: sub });
}

export async function PATCH(req: NextRequest) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id, active } = await req.json();
  const db = getDB();
  const sub = db.subscriptions.find(x => x.id === id);
  if (!sub) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  const isAdmin = session.role === 'ADMIN' || session.role === 'SUPERADMIN';
  if (!isAdmin && sub.userId !== session.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  if (typeof active === 'boolean') sub.active = active;
  saveDB(db);
  return NextResponse.json({ subscription: sub });
}
