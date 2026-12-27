import { addInquiry } from '@/lib/store'

function text(value: unknown, max = 200) {
  return String(value ?? '')
    .trim()
    .slice(0, max)
}

export async function POST(request: Request) {
  const body = await request.json()
  const name = text(body.name, 80)
  const email = text(body.email, 120)
  const message = text(body.message, 3000)
  if (!name || !message) {
    return Response.json({ error: 'Add your name and project details.' }, { status: 400 })
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ error: 'Enter a valid email.' }, { status: 400 })
  }

  await addInquiry({
    id: crypto.randomUUID(),
    name,
    organization: text(body.organization, 120),
    email,
    phone: text(body.phone, 40),
    service: text(body.service, 80),
    date: text(body.date, 20),
    message,
    status: 'new',
    createdAt: new Date().toISOString(),
  })

  return Response.json({ ok: true })
}
