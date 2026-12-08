import { NextRequest, NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = getSession();
  if (!session || (session.role !== 'ADMIN' && session.role !== 'SUPERADMIN')) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const db = getDB();
  return NextResponse.json({ users: db.users.map(({ password: _pw, ...u }) => { void _pw; return u; }) });
}

export async function PATCH(req: NextRequest) {
  const session = getSession();
  if (!session || session.role !== 'SUPERADMIN') return NextResponse.json({ error: 'Super admin only' }, { status: 403 });
  const { id, role, status } = await req.json();
  const db = getDB();
  const u = db.users.find(x => x.id === id);
  if (!u) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (role) u.role = role;
  if (status) u.status = status;
  saveDB(db);
  const { password: _pw, ...safe } = u;
  void _pw;
  return NextResponse.json({ user: safe });
}
