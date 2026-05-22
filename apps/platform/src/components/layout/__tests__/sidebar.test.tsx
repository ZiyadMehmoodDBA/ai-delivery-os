import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Sidebar } from '../sidebar'

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
}))

// Mock next/link
vi.mock('next/link', () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}))

describe('Sidebar', () => {
  it('renders all 6 nav items', () => {
    render(<Sidebar />)
    expect(screen.getByText('Dashboard')).toBeDefined()
    expect(screen.getByText('Projects')).toBeDefined()
    expect(screen.getByText('My Tasks')).toBeDefined()
    expect(screen.getByText('Approvals')).toBeDefined()
    expect(screen.getByText('Billing')).toBeDefined()
    expect(screen.getByText('Knowledge')).toBeDefined()
  })

  it('renders inline descriptions for each nav item', () => {
    render(<Sidebar />)
    expect(screen.getByText('Overview of all projects')).toBeDefined()
    expect(screen.getByText('Decisions waiting for you')).toBeDefined()
    expect(screen.getByText('Reusable solutions from past projects')).toBeDefined()
  })

  it('shows Approvals badge', () => {
    render(<Sidebar />)
    expect(screen.getByText('2 waiting')).toBeDefined()
  })
})
