import { NextRequest, NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const db = getDB();
  const property = db.properties.find(p => p.id === params.id || p.slug === params.id);
  if (!property) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ property });
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  const session = getSession();
  if (!session || (session.role !== 'ADMIN' && session.role !== 'SUPERADMIN')) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const db = getDB();
  db.properties = db.properties.filter(p => p.id !== params.id);
  saveDB(db);
  return NextResponse.json({ ok: true });
}
