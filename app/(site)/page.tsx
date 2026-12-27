import type { Metadata } from 'next'
import Link from 'next/link'
import { HeroStage, type HeroSlide } from '@/components/HeroStage'
import { PrincipleCircles } from '@/components/PrincipleCircles'
import { ProjectCards } from '@/components/ProjectCards'
import { SERVICE_GROUPS, dict, localePath } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import { coverOf } from '@/lib/covers'
import { firstFilm } from '@/lib/media'
import { getPublishedNews, getPublishedProjects, getSettings } from '@/lib/store'
import { t, type Project } from '@/lib/types'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  const copy = dict(locale)
  return {
    title: {
      absolute:
        locale === 'am'
          ? 'ሆራይዘን ፒክቸርስ | ቴሌቪዥን፣ ዝግጅቶች እና ፎቶግራፍ'
          : 'Horizon Pictures | Television, events, and photography',
    },
    description: copy.home.lede,
  }
}

export default async function HomePage() {
  const locale = await getRequestLocale()
  const copy = dict(locale)
  const [projects, news, settings] = await Promise.all([
    getPublishedProjects(),
    getPublishedNews(),
    getSettings(),
  ])
  const featured = projects.filter((project) => project.featured).slice(0, 6)
  const films = projects.filter((project) => firstFilm(project)).slice(0, 3)
  const slides = heroSlides(projects)
  const ticker = [
    copy.groups.television,
    copy.groups.events,
    copy.groups.photography,
    copy.groups.films,
  ]

  return (
    <>
      <section className="hero">
        <HeroStage slides={slides} />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="kicker">{copy.home.kicker}</p>
          <h1>
            {copy.home.title}
            <br />
            {copy.home.titleEm}
          </h1>
          <p className="lede">{copy.home.lede}</p>
          <div className="actions">
            <Link className="btn btn-gold" href={localePath(locale, '/work')}>
              {copy.cta.work}
            </Link>
            <Link className="btn btn-ghost" href={localePath(locale, '/contact')}>
              {copy.cta.start}
            </Link>
          </div>
        </div>
        <div className="hero-offerings">
          {SERVICE_GROUPS.map((group, index) => {
            const project = projects.find((item) => group.categories.includes(item.category))
            const cover = project ? coverOf(project) : null
            return (
              <Link className="hero-offer" href={localePath(locale, '/services')} key={group.id}>
                {cover ? <img src={cover.src} alt="" /> : null}
                <span>
                  <em>{String(index + 1).padStart(2, '0')}</em>
                  {copy.groups[group.id]}
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">{copy.home.offeringsKicker}</p>
            <h2>{copy.home.offeringsTitle}</h2>
          </div>
          <Link className="btn btn-ghost" href={localePath(locale, '/services')}>
            {copy.cta.allServices}
          </Link>
        </div>
        <div className="group-grid">
          {SERVICE_GROUPS.map((group, index) => (
            <Link className="card" href={localePath(locale, '/services')} key={group.id}>
              <div className="card-body">
                <p className="kicker">{String(index + 1).padStart(2, '0')}</p>
                <h3>{copy.groups[group.id]}</h3>
                <p className="muted">{copy.groups[`${group.id}Detail`]}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="principles-band principles-band-home">
        <PrincipleCircles locale={locale} settings={settings} compact />
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">{copy.home.workKicker}</p>
            <h2>{copy.home.workTitle}</h2>
          </div>
          <Link className="btn btn-ghost" href={localePath(locale, '/work')}>
            {copy.cta.allWork}
          </Link>
        </div>
        <ProjectCards projects={featured} locale={locale} />
      </section>

      <section className="section">
        <p className="kicker">{copy.home.proofKicker}</p>
        <div className="proof-row">
          {settings.stats.map((stat) => (
            <div className="stat" key={stat.value + t(stat.label, locale)}>
              <strong>{stat.value}</strong>
              <span className="muted">{t(stat.label, locale)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">{copy.home.newsKicker}</p>
            <h2>{copy.home.newsTitle}</h2>
          </div>
          <Link className="btn btn-ghost" href={localePath(locale, '/news')}>
            {copy.cta.news}
          </Link>
        </div>
        <div className="news-grid">
          {news.slice(0, 3).map((post) => (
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

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">{copy.home.watchKicker}</p>
            <h2>{copy.home.watchTitle}</h2>
          </div>
          <Link className="btn btn-ghost" href={localePath(locale, '/watch')}>
            {copy.cta.watch}
          </Link>
        </div>
        <ProjectCards projects={films} locale={locale} variant="watch" />
      </section>

      <section className="section split">
        <img src="/media/set.jpg" alt="Camera and lighting on a Horizon Pictures set" />
        <div>
          <p className="kicker">{copy.home.studioKicker}</p>
          <h2>{copy.home.studioTitle}</h2>
          <p className="lede">{copy.home.studioLede}</p>
          <div className="actions">
            <Link className="btn btn-gold" href={localePath(locale, '/contact')}>
              {copy.cta.start}
            </Link>
            <Link className="btn btn-ghost" href={localePath(locale, '/about')}>
              {copy.cta.about}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function heroSlides(projects: Project[]): HeroSlide[] {
  const slides: HeroSlide[] = []
  const seen = new Set<string>()

  function add(slide: HeroSlide) {
    if (seen.has(slide.src) || slides.length >= 6) return
    seen.add(slide.src)
    slides.push(slide)
  }

  for (const project of projects.filter((item) => item.featured)) {
    const cover = coverOf(project)
    if (cover) add({ kind: 'image', src: cover.src })
  }
  for (const project of projects) {
    const film = firstFilm(project)
    if (film) add({ kind: 'video', src: film, poster: coverOf(project)?.src })
  }

  return slides
}
