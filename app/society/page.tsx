import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ISCHT — International Society for Contemplative Technology',
  description: 'ISCHT membership opens February 2027 (Student $25, Regular $100, Institutional $500 per year). Building Contemplative Technology as a distinct field — integrating contemplative science with AI, biosignal engineering and digital health to address human suffering.',
}

const pillars = [
  {
    n: '01',
    name: 'Research & Evidence',
    desc: 'Correlating biosignal markers — HRV, respiratory variability, EEG band power, electrodermal activity — against traditional practice taxonomies (pranayama ratios, dhyana stages, asana sequencing), building a shared empirical vocabulary instead of treating "meditation" as one undifferentiated variable.',
  },
  {
    n: '02',
    name: 'Standards & Ethics',
    desc: 'Naming concrete failure modes before they scale at consumer volume: LLMs simulating guru or teacher authority without lineage or accountability, biofeedback devices marketing unvalidated therapeutic claims, "personalised practice" that strips out the relational core of transmission. Governance sized to those specific risks, not generic AI-ethics boilerplate.',
  },
  {
    n: '03',
    name: 'Education & Training',
    desc: 'A curriculum spine that assumes fluency in both worlds at once — signal processing and applied statistics alongside classical textual study (Yoga Sutra, Hatha Pradipika, Ayurvedic constitution theory) — producing practitioners who can read an HRV trace and a Sanskrit commentary with equal rigor.',
  },
  {
    n: '04',
    name: 'Clinical & Policy Translation',
    desc: "Moving validated contemplative-AI tools out of pilot studies and into reimbursable clinical pathways, engaging bodies like AYUSH, WHO's traditional-medicine strategy, and digital-therapeutics regulators — so what works in a lab doesn't stall at the clinic door.",
  },
  {
    n: '05',
    name: 'Community & Convening',
    desc: 'An annual gathering starting with ICCH-AI, regional chapters, and standing working groups — the connective tissue between a biosignal engineer, a yoga therapist, and an AI safety researcher who otherwise have no shared venue to be in the same room.',
  },
  {
    n: '06',
    name: 'Tools & Resources',
    desc: 'A living library of biofeedback and wearable device evaluations, open datasets linking traditional practice labels to physiological measurement, and reference implementations — the infrastructure a field needs before it can be taught as one.',
  },
]

export default function SocietyPage() {
  return (
    <div style={{ paddingTop: 68 }}>
      {/* Header */}
      <section style={{ padding: '80px 0 64px', background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 20 }}>A Society, Not Just a Conference</p>
          <h1 className="display" style={{ marginBottom: 20, maxWidth: 780 }}>
            International Society for<br />Contemplative Technology
          </h1>
          <p className="body-lg" style={{ maxWidth: 620, marginBottom: 32 }}>
            ISCHT exists to establish <strong>Contemplative Technology</strong> as a distinct field of inquiry — the deliberate integration of contemplative science (yoga, prāṇāyāma, meditation, Indian Knowledge Systems) with AI, biosignal engineering and digital health, aimed at a very old problem: human suffering, chronic stress, embodied trauma, burnout. Not a conference add-on — a discipline being built in the open, carrying ICCH-AI&apos;s conversation forward between conferences.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <span className="chip chip-teal">Membership opens February 2027</span>
            <span className="chip">Founding membership closed</span>
            <span className="chip">Members: 25% off ICCH-AI 2027</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '0', borderBottom: '1px solid var(--border)', background: 'var(--background)' }}>
        <div className="container">
          <div className="grid-stat-4">
            {[
              { n: '6', label: 'Focus Areas' },
              { n: '$25', label: 'Student / year' },
              { n: '$100', label: 'Regular / year' },
              { n: 'Global', label: 'Reach, Year-Round' },
            ].map((s, i) => (
              <div key={s.label} style={{ padding: '40px 24px', borderRight: i < 3 ? '1px solid var(--border)' : 'none', textAlign: 'center' }}>
                <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em', color: 'var(--teal)', marginBottom: 8 }}>{s.n}</div>
                <p className="caption" style={{ letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why now */}
      <section className="section" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 16 }}>Why Now</p>
          <h2 className="headline" style={{ marginBottom: 24, maxWidth: 620 }}>Two things converged recently</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, marginBottom: 32 }}>
            <p className="body" style={{ maxWidth: 480 }}>
              Consumer and research-grade biosignal hardware — HRV, EEG, respiration — has become cheap and continuous enough to observe contemplative states as they unfold, not just self-reported afterward. And language models have gotten capable enough to scaffold practice, translate traditional texts, and personalise training at a scale no single teacher ever could.
            </p>
            <p className="body" style={{ maxWidth: 480 }}>
              Meanwhile, contemplative traditions carry centuries of applied technique for regulating exactly the states modern medicine is still building coarse instruments to measure. ISCHT exists at that specific intersection — building the shared vocabulary, methods and ethics a field needs before it can be cited, taught and funded as one.
            </p>
          </div>
          <p className="caption" style={{ maxWidth: 620, fontStyle: 'italic' }}>
            ISCHT grew out of ICCH-AI 2026, where its founding members joined. Paid membership opens in February 2027, alongside ICCH-AI 2027: Contemplative AI.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="section" style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 16 }}>Pillars &amp; Activities</p>
          <h2 className="headline" style={{ marginBottom: 40, maxWidth: 560 }}>What the society exists to do</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {pillars.map(p => (
              <div key={p.n} className="card" style={{ padding: '28px 26px' }}>
                <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--gold)', marginBottom: 10 }}>{p.n}</p>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{p.name}</h3>
                <p className="caption" style={{ lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership */}
      <section className="section" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 16 }}>Membership · opens February 2027</p>
          <h2 className="headline" style={{ marginBottom: 16, maxWidth: 620 }}>ISCHT membership for 2027</h2>
          <p className="body" style={{ maxWidth: 620, marginBottom: 36 }}>
            Founding membership (2026) is now closed. Founding members keep their status. Annual membership opens in February 2027.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))', gap: 20, marginBottom: 32 }}>
            {[
              { t: 'Student', p: '$25', n: 'per year' },
              { t: 'Regular', p: '$100', n: 'per year' },
              { t: 'Institutional', p: '$500', n: 'per year · 5 members' },
            ].map((m, i) => (
              <div key={m.t} style={{ padding: '30px 28px', borderRadius: 8, border: i === 1 ? '2px solid var(--teal-border)' : '1px solid var(--border)', background: 'var(--surface)' }}>
                <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 10 }}>{m.t}</p>
                <p style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--teal)', lineHeight: 1 }}>{m.p}</p>
                <p className="caption" style={{ marginTop: 8 }}>{m.n}</p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 14 }}>Member benefits</p>
          <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: 10 }}>
            {[
              '25% off any ICCH-AI 2027 registration category',
              'Access to conference recordings',
              'Members-only meetings and sessions',
              'Priority invitations to ISCHT and ICCH-AI events',
            ].map(b => (
              <li key={b} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ marginTop: 7, width: 5, height: 5, borderRadius: '50%', background: 'var(--teal)', flexShrink: 0 }} />
                <span className="body" style={{ fontSize: 14 }}>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '64px 0', background: 'var(--hero-bg)', textAlign: 'center' }}>
        <div className="container">
          <h3 style={{ fontFamily: 'var(--font-playfair), Georgia, serif', fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 700, color: '#FFFFFF', marginBottom: 12 }}>
            Be the first to know when membership opens
          </h3>
          <p style={{ fontSize: 14, color: 'rgba(228,232,241,0.7)', marginBottom: 28, maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>
            Sign up for ICCH-AI 2027 updates and we&apos;ll email you when ISCHT membership and conference registration open in February 2027.
          </p>
          <Link href="/#updates" className="btn btn-teal" style={{ display: 'inline-flex' }}>
            Get updates
          </Link>
        </div>
      </section>

      <p style={{ textAlign: 'center', padding: '24px 24px', fontSize: 12, color: 'var(--muted)' }}>
        International Society for Contemplative Technology &middot; Membership opens February 2027 &middot; icchai.com
      </p>
    </div>
  )
}
