'use client'

import { useState } from 'react'
import type { Inquiry } from '@/lib/types'

export function InquiryDesk({ inquiries }: { inquiries: Inquiry[] }) {
  const [items, setItems] = useState(inquiries)

  async function setStatus(id: string, status: Inquiry['status']) {
    const response = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    if (!response.ok) return
    setItems((current) => current.map((item) => (item.id === id ? { ...item, status } : item)))
  }

  async function remove(id: string) {
    if (!confirm('Delete this inquiry?')) return
    await fetch(`/api/admin/inquiries/${id}`, { method: 'DELETE' })
    setItems((current) => current.filter((item) => item.id !== id))
  }

  if (!items.length) return <p className="muted">No inquiries yet.</p>

  return (
    <div className="admin-grid">
      {items.map((inquiry) => (
        <article className="card" key={inquiry.id}>
          <div className="card-body">
            <p className="kicker">{inquiry.status}</p>
            <h3>{inquiry.name}</h3>
            {inquiry.organization ? <p className="muted">{inquiry.organization}</p> : null}
            <p className="muted">
              {inquiry.email}
              {inquiry.phone ? ` · ${inquiry.phone}` : ''}
            </p>
            <p className="muted">
              {inquiry.service}
              {inquiry.date ? ` · ${inquiry.date}` : ''}
            </p>
            <p>{inquiry.message}</p>
            <div className="actions">
              <button className="btn btn-ghost" type="button" onClick={() => setStatus(inquiry.id, 'read')}>
                Mark read
              </button>
              <button className="btn btn-gold" type="button" onClick={() => setStatus(inquiry.id, 'replied')}>
                Mark replied
              </button>
              <button className="btn btn-ghost" type="button" onClick={() => remove(inquiry.id)}>
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
