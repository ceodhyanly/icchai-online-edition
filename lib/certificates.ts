// Lookup of issued ICCH-AI 2026 certificates (server components only).
//
// certificates.json is generated from the organisers' private registry and contains no readable names or numbers:
// for each certificate, scrypt(certificate number) gives 64 bytes — the first 32 are the entry's lookup id,
// the last 32 the AES-256-GCM key for its {name, type, role}. An entry can only be found and read by someone who
// already holds that exact certificate number, and scrypt makes guessing numbers impractical.
import { scryptSync, createDecipheriv } from 'crypto'
import data from './certificates.json'

export type Certificate = { code: string; name: string; type: string; role: string }

const table = data as Record<string, string>
const SALT = 'icchai-2026-cert'

export function normalizeCode(raw: string): string {
  let s = raw
  try { s = decodeURIComponent(raw) } catch { /* keep raw if malformed */ }
  return s.trim().toUpperCase().replace(/\s+/g, '').replace(/[–—]/g, '-')
}

export function lookupCertificate(raw: string): Certificate | null {
  const code = normalizeCode(raw)
  if (!/^ICCH-AI-2026-[A-Z]{2}-\d{3,4}-[A-Z0-9]{6}$/.test(code)) return null
  const dk = scryptSync(code, SALT, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 })
  const blob = table[dk.subarray(0, 32).toString('hex')]
  if (!blob) return null
  try {
    const buf = Buffer.from(blob, 'base64')
    const decipher = createDecipheriv('aes-256-gcm', dk.subarray(32), buf.subarray(0, 12))
    decipher.setAuthTag(buf.subarray(buf.length - 16))
    const plain = Buffer.concat([decipher.update(buf.subarray(12, buf.length - 16)), decipher.final()]).toString('utf8')
    const { n, t, r } = JSON.parse(plain) as { n: string; t: string; r: string }
    return { code, name: n, type: t, role: r }
  } catch {
    return null
  }
}
