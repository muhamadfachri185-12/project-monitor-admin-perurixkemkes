export interface MonthlySummary {
  month: number
  year: number
  totalDeliverables: number
  doneCount: number
  inProgressCount: number
  notStartedCount: number
  carryOverCount: number
  completionPercentage: number
  documentTypeSummary: DocumentTypeSummary[]
  platformSummary: PlatformSummary[]
}

export interface DocumentTypeSummary{
    documentTypeId: string
    documentTypeName: string
    notStarted: number
    inProgress: number
    done: number
    carryOver: number
    total: number
}

export interface PlatformSummary {
    platform: 'SATUSEHAT_MOBILE' | 'SATUSEHAT_PLATFORM' | 'SATUSEHAT_PORTAL'
    platformName: string
    notStarted: number
    inProgress: number
    done: number
    carryOver: number
    total: number
}

export interface MonthlyComparison {
  currentMonth: number
  currentYear: number
  previousMonth: number
  previousYear: number
  currentSummary: MonthlySummary
  previousSummary: MonthlySummary
  changes: {
    totalDeliverables: number
    doneCount: number
    inProgressCount: number
    notStartedCount: number
    carryOverCount: number
    completionPercentage: number
  }
}

export interface MonthYear {
    month: number
    year: number
    label: string
}