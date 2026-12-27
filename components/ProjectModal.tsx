'use client'

import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'
import { MediaStage } from '@/components/MediaStage'
import { coverOf } from '@/lib/covers'
import { dict, localePath } from '@/lib/i18n'
import { isVideo, mediaOf } from '@/lib/media'
import type { Locale, Project } from '@/lib/types'

type Props = {
  project: Project
  locale: Locale
  startIndex?: number
  onClose: () => void
}

export function ProjectModal({ project, locale, startIndex = 0, onClose }: Props) {
  const copy = dict(locale)
  const items = mediaOf(project)
  const cover = coverOf(project)
  const [index, setIndex] = useState(() => Math.min(Math.max(startIndex, 0), Math.max(items.length - 1, 0)))
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const current = items[index]

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
      if (!items.length) return
      if (event.key === 'ArrowLeft') setIndex((value) => (value - 1 + items.length) % items.length)
      if (event.key === 'ArrowRight') setIndex((value) => (value + 1) % items.length)
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [items.length, onClose])

  return (
    <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby={titleId} onClick={onClose}>
      <div className="project-modal-panel" onClick={(event) => event.stopPropagation()}>
        <div className="project-modal-head">
          <div>
            <p className="kicker">
              {project.client} · {project.year} · {copy.categories[project.category]}
            </p>
            <h2 id={titleId}>{project.title}</h2>
          </div>
          <button ref={closeRef} className="project-modal-close" type="button" onClick={onClose} aria-label={copy.work.close}>
            ×
          </button>
        </div>

        {items.length ? (
          <MediaStage
            items={items}
            index={index}
            poster={cover?.src}
            onIndex={setIndex}
            previousLabel={copy.work.previous}
            nextLabel={copy.work.nextMedia}
          />
        ) : (
          <p className="muted">{copy.work.emptyMedia}</p>
        )}

        <div className="project-modal-meta">
          <p className="muted">
            {items.length
              ? `${index + 1} ${copy.work.of} ${items.length}${current ? ` · ${isVideo(current) ? copy.work.video : copy.work.photo}` : ''}`
              : copy.work.emptyMedia}
            {items.length > 1 ? ` · ${copy.work.swipe}` : ''}
          </p>
          {items.length > 1 ? (
            <div className="media-dots" role="tablist" aria-label={copy.work.media}>
              {items.map((item, itemIndex) => (
                <button
                  key={item.id}
                  className={`media-dot${itemIndex === index ? ' active' : ''}${isVideo(item) ? ' video' : ''}`}
                  type="button"
                  aria-label={`${copy.work.media} ${itemIndex + 1}`}
                  aria-current={itemIndex === index ? 'true' : undefined}
                  onClick={() => setIndex(itemIndex)}
                />
              ))}
            </div>
          ) : null}
          <p className="muted">{project.summary}</p>
          <div className="actions">
            <Link className="btn btn-gold" href={localePath(locale, `/work/${project.slug}`)}>
              {copy.work.openProject}
            </Link>
            <button className="btn btn-ghost" type="button" onClick={onClose}>
              {copy.work.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
