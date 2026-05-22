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
    expect(screen.getByText('4')).toBeInTheDocument()
    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.getByText('$12,400')).toBeInTheDocument()
    expect(screen.getByText('7')).toBeInTheDocument()
  })

  it('renders all 4 KPI labels', () => {
    render(<KPIRow kpis={kpis} />)
    expect(screen.getByText('Projects Running')).toBeInTheDocument()
    expect(screen.getByText('Projects Delivered')).toBeInTheDocument()
    expect(screen.getByText('Current Cost')).toBeInTheDocument()
    expect(screen.getByText('Reusable Solutions Saved')).toBeInTheDocument()
  })
})
