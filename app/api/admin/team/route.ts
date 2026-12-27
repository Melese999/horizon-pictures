import { revalidatePath } from 'next/cache'
import { teamFromBody } from '@/lib/adminInput'
import { saveTeamMember } from '@/lib/store'

export async function POST(request: Request) {
  const member = teamFromBody(await request.json())
  if (!member.name) return Response.json({ error: 'Add a name.' }, { status: 400 })
  await saveTeamMember(member)
  revalidatePath('/about')
  return Response.json({ member })
}
