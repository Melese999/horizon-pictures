'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { NAV } from '@/lib/content'
import { dict, localePath, stripLocale, switchLocalePath } from '@/lib/i18n'
import type { Locale } from '@/lib/types'

export function SiteHeader({ locale, pathname: requestPath }: { locale: Locale; pathname: string }) {
  const pathname = usePathname() || requestPath
  const copy = dict(locale)
  const current = stripLocale(pathname)
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Primary">
        <Link href={localePath(locale, '/')} className="logo" aria-label="Horizon Pictures" onClick={() => setOpen(false)}>
          <img src="/brand/logo.png" alt="Horizon Pictures" />
        </Link>
        <div className={`nav-links${open ? ' open' : ''}`}>
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={localePath(locale, item.href)}
              className={current === item.href ? 'active' : undefined}
              onClick={() => setOpen(false)}
            >
              {copy.nav[item.key]}
            </Link>
          ))}
          <div className="lang-switch" role="group" aria-label="Language">
            <a href={switchLocalePath(pathname, 'en')} className={locale === 'en' ? 'active' : undefined} hrefLang="en">
              EN
            </a>
            <a href={switchLocalePath(pathname, 'am')} className={locale === 'am' ? 'active' : undefined} hrefLang="am">
              አማ
            </a>
          </div>
          <Link className="btn btn-gold" href={localePath(locale, '/contact')} onClick={() => setOpen(false)}>
            {copy.cta.start}
          </Link>
        </div>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {copy.nav.menu}
        </button>
      </nav>
    </header>
  )
}
