export type Platform =
  | "SATUSEHAT_MOBILE"
  | "SATUSEHAT_PLATFORM"
  | "SATUSEHAT_PORTAL"

export type ProjectStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "DONE"
  | "CARRY_OVER"

export type PersonnelStatus = "ACTIVE" | "INACTIVE"

export interface PersonnelSummary {
  id: string
  name: string
  position: string
  status: PersonnelStatus
}

export interface ProjectPICSummary {
  personnelId: string
  personnel: PersonnelSummary
}

export interface Project {
  id: string
  name: string
  month: number
  year: number
  platform: Platform
  status: ProjectStatus
  description: string | null
  notes: string | null
  createdAt: Date
  updatedAt: Date
}

export interface ProjectListItem extends Project {
  picAssignments: ProjectPICSummary[]
  _count: {
    documents: number
  }
}

export interface ProjectDetail extends Project {
  picAssignments: ProjectPICSummary[]
  documents: {
    id: string
    name: string
    status: string
  }[]
}

export interface CreateProjectInput {
  name: string
  month: number
  year: number
  platform: Platform
  projectPicIds: string[]
  status?: ProjectStatus
  description?: string
  notes?: string
}

export interface UpdateProjectInput {
  name?: string
  month?: number
  year?: number
  platform?: Platform
  projectPicIds?: string[]
  status?: ProjectStatus
  description?: string | null
  notes?: string | null
}

export interface ProjectFilters {
  search?: string
  platform?: Platform | "ALL"
  status?: ProjectStatus | "ALL"
  month?: number
  year?: number
}
