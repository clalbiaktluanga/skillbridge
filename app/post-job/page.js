'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const CATEGORIES = ['Development', 'Design', 'Writing', 'Data Science', 'DevOps', 'Marketing', 'Mobile', 'Video & Motion'];
const TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Project'];

export default function PostJobPage() {
  const router = useRouter();
  const [form, setForm] = useState({ title: '', company: '', type: 'Contract', location: 'Remote', budget: '', category: 'Development', description: '', skills: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!form.title || !form.description || !form.budget) return alert('Please fill in all required fields.');
    setLoading(true);
    const payload = { ...form, skills: form.skills.split(',').map(s => s.trim()).filter(Boolean) };
    const res = await fetch('/api/jobs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (res.ok) {
      setSuccess(true);
      setTimeout(() => router.push('/jobs'), 2000);
    }
    setLoading(false);
  };

  if (success) return (
    <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, textAlign: 'center', padding: '40px 24px' }}>
      <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>✅</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--gray-900)' }}>Job Posted Successfully!</h2>
      <p style={{ fontFamily: 'var(--font-body)', color: 'var(--gray-500)' }}>Redirecting you to the jobs board…</p>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <h1>Post a Job</h1>
        <p>Reach thousands of qualified freelancers instantly</p>
      </div>

      <div className="container" style={{ padding: '48px 24px', maxWidth: 760 }}>
        <div className="card" style={{ padding: '40px' }}>
          <div style={{ display: 'grid', gap: 24 }}>
            <div>
              <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-700)', display: 'block', marginBottom: 8 }}>Job Title *</label>
              <input className="input" placeholder="e.g. Senior React Developer" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-700)', display: 'block', marginBottom: 8 }}>Company Name *</label>
                <input className="input" placeholder="Your company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
              </div>
              <div>
                <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-700)', display: 'block', marginBottom: 8 }}>Category</label>
                <select className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-700)', display: 'block', marginBottom: 8 }}>Job Type</label>
                <select className="input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                  {TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-700)', display: 'block', marginBottom: 8 }}>Location</label>
                <input className="input" placeholder="e.g. Remote, New York" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
              </div>
            </div>

            <div>
              <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-700)', display: 'block', marginBottom: 8 }}>Budget / Rate *</label>
              <input className="input" placeholder="e.g. $3,000 – $5,000/project" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} />
            </div>

            <div>
              <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-700)', display: 'block', marginBottom: 8 }}>Required Skills</label>
              <input className="input" placeholder="React, TypeScript, Node.js (comma separated)" value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} />
            </div>

            <div>
              <label style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-700)', display: 'block', marginBottom: 8 }}>Job Description *</label>
              <textarea
                className="input"
                placeholder="Describe the role, responsibilities, and requirements…"
                rows={6}
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                style={{ resize: 'vertical' }}
              />
            </div>

            <button className="btn-primary" onClick={handleSubmit} disabled={loading} style={{ justifyContent: 'center', fontSize: '1rem', padding: '14px 0' }}>
              {loading ? 'Posting…' : '🚀 Post Job'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}