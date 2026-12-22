import type { Metadata } from 'next'
import Link from 'next/link'
import { lookupCertificate, normalizeCode } from '@/lib/certificates'

export const metadata: Metadata = {
  title: 'Certificate Verification',
  robots: { index: false, follow: false },
}

export default async function VerifyResultPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  const cert = lookupCertificate(code)
  const shown = normalizeCode(code)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface)', paddingTop: 68 }}>
      <section style={{ padding: '96px 0' }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <p className="label" style={{ marginBottom: 16 }}>Certificate verification</p>

          {cert ? (
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderTop: '4px solid var(--gold)', padding: '36px 32px' }}>
              <p style={{ color: '#1F7A3E', fontWeight: 600, letterSpacing: '0.08em', fontSize: 13, marginBottom: 20 }}>
                ✓ VALID CERTIFICATE
              </p>
              <h1 className="headline" style={{ marginBottom: 8 }}>{cert.name}</h1>
              <p style={{ color: 'var(--teal)', fontWeight: 600, marginBottom: 24 }}>{cert.type}</p>
              <dl style={{ display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: '10px 24px', color: 'var(--muted)', fontSize: 15 }}>
                {cert.role !== 'Participant' && (<><dt>Role</dt><dd style={{ color: 'var(--foreground)' }}>{cert.role}</dd></>)}
                <dt>Event</dt>
                <dd style={{ color: 'var(--foreground)' }}>ICCH-AI 2026, International Conference on Contemplative HealthTech and AI, 22–23 October 2026</dd>
                <dt>Certificate No.</dt>
                <dd style={{ color: 'var(--foreground)', fontFamily: 'monospace' }}>{cert.code}</dd>
              </dl>
              <p style={{ marginTop: 24, fontSize: 13, color: 'var(--muted-light)' }}>
                Issued by the ICCH-AI 2026 organising committee. The name above must match the name printed on the certificate.
              </p>
            </div>
          ) : (
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderTop: '4px solid var(--teal)', padding: '36px 32px' }}>
              <p style={{ color: 'var(--teal)', fontWeight: 600, letterSpacing: '0.08em', fontSize: 13, marginBottom: 20 }}>
                ✕ NOT FOUND
              </p>
              <h1 className="headline" style={{ marginBottom: 16, fontSize: 30 }}>No certificate matches this number</h1>
              <p style={{ color: 'var(--muted)' }}>
                <span style={{ fontFamily: 'monospace', color: 'var(--foreground)' }}>{shown}</span> is not a certificate
                issued by ICCH-AI 2026. Check the number for typing mistakes, or contact the organisers at icchai.com.
              </p>
            </div>
          )}

          <p style={{ marginTop: 32 }}>
            <Link href="/verify" style={{ color: 'var(--teal)', fontWeight: 600 }}>← Verify another certificate</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
