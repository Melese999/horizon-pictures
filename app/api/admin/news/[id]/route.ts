import { revalidatePath } from 'next/cache'
import { newsFromBody } from '@/lib/adminInput'
import { deleteNews, getNewsById, saveNews } from '@/lib/store'

export async function PUT(request: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const existing = await getNewsById(id)
  if (!existing) return Response.json({ error: 'Not found.' }, { status: 404 })
  const post = newsFromBody(await request.json(), existing)
  if (!post.title.en) return Response.json({ error: 'Add an English title.' }, { status: 400 })
  await saveNews(post)
  revalidatePath('/')
  revalidatePath('/news')
  revalidatePath(`/news/${post.slug}`)
  return Response.json({ post })
}

export async function DELETE(_request: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  await deleteNews(id)
  revalidatePath('/')
  revalidatePath('/news')
  return Response.json({ ok: true })
}
