import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { dict } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import { getNewsBySlug } from '@/lib/store'
import { t } from '@/lib/types'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const locale = await getRequestLocale()
  const post = await getNewsBySlug(slug)
  return { title: post ? t(post.title, locale) : dict(locale).nav.news }
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params
  const locale = await getRequestLocale()
  const copy = dict(locale)
  const post = await getNewsBySlug(slug)
  if (!post) notFound()

  return (
    <>
      <section className="page-hero">
        <Breadcrumbs
          locale={locale}
          items={[{ href: '/news', label: copy.nav.news }, { label: t(post.title, locale) }]}
        />
        <p className="kicker">
          {t(post.category, locale)} · {post.date}
        </p>
        <h1>{t(post.title, locale)}</h1>
        <p className="lede">{t(post.excerpt, locale)}</p>
      </section>
      <section className="section" style={{ paddingTop: 12 }}>
        {post.cover ? (
          <img src={post.cover} alt="" style={{ width: '100%', maxHeight: 520, objectFit: 'cover', marginBottom: 28 }} />
        ) : null}
        <p className="muted" style={{ maxWidth: '68ch', whiteSpace: 'pre-wrap' }}>
          {t(post.body, locale)}
        </p>
      </section>
    </>
  )
}
