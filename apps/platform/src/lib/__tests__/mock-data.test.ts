import { describe, it, expect } from 'vitest'
import { mockDashboard } from '../mock-data'

describe('mockDashboard', () => {
  it('has exactly 6 stages', () => {
    expect(mockDashboard.stages).toHaveLength(6)
  })

  it('stage ids are the canonical set in order', () => {
    const ids = mockDashboard.stages.map(s => s.id)
    expect(ids).toEqual(['understand','build','review','launch','invoice','reuse'])
  })

  it('all project progressPct are 0–100', () => {
    for (const p of mockDashboard.activeProjects) {
      expect(p.progressPct).toBeGreaterThanOrEqual(0)
      expect(p.progressPct).toBeLessThanOrEqual(100)
    }
  })

  it('kpis has all required fields', () => {
    const { kpis } = mockDashboard
    expect(typeof kpis.projectsRunning).toBe('number')
    expect(typeof kpis.projectsDelivered).toBe('number')
    expect(typeof kpis.currentCostLabel).toBe('string')
    expect(typeof kpis.solutionsSaved).toBe('number')
  })
})
