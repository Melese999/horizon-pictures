import { isVideo } from './media'
import type { Project } from './types'

export function coverOf(project: Project) {
  const images = project.photos.filter((photo) => !isVideo(photo))
  return images.find((photo) => photo.id === project.coverId) ?? images[0] ?? null
}
