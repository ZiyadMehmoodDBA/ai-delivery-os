import type { Stage, StageStatus } from '@/types'

const STAGE_STATUS_LABELS: Record<StageStatus, string> = {
  done:   'Completed',
  active: 'In progress…',
  idle:   'Waiting',
}

export function PipelineSummary({ stages }: { stages: Stage[] }) {
  return (
    <div
      style={{
        background: 'var(--white)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--r)',
        padding: '14px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 0,
        overflowX: 'auto',
      }}
    >
      {stages.map((stage, i) => (
        <div key={stage.id} style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px 8px 0',
              borderBottom: `3px solid ${stage.status === 'done' ? 'var(--green)' : stage.status === 'active' ? 'var(--blue)' : 'transparent'}`,
              whiteSpace: 'nowrap',
            }}
          >
            <div
              style={{
                width: 28, height: 28, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13,
                background: stage.status === 'done' ? 'var(--green-soft)' : stage.status === 'active' ? 'var(--blue-soft)' : 'var(--bg)',
                border: stage.status === 'idle' ? '1px solid var(--border)' : 'none',
              }}
            >
              {stage.status === 'done' ? '✓' : stage.icon}
            </div>
            <div>
              <div
                style={{
                  fontSize: 13, fontWeight: 600,
                  color: stage.status === 'done' ? 'var(--green)' : stage.status === 'active' ? 'var(--blue)' : 'var(--text-secondary)',
                }}
              >
                {stage.name}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: stage.status === 'done' ? 'var(--green)' : stage.status === 'active' ? 'var(--blue)' : 'var(--text-muted)',
                }}
              >
                {STAGE_STATUS_LABELS[stage.status]}
              </div>
            </div>
          </div>
          {i < stages.length - 1 && (
            <span style={{ color: 'var(--text-muted)', fontSize: 16, padding: '0 4px' }}>›</span>
          )}
        </div>
      ))}
    </div>
  )
}
