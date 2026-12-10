import { NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function POST() {
  const session = getSession();
  if (!session) return NextResponse.json({ ok: false });
  const db = getDB();
  const today = new Date().toISOString().slice(0, 10);
  const exists = db.visits.find(v => v.userId === session.userId && v.date === today);
  if (!exists) {
    db.visits.unshift({ id: 'v' + Date.now(), userId: session.userId, userName: session.name, date: today, createdAt: new Date().toISOString() });
    // keep last 1000
    db.visits = db.visits.slice(0, 1000);
    saveDB(db);
  }
  return NextResponse.json({ ok: true });
}

export async function GET() {
  const session = getSession();
  if (!session || (session.role !== 'ADMIN' && session.role !== 'SUPERADMIN')) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const db = getDB();
  // aggregate by date
  const map: Record<string, number> = {};
  for (const v of db.visits) map[v.date] = (map[v.date] || 0) + 1;
  const byDate = Object.entries(map).sort((a,b) => a[0].localeCompare(b[0])).slice(-14).map(([date,count]) => ({ date, count }));
  return NextResponse.json({ byDate, total: db.visits.length, today: map[new Date().toISOString().slice(0,10)] || 0 });
}
