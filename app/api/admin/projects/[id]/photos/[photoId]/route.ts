import { unlink } from 'node:fs/promises'
import path from 'node:path'
import { revalidatePath } from 'next/cache'
import { firstFilm, isVideo } from '@/lib/media'
import { getProjectById, saveProject } from '@/lib/store'

export async function DELETE(
  _request: Request,
  ctx: { params: Promise<{ id: string; photoId: string }> },
) {
  const { id, photoId } = await ctx.params
  const project = await getProjectById(id)
  if (!project) return Response.json({ error: 'Not found.' }, { status: 404 })

  const photo = project.photos.find((item) => item.id === photoId)
  if (!photo) return Response.json({ error: 'Photograph not found.' }, { status: 404 })

  if (photo.src.startsWith('/uploads/')) {
    await unlink(path.join(process.cwd(), 'public', photo.src)).catch(() => undefined)
  }

  const photos = project.photos.filter((item) => item.id !== photoId)
  const images = photos.filter((item) => !isVideo(item))
  const nextFilm =
    project.film === photo.src ? firstFilm({ ...project, photos, film: null }) : project.film
  const saved = await saveProject({
    ...project,
    photos,
    coverId: project.coverId === photoId ? images[0]?.id ?? null : project.coverId,
    film: nextFilm,
    updatedAt: new Date().toISOString(),
  })

  revalidatePath('/')
  revalidatePath('/work')
  revalidatePath('/watch')
  revalidatePath(`/work/${project.slug}`)
  return Response.json({ project: saved })
}
