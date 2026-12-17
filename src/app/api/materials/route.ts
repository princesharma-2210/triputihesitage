import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  const db = getDB();
  const { searchParams } = new URL(req.url);
  let items = [...db.materials];
  const category = searchParams.get('category');
  const q = searchParams.get('q')?.toLowerCase();
  const min = Number(searchParams.get('min') || 0);
  const max = Number(searchParams.get('max') || 0);
  if (category) items = items.filter(m => m.category.toLowerCase() === category.toLowerCase());
  if (q) items = items.filter(m => [m.name, m.category, m.brand, m.description].join(' ').toLowerCase().includes(q));
  if (min) items = items.filter(m => m.price >= min);
  if (max) items = items.filter(m => m.price <= max);
  return NextResponse.json({ materials: items });
}
