import { revalidatePath } from 'next/cache'
import { teamFromBody } from '@/lib/adminInput'
import { deleteTeamMember, getTeamById, saveTeamMember } from '@/lib/store'

export async function PUT(request: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const existing = await getTeamById(id)
  if (!existing) return Response.json({ error: 'Not found.' }, { status: 404 })
  const member = teamFromBody(await request.json(), existing)
  if (!member.name) return Response.json({ error: 'Add a name.' }, { status: 400 })
  await saveTeamMember(member)
  revalidatePath('/about')
  return Response.json({ member })
}

export async function DELETE(_request: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  await deleteTeamMember(id)
  revalidatePath('/about')
  return Response.json({ ok: true })
}
