import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { rateLimit } from '@/lib/rateLimit'

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254
}

function clean(v: unknown, max: number): string | null {
  if (typeof v !== 'string') return null
  const s = v.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max)
  return s || null
}

// "Get ICCH-AI 2027 updates" sign-up. Stores one row per email (re-submits update it). No email is sent.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
    }

    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }

    const ip = (req.headers.get('x-forwarded-for') ?? '127.0.0.1').split(',')[0].trim()
    const perIp = rateLimit(`updates-ip:${ip}`, 10, 60 * 60 * 1000)
    const perEmail = rateLimit(`updates-email:${email}`, 3, 10 * 60 * 1000)
    if (!perIp.allowed || !perEmail.allowed) {
      return NextResponse.json({ error: 'Too many attempts. Please try again later.' }, { status: 429 })
    }

    const data = {
      name: clean(body.name, 120),
      role: clean(body.role, 60),
      interest: clean(body.interest, 300),
    }

    // On a repeat sign-up, only overwrite fields the person actually filled in.
    const update = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== null))

    await prisma.updateSignup.upsert({
      where: { email },
      create: { email, ...data },
      update,
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('updates signup failed', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
