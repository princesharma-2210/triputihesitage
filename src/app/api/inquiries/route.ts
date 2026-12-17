import { NextRequest, NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

const priority: Record<string, number> = { PLATINUM: 3, DIAMOND: 2, GOLD: 1 };

export async function GET() {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const db = getDB();
  let items = db.inquiries;
  if (session.role === 'USER') items = items.filter(i => i.userId === session.userId);
  return NextResponse.json({ inquiries: items, leads: (session.role === 'ADMIN' || session.role === 'SUPERADMIN') ? db.leads : db.leads.filter(l => l.assignedToUserId === session.userId) });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.propertyId || !body.name || !body.phone) return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
  const session = getSession();
  const db = getDB();
  const inquiry = {
    id: 'inq' + Date.now(),
    propertyId: body.propertyId,
    propertyTitle: body.propertyTitle || '',
    userId: session?.userId || 'guest',
    userName: body.name,
    userPhone: body.phone,
    userEmail: body.email || '',
    message: body.message || '',
    createdAt: new Date().toISOString(),
    status: 'NEW' as const,
  };
  db.inquiries.unshift(inquiry);

  // assign lead to subscribed partners by plan priority
  const prop = db.properties.find(p => p.id === body.propertyId);
  const serviceKey = prop?.category === 'COMMERCIAL' ? 'Commercial Property' : 'Residential Property';
  const eligible = db.subscriptions.filter(s => s.active && (s.service === serviceKey || s.service === 'All') && (s.location === 'All' || s.location === prop?.location));
  eligible.sort((a,b) => (priority[b.plan]||0) - (priority[a.plan]||0));
  const top = eligible[0];
  if (top) {
    db.leads.unshift({
      id: 'lead' + Date.now(),
      inquiryId: inquiry.id,
      propertyId: inquiry.propertyId,
      propertyTitle: inquiry.propertyTitle,
      customerName: inquiry.userName,
      customerPhone: inquiry.userPhone,
      customerEmail: inquiry.userEmail,
      assignedToUserId: top.userId,
      assignedToName: top.userName,
      plan: top.plan,
      createdAt: new Date().toISOString(),
      status: 'NEW',
    });
  }

  saveDB(db);
  return NextResponse.json({ inquiry, assignedTo: top ? { name: top.userName, plan: top.plan } : null });
}

export async function PATCH(req: NextRequest) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { leadId, status, inquiryId } = await req.json();
  const db = getDB();
  const isAdmin = session.role === 'ADMIN' || session.role === 'SUPERADMIN';
  if (leadId) {
    const lead = db.leads.find(l => l.id === leadId);
    if (!lead) return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    if (!isAdmin && lead.assignedToUserId !== session.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    if (status) lead.status = status;
    saveDB(db);
    return NextResponse.json({ lead });
  }
  if (inquiryId) {
    const inq = db.inquiries.find(i => i.id === inquiryId);
    if (!inq) return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    if (!isAdmin && inq.userId !== session.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    if (status) inq.status = status;
    saveDB(db);
    return NextResponse.json({ inquiry: inq });
  }
  return NextResponse.json({ error: 'Missing id' }, { status: 400 });
}
