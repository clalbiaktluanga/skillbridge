'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState('freelancer');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) return setError('Please fill in all fields.');
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    setLoading(true);
    setError('');
    // Stage 1: simulate register
    await new Promise(r => setTimeout(r, 800));
    localStorage.setItem('sb_logged_in', 'true');
    router.push('/dashboard');
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', background: 'var(--gray-50)' }}>
      <div style={{ width: '100%', maxWidth: 480 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'white', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>S</span>
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--gray-900)' }}>Skill<span style={{ color: 'var(--sky-500)' }}>Bridge</span></span>
          </Link>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--gray-900)' }}>Create an Account</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--gray-500)', marginTop: 6 }}>Join thousands of freelancers and clients</p>
        </div>

        <div className="card" style={{ padding: '36px 32px' }}>
          {/* Role toggle */}
          <div style={{ display: 'flex', background: 'var(--gray-100)', borderRadius: 'var(--radius-full)', padding: 4, marginBottom: 28 }}>
            {['freelancer', 'client'].map(r => (
              <button key={r} onClick={() => setRole(r)} style={{
                flex: 1, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.88rem',
                padding: '9px', borderRadius: 'var(--radius-full)', border: 'none', cursor: 'pointer',
                background: role === r ? 'white' : 'transparent',
                color: role === r ? 'var(--sky-600)' : 'var(--gray-500)',
                boxShadow: role === r ? '0 1px 6px rgba(0,0,0,0.10)' : 'none',
                transition: 'all 0.2s',
                textTransform: 'capitalize',
              }}>{r === 'freelancer' ? '👨‍💻 I\'m a Freelancer' : '🏢 I\'m a Client'}</button>
            ))}
          </div>

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '10px 14px', marginBottom: 20, fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: '#dc2626' }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-700)', display: 'block', marginBottom: 7 }}>Full Name</label>
              <input className="input" placeholder="Your full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-700)', display: 'block', marginBottom: 7 }}>Email Address</label>
              <input type="email" className="input" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-700)', display: 'block', marginBottom: 7 }}>Password</label>
              <input type="password" className="input" placeholder="Min 8 characters" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>
            <div>
              <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-700)', display: 'block', marginBottom: 7 }}>Confirm Password</label>
              <input type="password" className="input" placeholder="Repeat your password" value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} />
            </div>
            <button className="btn-primary" onClick={handleRegister} disabled={loading} style={{ justifyContent: 'center', padding: '13px', fontSize: '0.95rem', marginTop: 4 }}>
              {loading ? 'Creating account…' : `Create ${role === 'freelancer' ? 'Freelancer' : 'Client'} Account`}
            </button>
          </div>

          <div style={{ textAlign: 'center', marginTop: 24, fontFamily: 'var(--font-body)', fontSize: '0.87rem', color: 'var(--gray-500)' }}>
            Already have an account?{' '}
            <Link href="/login" style={{ color: 'var(--sky-600)', fontWeight: 600 }}>Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}