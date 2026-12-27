import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { WorkGrid } from '@/components/WorkGrid'
import { dict } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import { getPublishedProjects } from '@/lib/store'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return { title: dict(locale).nav.work }
}

export default async function WorkPage() {
  const locale = await getRequestLocale()
  const copy = dict(locale)
  const projects = await getPublishedProjects()

  return (
    <>
      <section className="page-hero">
        <Breadcrumbs locale={locale} items={[{ label: copy.nav.work }]} />
        <p className="kicker">{copy.work.kicker}</p>
        <h1>{copy.work.title}</h1>
        <p className="lede">{copy.work.lede}</p>
      </section>
      <section className="section" style={{ paddingTop: 12 }}>
        <WorkGrid projects={projects} locale={locale} />
      </section>
    </>
  )
}
