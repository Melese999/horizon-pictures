'use client'

import { useState } from 'react'
import { ProjectModal } from '@/components/ProjectModal'
import { coverOf } from '@/lib/covers'
import { dict } from '@/lib/i18n'
import { isVideo, mediaOf } from '@/lib/media'
import type { Locale, Project } from '@/lib/types'

type Props = {
  projects: Project[]
  locale: Locale
  variant?: 'work' | 'watch'
}

export function ProjectCards({ projects, locale, variant = 'work' }: Props) {
  const copy = dict(locale)
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <>
      <div className={variant === 'watch' ? 'watch-grid' : 'work-grid'}>
        {projects.map((project) => {
          const cover = coverOf(project)
          const media = mediaOf(project)
          const videos = media.filter(isVideo).length
          const photos = media.length - videos
          return (
            <button className="card work-card" type="button" key={project.id} onClick={() => setOpen(project)}>
              {cover ? (
                <img src={cover.src} alt={cover.alt} />
              ) : media[0] && isVideo(media[0]) ? (
                <video src={media[0].src} muted playsInline preload="metadata" />
              ) : null}
              {videos ? <span className="media-badge">{copy.watch.play}</span> : null}
              <div className="card-body">
                <p className="kicker">
                  {variant === 'watch' ? project.year : `${project.client} · ${copy.categories[project.category]}`}
                </p>
                <h3>{project.title}</h3>
                {variant === 'work' ? <p className="muted">{project.summary}</p> : null}
                {media.length ? (
                  <p className="media-count">
                    {photos ? `${photos} ${photos === 1 ? copy.work.photo : copy.work.photos}` : null}
                    {photos && videos ? ' · ' : null}
                    {videos ? `${videos} ${videos === 1 ? copy.work.video : copy.work.videos}` : null}
                  </p>
                ) : null}
              </div>
            </button>
          )
        })}
      </div>
      {open ? <ProjectModal project={open} locale={locale} onClose={() => setOpen(null)} /> : null}
    </>
  )
}
