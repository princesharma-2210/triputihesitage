import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  const db = getDB();
  const { searchParams } = new URL(req.url);
  let items = [...db.materials];
  const category = searchParams.get('category');
  const q = searchParams.get('q')?.toLowerCase();
  if (category) items = items.filter(m => m.category === category);
  if (q) items = items.filter(m => [m.name, m.category, m.brand, m.description].join(' ').toLowerCase().includes(q));
  return NextResponse.json({ materials: items });
}
