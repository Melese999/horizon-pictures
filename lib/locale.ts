import { headers } from 'next/headers'
import type { Locale } from './types'

export async function getRequestLocale(): Promise<Locale> {
  const headerStore = await headers()
  return headerStore.get('x-locale') === 'am' ? 'am' : 'en'
}

export async function getRequestPathname(): Promise<string> {
  const headerStore = await headers()
  return headerStore.get('x-pathname') || '/'
}
