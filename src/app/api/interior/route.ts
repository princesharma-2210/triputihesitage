import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
export const dynamic = 'force-dynamic';

const ALIASES: Record<string, string[]> = {
  'turnkey interior': ['turnkey', 'full home', 'complete home'],
  'commercial interior': ['commercial', 'office'],
  'living room interior': ['living room', 'living'],
  'modular kitchen': ['kitchen'],
  'modular wardrobe': ['wardrobe'],
  'bedroom interior': ['bedroom'],
};

export async function GET(req: NextRequest) {
  const db = getDB();
  const { searchParams } = new URL(req.url);
  let items = [...db.interiorServices];
  const category = searchParams.get('category');
  const location = searchParams.get('location');
  const q = searchParams.get('q')?.toLowerCase();
  if (category) {
    const c = category.toLowerCase();
    const exact = items.filter(s => s.category.toLowerCase() === c);
    if (exact.length) {
      items = exact;
    } else {
      const keys = ALIASES[c] || [c];
      items = items.filter(s => {
        const hay = [s.category, s.title].join(' ').toLowerCase();
        return keys.some(k => hay.includes(k));
      });
    }
  }
  if (location) items = items.filter(s => s.location === location || s.location === 'All');
  if (q) items = items.filter(s => [s.title, s.category, s.description, s.provider].join(' ').toLowerCase().includes(q));
  return NextResponse.json({ interiors: items });
}
