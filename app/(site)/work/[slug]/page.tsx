import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Gallery } from '@/components/Gallery'
import { coverOf } from '@/lib/covers'
import { mediaOf } from '@/lib/media'
import { dict, localePath } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import { getProjectBySlug, getPublishedProjects } from '@/lib/store'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  return { title: project?.title ?? 'Project' }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const locale = await getRequestLocale()
  const copy = dict(locale)
  const [project, projects] = await Promise.all([getProjectBySlug(slug), getPublishedProjects()])
  if (!project) notFound()
  const cover = coverOf(project)
  const media = mediaOf(project)
  const index = projects.findIndex((item) => item.id === project.id)
  const next = projects[(index + 1) % projects.length]

  return (
    <>
      <section className="page-hero">
        <Breadcrumbs
          locale={locale}
          items={[{ href: '/work', label: copy.nav.work }, { label: project.title }]}
        />
        <p className="kicker">
          {project.client} · {project.year} · {copy.categories[project.category]}
        </p>
        <h1>{project.title}</h1>
        <p className="lede">{project.summary}</p>
      </section>
      <section className="section" style={{ paddingTop: 12 }}>
        <p className="muted" style={{ maxWidth: '62ch', marginBottom: 32 }}>
          {project.description}
        </p>
        <Gallery items={media} poster={cover?.src} locale={locale} />
        <div className="actions" style={{ marginTop: 32 }}>
          <Link className="btn btn-gold" href={localePath(locale, '/contact')}>
            {copy.cta.likeThis}
          </Link>
          <Link className="btn btn-ghost" href={localePath(locale, '/work')}>
            {copy.cta.backWork}
          </Link>
          {next && next.id !== project.id ? (
            <Link className="btn btn-ghost" href={localePath(locale, `/work/${next.slug}`)}>
              {copy.cta.next}: {next.title}
            </Link>
          ) : null}
        </div>
      </section>
    </>
  )
}
