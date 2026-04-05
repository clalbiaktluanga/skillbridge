import Link from 'next/link';

export default function JobCard({ job }) {
  return (
    <Link href={`/jobs/${job.id}`} style={{ textDecoration: 'none' }}>
      <div className="card" style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 14, cursor: 'pointer' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <span className="badge" style={{ marginBottom: 8 }}>{job.category}</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--gray-900)' }}>{job.title}</h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--gray-500)', marginTop: 2 }}>{job.company} · {job.location}</p>
          </div>
          <span style={{
            fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.88rem',
            color: 'var(--sky-600)', whiteSpace: 'nowrap',
            background: 'var(--sky-50)', padding: '4px 12px', borderRadius: 'var(--radius-full)',
          }}>{job.budget}</span>
        </div>

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: 'var(--gray-600)', lineHeight: 1.65, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {job.description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {job.skills.map(s => <span key={s} className="tag">{s}</span>)}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--gray-400)' }}>⏱ {job.postedAt}</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--gray-400)' }}>💼 {job.proposals} proposals</span>
          </div>
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 500,
            color: job.type === 'Remote' ? 'var(--sky-600)' : 'var(--gray-500)',
            background: 'var(--gray-100)', padding: '3px 10px', borderRadius: 'var(--radius-full)',
          }}>{job.type}</span>
        </div>
      </div>
    </Link>
  );
}