import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  const db = getDB();
  const { searchParams } = new URL(req.url);
  let items = [...db.interiorServices];
  const category = searchParams.get('category');
  const location = searchParams.get('location');
  if (category) items = items.filter(s => s.category === category);
  if (location) items = items.filter(s => s.location === location || s.location === 'All');
  return NextResponse.json({ interiors: items });
}
