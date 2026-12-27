import { createHmac, timingSafeEqual } from 'node:crypto'

export const COOKIE = 'hp_admin'

function secret() {
  return process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || 'horizon-dev-secret'
}

function password() {
  return process.env.ADMIN_PASSWORD || ''
}

function sign(value: string) {
  return createHmac('sha256', secret()).update(value).digest('hex')
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  if (left.length !== right.length) return false
  return timingSafeEqual(left, right)
}

export function checkPassword(input: string) {
  const expected = password()
  if (!expected) return false
  return safeEqual(sign(input), sign(expected))
}

export function createToken() {
  const exp = String(Date.now() + 1000 * 60 * 60 * 12)
  return `${exp}.${sign(exp)}`
}

export function validToken(token: string | undefined) {
  if (!token) return false
  const [exp, sig] = token.split('.')
  if (!exp || !sig) return false
  if (Number(exp) < Date.now()) return false
  return safeEqual(sig, sign(exp))
}
