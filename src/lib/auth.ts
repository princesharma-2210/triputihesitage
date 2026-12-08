import { cookies } from 'next/headers';
import crypto from 'crypto';
import { getDB } from './db';
import { User, Role } from '@/types';

const COOKIE = 'th_session';
const SECRET = process.env.AUTH_SECRET || 'trupti-heritage-dev-secret-change-me';

export interface Session { userId: string; role: Role; name: string; email: string; }

function sign(payload: string) {
  return crypto.createHmac('sha256', SECRET).update(payload).digest('hex');
}

export function createToken(session: Session) {
  const payload = Buffer.from(JSON.stringify(session)).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(token: string): Session | null {
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  if (sign(payload) !== sig) return null;
  try { return JSON.parse(Buffer.from(payload, 'base64url').toString()); } catch { return null; }
}

export function getSession(): Session | null {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export function getCurrentUser(): User | null {
  const session = getSession();
  if (!session) return null;
  const db = getDB();
  return db.users.find(u => u.id === session.userId && u.status === 'ACTIVE') || null;
}

export function requireRole(roles: Role[]): User | null {
  const user = getCurrentUser();
  if (!user) return null;
  if (!roles.includes(user.role)) return null;
  return user;
}

export function setSessionCookie(session: Session) {
  const token = createToken(session);
  cookies().set(COOKIE, token, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7 });
}

export function clearSessionCookie() {
  cookies().set(COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
}

export function sessionCookieName() { return COOKIE; }
