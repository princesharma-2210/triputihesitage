import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getDB, saveDB } from '@/lib/db';
import { setSessionCookie } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const { name, email, phone, password } = await req.json();
  if (!name || !email || !password) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  const db = getDB();
  if (db.users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    return NextResponse.json({ error: 'Email already registered' }, { status: 400 });
  }
  const user = { id: 'u' + Date.now(), name, email, phone: phone || '', password: bcrypt.hashSync(password, 10), role: 'USER' as const, status: 'ACTIVE' as const, createdAt: new Date().toISOString() };
  db.users.push(user);
  saveDB(db);
  setSessionCookie({ userId: user.id, role: user.role, name: user.name, email: user.email });
  const { password: _pw, ...safe } = user;
  void _pw;
  return NextResponse.json({ user: safe });
}
