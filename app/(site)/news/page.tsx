import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { dict, localePath } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import { getPublishedNews } from '@/lib/store'
import { t } from '@/lib/types'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return { title: dict(locale).nav.news }
}

export default async function NewsPage() {
  const locale = await getRequestLocale()
  const copy = dict(locale)
  const news = await getPublishedNews()

  return (
    <>
      <section className="page-hero">
        <Breadcrumbs locale={locale} items={[{ label: copy.nav.news }]} />
        <p className="kicker">{copy.news.kicker}</p>
        <h1>{copy.news.title}</h1>
        <p className="lede">{copy.news.lede}</p>
      </section>
      <section className="section" style={{ paddingTop: 12 }}>
        {news.length === 0 ? <p className="muted">{copy.news.empty}</p> : null}
        <div className="news-grid">
          {news.map((post) => (
            <Link className="card" href={localePath(locale, `/news/${post.slug}`)} key={post.id}>
              {post.cover ? <img src={post.cover} alt="" /> : null}
              <div className="card-body">
                <p className="kicker">
                  {t(post.category, locale)} · {post.date}
                </p>
                <h3>{t(post.title, locale)}</h3>
                <p className="muted">{t(post.excerpt, locale)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
