import Link from 'next/link';

export default function FreelancerCard({ freelancer: f }) {
  return (
    <Link href={`/freelancers/${f.id}`} style={{ textDecoration: 'none' }}>
      <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 14, cursor: 'pointer' }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          {/* Avatar */}
          <div style={{
            width: 52, height: 52, borderRadius: '50%', flexShrink: 0,
            background: f.avatarBg, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'white',
          }}>{f.avatar}</div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600, color: 'var(--gray-900)' }}>{f.name}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--sky-600)', fontWeight: 500 }}>{f.title}</p>
              </div>
              <span style={{
                fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.88rem',
                color: 'var(--sky-700)', background: 'var(--sky-50)',
                padding: '4px 12px', borderRadius: 'var(--radius-full)',
              }}>{f.hourlyRate}</span>
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--gray-400)', marginTop: 2 }}>📍 {f.location}</p>
          </div>
        </div>

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.87rem', color: 'var(--gray-600)', lineHeight: 1.65, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {f.bio}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {f.skills.map(s => <span key={s} className="tag">{s}</span>)}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--gray-100)', paddingTop: 12 }}>
          <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            <span className="stars">{'★'.repeat(Math.floor(f.rating))}{f.rating % 1 ? '½' : ''}</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--gray-600)', fontWeight: 600 }}>{f.rating}</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--gray-400)' }}>({f.reviews})</span>
          </div>
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600,
            padding: '3px 10px', borderRadius: 'var(--radius-full)',
            background: f.availability === 'Available' ? '#dcfce7' : '#fef9c3',
            color: f.availability === 'Available' ? '#15803d' : '#a16207',
          }}>{f.availability}</span>
        </div>
      </div>
    </Link>
  );
}