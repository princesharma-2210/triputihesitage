import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getDB } from '@/lib/db';
import { setSessionCookie } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  const db = getDB();
  const user = db.users.find(u => u.email.toLowerCase() === (email || '').toLowerCase());
  if (!user || !bcrypt.compareSync(password || '', user.password)) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }
  if (user.status !== 'ACTIVE') return NextResponse.json({ error: 'Account suspended' }, { status: 403 });
  setSessionCookie({ userId: user.id, role: user.role, name: user.name, email: user.email });
  const { password: _pw, ...safe } = user;
  void _pw;
  return NextResponse.json({ user: safe });
}
