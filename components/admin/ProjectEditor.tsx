'use client'

import { FormEvent, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { isVideo } from '@/lib/media'
import { CATEGORIES, type Category, type Photo, type Project } from '@/lib/types'

type Draft = {
  title: string
  client: string
  category: Category
  year: string
  summary: string
  description: string
  film: string
  featured: boolean
  published: boolean
}

function emptyDraft(): Draft {
  return {
    title: '',
    client: '',
    category: 'Short Films',
    year: String(new Date().getFullYear()),
    summary: '',
    description: '',
    film: '',
    featured: false,
    published: false,
  }
}

export function ProjectEditor({ project }: { project?: Project }) {
  const router = useRouter()
  const [draft, setDraft] = useState<Draft>(
    project
      ? {
          title: project.title,
          client: project.client,
          category: project.category,
          year: project.year,
          summary: project.summary,
          description: project.description,
          film: project.film ?? '',
          featured: project.featured,
          published: project.published,
        }
      : emptyDraft(),
  )
  const [photos, setPhotos] = useState<Photo[]>(project?.photos ?? [])
  const [coverId, setCoverId] = useState<string | null>(project?.coverId ?? null)
  const [projectId, setProjectId] = useState(project?.id ?? '')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [over, setOver] = useState(false)

  const cover = useMemo(
    () => photos.find((photo) => photo.id === coverId && !isVideo(photo)) ?? photos.find((photo) => !isVideo(photo)) ?? null,
    [photos, coverId],
  )

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  async function save(event?: FormEvent) {
    event?.preventDefault()
    setBusy(true)
    setMessage('')
    const payload = {
      ...draft,
      photos,
      coverId: cover?.id ?? null,
      film: draft.film || null,
    }
    const response = await fetch(projectId ? `/api/admin/projects/${projectId}` : '/api/admin/projects', {
      method: projectId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await response.json()
    setBusy(false)
    if (!response.ok) {
      setMessage(data.error || 'Could not save.')
      return null
    }
    setProjectId(data.project.id)
    setPhotos(data.project.photos)
    setCoverId(data.project.coverId)
    setMessage('Saved.')
    if (!projectId) router.replace(`/admin/projects/${data.project.id}`)
    router.refresh()
    return data.project as Project
  }

  async function uploadFiles(files: FileList | File[]) {
    let id = projectId
    if (!id) {
      const saved = await save()
      id = saved?.id ?? ''
    }
    if (!id) {
      setMessage('Save the project before uploading photographs or videos.')
      return
    }
    setBusy(true)
    setMessage('Uploading…')
    const body = new FormData()
    Array.from(files).forEach((file) => body.append('files', file))
    const response = await fetch(`/api/admin/projects/${id}/photos`, { method: 'POST', body })
    const data = await response.json()
    setBusy(false)
    if (!response.ok) {
      setMessage(data.error || 'Upload failed.')
      return
    }
    setPhotos(data.project.photos)
    setCoverId(data.project.coverId)
    setDraft((current) => ({ ...current, film: data.project.film ?? current.film }))
    setMessage(`${data.added} file${data.added === 1 ? '' : 's'} added.`)
    router.refresh()
  }

  async function removePhoto(photoId: string) {
    if (!projectId) return
    if (!confirm('Remove this photograph or video from the project?')) return
    const response = await fetch(`/api/admin/projects/${projectId}/photos/${photoId}`, { method: 'DELETE' })
    const data = await response.json()
    if (!response.ok) {
      setMessage(data.error || 'Could not remove this file.')
      return
    }
    setPhotos(data.project.photos)
    setCoverId(data.project.coverId)
    setDraft((current) => ({ ...current, film: data.project.film ?? '' }))
  }

  async function movePhoto(photoId: string, direction: -1 | 1) {
    const index = photos.findIndex((photo) => photo.id === photoId)
    const next = index + direction
    if (index < 0 || next < 0 || next >= photos.length) return
    const copy = [...photos]
    const [item] = copy.splice(index, 1)
    copy.splice(next, 0, item)
    setPhotos(copy)
    if (!projectId) return
    await fetch(`/api/admin/projects/${projectId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...draft, photos: copy, coverId, film: draft.film || null }),
    })
  }

  async function destroy() {
    if (!projectId || !confirm('Delete this project and its uploaded photographs and videos?')) return
    await fetch(`/api/admin/projects/${projectId}`, { method: 'DELETE' })
    router.push('/admin/projects')
    router.refresh()
  }

  return (
    <form onSubmit={save}>
      <div className="section-head">
        <div>
          <p className="kicker">{projectId ? 'Edit project' : 'New project'}</p>
          <h1 style={{ fontSize: '2.4rem' }}>{draft.title || 'Untitled project'}</h1>
        </div>
        <div className="actions">
          {projectId ? (
            <a className="btn btn-ghost" href={`/work/${project?.slug ?? ''}`} target="_blank" rel="noreferrer">
              Preview
            </a>
          ) : null}
          <button className="btn btn-gold" type="submit" disabled={busy}>
            {busy ? 'Saving…' : 'Save project'}
          </button>
        </div>
      </div>

      <div className="split" style={{ alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 14 }}>
          <label>
            Title
            <input value={draft.title} onChange={(event) => update('title', event.target.value)} required />
          </label>
          <label>
            Client
            <input value={draft.client} onChange={(event) => update('client', event.target.value)} required />
          </label>
          <label>
            Category
            <select value={draft.category} onChange={(event) => update('category', event.target.value as Category)}>
              {CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label>
            Year
            <input value={draft.year} onChange={(event) => update('year', event.target.value)} required />
          </label>
          <label>
            Summary
            <input value={draft.summary} onChange={(event) => update('summary', event.target.value)} required />
          </label>
          <label>
            Description
            <textarea value={draft.description} onChange={(event) => update('description', event.target.value)} />
          </label>
          <label>
            Featured film URL (optional)
            <input
              value={draft.film}
              onChange={(event) => update('film', event.target.value)}
              placeholder="/media/films/example.mp4"
            />
            <span className="muted">You can also upload more than one video below. The featured film is used on Watch and the home page.</span>
          </label>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={draft.featured}
              onChange={(event) => update('featured', event.target.checked)}
              style={{ width: 'auto' }}
            />
            Feature on the home page
          </label>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(event) => update('published', event.target.checked)}
              style={{ width: 'auto' }}
            />
            Publish on the website
          </label>
        </div>

        <div>
          {cover ? <img src={cover.src} alt="" style={{ width: '100%', height: 220, objectFit: 'cover', marginBottom: 16 }} /> : null}
          <div
            className={`dropzone${over ? ' over' : ''}`}
            onDragOver={(event) => {
              event.preventDefault()
              setOver(true)
            }}
            onDragLeave={() => setOver(false)}
            onDrop={(event) => {
              event.preventDefault()
              setOver(false)
              if (event.dataTransfer.files.length) void uploadFiles(event.dataTransfer.files)
            }}
            onClick={() => document.getElementById('photo-input')?.click()}
          >
            <p>Drop photographs or videos here, or click to choose files.</p>
            <p className="muted">JPG, PNG, or WebP up to 12 MB. MP4, WebM, or MOV up to 80 MB. Add as many as the project needs.</p>
            <input
              id="photo-input"
              type="file"
              accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
              multiple
              hidden
              onChange={(event) => {
                if (event.target.files?.length) void uploadFiles(event.target.files)
                event.target.value = ''
              }}
            />
          </div>
          <div className="photo-admin" style={{ marginTop: 16 }}>
            {photos.map((photo) => (
              <article className="photo-tile" key={photo.id}>
                {isVideo(photo) ? (
                  <video src={photo.src} muted playsInline preload="metadata" />
                ) : (
                  <img src={photo.src} alt={photo.alt} />
                )}
                <div className="tools">
                  {isVideo(photo) ? (
                    <button type="button" onClick={() => update('film', photo.src)}>
                      {draft.film === photo.src ? 'Featured film' : 'Use as film'}
                    </button>
                  ) : (
                    <button type="button" onClick={() => setCoverId(photo.id)}>
                      {coverId === photo.id ? 'Cover' : 'Set cover'}
                    </button>
                  )}
                  <button type="button" onClick={() => movePhoto(photo.id, -1)}>
                    Up
                  </button>
                  <button type="button" onClick={() => movePhoto(photo.id, 1)}>
                    Down
                  </button>
                  <button type="button" onClick={() => removePhoto(photo.id)}>
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
          {projectId ? (
            <button className="btn btn-ghost" type="button" onClick={destroy} style={{ marginTop: 18 }}>
              Delete project
            </button>
          ) : null}
        </div>
      </div>
      {message ? <p className="notice">{message}</p> : null}
    </form>
  )
}
