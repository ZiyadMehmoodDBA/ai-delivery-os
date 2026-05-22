import type { DashboardKPIs } from '@/types'

interface KPICardProps {
  label: string
  value: string | number
}

function KPICard({ label, value }: KPICardProps) {
  return (
    <div
      style={{
        background: 'var(--white)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--r)',
        padding: '14px 16px',
        flex: 1,
      }}
    >
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--text-primary)' }}>
        {value}
      </div>
    </div>
  )
}

export function KPIRow({ kpis }: { kpis: DashboardKPIs }) {
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <KPICard label="Projects Running"      value={kpis.projectsRunning} />
      <KPICard label="Projects Delivered"    value={kpis.projectsDelivered} />
      <KPICard label="Current Cost"          value={kpis.currentCostLabel} />
      <KPICard label="Reusable Solutions Saved" value={kpis.solutionsSaved} />
    </div>
  )
}
