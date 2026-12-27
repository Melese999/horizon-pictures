import { cookies } from 'next/headers'
import { COOKIE } from '@/lib/auth'

export async function POST() {
  const store = await cookies()
  store.delete(COOKIE)
  return Response.json({ ok: true })
}
