import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProcessRail } from '@/components/ProcessRail'
import { ServiceGroupPanel } from '@/components/ServiceGroupPanel'
import { ServiceJumpNav } from '@/components/ServiceJumpNav'
import { SERVICES, serviceDetail, servicePoints } from '@/lib/content'
import { coverOf } from '@/lib/covers'
import { SERVICE_GROUPS, dict, localePath } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import { getPublishedProjects } from '@/lib/store'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return { title: dict(locale).nav.services }
}

export default async function ServicesPage() {
  const locale = await getRequestLocale()
  const copy = dict(locale)
  const projects = await getPublishedProjects()

  function imageFor(category: (typeof SERVICES)[number]['title'], fallback: string) {
    const project = projects.find((item) => item.category === category)
    return (project && coverOf(project)?.src) || fallback
  }

  const jumpItems = [
    ...SERVICE_GROUPS.map((group) => ({ id: group.id, label: copy.groups[group.id] })),
    { id: 'process', label: copy.services.processKicker },
  ]

  return (
    <>
      <section className="page-hero services-hero">
        <Breadcrumbs locale={locale} items={[{ label: copy.nav.services }]} />
        <p className="kicker">{copy.services.kicker}</p>
        <h1>{copy.services.title}</h1>
        <p className="lede">{copy.services.lede}</p>
        <div className="service-index">
          {SERVICE_GROUPS.map((group, index) => (
            <a className="service-index-tile" href={`#${group.id}`} key={group.id}>
              <img src={group.cover} alt="" />
              <span>
                <em>{String(index + 1).padStart(2, '0')}</em>
                {copy.groups[group.id]}
              </span>
            </a>
          ))}
        </div>
      </section>

      <ServiceJumpNav items={jumpItems} label={copy.services.jump} />

      {SERVICE_GROUPS.map((group, groupIndex) => {
        const services = SERVICES.filter((service) => group.categories.includes(service.title))
        return (
          <section className="service-band" id={group.id} key={group.id}>
            <div className="section-head">
              <div>
                <p className="kicker">
                  {String(groupIndex + 1).padStart(2, '0')} · {copy.groups[group.id]}
                </p>
                <h2>{copy.groups[`${group.id}Detail`]}</h2>
              </div>
              <p className="service-count">
                {String(services.length).padStart(2, '0')} {copy.services.offerings}
              </p>
            </div>
            <ServiceGroupPanel
              reverse={groupIndex % 2 === 1}
              includesLabel={copy.services.includes}
              bookLabel={copy.services.book}
              items={services.map((service, index) => ({
                id: service.title,
                index: String(index + 1).padStart(2, '0'),
                title: copy.categories[service.title],
                detail: serviceDetail(service, locale),
                points: servicePoints(service, locale),
                image: imageFor(service.title, service.cover),
                href: `${localePath(locale, '/contact')}?service=${encodeURIComponent(service.title)}`,
              }))}
            />
          </section>
        )
      })}

      <section className="service-band process-band" id="process">
        <div className="section-head">
          <div>
            <p className="kicker">{copy.services.processKicker}</p>
            <h2>{copy.services.processTitle}</h2>
          </div>
        </div>
        <ProcessRail steps={copy.process} />
      </section>

      <section className="service-cta">
        <p className="kicker">{copy.cta.quote}</p>
        <h2>{copy.services.ctaTitle}</h2>
        <p className="lede">{copy.services.ctaLede}</p>
        <div className="actions">
          <Link className="btn btn-gold" href={localePath(locale, '/contact')}>
            {copy.cta.quote}
          </Link>
          <Link className="btn btn-ghost" href={localePath(locale, '/work')}>
            {copy.cta.work}
          </Link>
        </div>
      </section>
    </>
  )
}
