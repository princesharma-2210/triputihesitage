import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  const db = getDB();
  const { searchParams } = new URL(req.url);
  let items = [...db.homeStays];
  const location = searchParams.get('location');
  if (location) items = items.filter(h => h.location === location);
  return NextResponse.json({ homestays: items });
}
