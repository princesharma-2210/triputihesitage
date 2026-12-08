import { NextRequest, NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const db = getDB();
  const items = (session.role === 'ADMIN' || session.role === 'SUPERADMIN') ? db.listingRequests : db.listingRequests.filter(l => l.userId === session.userId);
  return NextResponse.json({ listings: items });
}

export async function POST(req: NextRequest) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Login required' }, { status: 401 });
  const body = await req.json();
  if (!body.title || !body.location || !body.contactPhone) return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  const db = getDB();
  const listing = {
    id: 'lr' + Date.now(),
    kind: body.kind || 'property',
    title: body.title,
    description: body.description || '',
    location: body.location,
    price: body.price || '',
    contactName: body.contactName || session.name,
    contactPhone: body.contactPhone,
    userId: session.userId,
    status: 'PENDING' as const,
    createdAt: new Date().toISOString(),
  };
  db.listingRequests.unshift(listing);
  saveDB(db);
  return NextResponse.json({ listing });
}

export async function PATCH(req: NextRequest) {
  const session = getSession();
  if (!session || (session.role !== 'ADMIN' && session.role !== 'SUPERADMIN')) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const { id, status } = await req.json();
  const db = getDB();
  const l = db.listingRequests.find(x => x.id === id);
  if (!l) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  l.status = status;
  saveDB(db);
  return NextResponse.json({ listing: l });
}
