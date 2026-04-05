'use client';
import Link from 'next/link';
import { JOBS, FREELANCERS } from '@/lib/mockData';

const STATS = [
  { label: 'Active Jobs', value: '3', icon: '💼', color: '#0ea5e9' },
  { label: 'Proposals Sent', value: '12', icon: '📨', color: '#0369a1' },
  { label: 'Hired Freelancers', value: '5', icon: '🤝', color: '#0284c7' },
  { label: 'Total Spent', value: '$14,200', icon: '💰', color: '#075985' },
];

export default function DashboardContent() {
  return (
    <div>
      <div style={{ background: 'linear-gradient(135deg, var(--sky-800), var(--sky-600))', padding: '48px 0 40px' }}>
        <div className="container">
          <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.7)', fontSize: '0.88rem', marginBottom: 6 }}>Welcome back 👋</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', fontWeight: 700, color: 'white' }}>Your Dashboard</h1>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 40 }}>
          {STATS.map(({ label, value, icon, color }) => (
            <div key={label} className="card" style={{ padding: '24px', display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>{icon}</div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)' }}>{value}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--gray-500)', marginTop: 1 }}>{label}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          {/* My Jobs */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--gray-900)' }}>My Posted Jobs</h2>
              <Link href="/post-job" className="btn-primary" style={{ padding: '7px 16px', fontSize: '0.82rem' }}>+ Post New</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {JOBS.slice(0, 3).map(job => (
                <Link key={job.id} href={`/jobs/${job.id}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                    <div>
                      <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--gray-800)' }}>{job.title}</div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--gray-400)', marginTop: 2 }}>{job.proposals} proposals · {job.postedAt}</div>
                    </div>
                    <span className="badge">{job.type}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Saved Freelancers */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--gray-900)' }}>Saved Freelancers</h2>
              <Link href="/freelancers" style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--sky-500)', fontWeight: 500 }}>Browse all →</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {FREELANCERS.slice(0, 3).map(f => (
                <Link key={f.id} href={`/freelancers/${f.id}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ padding: '16px 20px', display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: f.avatarBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 }}>{f.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--gray-800)' }}>{f.name}</div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--gray-400)' }}>{f.title}</div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--sky-600)' }}>{f.hourlyRate}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`@media(max-width:768px){.container>div:last-child{grid-template-columns:1fr !important}}`}</style>
    </div>
  );
}