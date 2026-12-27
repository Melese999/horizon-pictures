import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ContactForm } from '@/components/ContactForm'
import { dict } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import { getSettings } from '@/lib/store'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return { title: dict(locale).nav.contact }
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>
}) {
  const locale = await getRequestLocale()
  const copy = dict(locale)
  const settings = await getSettings()
  const requested = (await searchParams).service
  const defaultService = Array.isArray(requested) ? requested[0] : requested

  return (
    <>
      <section className="page-hero">
        <Breadcrumbs locale={locale} items={[{ label: copy.nav.contact }]} />
        <p className="kicker">{copy.contact.kicker}</p>
        <h1>{copy.contact.title}</h1>
        <p className="lede">{copy.contact.lede}</p>
      </section>
      <section className="section split" style={{ paddingTop: 12, alignItems: 'start' }}>
        <ContactForm locale={locale} defaultService={defaultService} />
        <aside>
          <h2>{copy.contact.studio}</h2>
          <p className="muted">{settings.address}</p>
          <p>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </p>
          <p>
            <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a>
          </p>
          <p className="muted" style={{ marginTop: 24 }}>
            {copy.contact.note}
          </p>
        </aside>
      </section>
    </>
  )
}
