import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { revalidatePath } from 'next/cache'
import { isVideo } from '@/lib/media'
import { getProjectById, saveProject } from '@/lib/store'

const TYPES: Record<string, { ext: string; kind: 'image' | 'video'; max: number }> = {
  'image/jpeg': { ext: '.jpg', kind: 'image', max: 12 * 1024 * 1024 },
  'image/png': { ext: '.png', kind: 'image', max: 12 * 1024 * 1024 },
  'image/webp': { ext: '.webp', kind: 'image', max: 12 * 1024 * 1024 },
  'video/mp4': { ext: '.mp4', kind: 'video', max: 80 * 1024 * 1024 },
  'video/webm': { ext: '.webm', kind: 'video', max: 80 * 1024 * 1024 },
  'video/quicktime': { ext: '.mov', kind: 'video', max: 80 * 1024 * 1024 },
}

const EXT_TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
}

function typeOf(file: File) {
  if (TYPES[file.type]) return TYPES[file.type]
  const ext = path.extname(file.name).toLowerCase()
  const mime = EXT_TYPES[ext]
  return mime ? TYPES[mime] : null
}

export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const project = await getProjectById(id)
  if (!project) return Response.json({ error: 'Not found.' }, { status: 404 })

  const form = await request.formData()
  const files = form.getAll('files').filter((item): item is File => item instanceof File)
  if (!files.length) return Response.json({ error: 'Choose at least one photograph or video.' }, { status: 400 })

  const dir = path.join(process.cwd(), 'public', 'uploads', id)
  await mkdir(dir, { recursive: true })

  const added = []
  for (const file of files) {
    const type = typeOf(file)
    if (!type) {
      return Response.json({ error: 'Use JPG, PNG, WebP, MP4, WebM, or MOV files.' }, { status: 400 })
    }
    if (file.size > type.max) {
      return Response.json(
        {
          error:
            type.kind === 'video'
              ? 'Each video must be 80 MB or smaller.'
              : 'Each photograph must be 12 MB or smaller.',
        },
        { status: 400 },
      )
    }
    const photoId = crypto.randomUUID()
    const filename = `${photoId}${type.ext}`
    const buffer = Buffer.from(await file.arrayBuffer())
    await writeFile(path.join(dir, filename), buffer)
    added.push({
      id: photoId,
      src: `/uploads/${id}/${filename}`,
      alt: file.name.replace(/\.[^.]+$/, '') || project.title,
      kind: type.kind,
    })
  }

  const photos = [...project.photos, ...added]
  const firstImage = photos.find((photo) => !isVideo(photo))
  const firstVideo = photos.find((photo) => isVideo(photo))
  const saved = await saveProject({
    ...project,
    photos,
    coverId: project.coverId ?? firstImage?.id ?? null,
    film: project.film ?? firstVideo?.src ?? null,
    updatedAt: new Date().toISOString(),
  })

  revalidatePath('/')
  revalidatePath('/work')
  revalidatePath('/watch')
  revalidatePath(`/work/${project.slug}`)
  return Response.json({ project: saved, added: added.length })
}
