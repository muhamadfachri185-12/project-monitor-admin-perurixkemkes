import type { Platform } from "@/features/projects/types"

// ==========================================
// REPORT FILTER
// ==========================================

export interface ReportFilter {
  platform?: Platform
  projectId?: string
  month?: number
  year?: number
  documentType?: string
  status?: "NOT_STARTED" | "IN_PROGRESS" | "DONE" | "CARRY_OVER"
  search?: string
}

// ==========================================
// REPORT SUMMARY
// ==========================================

export interface ReportSummary {
  totalDeliverables: number
  doneCount: number
  inProgressCount: number
  notStartedCount: number
  carryOverCount: number
  completionPercentage: number
}

// ==========================================
// REPORT DETAIL
// ==========================================

export interface ReportDetail {
  id: string
  name: string
  type: string
  status: "NOT_STARTED" | "IN_PROGRESS" | "DONE" | "CARRY_OVER"
  platform: Platform
  projectName: string
  monitoringMonth: number
  monitoringYear: number
  wordDocumentUrl: string | null
  pdfDocumentUrl: string | null
  picNames: string[]
}

// ==========================================
// REPORT DATA
// ==========================================

export interface ReportData {
  summary: ReportSummary
  details: ReportDetail[]
}
