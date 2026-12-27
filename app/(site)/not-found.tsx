import Link from 'next/link'
import { dict, localePath } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'

export default async function SiteNotFound() {
  const locale = await getRequestLocale()
  const copy = dict(locale)

  return (
    <section className="page-hero">
      <p className="kicker">{copy.missing.kicker}</p>
      <h1>{copy.missing.title}</h1>
      <div className="actions">
        <Link className="btn btn-gold" href={localePath(locale, '/')}>
          {copy.missing.home}
        </Link>
      </div>
    </section>
  )
}
