import { revalidatePath } from 'next/cache'
import { rm, unlink } from 'node:fs/promises'
import path from 'node:path'
import { parseProjectInput } from '@/lib/projectInput'
import { deleteProject, getProjectById, saveProject } from '@/lib/store'

type Ctx = { params: Promise<{ id: string }> }

export async function GET(_request: Request, ctx: Ctx) {
  const { id } = await ctx.params
  const project = await getProjectById(id)
  if (!project) return Response.json({ error: 'Not found.' }, { status: 404 })
  return Response.json({ project })
}

export async function PUT(request: Request, ctx: Ctx) {
  const { id } = await ctx.params
  const existing = await getProjectById(id)
  if (!existing) return Response.json({ error: 'Not found.' }, { status: 404 })

  const body = (await request.json()) as Record<string, unknown>
  const input = parseProjectInput(body, existing)
  if (!input.title || !input.client || !input.summary) {
    return Response.json({ error: 'Add a title, client, and summary.' }, { status: 400 })
  }

  const project = await saveProject({
    ...existing,
    ...input,
    slug: existing.slug,
    updatedAt: new Date().toISOString(),
  })

  revalidatePath('/')
  revalidatePath('/work')
  revalidatePath(`/work/${project.slug}`)
  return Response.json({ project })
}

export async function DELETE(_request: Request, ctx: Ctx) {
  const { id } = await ctx.params
  const existing = await getProjectById(id)
  if (!existing) return Response.json({ error: 'Not found.' }, { status: 404 })

  for (const photo of existing.photos) {
    if (photo.src.startsWith('/uploads/')) {
      await unlink(path.join(process.cwd(), 'public', photo.src)).catch(() => undefined)
    }
  }

  await deleteProject(id)
  await rm(path.join(process.cwd(), 'public', 'uploads', id), { recursive: true, force: true })
  revalidatePath('/')
  revalidatePath('/work')
  revalidatePath('/watch')
  revalidatePath(`/work/${existing.slug}`)
  return Response.json({ ok: true })
}
