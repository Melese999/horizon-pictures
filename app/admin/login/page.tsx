'use client'

import { FormEvent, Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

function LoginForm() {
  const router = useRouter()
  const params = useSearchParams()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const password = String(new FormData(event.currentTarget).get('password') || '')
    const response = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    const data = await response.json()
    setBusy(false)
    if (!response.ok) {
      setError(data.error || 'Could not sign in.')
      return
    }
    router.push(params.get('next') || '/admin')
    router.refresh()
  }

  return (
    <form className="login-card" onSubmit={onSubmit}>
      <img src="/brand/logo.png" alt="Horizon Pictures" />
      <p className="kicker">Studio admin</p>
      <h1 style={{ fontSize: '2rem', marginBottom: 18 }}>Sign in</h1>
      <label>
        Password
        <input name="password" type="password" required autoComplete="current-password" />
      </label>
      <button className="btn btn-gold" type="submit" disabled={busy}>
        {busy ? 'Checking…' : 'Enter studio'}
      </button>
      {error ? <p className="notice">{error}</p> : null}
    </form>
  )
}

export default function AdminLoginPage() {
  return (
    <div className="login-screen">
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  )
}
