'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useAuth } from '@/context/AuthContext';

function LoginInner() {
  const { login } = useAuth();
  const router = useRouter();
  const sp = useSearchParams();
  const next = sp.get('next') || '/dashboard';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr(''); setLoading(true);
    const r = await login(email, password);
    setLoading(false);
    if (r.error) { setErr(r.error); return; }
    router.push(next);
  };

  return (
    <div className="min-h-[80vh] bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-card border border-slate-100 p-6 sm:p-8">
        <h1 className="font-display text-2xl font-bold text-slate-900">Welcome back</h1>
        <p className="text-slate-500 text-sm mt-1">Login to manage your properties, bookings and orders.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div><label className="label">Email</label><input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
          <div><label className="label">Password</label><input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
          {err && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{err}</p>}
          <button disabled={loading} className="btn-primary w-full">{loading ? 'Logging in...' : 'Login'}</button>
        </form>
        <p className="text-sm text-slate-500 mt-5 text-center">Don&apos;t have an account? <Link href="/register" className="text-brand-700 font-semibold">Register</Link></p>
        <div className="mt-6 bg-slate-50 rounded-xl p-4 text-xs text-slate-600 space-y-1">
          <p className="font-semibold text-slate-800">Demo accounts</p>
          <p>Super Admin: superadmin@trupti.com / super123</p>
          <p>Admin: admin@trupti.com / admin123</p>
          <p>User: user@trupti.com / user123</p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return <Suspense fallback={<div className="min-h-[80vh] flex items-center justify-center text-slate-500">Loading...</div>}><LoginInner /></Suspense>;
}
