import { isVideo, normalizePhoto } from './media'
import { CATEGORIES, type Category, type Photo, type Project } from './types'
import { slugify } from './store'

function text(value: unknown, max = 200) {
  return String(value ?? '')
    .trim()
    .slice(0, max)
}

export function parseProjectInput(body: Record<string, unknown>, existing?: Project): Omit<Project, 'id' | 'updatedAt'> {
  const title = text(body.title, 80)
  const client = text(body.client, 80)
  const category = CATEGORIES.includes(body.category as Category) ? (body.category as Category) : 'Short Films'
  const photos = parsePhotos(body.photos, existing?.photos ?? [])
  const film = text(body.film, 200) || photos.find((photo) => isVideo(photo))?.src || null
  if (film && existing?.id && !photos.some((photo) => photo.src === film)) {
    photos.unshift({
      id: `film-${existing.id}`,
      src: film,
      alt: `${title} film`,
      kind: 'video',
    })
  }
  const images = photos.filter((photo) => !isVideo(photo))
  const coverId =
    typeof body.coverId === 'string' && images.some((photo) => photo.id === body.coverId)
      ? body.coverId
      : images[0]?.id ?? null

  return {
    slug: existing?.slug || slugify(title) || `project-${Date.now()}`,
    title,
    client,
    category,
    year: text(body.year, 8) || String(new Date().getFullYear()),
    summary: text(body.summary, 220),
    description: text(body.description, 2000),
    photos,
    coverId,
    film,
    featured: Boolean(body.featured),
    published: Boolean(body.published),
  }
}

function parsePhotos(value: unknown, fallback: Photo[]): Photo[] {
  if (!Array.isArray(value)) return fallback.map(normalizePhoto)
  return value.flatMap((item) => {
    if (!item || typeof item !== 'object') return []
    const record = item as Photo
    const id = String(record.id ?? '').trim()
    const src = String(record.src ?? '').trim()
    if (!id || !src) return []
    return [
      normalizePhoto({
        id,
        src,
        alt: String(record.alt ?? '').trim() || 'Project media',
        kind: record.kind,
      }),
    ]
  })
}
