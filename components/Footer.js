import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--gray-900)', color: 'var(--gray-400)', paddingTop: 60, paddingBottom: 32 }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 48 }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 34, height: 34, borderRadius: 9,
                background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ color: 'white', fontFamily: 'var(--font-display)', fontWeight: 700 }}>S</span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: 'white' }}>
                Skill<span style={{ color: 'var(--sky-400)' }}>Bridge</span>
              </span>
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.87rem', lineHeight: 1.7, color: 'var(--gray-400)' }}>
              The modern marketplace connecting talented freelancers with great opportunities worldwide.
            </p>
          </div>

          {/* Link columns */}
          {[
            {
              heading: 'For Clients',
              items: [
                ['Find Freelancers', '/freelancers'],
                ['Post a Job', '/post-job'],
                ['How It Works', '/'],
              ],
            },
            {
              heading: 'For Freelancers',
              items: [
                ['Browse Jobs', '/jobs'],
                ['Create Profile', '/register'],
                ['Dashboard', '/dashboard'],
              ],
            },
            {
              heading: 'Company',
              items: [
                ['About', '/'],
                ['Blog', '/'],
                ['Support', '/'],
                ['Privacy Policy', '/'],
              ],
            },
          ].map(({ heading, items }) => (
            <div key={heading}>
              <h4 style={{
                fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.88rem',
                color: 'white', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.06em',
              }}>
                {heading}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {items.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="footer-link">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: '1px solid var(--gray-800)', paddingTop: 24,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.83rem' }}>
            © 2026 SkillBridge. All rights reserved.
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.83rem' }}>
            Full Stack Development Laborary Project
          </p>
        </div>
      </div>
    </footer>
  );
}