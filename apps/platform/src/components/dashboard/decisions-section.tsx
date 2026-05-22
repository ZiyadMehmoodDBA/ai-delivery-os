import type { Decision } from '@/types'

function DecisionCard({ decision }: { decision: Decision }) {
  return (
    <div
      style={{
        background: 'var(--white)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--r)',
        padding: '14px 16px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 6 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>{decision.projectName}</div>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
          {decision.waitingDays}d waiting
        </span>
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginBottom: 12, lineHeight: 1.5 }}>
        {decision.description}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          style={{
            height: 34, padding: '0 16px',
            background: 'var(--green)', color: 'white',
            border: 'none', borderRadius: 'var(--r-sm)',
            fontSize: 13, fontWeight: 700, cursor: 'pointer',
          }}
        >
          ✅ Approve
        </button>
        <button
          style={{
            height: 34, padding: '0 14px',
            background: 'var(--bg)', border: '1px solid var(--border)',
            color: 'var(--text-secondary)',
            borderRadius: 'var(--r-sm)',
            fontSize: 13, fontWeight: 500, cursor: 'pointer',
          }}
        >
          See Details
        </button>
      </div>
    </div>
  )
}

export function DecisionsSection({ decisions }: { decisions: Decision[] }) {
  if (decisions.length === 0) return null

  return (
    <div>
      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: 'var(--text-primary)' }}>
        Needs Your Decision
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {decisions.map(d => <DecisionCard key={d.id} decision={d} />)}
      </div>
    </div>
  )
}
