import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  const db = getDB();
  const { searchParams } = new URL(req.url);
  let items = [...db.safetyProducts];
  const category = searchParams.get('category');
  const q = searchParams.get('q')?.toLowerCase();
  const min = Number(searchParams.get('min') || 0);
  const max = Number(searchParams.get('max') || 0);
  if (category) items = items.filter(p => p.category.toLowerCase() === category.toLowerCase());
  if (q) items = items.filter(p => [p.name, p.category, p.description, p.brand].join(' ').toLowerCase().includes(q));
  if (min) items = items.filter(p => p.price >= min);
  if (max) items = items.filter(p => p.price <= max);
  return NextResponse.json({ products: items });
}
