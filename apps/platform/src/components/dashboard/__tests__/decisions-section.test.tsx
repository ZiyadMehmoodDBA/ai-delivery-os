import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { DecisionsSection } from '../decisions-section'
import type { Decision } from '@/types'

const decisions: Decision[] = [
  {
    id: 'dec-001',
    projectId: 'proj-003',
    projectName: 'Mobile App Redesign',
    client: 'TechCorp',
    type: 'launch',
    description: 'Review is complete — approve to start the launch.',
    waitingDays: 2,
  },
]

describe('DecisionsSection', () => {
  it('renders nothing when decisions is empty', () => {
    const { container } = render(<DecisionsSection decisions={[]} />)
    expect(container.firstChild).toBeNull()
  })

  it('renders project name and description', () => {
    render(<DecisionsSection decisions={decisions} />)
    expect(screen.getByText('Mobile App Redesign')).toBeInTheDocument()
    expect(screen.getByText('Review is complete — approve to start the launch.')).toBeInTheDocument()
  })

  it('renders Approve and See Details buttons', () => {
    render(<DecisionsSection decisions={decisions} />)
    expect(screen.getByText('✅ Approve')).toBeInTheDocument()
    expect(screen.getByText('See Details')).toBeInTheDocument()
  })
})
