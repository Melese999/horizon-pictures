import type { Metadata } from 'next'
import { Inter, Manrope, Noto_Sans_Ethiopic } from 'next/font/google'
import { dict } from '@/lib/i18n'
import { getRequestLocale } from '@/lib/locale'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['500', '700', '800'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const ethiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  variable: '--font-ethiopic',
  weight: ['400', '600', '700'],
})

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  const copy = dict(locale)
  return {
    title: {
      default:
        locale === 'am'
          ? 'ሆራይዘን ፒክቸርስ | ቴሌቪዥን፣ ዝግጅቶች እና ፎቶግራፍ'
          : 'Horizon Pictures | Television, events, and photography',
      template: locale === 'am' ? '%s | ሆራይዘን ፒክቸርስ' : '%s | Horizon Pictures',
    },
    description: copy.home.lede,
    icons: { icon: '/favicon.svg' },
  }
}

export const dynamic = 'force-dynamic'

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const locale = await getRequestLocale()

  return (
    <html lang={locale} className={`${manrope.variable} ${inter.variable} ${ethiopic.variable}`}>
      <body className={locale === 'am' ? 'locale-am' : undefined}>{children}</body>
    </html>
  )
}
