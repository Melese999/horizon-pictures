import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { dict } from '@/lib/i18n'
import { getRequestLocale, getRequestPathname } from '@/lib/locale'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const locale = await getRequestLocale()
  const pathname = await getRequestPathname()
  const copy = dict(locale)

  return (
    <>
      <a className="skip" href="#main">
        {copy.nav.skip}
      </a>
      <SiteHeader locale={locale} pathname={pathname} />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  )
}
