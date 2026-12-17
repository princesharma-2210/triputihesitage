import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  const db = getDB();
  const { searchParams } = new URL(req.url);
  let items = [...db.shiftServices];
  const q = searchParams.get('q')?.toLowerCase();
  const type = searchParams.get('type') || searchParams.get('category');
  if (type) items = items.filter(s => s.type.toLowerCase() === type.toLowerCase());
  if (q) items = items.filter(s => [s.title, s.type, s.description].join(' ').toLowerCase().includes(q));
  return NextResponse.json({ services: items });
}
