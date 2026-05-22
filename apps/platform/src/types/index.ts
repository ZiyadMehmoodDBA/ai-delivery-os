export type StageId = 'understand' | 'build' | 'review' | 'launch' | 'invoice' | 'reuse'
export type StageStatus = 'done' | 'active' | 'idle'

export interface Stage {
  id: StageId
  name: string
  icon: string
  status: StageStatus
}

export type ProjectStatus = 'active' | 'completed' | 'paused'

export interface Project {
  id: string
  name: string
  client: string
  currentStage: StageId
  progressPct: number        // 0–100
  status: ProjectStatus
  lastActivityLabel: string  // e.g. "2 hours ago"
  daysRunning: number
}

export interface Decision {
  id: string
  projectId: string
  projectName: string
  client: string
  type: 'launch' | 'invoice' | 'plan'
  description: string        // one sentence, plain English
  waitingDays: number
}

export interface DashboardKPIs {
  projectsRunning: number
  projectsDelivered: number
  currentCostLabel: string   // e.g. "$12,400"
  solutionsSaved: number
}

export interface DashboardData {
  userName: string
  kpis: DashboardKPIs
  stages: Stage[]
  activeProjects: Project[]
  decisions: Decision[]
  recentProjects: Project[]  // "continue where you left off" — last 3 touched
}
