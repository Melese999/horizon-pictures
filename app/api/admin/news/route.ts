import { revalidatePath } from 'next/cache'
import { newsFromBody } from '@/lib/adminInput'
import { saveNews } from '@/lib/store'

export async function POST(request: Request) {
  const body = await request.json()
  const post = newsFromBody(body)
  if (!post.title.en) return Response.json({ error: 'Add an English title.' }, { status: 400 })
  await saveNews(post)
  revalidatePath('/')
  revalidatePath('/news')
  return Response.json({ post })
}
