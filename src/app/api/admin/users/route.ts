import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = getSession();
  if (!session || (session.role !== 'ADMIN' && session.role !== 'SUPERADMIN')) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const db = getDB();
  return NextResponse.json({ users: db.users.map(({ password: _pw, ...u }) => { void _pw; return u; }) });
}

export async function POST(req: NextRequest) {
  const session = getSession();
  if (!session || session.role !== 'SUPERADMIN') return NextResponse.json({ error: 'Super admin only' }, { status: 403 });
  const { name, email, phone, password, role } = await req.json();
  if (!name || !email || !password) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  const db = getDB();
  if (db.users.find(u => u.email.toLowerCase() === String(email).toLowerCase())) return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
  const user = { id: 'u' + Date.now(), name, email, phone: phone || '', password: bcrypt.hashSync(password, 10), role: (role || 'ADMIN') as 'USER' | 'ADMIN' | 'SUPERADMIN', status: 'ACTIVE' as const, createdAt: new Date().toISOString() };
  db.users.push(user);
  saveDB(db);
  const { password: _pw, ...safe } = user; void _pw;
  return NextResponse.json({ user: safe });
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

export async function DELETE(req: NextRequest) {
  const session = getSession();
  if (!session || session.role !== 'SUPERADMIN') return NextResponse.json({ error: 'Super admin only' }, { status: 403 });
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  const db = getDB();
  const target = db.users.find(u => u.id === id);
  if (!target) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (target.role === 'SUPERADMIN') return NextResponse.json({ error: 'Cannot remove super admin' }, { status: 400 });
  db.users = db.users.filter(u => u.id !== id);
  saveDB(db);
  return NextResponse.json({ ok: true });
}
