'use client'

import { useState } from 'react'

const roles = ['Student', 'Academic / Researcher', 'Practitioner / Teacher', 'Clinician', 'Industry / Start-up', 'Other']
const interests = ['Attend', 'Present (Call for Proposals)', 'Innovation Showcase / Start-up Pitch', 'Sponsor', 'ISCHT membership']

const input: React.CSSProperties = {
  width: '100%', padding: '13px 14px', fontSize: 15, borderRadius: 6,
  border: '1px solid rgba(255,255,255,0.18)', background: 'rgba(255,255,255,0.06)', color: '#FFFFFF',
}
const label: React.CSSProperties = { display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(228,232,241,0.65)', marginBottom: 6 }

export default function UpdatesSignup() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  function toggle(i: string) {
    setPicked(p => (p.includes(i) ? p.filter(x => x !== i) : [...p, i]))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setState('sending'); setMsg('')
    try {
      const res = await fetch('/api/updates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, role, interest: picked.join(', ') }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) { setState('error'); setMsg(data.error || 'Something went wrong. Please try again.'); return }
      setState('done')
    } catch {
      setState('error'); setMsg('Network error. Please try again.')
    }
  }

  if (state === 'done') {
    return (
      <div style={{ textAlign: 'center', padding: '32px 24px', borderRadius: 8, border: '1px solid rgba(198,146,50,0.45)', background: 'rgba(198,146,50,0.08)' }}>
        <p style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF', marginBottom: 8 }}>You&rsquo;re on the list.</p>
        <p style={{ fontSize: 14, color: 'rgba(228,232,241,0.7)' }}>We&rsquo;ll email you when the Call for Proposals, registration and membership open.</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: 14 }}>
        <div>
          <label style={label} htmlFor="u-email">Email *</label>
          <input id="u-email" type="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} style={input} placeholder="you@example.com" />
        </div>
        <div>
          <label style={label} htmlFor="u-name">Name</label>
          <input id="u-name" type="text" maxLength={120} value={name} onChange={e => setName(e.target.value)} style={input} placeholder="Your name" />
        </div>
      </div>
      <div>
        <label style={label} htmlFor="u-role">I am a…</label>
        <select id="u-role" value={role} onChange={e => setRole(e.target.value)} style={{ ...input, appearance: 'auto' }}>
          <option value="" style={{ color: '#000' }}>Select (optional)</option>
          {roles.map(r => <option key={r} value={r} style={{ color: '#000' }}>{r}</option>)}
        </select>
      </div>
      <div>
        <span style={label}>I&rsquo;m interested in (optional)</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {interests.map(i => {
            const on = picked.includes(i)
            return (
              <button type="button" key={i} onClick={() => toggle(i)} aria-pressed={on} style={{
                padding: '8px 14px', fontSize: 13, borderRadius: 20, cursor: 'pointer',
                border: on ? '1px solid #C69232' : '1px solid rgba(255,255,255,0.2)',
                background: on ? 'rgba(198,146,50,0.2)' : 'transparent',
                color: on ? '#FFFFFF' : 'rgba(228,232,241,0.75)',
              }}>{i}</button>
            )
          })}
        </div>
      </div>
      {state === 'error' && <p role="alert" style={{ fontSize: 14, color: '#FF8A8A' }}>{msg}</p>}
      <button type="submit" className="btn btn-teal" disabled={state === 'sending'} style={{ alignSelf: 'center', padding: '14px 40px', border: 'none', cursor: 'pointer', opacity: state === 'sending' ? 0.7 : 1 }}>
        {state === 'sending' ? 'Signing up…' : 'Get updates'}
      </button>
      <p style={{ fontSize: 12, color: 'rgba(228,232,241,0.45)', textAlign: 'center' }}>
        We only use your email for ICCH-AI and ISCHT announcements. See our <a href="/privacy" style={{ color: 'rgba(228,232,241,0.7)' }}>privacy policy</a>.
      </p>
    </form>
  )
}
