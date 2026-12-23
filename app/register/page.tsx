import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Registration',
  description: 'Registration for ICCH-AI 2027: Contemplative AI opens in February 2027.',
  robots: { index: false, follow: true },
}

// ICCH-AI 2026 registration and ISCHT Founding Membership are closed.
// The previous registration form is in git history (commit 1422095 and earlier).
export default function RegisterPage() {
  return (
    <div style={{ paddingTop: 68 }}>
      <section className="section-lg" style={{ background: 'var(--surface)', minHeight: '70vh' }}>
        <div className="container" style={{ maxWidth: 680, textAlign: 'center' }}>
          <p className="label" style={{ marginBottom: 20 }}>ICCH-AI 2027 · Contemplative AI</p>
          <h1 className="display" style={{ marginBottom: 24, fontSize: 'clamp(34px, 5vw, 52px)' }}>Registration opens February 2027</h1>
          <p className="body-lg" style={{ marginBottom: 16 }}>
            Registration for ICCH-AI 2026 and ISCHT Founding Membership have closed. Registration for ICCH-AI 2027 and ISCHT membership will open in February 2027, together with the Call for Proposals.
          </p>
          <p className="body" style={{ marginBottom: 36 }}>
            Fees: Students $50 · Everyone else $100.<br />
            Early bird: 20% off when you register by 31 March 2027.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link href="/#updates" className="btn btn-teal">Get updates</Link>
            <Link href="/#fees" className="btn btn-outline">See fees</Link>
            <Link href="/login" className="btn btn-ghost">2026 registrant? Sign in</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
