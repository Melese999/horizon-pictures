'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { TeamMember } from '@/lib/types'

export function TeamEditor({ member }: { member?: TeamMember }) {
  const router = useRouter()
  const [photo, setPhoto] = useState(member?.photo ?? '')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function upload(file: File) {
    const form = new FormData()
    form.set('file', file)
    form.set('folder', 'team')
    const response = await fetch('/api/admin/upload', { method: 'POST', body: form })
    const data = await response.json()
    if (!response.ok) throw new Error(data.error || 'Upload failed.')
    setPhoto(data.src)
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    const form = new FormData(event.currentTarget)
    const payload = {
      name: form.get('name'),
      role: { en: form.get('roleEn'), am: form.get('roleAm') },
      bio: { en: form.get('bioEn'), am: form.get('bioAm') },
      photo,
      published: form.get('published') === 'on',
    }
    const response = await fetch(member ? `/api/admin/team/${member.id}` : '/api/admin/team', {
      method: member ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await response.json()
    setBusy(false)
    if (!response.ok) {
      setMessage(data.error || 'Could not save.')
      return
    }
    router.push('/admin/team')
    router.refresh()
  }

  async function remove() {
    if (!member || !confirm('Delete this team member?')) return
    await fetch(`/api/admin/team/${member.id}`, { method: 'DELETE' })
    router.push('/admin/team')
    router.refresh()
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 720 }}>
      <label>
        Name
        <input name="name" required defaultValue={member?.name} />
      </label>
      <label>
        Role, English
        <input name="roleEn" defaultValue={member?.role.en} />
      </label>
      <label>
        Role, Amharic
        <input name="roleAm" defaultValue={member?.role.am} />
      </label>
      <label>
        Bio, English
        <textarea name="bioEn" defaultValue={member?.bio.en} />
      </label>
      <label>
        Bio, Amharic
        <textarea name="bioAm" defaultValue={member?.bio.am} />
      </label>
      <label>
        Photograph
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file) upload(file).catch((error: Error) => setMessage(error.message))
          }}
        />
      </label>
      {photo ? <img src={photo} alt="" style={{ width: 180, height: 180, objectFit: 'cover' }} /> : null}
      <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input name="published" type="checkbox" defaultChecked={member?.published ?? true} />
        Show on the About page
      </label>
      <div className="actions">
        <button className="btn btn-gold" type="submit" disabled={busy}>
          {busy ? 'Saving…' : 'Save member'}
        </button>
        {member ? (
          <button className="btn btn-ghost" type="button" onClick={remove}>
            Delete
          </button>
        ) : null}
      </div>
      {message ? <p className="notice">{message}</p> : null}
    </form>
  )
}
