import { slugify } from './store'
import type { Localized, NewsPost, TeamMember } from './types'

function text(value: unknown, max = 200) {
  return String(value ?? '')
    .trim()
    .slice(0, max)
}

function localized(value: unknown, max = 2000): Localized {
  const record = (value ?? {}) as Localized
  return { en: text(record.en, max), am: text(record.am, max) }
}

export function newsFromBody(body: Record<string, unknown>, existing?: NewsPost): NewsPost {
  const title = localized(body.title, 160)
  return {
    id: existing?.id ?? crypto.randomUUID(),
    slug: existing?.slug || slugify(title.en) || crypto.randomUUID().slice(0, 8),
    title,
    excerpt: localized(body.excerpt, 280),
    body: localized(body.body, 4000),
    category: localized(body.category, 80),
    date: text(body.date, 20) || new Date().toISOString().slice(0, 10),
    cover: text(body.cover, 240),
    published: Boolean(body.published),
  }
}

export function teamFromBody(body: Record<string, unknown>, existing?: TeamMember): TeamMember {
  return {
    id: existing?.id ?? crypto.randomUUID(),
    name: text(body.name, 80),
    role: localized(body.role, 80),
    bio: localized(body.bio, 600),
    photo: text(body.photo, 240),
    published: Boolean(body.published),
  }
}
