import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  const db = getDB();
  const { searchParams } = new URL(req.url);
  let items = [...db.safetyProducts];
  const category = searchParams.get('category');
  if (category) items = items.filter(p => p.category === category);
  return NextResponse.json({ products: items });
}
