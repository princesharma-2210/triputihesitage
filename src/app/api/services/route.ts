import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  const db = getDB();
  const { searchParams } = new URL(req.url);
  let items = [...db.homeServices];
  const category = searchParams.get('category');
  const location = searchParams.get('location');
  const q = searchParams.get('q')?.toLowerCase();
  if (category) items = items.filter(s => s.category.toLowerCase() === category.toLowerCase());
  if (location) items = items.filter(s => s.location === location || s.location === 'All');
  if (q) items = items.filter(s => [s.name, s.category, s.description, s.providerName, s.location].join(' ').toLowerCase().includes(q));
  return NextResponse.json({ services: items });
}
