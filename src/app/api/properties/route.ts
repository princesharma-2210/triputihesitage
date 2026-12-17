import { NextRequest, NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const db = getDB();
  const { searchParams } = new URL(req.url);
  let items = [...db.properties];
  const purpose = searchParams.get('purpose');
  const category = searchParams.get('category');
  const type = searchParams.get('type');
  const location = searchParams.get('location');
  const q = searchParams.get('q')?.toLowerCase();
  const min = Number(searchParams.get('min') || 0);
  const max = Number(searchParams.get('max') || 0);
  const locality = searchParams.get('locality')?.toLowerCase();
  const postedBy = searchParams.get('postedBy');
  const constructionStatus = searchParams.get('constructionStatus');
  const furnished = searchParams.get('furnished');
  const minArea = Number(searchParams.get('minArea') || 0);
  const maxArea = Number(searchParams.get('maxArea') || 0);
  if (purpose) items = items.filter(p => p.purpose === purpose);
  if (category) items = items.filter(p => p.category === category);
  if (type) items = items.filter(p => p.type === type);
  if (location) items = items.filter(p => p.location === location);
  if (locality) items = items.filter(p => (p.locality || '').toLowerCase().includes(locality));
  if (postedBy) items = items.filter(p => (p.postedByType || ( /builder|corp|realty|infra|homes/i.test(p.ownerName || '') ? 'BUILDER' : 'OWNER')) === postedBy);
  if (constructionStatus) items = items.filter(p => p.constructionStatus === constructionStatus);
  if (furnished) items = items.filter(p => p.furnished === furnished);
  if (q) items = items.filter(p => [p.title, p.locality, p.location, p.type, p.description].join(' ').toLowerCase().includes(q));
  if (min) items = items.filter(p => p.price >= min);
  if (max) items = items.filter(p => p.price <= max);
  if (minArea) items = items.filter(p => p.area >= minArea);
  if (maxArea) items = items.filter(p => p.area <= maxArea);
  return NextResponse.json({ properties: items });
}

export async function POST(req: NextRequest) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Login required' }, { status: 401 });
  const body = await req.json();
  const db = getDB();
  const p = {
    id: 'p' + Date.now(),
    title: body.title,
    slug: body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    purpose: body.purpose,
    category: body.category,
    type: body.type,
    location: body.location,
    locality: body.locality,
    price: Number(body.price),
    priceLabel: body.priceLabel || `₹${Number(body.price).toLocaleString('en-IN')}`,
    bedrooms: body.bedrooms ? Number(body.bedrooms) : undefined,
    bathrooms: body.bathrooms ? Number(body.bathrooms) : undefined,
    area: Number(body.area || 0),
    furnished: body.furnished || undefined,
    constructionStatus: body.constructionStatus || undefined,
    postedByType: body.postedByType || 'OWNER',
    description: body.description || '',
    amenities: body.amenities || [],
    images: body.images?.length ? body.images : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80'],
    featured: false,
    verified: false,
    ownerName: body.ownerName || session.name,
    ownerPhone: body.ownerPhone || '',
    postedBy: session.userId,
    createdAt: new Date().toISOString(),
    status: 'AVAILABLE' as const,
  };
  db.properties.unshift(p as unknown as import('@/types').Property);
  saveDB(db);
  return NextResponse.json({ property: p });
}
