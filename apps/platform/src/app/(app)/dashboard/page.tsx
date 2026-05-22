import { auth } from '@/auth'
import { mockDashboard } from '@/lib/mock-data'
import { KPIRow } from '@/components/dashboard/kpi-row'
import { PipelineSummary } from '@/components/dashboard/pipeline-summary'
import { ProjectList } from '@/components/dashboard/project-list'
import { DecisionsSection } from '@/components/dashboard/decisions-section'

export default async function DashboardPage() {
  const session = await auth()
  const data = mockDashboard
  const firstName = session?.user?.name?.split(' ')[0] ?? 'there'

  return (
    <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* Greeting + search */}
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 900, marginBottom: 6 }}>
          Good afternoon, {firstName} 👋
        </h1>
        <input
          type="text"
          placeholder="What would you like to build or find?"
          style={{
            width: '100%', maxWidth: 480,
            height: 38,
            border: '1px solid var(--border)',
            borderRadius: 'var(--r-sm)',
            padding: '0 14px',
            fontSize: 13.5,
            background: 'var(--bg)',
            color: 'var(--text-primary)',
            outline: 'none',
            fontFamily: 'inherit',
          }}
        />
      </div>

      {/* KPI row */}
      <KPIRow kpis={data.kpis} />

      {/* Pipeline summary */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: 'var(--text-primary)' }}>
          Delivery Pipeline
        </div>
        <PipelineSummary stages={data.stages} />
      </div>

      {/* Decisions */}
      {data.decisions.length > 0 && (
        <DecisionsSection decisions={data.decisions} />
      )}

      {/* Active projects */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: 'var(--text-primary)' }}>
          Active Projects
        </div>
        <ProjectList projects={data.activeProjects} />
      </div>

      {/* Continue where you left off */}
      {data.recentProjects.length > 0 && (
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: 'var(--text-primary)' }}>
            Continue where you left off
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {data.recentProjects.map(p => (
              <div
                key={p.id}
                style={{
                  background: 'var(--white)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--r)',
                  padding: '12px 14px',
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                    {p.currentStage.charAt(0).toUpperCase() + p.currentStage.slice(1)} · {p.progressPct}%
                  </div>
                </div>
                <span style={{ color: 'var(--blue)', fontSize: 18 }}>›</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}
