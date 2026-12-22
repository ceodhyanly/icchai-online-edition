import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { normalizeCode } from '@/lib/certificates'

export const metadata: Metadata = {
  title: 'Verify a Certificate',
  description: 'Check that an ICCH-AI 2026 certificate is genuine.',
  robots: { index: false, follow: false },
}

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams
  if (code && code.trim()) redirect(`/verify/${encodeURIComponent(normalizeCode(code))}`)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface)', paddingTop: 68 }}>
      <section style={{ padding: '96px 0' }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <p className="label" style={{ marginBottom: 16 }}>Certificate verification</p>
          <h1 className="headline" style={{ marginBottom: 16 }}>Verify an ICCH-AI 2026 certificate</h1>
          <p style={{ color: 'var(--muted)', marginBottom: 32 }}>
            Enter the certificate number printed on the certificate, below the QR code
            (for example ICCH-AI-2026-CP-1024-XXXXXX), or scan the QR code with your phone.
          </p>
          <form action="/verify" method="get" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <input
              name="code"
              required
              autoComplete="off"
              placeholder="ICCH-AI-2026-…"
              aria-label="Certificate number"
              style={{
                flex: '1 1 320px', padding: '14px 16px', fontSize: 16, fontFamily: 'inherit',
                border: '1px solid var(--border-mid)', borderRadius: 4, background: '#fff', color: 'var(--foreground)',
                textTransform: 'uppercase', letterSpacing: '0.04em',
              }}
            />
            <button type="submit" className="btn btn-teal">Verify</button>
          </form>
        </div>
      </section>
    </div>
  )
}
