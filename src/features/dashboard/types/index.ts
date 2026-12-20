export type ProjectStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "DONE"
  | "CARRY_OVER"

export interface DashboardMetrics {
  totalProjects: number
  activeProjects: number
  completedProjects: number
  notStartedProjects: number
  carryOverProjects: number
  totalDocuments: number
}

export interface ProjectStatusDistribution {
  status: ProjectStatus
  count: number
  percentage: number
}

export interface DashboardStats {
  metrics: DashboardMetrics
  projectStatusDistribution: ProjectStatusDistribution[]
}
