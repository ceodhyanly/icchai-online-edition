import Link from 'next/link'

const items = [
  { href: '/2026', label: 'Overview' },
  { href: '/2026/schedule', label: 'Schedule' },
  { href: '/2026/inaugural', label: 'Inaugural' },
  { href: '/2026#speakers', label: 'Speakers' },
  { href: '/2026#organizers', label: 'Organizers' },
]

/** Slim archive bar shown at the top of every ICCH-AI 2026 page. */
export default function Edition2026Bar({ underNavbar = false }: { underNavbar?: boolean }) {
  return (
    <div style={{
      background: '#16040A',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      paddingTop: underNavbar ? 71 : 0,
    }}>
      <div className="container" style={{
        display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between',
        gap: 12, padding: '12px 24px',
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 18 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C69232' }}>
            ICCH-AI 2026 · Inaugural Edition (archive)
          </span>
          {items.map(i => (
            <Link key={i.href} href={i.href} style={{ fontSize: 13, color: 'rgba(228,232,241,0.75)', textDecoration: 'none' }}>
              {i.label}
            </Link>
          ))}
        </div>
        <Link href="/" style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF', textDecoration: 'none' }}>
          ICCH-AI 2027: Contemplative AI &rarr;
        </Link>
      </div>
    </div>
  )
}
