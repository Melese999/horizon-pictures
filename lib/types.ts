export const CATEGORIES = [
  'Event Photography',
  'Sitcoms',
  'Podcast Production',
  'Birthday Photography',
  'Graduation Photography',
  'Shimigilna Coverage',
  'Social Media Videos',
  'Live Streaming',
  'Documentary Films',
  'Music Videos',
  'TV Commercials',
  'Product Photography',
  'Short Films',
  'Concert Coverage',
  'Behind the Scenes',
] as const

export type Category = (typeof CATEGORIES)[number]

export const LEGACY_CATEGORIES: Record<string, Category> = {
  Film: 'Short Films',
  Photography: 'Product Photography',
  Commercial: 'TV Commercials',
  Event: 'Event Photography',
  Wedding: 'Shimigilna Coverage',
}

export type Locale = 'en' | 'am'

export type Localized = {
  en: string
  am: string
}

export type MediaKind = 'image' | 'video'

export type Photo = {
  id: string
  src: string
  alt: string
  kind?: MediaKind
}

export type Project = {
  id: string
  slug: string
  title: string
  client: string
  category: Category
  year: string
  summary: string
  description: string
  photos: Photo[]
  coverId: string | null
  film: string | null
  featured: boolean
  published: boolean
  updatedAt: string
}

export type Inquiry = {
  id: string
  name: string
  organization: string
  email: string
  phone: string
  service: string
  date: string
  message: string
  status: 'new' | 'read' | 'replied'
  createdAt: string
}

export type Stat = {
  value: string
  label: Localized
}

export type Settings = {
  email: string
  phone: string
  address: string
  instagram: string
  youtube: string
  telegram: string
  about: Localized
  vision: Localized
  mission: Localized
  values: Localized
  stats: Stat[]
}

export type TeamMember = {
  id: string
  name: string
  role: Localized
  bio: Localized
  photo: string
  published: boolean
}

export type NewsPost = {
  id: string
  slug: string
  title: Localized
  excerpt: Localized
  body: Localized
  category: Localized
  date: string
  cover: string
  published: boolean
}

export type Store = {
  projects: Project[]
  inquiries: Inquiry[]
  settings: Settings
  news: NewsPost[]
  team: TeamMember[]
}

export function t(value: Localized | string | undefined, locale: Locale) {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[locale] || value.en
}
