import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { SERVICES } from '@/lib/content'
import { dict } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import { getSettings } from '@/lib/store'
import { t } from '@/lib/types'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return { title: dict(locale).nav.studio }
}

export default async function StudioPage() {
  const locale = await getRequestLocale()
  const copy = dict(locale)
  const settings = await getSettings()

  return (
    <>
      <section className="page-hero">
        <Breadcrumbs locale={locale} items={[{ label: copy.nav.studio }]} />
        <p className="kicker">{copy.studio.kicker}</p>
        <h1>{copy.studio.title}</h1>
      </section>
      <section className="section" style={{ paddingTop: 12 }}>
        <h2>{copy.studio.what}</h2>
        <p className="lede">{t(settings.about, locale)}</p>
        <h2 style={{ marginTop: 36 }}>{copy.studio.offerings}</h2>
        <ul className="range-list" style={{ marginTop: 18 }}>
          {SERVICES.map((service) => (
            <li key={service.title}>{copy.categories[service.title]}</li>
          ))}
        </ul>
        <h2 style={{ marginTop: 36 }}>{copy.studio.facts}</h2>
        <div className="fact-list">
          {settings.stats.map((stat) => (
            <div key={stat.value + t(stat.label, locale)}>
              <strong>{stat.value}</strong> · {t(stat.label, locale)}
            </div>
          ))}
        </div>
        <h2 style={{ marginTop: 36 }}>{copy.studio.contact}</h2>
        <p>{settings.address}</p>
        <p>
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
        </p>
        <p>
          <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a>
        </p>
      </section>
    </>
  )
}
