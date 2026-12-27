'use client'

import { FormEvent, useState } from 'react'
import type { Settings } from '@/lib/types'

export function SettingsForm({ settings }: { settings: Settings }) {
  const [message, setMessage] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const payload = {
      email: form.get('email'),
      phone: form.get('phone'),
      address: form.get('address'),
      instagram: form.get('instagram'),
      youtube: form.get('youtube'),
      telegram: form.get('telegram'),
      about: { en: form.get('aboutEn'), am: form.get('aboutAm') },
      vision: { en: form.get('visionEn'), am: form.get('visionAm') },
      mission: { en: form.get('missionEn'), am: form.get('missionAm') },
      values: { en: form.get('valuesEn'), am: form.get('valuesAm') },
      stats: [0, 1, 2, 3].map((index) => ({
        value: form.get(`statValue${index}`),
        label: { en: form.get(`statEn${index}`), am: form.get(`statAm${index}`) },
      })),
    }
    const response = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    setMessage(response.ok ? 'Settings saved.' : 'Could not save settings.')
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 720 }}>
      {(
        [
          ['email', 'Email', settings.email],
          ['phone', 'Phone', settings.phone],
          ['address', 'Address', settings.address],
          ['instagram', 'Instagram URL', settings.instagram],
          ['youtube', 'YouTube URL', settings.youtube],
          ['telegram', 'Telegram URL', settings.telegram],
        ] as const
      ).map(([name, label, value]) => (
        <label key={name}>
          {label}
          <input name={name} defaultValue={value} />
        </label>
      ))}
      <label>
        About, English
        <textarea name="aboutEn" defaultValue={settings.about.en} />
      </label>
      <label>
        About, Amharic
        <textarea name="aboutAm" defaultValue={settings.about.am} />
      </label>
      <label>
        Vision, English
        <textarea name="visionEn" defaultValue={settings.vision.en} />
      </label>
      <label>
        Vision, Amharic
        <textarea name="visionAm" defaultValue={settings.vision.am} />
      </label>
      <label>
        Mission, English
        <textarea name="missionEn" defaultValue={settings.mission.en} />
      </label>
      <label>
        Mission, Amharic
        <textarea name="missionAm" defaultValue={settings.mission.am} />
      </label>
      <label>
        Values, English
        <textarea name="valuesEn" defaultValue={settings.values.en} />
      </label>
      <label>
        Values, Amharic
        <textarea name="valuesAm" defaultValue={settings.values.am} />
      </label>
      {settings.stats.map((stat, index) => (
        <div key={index} className="split" style={{ gap: 12 }}>
          <label>
            Stat {index + 1} value
            <input name={`statValue${index}`} defaultValue={stat.value} />
          </label>
          <label>
            Stat {index + 1} English
            <input name={`statEn${index}`} defaultValue={stat.label.en} />
          </label>
          <label>
            Stat {index + 1} Amharic
            <input name={`statAm${index}`} defaultValue={stat.label.am} />
          </label>
        </div>
      ))}
      <button className="btn btn-gold" type="submit">
        Save settings
      </button>
      {message ? <p className="notice">{message}</p> : null}
    </form>
  )
}
