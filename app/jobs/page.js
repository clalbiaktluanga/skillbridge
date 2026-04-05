'use client';
import { useState, useEffect } from 'react';
import JobCard from '@/components/JobCard';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

const CATEGORIES = ['All', 'Development', 'Design', 'Writing', 'Data Science', 'DevOps'];
const TYPES = ['All', 'Full-time', 'Part-time', 'Contract', 'Freelance', 'Project'];

function JobsContent() {
  const searchParams = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [type, setType] = useState('All');

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      const params = new URLSearchParams();
      if (category !== 'All') params.set('category', category);
      if (type !== 'All') params.set('type', type);
      if (search) params.set('q', search);
      const res = await fetch(`/api/jobs?${params.toString()}`);
      const data = await res.json();
      setJobs(data.data || []);
      setLoading(false);
    };
    fetchJobs();
  }, [category, type, search]);

  return (
    <div>
      <div className="page-header">
        <h1>Browse Jobs</h1>
        <p>Find your next great opportunity from {jobs.length}+ listings</p>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        {/* Filters */}
        <div style={{ background: 'white', border: '1px solid var(--gray-100)', borderRadius: 'var(--radius)', padding: '20px 24px', marginBottom: 32, display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center', boxShadow: 'var(--shadow-sm)' }}>
          <input
            type="text"
            placeholder="🔍  Search jobs, skills…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input"
            style={{ flex: '1 1 220px', minWidth: 200 }}
          />
          <select value={category} onChange={e => setCategory(e.target.value)} className="input" style={{ flex: '0 1 180px' }}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={type} onChange={e => setType(e.target.value)} className="input" style={{ flex: '0 1 160px' }}>
            {TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>

        {/* Results */}
        <div style={{ marginBottom: 20, fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: 'var(--gray-500)' }}>
          {loading ? 'Loading…' : `${jobs.length} job${jobs.length !== 1 ? 's' : ''} found`}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--sky-500)', fontFamily: 'var(--font-body)' }}>Loading jobs…</div>
        ) : jobs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
            <p style={{ fontFamily: 'var(--font-body)', color: 'var(--gray-500)' }}>No jobs found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
            {jobs.map(job => <JobCard key={job.id} job={job} />)}
          </div>
        )}
      </div>
    </div>
  );
}

export default function JobsPage() {
  return <Suspense fallback={<div style={{textAlign:'center',padding:'80px 0',fontFamily:'var(--font-body)',color:'var(--sky-500)'}}>Loading…</div>}><JobsContent /></Suspense>;
}