import { revalidatePath } from 'next/cache'
import { saveSettings } from '@/lib/store'
import type { Localized, Stat } from '@/lib/types'

function text(value: unknown, max = 200) {
  return String(value ?? '')
    .trim()
    .slice(0, max)
}

function localized(value: unknown, max = 1500): Localized {
  const record = (value ?? {}) as Localized
  return { en: text(record.en, max), am: text(record.am, max) }
}

export async function PUT(request: Request) {
  const body = await request.json()
  const stats = Array.isArray(body.stats)
    ? (body.stats as Stat[]).slice(0, 4).map((stat) => ({
        value: text(stat.value, 12),
        label: localized(stat.label, 80),
      }))
    : []

  const settings = await saveSettings({
    email: text(body.email, 120),
    phone: text(body.phone, 40),
    address: text(body.address, 120),
    instagram: text(body.instagram, 200),
    youtube: text(body.youtube, 200),
    telegram: text(body.telegram, 200),
    about: localized(body.about),
    vision: localized(body.vision),
    mission: localized(body.mission),
    values: localized(body.values),
    stats,
  })
  revalidatePath('/')
  revalidatePath('/about')
  revalidatePath('/contact')
  revalidatePath('/studio')
  return Response.json({ settings })
}
