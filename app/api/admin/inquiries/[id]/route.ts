import { deleteInquiry, updateInquiry } from '@/lib/store'
import type { Inquiry } from '@/lib/types'

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const body = await request.json()
  const status = body.status as Inquiry['status']
  if (!['new', 'read', 'replied'].includes(status)) {
    return Response.json({ error: 'Unknown status.' }, { status: 400 })
  }
  const inquiry = await updateInquiry(id, status)
  if (!inquiry) return Response.json({ error: 'Not found.' }, { status: 404 })
  return Response.json({ inquiry })
}

export async function DELETE(_request: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  await deleteInquiry(id)
  return Response.json({ ok: true })
}
