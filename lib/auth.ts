import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'
import { COOKIE, checkPassword, createToken, validToken } from './session'

export { COOKIE, checkPassword, createToken, validToken }

export async function isAdmin() {
  const store = await cookies()
  return validToken(store.get(COOKIE)?.value)
}
