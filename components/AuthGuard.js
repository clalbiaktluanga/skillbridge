'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AuthGuard({ children }) {
  const [authed, setAuthed] = useState(null);

  useEffect(() => {
    // Stage 1: simulate auth check via localStorage flag
    const loggedIn = localStorage.getItem('sb_logged_in');
    setAuthed(!!loggedIn);
  }, []);

  if (authed === null) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontFamily: 'var(--font-body)', color: 'var(--sky-500)', fontSize: '1rem' }}>Loading…</div>
    </div>
  );

  if (!authed) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 20, textAlign: 'center', padding: '40px 24px' }}>
      <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--sky-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🔒</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--gray-900)' }}>Login Required</h2>
      <p style={{ fontFamily: 'var(--font-body)', color: 'var(--gray-500)', maxWidth: 380 }}>You need to be signed in to access your dashboard. Please log in or create an account.</p>
      <div style={{ display: 'flex', gap: 12 }}>
        <Link href="/login" className="btn-outline">Log In</Link>
        <Link href="/register" className="btn-primary">Create Account</Link>
      </div>
    </div>
  );

  return children;
}