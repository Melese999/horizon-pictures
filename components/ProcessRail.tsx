'use client'

import { useEffect, useRef, useState } from 'react'

type Step = {
  step: string
  title: string
  text: string
}

export function ProcessRail({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    function onScroll() {
      if (!node) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setProgress(1)
        return
      }
      const rect = node.getBoundingClientRect()
      const start = window.innerHeight * 0.78
      const end = window.innerHeight * 0.28
      const raw = (start - rect.top) / Math.max(rect.height + (start - end), 1)
      setProgress(Math.min(1, Math.max(0, raw)))
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const reached = Math.round(progress * (steps.length - 1))

  return (
    <div className="process-rail" ref={ref}>
      <div className="process-rail-track" aria-hidden="true">
        <span style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>
      <ol className="process-steps">
        {steps.map((item, index) => (
          <li className={index <= reached ? 'reached' : undefined} key={item.step}>
            <span className="process-node">{item.step}</span>
            <h3>{item.title}</h3>
            <p className="muted">{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
