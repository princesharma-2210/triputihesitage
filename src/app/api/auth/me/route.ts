import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
export async function GET() {
  const user = getCurrentUser();
  if (!user) return NextResponse.json({ user: null });
  const { password: _pw, ...safe } = user;
  void _pw;
  return NextResponse.json({ user: safe });
}
