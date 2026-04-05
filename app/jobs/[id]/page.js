'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function JobDetailPage({ params }) {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/jobs/${params.id}`)
      .then(r => r.json())
      .then(d => { setJob(d.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [params.id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '100px 0', fontFamily: 'var(--font-body)', color: 'var(--sky-500)' }}>Loading…</div>;
  if (!job) return notFound();

  return (
    <div>
      <div style={{ background: 'linear-gradient(135deg, var(--sky-700), var(--sky-500))', padding: '52px 0 40px' }}>
        <div className="container">
          <Link href="/jobs" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', marginBottom: 16, display: 'inline-block' }}>← Back to Jobs</Link>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', marginBottom: 10 }}>{job.category}</span>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem, 3.5vw, 2.4rem)', fontWeight: 700, color: 'white' }}>{job.title}</h1>
              <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.75)', marginTop: 6, fontSize: '0.95rem' }}>
                {job.company} · {job.location} · {job.type}
              </p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 'var(--radius)', padding: '16px 24px', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'white' }}>{job.budget}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>Budget Range</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 24px', display: 'grid', gridTemplateColumns: '1fr min(340px, 100%)', gap: 32, alignItems: 'start' }}>
        {/* Main content */}
        <div>
          <div className="card" style={{ padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: 16, color: 'var(--gray-900)' }}>Job Description</h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.93rem', color: 'var(--gray-600)', lineHeight: 1.8 }}>{job.description}</p>

            <div className="divider" />

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: 14, color: 'var(--gray-900)' }}>Required Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {job.skills.map(s => (
                <span key={s} style={{
                  fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500,
                  padding: '6px 14px', borderRadius: 'var(--radius-full)',
                  background: 'var(--sky-50)', color: 'var(--sky-700)', border: '1px solid var(--sky-100)',
                }}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ padding: '24px' }}>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: 12 }}>Apply Now</button>
            <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }}>Save Job</button>

            <div className="divider" />

            {[
              ['📅 Posted', job.postedAt],
              ['📋 Type', job.type],
              ['📍 Location', job.location],
              ['👤 Proposals', `${job.proposals} submitted`],
            ].map(([label, val]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--gray-500)' }}>{label}</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500, color: 'var(--gray-700)' }}>{val}</span>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: '24px' }}>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', marginBottom: 12 }}>About {job.company}</h4>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--gray-500)', lineHeight: 1.7 }}>
              {job.company} is a forward-thinking company building the future. They use SkillBridge to hire top remote talent worldwide.
            </p>
          </div>
        </div>
      </div>

      <style>{`@media(max-width:768px){.container>div{grid-template-columns:1fr !important}}`}</style>
    </div>
  );
}