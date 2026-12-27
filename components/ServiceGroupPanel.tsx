'use client'

import Link from 'next/link'
import { useState } from 'react'

export type ServicePanelItem = {
  id: string
  index: string
  title: string
  detail: string
  points: string[]
  image: string
  href: string
}

export function ServiceGroupPanel({
  items,
  reverse = false,
  includesLabel,
  bookLabel,
}: {
  items: ServicePanelItem[]
  reverse?: boolean
  includesLabel: string
  bookLabel: string
}) {
  const [active, setActive] = useState(0)
  const current = items[active] ?? items[0]

  if (!current) return null

  return (
    <div className={`service-stage${reverse ? ' reverse' : ''}`}>
      <figure className="service-stage-media">
        <img src={current.image} alt="" />
        <figcaption>
          <em>{current.index}</em>
          <span>{current.title}</span>
        </figcaption>
      </figure>
      <div className="service-rows">
        {items.map((item, index) => {
          const selected = index === active
          return (
            <article
              className={`service-row${selected ? ' active' : ''}`}
              key={item.id}
              onMouseEnter={() => setActive(index)}
            >
              <button
                type="button"
                className="service-row-toggle"
                aria-pressed={selected}
                onClick={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <em>{item.index}</em>
                <span>
                  <strong>{item.title}</strong>
                  <span className="muted">{item.detail}</span>
                </span>
              </button>
              <ul className="service-points" aria-label={includesLabel}>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Link className="service-book" href={item.href}>
                {bookLabel}
              </Link>
            </article>
          )
        })}
      </div>
    </div>
  )
}
