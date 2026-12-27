'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

const LINKS = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/projects', label: 'Projects' },
  { href: '/admin/news', label: 'News' },
  { href: '/admin/team', label: 'Team' },
  { href: '/admin/inquiries', label: 'Inquiries' },
  { href: '/admin/settings', label: 'Settings' },
]

export function AdminNav() {
  const pathname = usePathname()
  const router = useRouter()

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <aside className="admin-side">
      <Link href="/admin">
        <img src="/brand/logo.png" alt="Horizon Pictures" style={{ height: 36, width: 'auto', marginBottom: 18 }} />
      </Link>
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname === link.href || (link.href !== '/admin' && pathname.startsWith(link.href)) ? 'active' : undefined}
        >
          {link.label}
        </Link>
      ))}
      <Link href="/" style={{ marginTop: 'auto' }}>
        View site
      </Link>
      <button type="button" onClick={logout}>
        Sign out
      </button>
    </aside>
  )
}
