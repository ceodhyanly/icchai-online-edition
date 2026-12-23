import Link from 'next/link'
import Image from 'next/image'
import UpdatesSignup from '@/components/UpdatesSignup'

const directions = [
  {
    n: 'D1', title: 'AI for Contemplation',
    line: 'AI that helps people practise.',
    areas: ['AI-assisted meditation & mindfulness', 'AI coaches and adaptive practice', 'Personalisation from breath, HRV & EEG', 'AI & digital health for mind–body care', 'Evidence, risks and over-reliance'],
  },
  {
    n: 'D2', title: 'Contemplation for AI',
    line: 'Contemplative wisdom shaping how AI is built.',
    areas: ['Contemplative ethics for AI', 'Compassionate & humane AI design', 'Yoga, Vedanta & Buddhist views of mind', 'Consciousness and what is uniquely human', 'Cultural authenticity & responsibility'],
  },
  {
    n: 'D3', title: 'Contemplative Tech & Innovation',
    line: 'The devices, platforms and start-ups that make it real.',
    areas: ['Wearables, biofeedback & biosignal tech', 'Neurotech and VR / XR for practice', 'Digital contemplative therapeutics', 'Calm & humane technology design', 'Start-ups and lab-to-market'],
  },
  {
    n: 'D4', title: 'Staying Human with AI',
    line: 'People living and working alongside AI.',
    areas: ['AI anxiety & mental health', 'AI awareness through contemplative practice', 'Attention, agency & digital wellbeing', 'Education and youth', 'Work, leadership & human skills'],
  },
]

const features = [
  { t: 'Keynotes & panels', d: 'One keynote and one panel for each of the four directions.' },
  { t: 'Parallel tracks', d: 'Talks, lightning talks and e-posters selected from the Call for Proposals.' },
  { t: 'Innovation Showcase', d: 'Live demos of contemplative technology: wearables, apps, platforms and devices.' },
  { t: 'Start-up Pitch & Innovation Award', d: 'Contemplative-tech and AI start-ups pitch for the Contemplative AI Innovation Award 2027.' },
  { t: 'Guided practice', d: 'Short breath and meditation sessions, delivered through the technologies on show.' },
  { t: 'Contemplative AI Declaration', d: 'Principles for building AI that supports human awareness, released at the close.' },
  { t: 'Manana roundtable', d: 'The pre-conference dialogue returns: Contemplative Futures — Tech, AI and the Human.' },
  { t: 'ISCHT members’ meeting', d: 'A members-only session of the International Society for Contemplative Technology.' },
]

const fees = [
  { cat: 'Student', price: 50, note: '50% off · valid student ID' },
  { cat: 'Everyone else', price: 100, note: 'Attendees, academics, presenters, Innovation Showcase' },
]

const tiers = [
  { name: 'Supporter', price: '$1,000', perks: ['Logo on the website', 'Thank-you on the closing slide', '2 conference passes'] },
  { name: 'Silver', price: '$2,500', perks: ['Supporter benefits', 'Logo on all session slides', '1 dedicated social post', '5 passes'] },
  { name: 'Gold', price: '$5,000', perks: ['Silver benefits', 'Introduce a keynote', 'Innovation Showcase booth', '3 social posts', '10 passes'] },
  { name: 'Platinum', price: '$10,000', perks: ['One title sponsor only', '“ICCH-AI 2027 presented by …”', 'Opening remarks', 'Logo everywhere', '20 passes'] },
]

const timeline = [
  { when: 'January 2027', what: 'Theme announced' },
  { when: 'February 2027', what: 'Call for Proposals and registration open' },
  { when: '31 March 2027', what: 'Early-bird discount ends' },
  { when: '30 June 2027', what: 'Proposal deadline' },
  { when: '31 July 2027', what: 'Decisions to authors' },
  { when: 'September 2027', what: 'Programme published' },
  { when: 'To be announced', what: 'ICCH-AI 2027, online (2 days)' },
]

const SPONSOR_MAIL = 'mailto:icchai.dhyanly@gmail.com?subject=ICCH-AI%202027%20sponsorship'

export default function Home() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────── */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        padding: '0 24px 80px', position: 'relative', overflow: 'hidden', background: '#16040A',
      }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          <video autoPlay muted loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', opacity: 0.4 }}>
            <source src="/images/herovideo.mp4" type="video/mp4" />
          </video>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(22,4,10,0.6) 0%, rgba(22,4,10,0.1) 45%, rgba(22,4,10,0.88) 100%)' }} />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 160 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 44, alignItems: 'center' }}>
            <span className="hero-chip hero-chip-teal">ICCH-AI 2027 · 2nd Edition</span>
            <span className="hero-chip">Online</span>
            <span className="hero-chip">Dates to be announced</span>
          </div>

          <h1 className="display" style={{ color: '#FFFFFF', maxWidth: 900, marginBottom: 20 }}>
            Contemplative <span style={{ color: '#C69232' }}>AI</span>
          </h1>
          <p style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 600, color: 'rgba(255,255,255,0.92)', marginBottom: 24, letterSpacing: '-0.01em' }}>
            Staying Human in an AI World
          </p>
          <p style={{ fontSize: 18, lineHeight: 1.75, color: 'rgba(228,232,241,0.75)', maxWidth: 640, marginBottom: 44 }}>
            The International Conference on Contemplative HealthTech and AI returns, bringing together AI researchers, contemplative scientists, practitioners and technology innovators to explore how contemplative practice, science and technology can keep us human, healthy and aware in an age of AI.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="#updates" className="btn btn-teal">Get updates</a>
            <Link href="/2026" className="hero-btn-outline">Explore ICCH-AI 2026</Link>
          </div>

          <div style={{ marginTop: 72, paddingTop: 36, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', gap: 28, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(228,232,241,0.4)' }}>Organised by</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(228,232,241,0.65)' }}>Dhyanly (YogaXBiofeedback Pvt Ltd)</span>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>×</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(228,232,241,0.65)' }}>The India Center, University of Central Florida</span>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>×</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(228,232,241,0.65)' }}>Notre Dame of Maryland University</span>
          </div>
        </div>
      </section>

      {/* ─── WHAT IS CONTEMPLATIVE AI ─────────────────────── */}
      <section id="about" className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: 72, alignItems: 'start' }}>
            <div>
              <p className="label" style={{ marginBottom: 20 }}>The 2027 theme</p>
              <h2 className="headline" style={{ marginBottom: 28 }}>What is Contemplative AI?</h2>
              <p className="body" style={{ marginBottom: 20 }}>
                As AI reshapes how we work, learn, relate and heal, a question becomes urgent: what keeps us human? Contemplative traditions have spent centuries training attention, awareness and compassion. Contemplative science has spent decades measuring what that training does to the brain and body.
              </p>
              <p className="body" style={{ marginBottom: 20 }}>
                Contemplative AI brings these together with technology in both directions: AI and devices that help people practise, and contemplative wisdom that shapes how AI itself is designed and used.
              </p>
              <p className="body">
                ICCH-AI 2027 is where researchers, practitioners, engineers and founders build this field together.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { h: 'Contemplative practice', b: 'Yoga, breath, meditation and mindfulness: lived knowledge for regulating the nervous system and the mind.' },
                { h: 'Contemplative technology & innovation', b: 'Wearables, biofeedback, neurotech, immersive tech and start-ups that bring practice into everyday life.' },
                { h: 'Artificial intelligence', b: 'Systems that can personalise, measure and scale practice, and that must themselves be built with care for human awareness.' },
              ].map(i => (
                <div key={i.h} style={{ padding: '26px 30px', background: 'var(--surface-3)', borderRadius: 8, borderLeft: '2px solid var(--teal)' }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--foreground)', marginBottom: 8 }}>{i.h}</p>
                  <p className="body" style={{ fontSize: 14 }}>{i.b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOUR DIRECTIONS ──────────────────────────────── */}
      <section id="directions" className="section-lg" style={{ background: 'var(--background)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56, gap: 24, flexWrap: 'wrap' }}>
            <div>
              <p className="label" style={{ marginBottom: 16 }}>Four directions</p>
              <h2 className="headline">One field, four equal directions</h2>
            </div>
            <p className="body" style={{ maxWidth: 420 }}>
              Each direction has its own keynote, panel, parallel track and an equal share of the programme.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: 16 }}>
            {directions.map(d => (
              <div key={d.n} style={{ background: 'var(--surface-3)', padding: '34px 28px', borderRadius: 8, borderTop: '3px solid var(--teal)' }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase', display: 'block', marginBottom: 12 }}>Direction {d.n.slice(1)}</span>
                <h3 style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.3, color: 'var(--foreground)', marginBottom: 8 }}>{d.title}</h3>
                <p style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 18, lineHeight: 1.5 }}>{d.line}</p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {d.areas.map(a => (
                    <li key={a} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span style={{ marginTop: 6, width: 4, height: 4, borderRadius: '50%', background: 'var(--teal)', flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: 'var(--muted-light)', lineHeight: 1.55 }}>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHAT THE CONFERENCE WILL HAVE ────────────────── */}
      <section id="programme" className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 16 }}>Programme</p>
          <h2 className="headline" style={{ marginBottom: 48 }}>What ICCH-AI 2027 will have</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))', gap: 1, background: 'var(--border)', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
            {features.map(f => (
              <div key={f.t} style={{ background: 'var(--surface)', padding: '28px 26px' }}>
                <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--foreground)', marginBottom: 8 }}>{f.t}</p>
                <p className="body" style={{ fontSize: 13.5 }}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CALL FOR PROPOSALS ───────────────────────────── */}
      <section id="cfp" className="section" style={{ background: '#16040A', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container">
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#C69232', marginBottom: 16 }}>Call for Proposals · opens February 2027 · deadline 30 June 2027</p>
          <h2 className="headline" style={{ color: '#FFFFFF', marginBottom: 20 }}>Bring your research. Bring your innovation.</h2>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: 'rgba(228,232,241,0.7)', maxWidth: 680, marginBottom: 44 }}>
            Watch this space: the Call for Proposals will be shared in the coming weeks. Every submission chooses one of the four directions.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: 16, marginBottom: 40 }}>
            {[
              { h: 'Research', b: 'Talks, lightning talks and e-posters presenting studies, reviews, methods or theory.' },
              { h: 'Innovation', b: 'Demos, prototypes, products and start-up pitches in contemplative technology and AI.' },
            ].map(c => (
              <div key={c.h} style={{ padding: '28px 30px', borderRadius: 8, border: '1px solid rgba(198,146,50,0.35)', background: 'rgba(198,146,50,0.06)' }}>
                <p style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF', marginBottom: 8 }}>{c.h}</p>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: 'rgba(228,232,241,0.7)' }}>{c.b}</p>
              </div>
            ))}
          </div>
          <a href="#updates" className="btn btn-teal">Notify me when it opens</a>
        </div>
      </section>

      {/* ─── REGISTRATION FEES ────────────────────────────── */}
      <section id="fees" className="section" style={{ background: 'var(--background)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, gap: 24, flexWrap: 'wrap' }}>
            <div>
              <p className="label" style={{ marginBottom: 16 }}>Registration · opens February 2027</p>
              <h2 className="headline">Registration fees</h2>
            </div>
            <p className="body" style={{ maxWidth: 420 }}>All fees in US dollars. Includes live access to both days, recordings and a verified certificate.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))', gap: 12, marginBottom: 28 }}>
            {fees.map(f => (
              <div key={f.cat} style={{ padding: '26px 22px', borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border)', textAlign: 'center' }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted)', marginBottom: 10 }}>{f.cat}</p>
                <p style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--teal)', lineHeight: 1 }}>${f.price}</p>
                {f.note && <p className="caption" style={{ marginTop: 8 }}>{f.note}</p>}
              </div>
            ))}
          </div>
          <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: 10 }}>
            {[
              'Early bird: 20% off when you register by 31 March 2027',
              'ISCHT members: 25% off any category',
              'Only the larger discount applies (discounts do not combine)',
              'Invited speakers, the organising team and volunteers attend free',
            ].map(t => (
              <li key={t} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ marginTop: 7, width: 5, height: 5, borderRadius: '50%', background: 'var(--teal)', flexShrink: 0 }} />
                <span className="body" style={{ fontSize: 14 }}>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── SPONSORSHIP ──────────────────────────────────── */}
      <section id="sponsor" className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, gap: 24, flexWrap: 'wrap' }}>
            <div>
              <p className="label" style={{ marginBottom: 16 }}>Partner with us</p>
              <h2 className="headline">Sponsorship</h2>
            </div>
            <p className="body" style={{ maxWidth: 440 }}>Put your organisation at the centre of the emerging field of Contemplative AI, in front of a global audience of researchers, clinicians, practitioners and builders.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))', gap: 16, marginBottom: 28 }}>
            {tiers.map((t, i) => (
              <div key={t.name} style={{ padding: '30px 26px', borderRadius: 8, background: i === 3 ? '#16040A' : 'var(--surface-3)', border: i === 3 ? '1px solid rgba(198,146,50,0.5)' : '1px solid var(--border)' }}>
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: i === 3 ? '#C69232' : 'var(--muted)', marginBottom: 10 }}>{t.name}</p>
                <p style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em', color: i === 3 ? '#FFFFFF' : 'var(--foreground)', marginBottom: 18 }}>{t.price}</p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {t.perks.map(p => (
                    <li key={p} style={{ fontSize: 13, lineHeight: 1.55, color: i === 3 ? 'rgba(228,232,241,0.75)' : 'var(--muted-light)' }}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="body" style={{ fontSize: 14, marginBottom: 28 }}>
            <strong style={{ color: 'var(--foreground)' }}>Named sponsorships ($1,000–$2,500):</strong> the Contemplative AI Innovation Award · one of the four directions · student scholarships · guided-practice sessions.
          </p>
          <a href={SPONSOR_MAIL} className="btn btn-teal">Become a sponsor</a>
        </div>
      </section>

      {/* ─── ISCHT MEMBERSHIP ─────────────────────────────── */}
      <section id="membership" className="section" style={{ background: 'var(--background)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: 56, alignItems: 'start' }}>
            <div>
              <p className="label" style={{ marginBottom: 16 }}>ISCHT membership · opens February 2027</p>
              <h2 className="headline" style={{ marginBottom: 20 }}>Join the International Society for Contemplative Technology</h2>
              <p className="body" style={{ marginBottom: 24 }}>Members get 25% off ICCH-AI 2027 registration, access to recordings, members-only meetings and sessions, and priority invitations.</p>
              <Link href="/society" className="btn btn-outline">About ISCHT</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))', gap: 12 }}>
              {[
                { t: 'Student', p: '$25' },
                { t: 'Regular', p: '$100' },
                { t: 'Institutional', p: '$500', n: '5 members' },
              ].map(m => (
                <div key={m.t} style={{ padding: '24px 20px', borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border)', textAlign: 'center' }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted)', marginBottom: 8 }}>{m.t}</p>
                  <p style={{ fontSize: 30, fontWeight: 800, color: 'var(--teal)', lineHeight: 1 }}>{m.p}</p>
                  <p className="caption" style={{ marginTop: 8 }}>per year{m.n ? ` · ${m.n}` : ''}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2026 IN NUMBERS ──────────────────────────────── */}
      <section style={{ padding: '56px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 24, textAlign: 'center' }}>ICCH-AI 2026, the inaugural edition</p>
          <div className="grid-stat-4">
            {[
              { n: '720+', label: 'Registrations' },
              { n: '36', label: 'Speakers' },
              { n: '6', label: 'Research pillars' },
              { n: '7', label: 'Partner institutions' },
            ].map((s, i) => (
              <div key={s.label} style={{ padding: '32px 24px', borderRight: i < 3 ? '1px solid var(--border)' : 'none', textAlign: 'center' }}>
                <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em', color: 'var(--teal)', marginBottom: 8 }}>{s.n}</div>
                <p className="caption" style={{ letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.label}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link href="/2026" className="btn btn-ghost" style={{ color: 'var(--teal)' }}>Explore ICCH-AI 2026 &rarr;</Link>
          </div>
        </div>
      </section>

      {/* ─── TIMELINE ─────────────────────────────────────── */}
      <section id="timeline" className="section" style={{ background: 'var(--background)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 16 }}>Key dates</p>
          <h2 className="headline" style={{ marginBottom: 40 }}>The road to ICCH-AI 2027</h2>
          <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--border)' }}>
            {timeline.map(t => (
              <div key={t.when} style={{ display: 'flex', gap: 24, flexWrap: 'wrap', padding: '18px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ minWidth: 190, fontSize: 14, fontWeight: 700, color: 'var(--teal)' }}>{t.when}</span>
                <span className="body" style={{ fontSize: 15 }}>{t.what}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PARTNERS ─────────────────────────────────────── */}
      <section id="partners" className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 20 }}>Organisers &amp; Institutional Partners</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 24 }}>
            <h2 className="headline" style={{ maxWidth: 520 }}>
              Convened with leading institutions
            </h2>
            <p className="body" style={{ maxWidth: 380 }}>
              ICCH-AI 2027 is organised and academically anchored by partners spanning India and the United States.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: 16 }}>
            {[
              {
                name: 'YogaXBiofeedback Pvt Ltd',
                dept: 'Dhyanly',
                role: 'Primary Organiser',
                desc: 'AI-powered software and hardware for mind-body and biofeedback sciences. Developer of wearable biosignal platforms and digital health tools for contemplative practice.',
                logo: '/images/dhyanlylogo-normalized.png',
                logoAlt: 'YogaXBiofeedback Pvt Ltd (Dhyanly)',
              },
              {
                name: 'University of Central Florida',
                dept: 'The India Center',
                role: 'Convening Institution',
                desc: "UCF's dedicated centre for India-focused research, education and cultural engagement. Convening academic home for ICCH-AI.",
                logo: '/images/ucf-normalized.png',
                logoAlt: 'University of Central Florida',
              },
              {
                name: 'Notre Dame of Maryland University',
                dept: 'School of Integrative Health (SOIH)',
                role: 'Institutional Partner',
                desc: 'Baltimore, MD. Graduate home of accredited yoga therapy and integrative health programs within a liberal-arts tradition.',
                logo: '/images/ndmulogo-normalized.png',
                logoAlt: 'Notre Dame of Maryland University',
              },
            ].map(inst => (
              <div key={inst.name} className="hover-cell" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, padding: 32, display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative', width: '100%', height: 96, marginBottom: 20 }}>
                  <Image src={inst.logo} alt={inst.logoAlt} fill style={{ objectFit: 'contain', objectPosition: 'center' }} unoptimized />
                </div>
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--teal)', marginBottom: 10 }}>{inst.role}</p>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--foreground)', marginBottom: 4, letterSpacing: '-0.01em' }}>{inst.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--muted-light)', marginBottom: 10 }}>{inst.dept}</p>
                <p className="caption" style={{ lineHeight: 1.55 }}>{inst.desc}</p>
              </div>
            ))}
          </div>
          <p className="caption" style={{ marginTop: 28, textAlign: 'center' }}>More partners will be announced.</p>
        </div>
      </section>

      {/* ─── GET UPDATES ──────────────────────────────────── */}
      <section id="updates" className="section-lg" style={{ background: '#16040A', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#C69232', marginBottom: 16, textAlign: 'center' }}>Stay in the loop</p>
          <h2 className="headline" style={{ color: '#FFFFFF', marginBottom: 16, textAlign: 'center' }}>Get ICCH-AI 2027 updates</h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: 'rgba(228,232,241,0.7)', marginBottom: 36, textAlign: 'center' }}>
            Be the first to hear when the Call for Proposals, registration and ISCHT membership open.
          </p>
          <UpdatesSignup />
        </div>
      </section>
    </>
  )
}
