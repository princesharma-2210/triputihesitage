import { NextRequest, NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = getSession();
  const db = getDB();
  if (session && (session.role === 'ADMIN' || session.role === 'SUPERADMIN')) {
    return NextResponse.json({ providers: db.serviceProviders });
  }
  return NextResponse.json({ providers: db.serviceProviders.filter(p => p.status === 'APPROVED') });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.name || !body.phone || !body.service || !body.location) return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  const db = getDB();
  const p = {
    id: 'sp' + Date.now(),
    name: body.name,
    service: body.service,
    phone: body.phone,
    email: body.email || '',
    location: body.location,
    experience: body.experience || '',
    description: body.description || '',
    status: 'PENDING' as const,
    createdAt: new Date().toISOString(),
  };
  db.serviceProviders.unshift(p);
  saveDB(db);
  return NextResponse.json({ provider: p });
}

export async function PATCH(req: NextRequest) {
  const session = getSession();
  if (!session || (session.role !== 'ADMIN' && session.role !== 'SUPERADMIN')) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const { id, status } = await req.json();
  const db = getDB();
  const p = db.serviceProviders.find(x => x.id === id);
  if (!p) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  p.status = status;
  saveDB(db);
  return NextResponse.json({ provider: p });
}
