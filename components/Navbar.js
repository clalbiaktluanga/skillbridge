'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '/jobs', label: 'Find Jobs' },
    { href: '/freelancers', label: 'Hire Freelancers' },
    { href: '/post-job', label: 'Post a Job' },
  ];

  const isActive = (href) => pathname === href;

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #e0f2fe',
      boxShadow: '0 1px 16px rgba(14,165,233,0.07)',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: 'white', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem' }}>S</span>
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--gray-900)' }}>
            Skill<span style={{ color: 'var(--sky-500)' }}>Bridge</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }} className="desktop-nav">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} style={{
              fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.9rem',
              padding: '7px 16px', borderRadius: 'var(--radius-full)',
              color: isActive(href) ? 'var(--sky-600)' : 'var(--gray-600)',
              background: isActive(href) ? 'var(--sky-50)' : 'transparent',
              transition: 'all 0.15s',
            }}>{label}</Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }} className="desktop-nav">
          <Link href="/dashboard" style={{
            fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.9rem',
            padding: '7px 16px', borderRadius: 'var(--radius-full)',
            color: isActive('/dashboard') ? 'var(--sky-600)' : 'var(--gray-600)',
          }}>Dashboard</Link>
          <Link href="/login" className="btn-outline" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>Log In</Link>
          <Link href="/register" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>Get Started</Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          display: 'none', background: 'none', border: 'none', cursor: 'pointer',
          padding: 6, borderRadius: 8,
        }} className="mobile-menu-btn">
          <div style={{ width: 22, height: 2, background: '#334155', marginBottom: 5, borderRadius: 2 }} />
          <div style={{ width: 16, height: 2, background: '#334155', marginBottom: 5, borderRadius: 2 }} />
          <div style={{ width: 22, height: 2, background: '#334155', borderRadius: 2 }} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: 68, left: 0, right: 0,
          background: 'white', borderBottom: '1px solid #e0f2fe',
          padding: '16px 24px 20px', display: 'flex', flexDirection: 'column', gap: 10,
          boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
        }}>
          {[...links, { href: '/dashboard', label: 'Dashboard' }].map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)} style={{
              fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.95rem',
              color: 'var(--gray-700)', padding: '8px 0',
            }}>{label}</Link>
          ))}
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <Link href="/login" className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>Log In</Link>
            <Link href="/register" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Get Started</Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}