'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

interface NavItem {
  href:  string
  icon:  string
  label: string
  desc:  string
  badge?: string
}

const NAV_ITEMS: NavItem[] = [
  { href: '/dashboard', icon: '🏠', label: 'Dashboard',  desc: 'Overview of all projects' },
  { href: '/projects',  icon: '📁', label: 'Projects',   desc: 'All software work in delivery' },
  { href: '/tasks',     icon: '📋', label: 'My Tasks',   desc: 'Things assigned to you' },
  { href: '/approvals', icon: '✅', label: 'Approvals',  desc: 'Decisions waiting for you', badge: '2 waiting' },
  { href: '/billing',   icon: '💰', label: 'Billing',    desc: 'Invoices and project costs' },
  { href: '/knowledge', icon: '📚', label: 'Knowledge',  desc: 'Reusable solutions from past projects' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside
      style={{
        width: 'var(--sidebar-w)',
        background: 'var(--white)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '12px 10px 16px',
        flexShrink: 0,
        overflowY: 'auto',
        height: '100%',
      }}
    >
      {NAV_ITEMS.map(item => {
        const active = pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              padding: '8px 10px 9px',
              borderRadius: 'var(--r-sm)',
              textDecoration: 'none',
              background: active ? 'var(--blue-soft)' : 'transparent',
              marginBottom: 2,
              transition: 'background 0.1s',
            }}
          >
            <span style={{ fontSize: 15, width: 18, textAlign: 'center', flexShrink: 0, marginTop: 1 }}>
              {item.icon}
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1, flex: 1 }}>
              <span
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: active ? 'var(--blue)' : 'var(--text-secondary)',
                }}
              >
                {item.label}
              </span>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.3, marginTop: 1 }}>
                {item.desc}
              </span>
              {item.badge && (
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: 10,
                    fontWeight: 700,
                    background: 'var(--orange-soft)',
                    color: 'var(--orange)',
                    padding: '1px 6px',
                    borderRadius: 8,
                    width: 'fit-content',
                    marginTop: 2,
                  }}
                >
                  {item.badge}
                </span>
              )}
            </div>
          </Link>
        )
      })}
    </aside>
  )
}
