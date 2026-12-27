import { revalidatePath } from 'next/cache'
import { parseProjectInput } from '@/lib/projectInput'
import { getAllProjects, saveProject } from '@/lib/store'

export async function GET() {
  return Response.json({ projects: await getAllProjects() })
}

export async function POST(request: Request) {
  const body = (await request.json()) as Record<string, unknown>
  const input = parseProjectInput(body)
  if (!input.title || !input.client || !input.summary) {
    return Response.json({ error: 'Add a title, client, and summary.' }, { status: 400 })
  }

  const projects = await getAllProjects()
  let slug = input.slug
  let n = 2
  while (projects.some((project) => project.slug === slug)) {
    slug = `${input.slug}-${n}`
    n += 1
  }

  const project = await saveProject({
    ...input,
    slug,
    id: crypto.randomUUID(),
    updatedAt: new Date().toISOString(),
  })

  revalidatePath('/')
  revalidatePath('/work')
  return Response.json({ project })
}
