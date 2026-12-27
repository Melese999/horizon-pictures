'use client'

import { useMemo, useState } from 'react'
import { ProjectCards } from '@/components/ProjectCards'
import { SERVICE_GROUPS, dict } from '@/lib/i18n'
import { CATEGORIES, type Category, type Locale, type Project } from '@/lib/types'

export function WorkGrid({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const copy = dict(locale)
  const [group, setGroup] = useState<'All' | (typeof SERVICE_GROUPS)[number]['id']>('All')
  const [active, setActive] = useState<'All' | Category>('All')

  const groupCategories = useMemo(() => {
    if (group === 'All') return CATEGORIES
    return SERVICE_GROUPS.find((item) => item.id === group)?.categories ?? CATEGORIES
  }, [group])

  const visible = useMemo(() => {
    return projects.filter((project) => {
      if (group !== 'All' && !groupCategories.includes(project.category)) return false
      if (active !== 'All' && project.category !== active) return false
      return true
    })
  }, [active, group, groupCategories, projects])

  return (
    <>
      <div className="filters" role="tablist" aria-label="Work groups">
        <button
          className={`filter${group === 'All' ? ' active' : ''}`}
          type="button"
          onClick={() => {
            setGroup('All')
            setActive('All')
          }}
        >
          {copy.work.all}
        </button>
        {SERVICE_GROUPS.map((item) => (
          <button
            key={item.id}
            className={`filter${group === item.id ? ' active' : ''}`}
            type="button"
            onClick={() => {
              setGroup(item.id)
              setActive('All')
            }}
          >
            {copy.groups[item.id]}
          </button>
        ))}
      </div>
      <div className="filters" role="tablist" aria-label="Work categories">
        <button
          className={`filter${active === 'All' ? ' active' : ''}`}
          type="button"
          onClick={() => setActive('All')}
        >
          {copy.work.all}
        </button>
        {groupCategories.map((filter) => (
          <button
            key={filter}
            className={`filter${active === filter ? ' active' : ''}`}
            type="button"
            onClick={() => setActive(filter)}
          >
            {copy.categories[filter]}
          </button>
        ))}
      </div>
      <p className="muted" style={{ marginBottom: 18 }}>
        {visible.length} {visible.length === 1 ? copy.work.countOne : copy.work.count}
      </p>
      {visible.length === 0 ? <p className="muted">{copy.work.empty}</p> : null}
      <ProjectCards projects={visible} locale={locale} />
    </>
  )
}
