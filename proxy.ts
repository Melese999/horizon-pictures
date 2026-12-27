import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { COOKIE, validToken } from '@/lib/session'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const signedIn = validToken(request.cookies.get(COOKIE)?.value)

  if (pathname.startsWith('/admin') && pathname !== '/admin/login' && !signedIn) {
    const login = new URL('/admin/login', request.url)
    login.searchParams.set('next', pathname)
    return NextResponse.redirect(login)
  }

  if (pathname === '/admin/login' && signedIn) {
    return NextResponse.redirect(new URL('/admin', request.url))
  }

  if (pathname.startsWith('/api/admin') && pathname !== '/api/admin/login' && !signedIn) {
    return NextResponse.json({ error: 'Sign in first.' }, { status: 401 })
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-pathname', pathname)

  if (pathname === '/am' || pathname.startsWith('/am/')) {
    const url = request.nextUrl.clone()
    url.pathname = pathname === '/am' ? '/' : pathname.slice(3)
    requestHeaders.set('x-locale', 'am')
    return NextResponse.rewrite(url, { request: { headers: requestHeaders } })
  }

  requestHeaders.set('x-locale', 'en')
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.svg|brand/|media/|uploads/).*)'],
}
