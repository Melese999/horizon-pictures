import Link from 'next/link'
import { dict, localePath } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import { getSettings } from '@/lib/store'

export async function SiteFooter() {
  const locale = await getRequestLocale()
  const copy = dict(locale)
  const settings = await getSettings()
  const year = new Date().getFullYear()
  const socials = [
    ['Instagram', settings.instagram],
    ['YouTube', settings.youtube],
    ['Telegram', settings.telegram],
  ].filter(([, href]) => href.startsWith('https://'))

  const explore = [
    ['/', copy.nav.home],
    ['/about', copy.nav.about],
    ['/services', copy.nav.services],
    ['/work', copy.nav.work],
    ['/watch', copy.nav.watch],
    ['/news', copy.nav.news],
    ['/studio', copy.nav.studio],
    ['/contact', copy.nav.contact],
  ] as const

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <img src="/brand/logo.png" alt="Horizon Pictures" />
          <p>{copy.footer.tag}</p>
          <p>{copy.footer.blurb}</p>
        </div>
        <div>
          <p className="footer-label">{copy.footer.explore}</p>
          {explore.map(([href, label]) => (
            <p key={href}>
              <Link href={localePath(locale, href)}>{label}</Link>
            </p>
          ))}
        </div>
        <div>
          <p className="footer-label">{copy.footer.contact}</p>
          <p>{settings.address}</p>
          <p>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </p>
          <p>
            <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a>
          </p>
          {socials.map(([label, href]) => (
            <p key={label}>
              <a href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            </p>
          ))}
          <p className="footer-label" style={{ marginTop: 18 }}>
            {copy.footer.legal}
          </p>
          <p>
            <Link href={localePath(locale, '/privacy')}>{copy.footer.privacy}</Link>
          </p>
          <p>
            <Link href={localePath(locale, '/terms')}>{copy.footer.terms}</Link>
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {year} Horizon Pictures. {copy.footer.rights}
        </p>
        <p>{copy.footer.developed}</p>
      </div>
    </footer>
  )
}
