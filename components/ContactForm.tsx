'use client'

import { FormEvent, useState } from 'react'
import { SERVICES } from '@/lib/content'
import { dict } from '@/lib/i18n'
import type { Locale } from '@/lib/types'

export function ContactForm({
  locale,
  defaultService,
}: {
  locale: Locale
  defaultService?: string
}) {
  const copy = dict(locale)
  const selected = SERVICES.some((service) => service.title === defaultService)
    ? defaultService
    : SERVICES[0].title
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const form = event.currentTarget
    const payload = Object.fromEntries(new FormData(form))
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || copy.contact.error)
      setSent(true)
      form.reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : copy.contact.error)
    } finally {
      setBusy(false)
    }
  }

  if (sent) {
    return (
      <div className="success">
        <h2>{copy.contact.sentTitle}</h2>
        <p className="muted">{copy.contact.sentBody}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit}>
      <label>
        {copy.contact.name}
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        {copy.contact.organization}
        <input name="organization" autoComplete="organization" placeholder={copy.contact.organizationHint} />
      </label>
      <label>
        {copy.contact.email}
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        {copy.contact.phone}
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        {copy.contact.service}
        <select name="service" defaultValue={selected}>
          {SERVICES.map((service) => (
            <option key={service.title} value={service.title}>
              {copy.categories[service.title]}
            </option>
          ))}
        </select>
      </label>
      <label>
        {copy.contact.date}
        <input name="date" type="date" />
      </label>
      <label>
        {copy.contact.details}
        <textarea name="message" required placeholder={copy.contact.detailsHint} />
      </label>
      <button className="btn btn-gold" type="submit" disabled={busy}>
        {busy ? copy.contact.sending : copy.contact.send}
      </button>
      {error ? <p className="notice">{error}</p> : null}
    </form>
  )
}
