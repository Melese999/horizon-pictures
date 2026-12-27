import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { PrincipleCircles } from '@/components/PrincipleCircles'
import { dict, localePath } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import { getPublishedTeam, getSettings } from '@/lib/store'
import { t } from '@/lib/types'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return { title: dict(locale).nav.about }
}

export default async function AboutPage() {
  const locale = await getRequestLocale()
  const copy = dict(locale)
  const [settings, team] = await Promise.all([getSettings(), getPublishedTeam()])

  return (
    <>
      <section className="page-hero about-hero">
        <Breadcrumbs locale={locale} items={[{ label: copy.nav.about }]} />
        <p className="kicker">{copy.about.kicker}</p>
        <h1>{copy.about.title}</h1>
        <p className="lede">{t(settings.about, locale)}</p>
      </section>
      <section className="section split about-split">
        <img src="/media/set.jpg" alt="Production crew preparing a shot" />
        <div>
          <h2>{copy.about.approachTitle}</h2>
          <p className="muted">{copy.about.approach}</p>
          <Link className="btn btn-gold" href={localePath(locale, '/contact')}>
            {copy.cta.start}
          </Link>
        </div>
      </section>
      <section className="principles-band">
        <PrincipleCircles locale={locale} settings={settings} />
      </section>
      <section className="section about-team">
        <div className="section-head">
          <div>
            <p className="kicker">{copy.about.teamKicker}</p>
            <h2>{copy.about.teamTitle}</h2>
          </div>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <article className="card" key={member.id}>
              {member.photo ? <img src={member.photo} alt="" /> : null}
              <div className="card-body">
                <p className="kicker">{t(member.role, locale)}</p>
                <h3>{member.name}</h3>
                <p className="muted">{t(member.bio, locale)}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="actions" style={{ marginTop: 28 }}>
          <Link className="btn btn-ghost" href={localePath(locale, '/studio')}>
            {copy.about.facts}
          </Link>
        </div>
      </section>
    </>
  )
}
