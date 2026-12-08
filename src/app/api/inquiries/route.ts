import { NextRequest, NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const db = getDB();
  let items = db.inquiries;
  if (session.role === 'USER') items = items.filter(i => i.userId === session.userId);
  return NextResponse.json({ inquiries: items });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.propertyId || !body.name || !body.phone) return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
  const session = getSession();
  const db = getDB();
  const inquiry = {
    id: 'inq' + Date.now(),
    propertyId: body.propertyId,
    propertyTitle: body.propertyTitle || '',
    userId: session?.userId || 'guest',
    userName: body.name,
    userPhone: body.phone,
    userEmail: body.email || '',
    message: body.message || '',
    createdAt: new Date().toISOString(),
    status: 'NEW' as const,
  };
  db.inquiries.unshift(inquiry);
  saveDB(db);
  return NextResponse.json({ inquiry });
}
