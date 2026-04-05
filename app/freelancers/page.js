'use client';
import { useState, useEffect } from 'react';
import FreelancerCard from '@/components/FreelancerCard';

const CATEGORIES = ['All', 'Development', 'Design', 'Writing', 'Data Science', 'DevOps'];

export default function FreelancersPage() {
  const [freelancers, setFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [availability, setAvailability] = useState('All');

  useEffect(() => {
    const fetch_ = async () => {
      setLoading(true);
      const params = new URLSearchParams();
      if (category !== 'All') params.set('category', category);
      if (availability !== 'All') params.set('availability', availability);
      if (search) params.set('q', search);
      const res = await fetch(`/api/freelancers?${params}`);
      const data = await res.json();
      setFreelancers(data.data || []);
      setLoading(false);
    };
    fetch_();
  }, [category, availability, search]);

  return (
    <div>
      <div className="page-header">
        <h1>Hire Freelancers</h1>
        <p>Discover world-class talent ready to work on your project</p>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        <div style={{ background: 'white', border: '1px solid var(--gray-100)', borderRadius: 'var(--radius)', padding: '20px 24px', marginBottom: 32, display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center', boxShadow: 'var(--shadow-sm)' }}>
          <input type="text" placeholder="🔍  Search by name, skill, title…" value={search} onChange={e => setSearch(e.target.value)} className="input" style={{ flex: '1 1 220px' }} />
          <select value={category} onChange={e => setCategory(e.target.value)} className="input" style={{ flex: '0 1 180px' }}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={availability} onChange={e => setAvailability(e.target.value)} className="input" style={{ flex: '0 1 160px' }}>
            {['All', 'Available', 'Busy'].map(a => <option key={a}>{a}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: 20, fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: 'var(--gray-500)' }}>
          {loading ? 'Loading…' : `${freelancers.length} freelancer${freelancers.length !== 1 ? 's' : ''} found`}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--sky-500)', fontFamily: 'var(--font-body)' }}>Loading freelancers…</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
            {freelancers.map(f => <FreelancerCard key={f.id} freelancer={f} />)}
          </div>
        )}
      </div>
    </div>
  );
}