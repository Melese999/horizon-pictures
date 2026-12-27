import { cookies } from 'next/headers'
import { COOKIE, checkPassword, createToken } from '@/lib/auth'

export async function POST(request: Request) {
  const body = await request.json()
  if (!process.env.ADMIN_PASSWORD) {
    return Response.json({ error: 'Set ADMIN_PASSWORD in .env.local.' }, { status: 500 })
  }
  if (!checkPassword(String(body.password ?? ''))) {
    return Response.json({ error: 'Wrong password.' }, { status: 401 })
  }

  const store = await cookies()
  store.set(COOKIE, createToken(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 12,
  })

  return Response.json({ ok: true })
}
