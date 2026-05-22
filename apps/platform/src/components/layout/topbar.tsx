import { auth } from '@/auth'

interface TopbarProps {
  breadcrumbs?: { label: string; href?: string }[]
}

export async function Topbar({ breadcrumbs = [] }: TopbarProps) {
  const session = await auth()
  const initials = session?.user?.name
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? 'U'

  return (
    <header
      style={{
        height: 'var(--topbar-h)',
        background: 'var(--white)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        gap: 14,
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, width: 'var(--sidebar-w)', flexShrink: 0 }}>
        <div
          style={{
            width: 30, height: 30,
            background: 'linear-gradient(135deg,#2563eb,#818cf8)',
            borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 800, color: 'white',
            boxShadow: '0 2px 8px rgba(37,99,235,.28)',
          }}
        >
          AI
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>AI Delivery OS</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 1 }}>Your Software Delivery Platform</div>
        </div>
      </div>

      {/* Breadcrumbs */}
      {breadcrumbs.length > 0 && (
        <nav style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {i > 0 && <span style={{ color: 'var(--text-muted)' }}>›</span>}
              <span style={i === breadcrumbs.length - 1 ? { fontWeight: 600, color: 'var(--text-primary)' } : {}}>
                {crumb.label}
              </span>
            </span>
          ))}
        </nav>
      )}

      {/* Avatar */}
      <div style={{ marginLeft: 'auto' }}>
        <div
          style={{
            width: 28, height: 28,
            borderRadius: '50%',
            background: 'linear-gradient(135deg,#2563eb,#818cf8)',
            fontSize: 10, fontWeight: 700, color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          {initials}
        </div>
      </div>
    </header>
  )
}
