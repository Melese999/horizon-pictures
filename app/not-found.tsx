import Link from 'next/link'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { dict, localePath } from '@/lib/i18n'
import { getRequestLocale, getRequestPathname } from '@/lib/locale'

export default async function NotFound() {
  const locale = await getRequestLocale()
  const pathname = await getRequestPathname()
  const copy = dict(locale)

  return (
    <>
      <SiteHeader locale={locale} pathname={pathname} />
      <section className="page-hero">
        <p className="kicker">{copy.missing.kicker}</p>
        <h1>{copy.missing.title}</h1>
        <div className="actions">
          <Link className="btn btn-gold" href={localePath(locale, '/')}>
            {copy.missing.home}
          </Link>
        </div>
      </section>
      <SiteFooter />
    </>
  )
}
