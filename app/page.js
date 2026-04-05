'use client';
import { useState } from 'react';
import Link from 'next/link';
import FreelancerCard from '@/components/FreelancerCard';
import JobCard from '@/components/JobCard';
import { FREELANCERS, JOBS } from '@/lib/mockData';

const STATS = [
  { value: '50K+', label: 'Freelancers' },
  { value: '18K+', label: 'Jobs Posted' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '120+', label: 'Countries' },
];

const CATEGORIES = [
  { icon: '💻', label: 'Development', count: '12,400 jobs' },
  { icon: '🎨', label: 'Design', count: '8,900 jobs' },
  { icon: '✍️', label: 'Writing', count: '6,200 jobs' },
  { icon: '📊', label: 'Data Science', count: '4,100 jobs' },
  { icon: '📱', label: 'Mobile', count: '3,800 jobs' },
  { icon: '☁️', label: 'DevOps', count: '2,500 jobs' },
  { icon: '🎬', label: 'Video & Motion', count: '3,100 jobs' },
  { icon: '📣', label: 'Marketing', count: '5,700 jobs' },
];

export default function HomePage() {
  const [searchVal, setSearchVal] = useState('');

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0ea5e9 100%)',
        padding: '96px 0 80px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative blobs */}
        <div style={{ position: 'absolute', top: -60, right: -60, width: 320, height: 320, borderRadius: '50%', background: 'rgba(125,211,252,0.12)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -40, left: -40, width: 220, height: 220, borderRadius: '50%', background: 'rgba(14,165,233,0.10)', pointerEvents: 'none' }} />

        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 'var(--radius-full)', padding: '6px 16px', marginBottom: 24 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>18,200+ active jobs right now</span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 800, color: 'white', lineHeight: 1.15, marginBottom: 20 }}>
            Where Talent Meets<br />
            <span style={{ background: 'linear-gradient(90deg, #7dd3fc, #e0f2fe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Opportunity</span>
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'rgba(255,255,255,0.8)', maxWidth: 520, margin: '0 auto 40px', lineHeight: 1.7 }}>
            SkillBridge connects the world's best freelancers with forward-thinking companies. Hire smarter. Work better.
          </p>

          {/* Search bar */}
          <div style={{ display: 'flex', maxWidth: 560, margin: '0 auto', gap: 0, background: 'white', borderRadius: 'var(--radius-full)', padding: 6, boxShadow: '0 8px 40px rgba(0,0,0,0.18)' }}>
            <input
              type="text"
              placeholder="Search jobs, skills, or freelancers…"
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
              style={{ flex: 1, border: 'none', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.92rem', color: 'var(--gray-700)', padding: '10px 18px', background: 'transparent', borderRadius: 'var(--radius-full)' }}
            />
            <Link href={`/jobs?q=${searchVal}`} className="btn-primary" style={{ borderRadius: 'var(--radius-full)', padding: '10px 24px' }}>
              Search
            </Link>
          </div>

          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)', marginTop: 14 }}>
            Popular: React Developer, UI Designer, Python, Content Writer, DevOps
          </p>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--sky-700)', padding: '28px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 0 }}>
          {STATS.map(({ value, label }, i) => (
            <div key={label} style={{ textAlign: 'center', padding: '12px 40px', borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.2)' : 'none' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'white' }}>{value}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.83rem', color: 'var(--sky-200)' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '80px 0', background: 'var(--gray-50)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label">Explore by Category</div>
            <h2 className="section-title">Find the Right Expertise</h2>
            <p className="section-subtitle" style={{ margin: '10px auto 0' }}>Browse thousands of projects across the most in-demand skill categories.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
            {CATEGORIES.map(({ icon, label, count }) => (
              <Link key={label} href={`/jobs?category=${label}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ padding: '24px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--sky-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
                    {icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.95rem', color: 'var(--gray-800)' }}>{label}</div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--sky-500)', marginTop: 2 }}>{count}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="section-label">Latest Opportunities</div>
              <h2 className="section-title">Featured Jobs</h2>
            </div>
            <Link href="/jobs" className="btn-outline">View All Jobs →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
            {JOBS.slice(0, 3).map(job => <JobCard key={job.id} job={job} />)}
          </div>
        </div>
      </section>

      {/* Top Freelancers */}
      <section style={{ padding: '80px 0', background: 'var(--gray-50)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="section-label">Top Talent</div>
              <h2 className="section-title">Featured Freelancers</h2>
            </div>
            <Link href="/freelancers" className="btn-outline">View All →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
            {FREELANCERS.slice(0, 3).map(f => <FreelancerCard key={f.id} freelancer={f} />)}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, color: 'white', marginBottom: 16 }}>
            Ready to Get Started?
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: 'rgba(255,255,255,0.8)', maxWidth: 460, margin: '0 auto 36px' }}>
            Join thousands of freelancers and clients who trust SkillBridge to get work done.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/register" style={{ background: 'white', color: 'var(--sky-700)', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.95rem', padding: '14px 32px', borderRadius: 'var(--radius-full)', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>Join as Freelancer</Link>
            <Link href="/post-job" style={{ background: 'transparent', color: 'white', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.95rem', padding: '14px 32px', borderRadius: 'var(--radius-full)', border: '2px solid rgba(255,255,255,0.6)' }}>Post a Job</Link>
          </div>
        </div>
      </section>
    </div>
  );
}