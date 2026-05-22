import type { Project, StageId } from '@/types'

const STAGE_LABELS: Record<StageId, string> = {
  understand: 'Understand',
  build:      'Build',
  review:     'Review',
  launch:     'Launch',
  invoice:    'Invoice',
  reuse:      'Reuse',
}

const STAGE_COLORS: Record<StageId, { bg: string; color: string }> = {
  understand: { bg: 'var(--blue-soft)',   color: 'var(--blue)' },
  build:      { bg: 'var(--purple-soft)', color: 'var(--purple)' },
  review:     { bg: 'var(--green-soft)',  color: 'var(--green)' },
  launch:     { bg: '#f0f9ff',            color: '#0369a1' },
  invoice:    { bg: '#fffbeb',            color: '#b45309' },
  reuse:      { bg: 'var(--orange-soft)', color: 'var(--orange)' },
}

function ProjectCard({ project }: { project: Project }) {
  const stageColor = STAGE_COLORS[project.currentStage]
  return (
    <div
      style={{
        background: 'var(--white)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--r)',
        padding: '14px 16px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>{project.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
            {project.client} · {project.daysRunning} days
          </div>
        </div>
        <span
          style={{
            fontSize: 11, fontWeight: 700,
            padding: '2px 8px', borderRadius: 5,
            background: stageColor.bg, color: stageColor.color,
          }}
        >
          {STAGE_LABELS[project.currentStage]}
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ height: 6, background: 'var(--bg)', borderRadius: 3, overflow: 'hidden', marginBottom: 6 }}>
        <div
          style={{
            height: '100%',
            width: `${project.progressPct}%`,
            background: 'var(--blue)',
            borderRadius: 3,
            transition: 'width 0.3s',
          }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)' }}>
        <span>{project.progressPct}% complete</span>
        <span>{project.lastActivityLabel}</span>
      </div>
    </div>
  )
}

export function ProjectList({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <div style={{ padding: '32px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13.5 }}>
        No active projects. Start your first project above.
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {projects.map(p => <ProjectCard key={p.id} project={p} />)}
    </div>
  )
}
