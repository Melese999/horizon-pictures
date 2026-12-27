import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { dict } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return { title: dict(locale).footer.terms }
}

export default async function TermsPage() {
  const locale = await getRequestLocale()
  const copy = dict(locale)

  return (
    <section className="page-hero">
      <Breadcrumbs locale={locale} items={[{ label: copy.footer.terms }]} />
      <p className="kicker">{copy.legal.termsKicker}</p>
      <h1>{copy.legal.termsTitle}</h1>
      <p className="lede">{copy.legal.termsBody}</p>
    </section>
  )
}
