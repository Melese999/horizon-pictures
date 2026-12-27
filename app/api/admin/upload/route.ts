import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
}

export async function POST(request: Request) {
  const form = await request.formData()
  const file = form.get('file')
  if (!(file instanceof File)) return Response.json({ error: 'Choose a photograph.' }, { status: 400 })
  const ext = TYPES[file.type]
  if (!ext) return Response.json({ error: 'Use JPG, PNG, or WebP photographs.' }, { status: 400 })
  if (file.size > 12 * 1024 * 1024) {
    return Response.json({ error: 'Each photograph must be 12 MB or smaller.' }, { status: 400 })
  }

  const folder = String(form.get('folder') || 'studio').replace(/[^a-z0-9-]/gi, '') || 'studio'
  const dir = path.join(process.cwd(), 'public', 'uploads', folder)
  await mkdir(dir, { recursive: true })
  const filename = `${crypto.randomUUID()}${ext}`
  await writeFile(path.join(dir, filename), Buffer.from(await file.arrayBuffer()))
  return Response.json({ src: `/uploads/${folder}/${filename}` })
}
