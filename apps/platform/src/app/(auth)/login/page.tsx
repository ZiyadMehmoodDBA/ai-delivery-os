'use client'
import { Suspense, useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'

function LoginForm() {
  const router = useRouter()
  const params = useSearchParams()
  const rawCallback = params.get('callbackUrl')
  const callbackUrl = (rawCallback?.startsWith('/') && !rawCallback.startsWith('//'))
    ? rawCallback
    : '/dashboard'

  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    setLoading(false)

    if (result?.error) {
      setError('Email or password incorrect.')
      return
    }

    router.push(callbackUrl)
  }

  return (
    <div
      style={{
        background: 'var(--white)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--r)',
        padding: '36px 32px',
        width: '100%',
        maxWidth: '380px',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
        <div
          style={{
            width: 34, height: 34,
            background: 'linear-gradient(135deg,#2563eb,#818cf8)',
            borderRadius: 9,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 800, color: 'white',
          }}
        >
          AI
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800 }}>AI Delivery OS</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Your Software Delivery Platform</div>
        </div>
      </div>

      <h1 style={{ fontSize: 20, fontWeight: 900, marginBottom: 6 }}>Sign in</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 22 }}>
        Enter your credentials to continue.
      </p>

      <form onSubmit={handleSubmit}>
        <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          placeholder="admin@delivery.io"
          style={{
            width: '100%', height: 38,
            border: '1.5px solid var(--border)',
            borderRadius: 'var(--r-sm)',
            padding: '0 12px',
            fontSize: 14,
            marginBottom: 14,
            outline: 'none',
            fontFamily: 'inherit',
          }}
        />

        <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}>
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          placeholder="••••••••"
          style={{
            width: '100%', height: 38,
            border: '1.5px solid var(--border)',
            borderRadius: 'var(--r-sm)',
            padding: '0 12px',
            fontSize: 14,
            marginBottom: error ? 10 : 20,
            outline: 'none',
            fontFamily: 'inherit',
          }}
        />

        {error && (
          <p style={{ fontSize: 12.5, color: 'var(--red)', marginBottom: 14 }}>{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%', height: 40,
            background: 'var(--blue)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--r-sm)',
            fontSize: 14, fontWeight: 700,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? 'Signing in…' : 'Sign in →'}
        </button>
      </form>
    </div>
  )
}

export default function LoginPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
      }}
    >
      <Suspense fallback={<div style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Loading…</div>}>
        <LoginForm />
      </Suspense>
    </div>
  )
}
