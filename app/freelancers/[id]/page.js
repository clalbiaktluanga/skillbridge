'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function FreelancerProfilePage({ params }) {
  const [f, setF] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/freelancers/${params.id}`)
      .then(r => r.json())
      .then(d => { setF(d.data); setLoading(false); });
  }, [params.id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '100px 0', fontFamily: 'var(--font-body)', color: 'var(--sky-500)' }}>Loading…</div>;
  if (!f) return <div style={{ textAlign: 'center', padding: '100px 0', fontFamily: 'var(--font-body)' }}>Freelancer not found.</div>;

  return (
    <div>
      {/* Profile hero */}
      <div style={{ background: 'linear-gradient(135deg, var(--sky-700), var(--sky-500))', padding: '52px 0 40px' }}>
        <div className="container">
          <Link href="/freelancers" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', marginBottom: 20, display: 'inline-block' }}>← Back to Freelancers</Link>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ width: 88, height: 88, borderRadius: '50%', background: f.avatarBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.8rem', color: 'white', border: '3px solid rgba(255,255,255,0.3)', flexShrink: 0 }}>
              {f.avatar}
            </div>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 700, color: 'white' }}>{f.name}</h1>
              <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.8)', fontSize: '1rem', marginTop: 4 }}>{f.title} · {f.location}</p>
              <div style={{ display: 'flex', gap: 16, marginTop: 10, flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)' }}>⭐ {f.rating} ({f.reviews} reviews)</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)' }}>✅ {f.completedJobs} jobs completed</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)' }}>🎯 {f.successRate} success</span>
              </div>
            </div>
            <div style={{ marginLeft: 'auto' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'white', textAlign: 'center' }}>{f.hourlyRate}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', textAlign: 'center' }}>Hourly Rate</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 24px', display: 'grid', gridTemplateColumns: '1fr min(320px, 100%)', gap: 32, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="card" style={{ padding: '28px 32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 14 }}>About</h2>
            <p style={{ fontFamily: 'var(--font-body)', color: 'var(--gray-600)', lineHeight: 1.8, fontSize: '0.93rem' }}>{f.bio}</p>
          </div>
          <div className="card" style={{ padding: '28px 32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 14 }}>Skills & Expertise</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {f.skills.map(s => (
                <span key={s} style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', fontWeight: 500, padding: '7px 16px', borderRadius: 'var(--radius-full)', background: 'var(--sky-50)', color: 'var(--sky-700)', border: '1px solid var(--sky-100)' }}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ padding: '24px' }}>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: 12 }}>Hire {f.name.split(' ')[0]}</button>
            <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }}>Send Message</button>
            <div className="divider" />
            {[
              ['📍 Location', f.location],
              ['💼 Jobs Done', f.completedJobs],
              ['🎯 Success Rate', f.successRate],
              ['⚡ Availability', f.availability],
              ['🏷️ Category', f.category],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.83rem', color: 'var(--gray-500)' }}>{k}</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.83rem', fontWeight: 500, color: 'var(--gray-700)' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.container>div{grid-template-columns:1fr !important}}`}</style>
    </div>
  );
}