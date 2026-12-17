import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  const db = getDB();
  const { searchParams } = new URL(req.url);
  let items = [...db.homeStays];
  const location = searchParams.get('location');
  const type = searchParams.get('type');
  const q = searchParams.get('q')?.toLowerCase();
  const min = Number(searchParams.get('min') || 0);
  const max = Number(searchParams.get('max') || 0);
  if (location) items = items.filter(h => h.location === location);
  if (type) {
    const t = type.toLowerCase();
    if (t.includes('1 bhk') || t === '1bhk') items = items.filter(h => h.bedrooms === 1);
    else if (t.includes('2 bhk') || t === '2bhk') items = items.filter(h => h.bedrooms === 2);
    else if (t.includes('3 bhk') || t === '3bhk') items = items.filter(h => h.bedrooms >= 3);
    else if (t.includes('pg')) items = items.filter(h => /pg|private|studio/i.test(h.type + ' ' + h.title));
    else items = items.filter(h => h.type.toLowerCase().includes(t));
  }
  if (q) items = items.filter(h => [h.title, h.locality, h.location, h.type, h.description].join(' ').toLowerCase().includes(q));
  if (min) items = items.filter(h => h.pricePerNight >= min);
  if (max) items = items.filter(h => h.pricePerNight <= max);
  return NextResponse.json({ homestays: items });
}
