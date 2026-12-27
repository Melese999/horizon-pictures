'use client'

import { useEffect, useRef, useState } from 'react'

export type HeroSlide = {
  kind: 'video' | 'image'
  src: string
  poster?: string
}

export function HeroStage({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    if (slides.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [slides.length])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = 0
    void video.play().catch(() => undefined)
  }, [index])

  if (slides.length === 0) return null

  return (
    <div className="hero-stage" aria-hidden="true">
      {slides.map((slide, slideIndex) => {
        const active = slideIndex === index
        if (slide.kind === 'video') {
          return (
            <video
              key={slide.src}
              ref={active ? videoRef : undefined}
              className={active ? 'active' : undefined}
              muted
              loop
              playsInline
              autoPlay={active}
              poster={slide.poster}
            >
              <source src={slide.src} type="video/mp4" />
            </video>
          )
        }

        return (
          <img
            key={slide.src}
            className={active ? 'active' : undefined}
            src={slide.src}
            alt=""
          />
        )
      })}
    </div>
  )
}
