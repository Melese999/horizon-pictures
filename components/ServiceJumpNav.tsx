'use client'

import { useEffect, useRef, useState } from 'react'

type JumpItem = {
  id: string
  label: string
}

export function ServiceJumpNav({ items, label }: { items: JumpItem[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id ?? '')
  const [progress, setProgress] = useState(0)
  const ids = items.map((item) => item.id).join(',')
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sectionIds = ids.split(',').filter(Boolean)

    function onScroll() {
      const marker = 168
      let current = sectionIds[0] ?? ''
      for (const id of sectionIds) {
        const node = document.getElementById(id)
        if (!node) continue
        if (node.getBoundingClientRect().top <= marker) current = id
      }
      setActive(current)

      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('hashchange', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('hashchange', onScroll)
    }
  }, [ids])

  useEffect(() => {
    const inner = innerRef.current
    const current = inner?.querySelector<HTMLElement>('a.active')
    if (!inner || !current) return
    const left = current.offsetLeft - inner.clientWidth / 2 + current.clientWidth / 2
    inner.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [active])

  return (
    <nav className="service-jump" aria-label={label}>
      <div className="service-jump-inner" ref={innerRef}>
        {items.map((item, index) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={active === item.id ? 'active' : undefined}
          >
            <em>{String(index + 1).padStart(2, '0')}</em>
            {item.label}
          </a>
        ))}
      </div>
      <div className="service-jump-progress" aria-hidden="true">
        <span style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>
    </nav>
  )
}
