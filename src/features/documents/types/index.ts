export type DocumentPlatform =
  | "SATUSEHAT_MOBILE"
  | "SATUSEHAT_PLATFORM"
  | "SATUSEHAT_PORTAL"

export type DocumentStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "DONE"
  | "CARRY_OVER"

// ==========================================
// DOCUMENT MONITORING FILTERS
// ==========================================
export interface DocumentMonitoringFilters {
  month: number
  year: number
  platform?: DocumentPlatform
  documentTypeId?: string
  status?: DocumentStatus
  search?: string
}

export interface DocumentStatusSummary {
  notstarted: number
  inProgress: number
  done: number
  carryOver: number
}

export interface DocumentTypeBreakdown {
  documentTypeId: string
  documentTypeName: string
  total: number
  statuses: DocumentStatusSummary
}

export interface PlatformBreakdown {
  platform: DocumentPlatform
  total: number
  statuses: DocumentStatusSummary
}

export interface DocumentMonitoringResult {
  period: {
    month: number
    year: number
  }
  summary: DocumentStatusSummary & {
    total: number
    completionPercentage: number
  }
  byDocumentType: DocumentTypeBreakdown[]
  byPlatform: PlatformBreakdown[]
  documents: Document[]
  monthlyProgress: MonthlyProgress[]
}

// ==========================================
// DOCUMENT PIC
// ==========================================

export interface DocumentPIC {
  personnelId: string
  personnel: {
    id: string
    name: string
    position: string
  }
}

// ==========================================
// DOCUMENT TYPE
// ==========================================

export interface DocumentType {
  id: string
  name: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface CreateDocumentTypeInput {
  name: string
}

export interface UpdateDocumentTypeInput {
  id: string
  name?: string
  isActive?: boolean
}

// ==========================================
// DOCUMENT PROJECT
// ==========================================

export interface DocumentProject {
  id: string
  name: string
  platform: DocumentPlatform
}

// ==========================================
// DOCUMENT
// ==========================================

export interface Document {
  id: string
  projectId: string
  documentTypeId: string
  name: string

  month: number
  year: number

  wordDocumentUrl: string | null
  pdfDocumentUrl: string | null

  status: DocumentStatus

  description: string | null
  notes: string | null

  project: DocumentProject
  documentType: DocumentType
  picAssignments: DocumentPIC[]

  createdAt: Date
  updatedAt: Date
}

// ==========================================
// DOCUMENT INPUT
// ==========================================

export interface CreateDocumentInput {
  projectId: string
  documentTypeId: string
  name: string

  month: number
  year: number

  wordDocumentUrl?: string
  pdfDocumentUrl?: string

  status?: DocumentStatus

  description?: string
  notes?: string

  personnelIds: string[]
}

export interface UpdateDocumentInput extends CreateDocumentInput {
  id: string
}

export interface MonthlyProgress {
  month: number
  total: number
  statuses: DocumentStatusSummary
  completionPercentage: number
}

