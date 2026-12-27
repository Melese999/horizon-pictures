'use client'

import { useRef, type PointerEvent } from 'react'
import { isVideo } from '@/lib/media'
import type { Photo } from '@/lib/types'

type Props = {
  items: Photo[]
  index: number
  poster?: string
  onIndex: (index: number) => void
  previousLabel: string
  nextLabel: string
}

export function MediaStage({ items, index, poster, onIndex, previousLabel, nextLabel }: Props) {
  const startX = useRef<number | null>(null)
  const deltaX = useRef(0)
  const item = items[index]

  function go(next: number) {
    if (!items.length) return
    onIndex((next + items.length) % items.length)
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement
    if (target.closest('button')) {
      startX.current = null
      return
    }
    startX.current = event.clientX
    deltaX.current = 0
    if (target.closest('video')) return
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Some environments reject capture; swipe still works from move/up events.
    }
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (startX.current == null) return
    deltaX.current = event.clientX - startX.current
  }

  function onPointerUp() {
    if (startX.current == null) return
    const delta = deltaX.current
    startX.current = null
    deltaX.current = 0
    if (delta > 48) go(index - 1)
    if (delta < -48) go(index + 1)
  }

  if (!item) return null

  return (
    <div
      className="media-stage"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {items.length > 1 ? (
        <button className="media-nav media-nav-prev" type="button" onClick={() => go(index - 1)} aria-label={previousLabel}>
          ‹
        </button>
      ) : null}
      <div className="media-stage-frame">
        {isVideo(item) ? (
          <video key={item.id} src={item.src} poster={poster} controls playsInline preload="metadata" />
        ) : (
          <img src={item.src} alt={item.alt} draggable={false} />
        )}
      </div>
      {items.length > 1 ? (
        <button className="media-nav media-nav-next" type="button" onClick={() => go(index + 1)} aria-label={nextLabel}>
          ›
        </button>
      ) : null}
    </div>
  )
}
