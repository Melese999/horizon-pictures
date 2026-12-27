'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { NewsPost } from '@/lib/types'

export function NewsEditor({ post }: { post?: NewsPost }) {
  const router = useRouter()
  const [cover, setCover] = useState(post?.cover ?? '')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function upload(file: File) {
    const form = new FormData()
    form.set('file', file)
    form.set('folder', 'news')
    const response = await fetch('/api/admin/upload', { method: 'POST', body: form })
    const data = await response.json()
    if (!response.ok) throw new Error(data.error || 'Upload failed.')
    setCover(data.src)
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    const form = new FormData(event.currentTarget)
    const payload = {
      title: { en: form.get('titleEn'), am: form.get('titleAm') },
      excerpt: { en: form.get('excerptEn'), am: form.get('excerptAm') },
      body: { en: form.get('bodyEn'), am: form.get('bodyAm') },
      category: { en: form.get('categoryEn'), am: form.get('categoryAm') },
      date: form.get('date'),
      cover,
      published: form.get('published') === 'on',
    }
    const response = await fetch(post ? `/api/admin/news/${post.id}` : '/api/admin/news', {
      method: post ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await response.json()
    setBusy(false)
    if (!response.ok) {
      setMessage(data.error || 'Could not save.')
      return
    }
    router.push('/admin/news')
    router.refresh()
  }

  async function remove() {
    if (!post || !confirm('Delete this news post?')) return
    await fetch(`/api/admin/news/${post.id}`, { method: 'DELETE' })
    router.push('/admin/news')
    router.refresh()
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 720 }}>
      <label>
        Title, English
        <input name="titleEn" required defaultValue={post?.title.en} />
      </label>
      <label>
        Title, Amharic
        <input name="titleAm" defaultValue={post?.title.am} />
      </label>
      <label>
        Excerpt, English
        <textarea name="excerptEn" defaultValue={post?.excerpt.en} />
      </label>
      <label>
        Excerpt, Amharic
        <textarea name="excerptAm" defaultValue={post?.excerpt.am} />
      </label>
      <label>
        Body, English
        <textarea name="bodyEn" defaultValue={post?.body.en} />
      </label>
      <label>
        Body, Amharic
        <textarea name="bodyAm" defaultValue={post?.body.am} />
      </label>
      <label>
        Category, English
        <input name="categoryEn" defaultValue={post?.category.en ?? 'Studio notes'} />
      </label>
      <label>
        Category, Amharic
        <input name="categoryAm" defaultValue={post?.category.am} />
      </label>
      <label>
        Date
        <input name="date" type="date" defaultValue={post?.date ?? new Date().toISOString().slice(0, 10)} />
      </label>
      <label>
        Cover photograph
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file) upload(file).catch((error: Error) => setMessage(error.message))
          }}
        />
      </label>
      {cover ? <img src={cover} alt="" style={{ width: 220, height: 140, objectFit: 'cover' }} /> : null}
      <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input name="published" type="checkbox" defaultChecked={post?.published ?? false} />
        Publish on the site
      </label>
      <div className="actions">
        <button className="btn btn-gold" type="submit" disabled={busy}>
          {busy ? 'Saving…' : 'Save post'}
        </button>
        {post ? (
          <button className="btn btn-ghost" type="button" onClick={remove}>
            Delete
          </button>
        ) : null}
      </div>
      {message ? <p className="notice">{message}</p> : null}
    </form>
  )
}
