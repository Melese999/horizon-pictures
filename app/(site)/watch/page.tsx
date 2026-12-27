import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProjectCards } from '@/components/ProjectCards'
import { dict } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import { firstFilm } from '@/lib/media'
import { getPublishedProjects } from '@/lib/store'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return { title: dict(locale).nav.watch }
}

export default async function WatchPage() {
  const locale = await getRequestLocale()
  const copy = dict(locale)
  const films = (await getPublishedProjects()).filter((project) => firstFilm(project))

  return (
    <>
      <section className="page-hero">
        <Breadcrumbs locale={locale} items={[{ label: copy.nav.watch }]} />
        <p className="kicker">{copy.watch.kicker}</p>
        <h1>{copy.watch.title}</h1>
        <p className="lede">{copy.watch.lede}</p>
      </section>
      <section className="section" style={{ paddingTop: 12 }}>
        {films.length === 0 ? <p className="muted">{copy.watch.empty}</p> : <ProjectCards projects={films} locale={locale} variant="watch" />}
      </section>
    </>
  )
}
