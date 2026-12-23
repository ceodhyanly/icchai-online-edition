import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

const ADMIN_KEY = process.env.ADMIN_KEY ?? '19977991'

function cell(v: string | null | undefined): string {
  let s = (v ?? '').replace(/"/g, '""')
  if (/^[=+\-@]/.test(s)) s = "'" + s // stop spreadsheet formula injection
  return `"${s}"`
}

// CSV export of "Get ICCH-AI 2027 updates" sign-ups (admin only).
export async function GET(req: NextRequest) {
  if (req.nextUrl.searchParams.get('key') !== ADMIN_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const rows = await prisma.updateSignup.findMany({ orderBy: { createdAt: 'asc' } })
  const lines = ['date,email,name,role,interest', ...rows.map(r =>
    [cell(r.createdAt.toISOString()), cell(r.email), cell(r.name), cell(r.role), cell(r.interest)].join(','))]
  return new NextResponse('\uFEFF' + lines.join('\r\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="icchai-2027-update-signups.csv"',
      'Cache-Control': 'no-store',
    },
  })
}
