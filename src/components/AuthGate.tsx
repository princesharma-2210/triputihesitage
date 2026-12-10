'use client';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const PUBLIC = ['/login', '/register'];

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    const isPublic = PUBLIC.some(p => pathname === p || pathname.startsWith(p + '/'));
    if (!user && !isPublic) {
      const next = encodeURIComponent(pathname || '/');
      router.replace(`/login?next=${next}`);
    }
  }, [user, loading, pathname, router]);

  // Track visit once logged in
  useEffect(() => {
    if (!user) return;
    fetch('/api/track', { method: 'POST' }).catch(() => {});
  }, [user]);

  const isPublic = PUBLIC.some(p => pathname === p || pathname.startsWith(p + '/'));
  if (loading) return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading...</div>;
  if (!user && !isPublic) return <div className="min-h-screen flex items-center justify-center text-slate-500">Redirecting to login...</div>;
  return <>{children}</>;
}
