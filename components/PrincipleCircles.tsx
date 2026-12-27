import { dict } from '@/lib/i18n'
import type { Locale, Settings } from '@/lib/types'
import { t } from '@/lib/types'

export function PrincipleCircles({
  locale,
  settings,
  compact = false,
}: {
  locale: Locale
  settings: Settings
  compact?: boolean
}) {
  const copy = dict(locale)

  return (
    <div className={`principle-circles${compact ? ' compact' : ''}`}>
      <article className="principle-circle">
        <span className="principle-index">01</span>
        <p className="kicker">{copy.about.vision}</p>
        <p>{t(settings.vision, locale)}</p>
      </article>
      <article className="principle-circle">
        <span className="principle-index">02</span>
        <p className="kicker">{copy.about.mission}</p>
        <p>{t(settings.mission, locale)}</p>
      </article>
      <article className="principle-circle">
        <span className="principle-index">03</span>
        <p className="kicker">{copy.about.values}</p>
        <p>{t(settings.values, locale)}</p>
      </article>
    </div>
  )
}
