import type { Photo, Project } from './types'

const VIDEO_EXT = /\.(mp4|webm|mov|m4v)(\?|$)/i

export function isVideoSrc(src: string) {
  return VIDEO_EXT.test(src)
}

export function isVideo(item: Pick<Photo, 'src' | 'kind'> | string) {
  if (typeof item === 'string') return isVideoSrc(item)
  return item.kind === 'video' || isVideoSrc(item.src)
}

export function normalizePhoto(photo: Photo): Photo {
  return {
    ...photo,
    kind: isVideo(photo) ? 'video' : 'image',
  }
}

export function mediaOf(project: Project): Photo[] {
  const items = project.photos.map(normalizePhoto)
  if (project.film && !items.some((item) => item.src === project.film)) {
    items.unshift({
      id: `film-${project.id}`,
      src: project.film,
      alt: `${project.title} film`,
      kind: 'video',
    })
  }
  return items
}

export function filmsOf(project: Project) {
  return mediaOf(project).filter(isVideo).map((item) => item.src)
}

export function firstFilm(project: Project) {
  return filmsOf(project)[0] ?? null
}

export function imageMedia(project: Project) {
  return project.photos.filter((photo) => !isVideo(photo)).map(normalizePhoto)
}
