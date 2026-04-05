'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!form.email || !form.password) return setError('Please fill in all fields.');
    setLoading(true);
    setError('');
    // Stage 1: simulate login
    await new Promise(r => setTimeout(r, 800));
    localStorage.setItem('sb_logged_in', 'true');
    router.push('/dashboard');
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', background: 'var(--gray-50)' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'white', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>S</span>
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--gray-900)' }}>Skill<span style={{ color: 'var(--sky-500)' }}>Bridge</span></span>
          </Link>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--gray-900)' }}>Welcome back</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--gray-500)', marginTop: 6 }}>Sign in to your account</p>
        </div>

        <div className="card" style={{ padding: '36px 32px' }}>
          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '10px 14px', marginBottom: 20, fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: '#dc2626' }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-700)', display: 'block', marginBottom: 7 }}>Email Address</label>
              <input type="email" className="input" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-700)' }}>Password</label>
                <Link href="#" style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--sky-500)', fontWeight: 500 }}>Forgot password?</Link>
              </div>
              <input type="password" className="input" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>
            <button className="btn-primary" onClick={handleLogin} disabled={loading} style={{ justifyContent: 'center', padding: '13px', fontSize: '0.95rem', marginTop: 4 }}>
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </div>

          <div style={{ textAlign: 'center', marginTop: 24, fontFamily: 'var(--font-body)', fontSize: '0.87rem', color: 'var(--gray-500)' }}>
            Don't have an account?{' '}
            <Link href="/register" style={{ color: 'var(--sky-600)', fontWeight: 600 }}>Create one</Link>
          </div>
        </div>
      </div>
    </div>
  );
}