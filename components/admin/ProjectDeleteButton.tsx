'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function ProjectDeleteButton({ id, title }: { id: string; title: string }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)

  async function destroy() {
    if (!confirm(`Delete “${title}” and its uploaded photographs and videos?`)) return
    setBusy(true)
    const response = await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' })
    setBusy(false)
    if (!response.ok) {
      const data = await response.json().catch(() => ({}))
      alert(data.error || 'Could not delete this project.')
      return
    }
    router.refresh()
  }

  return (
    <button className="table-delete" type="button" onClick={() => void destroy()} disabled={busy}>
      {busy ? 'Deleting…' : 'Delete'}
    </button>
  )
}
