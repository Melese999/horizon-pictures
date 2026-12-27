'use client'

import { useEffect, useState } from 'react'
import { MediaStage } from '@/components/MediaStage'
import { dict } from '@/lib/i18n'
import { isVideo } from '@/lib/media'
import type { Locale, Photo } from '@/lib/types'

export function Gallery({
  items,
  poster,
  locale,
}: {
  items: Photo[]
  poster?: string
  locale: Locale
}) {
  const copy = dict(locale)
  const [index, setIndex] = useState<number | null>(null)

  useEffect(() => {
    if (index == null) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setIndex(null)
      if (event.key === 'ArrowLeft') setIndex((value) => (value == null ? value : (value - 1 + items.length) % items.length))
      if (event.key === 'ArrowRight') setIndex((value) => (value == null ? value : (value + 1) % items.length))
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [index, items.length])

  if (!items.length) return null

  return (
    <>
      <div className="gallery">
        {items.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(itemIndex)}
            aria-label={item.alt || `${copy.work.media} ${itemIndex + 1}`}
            style={{ padding: 0, border: 0, background: 'none', cursor: 'zoom-in' }}
          >
            {isVideo(item) ? (
              <video src={item.src} poster={poster} muted playsInline preload="metadata" />
            ) : (
              <img src={item.src} alt={item.alt} />
            )}
          </button>
        ))}
      </div>
      {index != null ? (
        <div className="lightbox" onClick={() => setIndex(null)} role="dialog" aria-modal="true">
          <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <button className="project-modal-close" type="button" onClick={() => setIndex(null)} aria-label={copy.work.close}>
              ×
            </button>
            <MediaStage
              items={items}
              index={index}
              poster={poster}
              onIndex={(value) => setIndex(value)}
              previousLabel={copy.work.previous}
              nextLabel={copy.work.nextMedia}
            />
            <p className="muted lightbox-count">
              {index + 1} {copy.work.of} {items.length}
              {items.length > 1 ? ` · ${copy.work.swipe}` : ''}
            </p>
          </div>
        </div>
      ) : null}
    </>
  )
}
