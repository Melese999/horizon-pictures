import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { dict } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return { title: dict(locale).footer.privacy }
}

export default async function PrivacyPage() {
  const locale = await getRequestLocale()
  const copy = dict(locale)

  return (
    <section className="page-hero">
      <Breadcrumbs locale={locale} items={[{ label: copy.footer.privacy }]} />
      <p className="kicker">{copy.legal.privacyKicker}</p>
      <h1>{copy.legal.privacyTitle}</h1>
      <p className="lede">{copy.legal.privacyBody}</p>
    </section>
  )
}
