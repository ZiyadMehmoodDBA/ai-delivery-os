import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { KPIRow } from '../kpi-row'
import type { DashboardKPIs } from '@/types'

const kpis: DashboardKPIs = {
  projectsRunning: 4,
  projectsDelivered: 12,
  currentCostLabel: '$12,400',
  solutionsSaved: 7,
}

describe('KPIRow', () => {
  it('renders all 4 KPI values', () => {
    render(<KPIRow kpis={kpis} />)
    expect(screen.getByText('4')).toBeDefined()
    expect(screen.getByText('12')).toBeDefined()
    expect(screen.getByText('$12,400')).toBeDefined()
    expect(screen.getByText('7')).toBeDefined()
  })

  it('renders all 4 KPI labels', () => {
    render(<KPIRow kpis={kpis} />)
    expect(screen.getByText('Projects Running')).toBeDefined()
    expect(screen.getByText('Projects Delivered')).toBeDefined()
    expect(screen.getByText('Current Cost')).toBeDefined()
    expect(screen.getByText('Reusable Solutions Saved')).toBeDefined()
  })
})
