import Link from 'next/link'
import { dict, localePath } from '@/lib/i18n'
import type { Locale } from '@/lib/types'

export function Breadcrumbs({
  locale,
  items,
}: {
  locale: Locale
  items: { href?: string; label: string }[]
}) {
  const copy = dict(locale)

  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href={localePath(locale, '/')}>{copy.nav.home}</Link>
      {items.map((item) => (
        <span key={item.label}>
          <span aria-hidden="true">/</span>
          {item.href ? <Link href={localePath(locale, item.href)}>{item.label}</Link> : <span>{item.label}</span>}
        </span>
      ))}
    </nav>
  )
}
