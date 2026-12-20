"use server"

import { prisma } from "@/lib/prisma"
import type { Prisma } from "@/generated/prisma/client"

import type {
  ReportFilter,
  ReportSummary,
  ReportDetail,
  ReportData,
} from "../types"

// ==========================================
// GET REPORT DATA
// ==========================================

export async function getReportData(
  filters: ReportFilter,
): Promise<ReportData> {
  try {
    const where: Prisma.DocumentWhereInput = {}

    // Project filter
    if (filters.projectId) {
      where.projectId = filters.projectId
    }

    // Period filters
    if (filters.month !== undefined) {
      where.month = filters.month
    }

    if (filters.year !== undefined) {
      where.year = filters.year
    }

    // Platform filter through Project relation
    if (filters.platform) {
      where.project = {
        is: {
          platform: filters.platform,
        },
      }
    }

    // Document status
    if (filters.status) {
      where.status = filters.status
    }

    // Document type
    if (filters.documentType) {
      where.documentTypeId = filters.documentType
    }

    // Search
    const search = filters.search?.trim()

    if (search) {
      where.name = {
        contains: search,
        mode: "insensitive",
      }
    }

    // ==========================================
    // FETCH DOCUMENTS
    // ==========================================

    const documents = await prisma.document.findMany({
      where,
      select: {
        id: true,
        name: true,
        status: true,
        month: true,
        year: true,
        wordDocumentUrl: true,
        pdfDocumentUrl: true,

        project: {
          select: {
            name: true,
            platform: true,
          },
        },

        documentType: {
          select: {
            name: true,
          },
        },

        picAssignments: {
          select: {
            personnel: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },

      orderBy: {
        createdAt: "desc",
      },
    })

    // ==========================================
    // MAP PRISMA DATA TO REPORT DETAIL
    // ==========================================

    const details: ReportDetail[] = documents.map((doc) => ({
      id: doc.id,
      name: doc.name,
      type: doc.documentType.name,
      status: doc.status,
      platform: doc.project.platform,
      projectName: doc.project.name,
      monitoringMonth: doc.month,
      monitoringYear: doc.year,
      wordDocumentUrl: doc.wordDocumentUrl,
      pdfDocumentUrl: doc.pdfDocumentUrl,

      picNames: doc.picAssignments.map(
        (assignment) => assignment.personnel.name,
      ),
    }))

    // ==========================================
    // CALCULATE SUMMARY
    // ==========================================

    const totalDeliverables = details.length

    let doneCount = 0
    let inProgressCount = 0
    let notStartedCount = 0
    let carryOverCount = 0

    details.forEach((doc) => {
      switch (doc.status) {
        case "DONE":
          doneCount++
          break

        case "IN_PROGRESS":
          inProgressCount++
          break

        case "NOT_STARTED":
          notStartedCount++
          break

        case "CARRY_OVER":
          carryOverCount++
          break
      }
    })

    const completionPercentage =
      totalDeliverables > 0 ? (doneCount / totalDeliverables) * 100 : 0

    const summary: ReportSummary = {
      totalDeliverables,
      doneCount,
      inProgressCount,
      notStartedCount,
      carryOverCount,
      completionPercentage: Math.round(completionPercentage),
    }

    return {
      summary,
      details,
    }
  } catch (error) {
    console.error("Error fetching report data:", error)

    throw new Error(
      error instanceof Error ? error.message : "Failed to fetch report data",
    )
  }
}

// ==========================================
// CSV HELPER
// ==========================================

function escapeCsvCell(value: unknown): string {
  let text = String(value ?? "")

  // Prevent spreadsheet formula injection
  if (/^[\s]*[=+\-@]/.test(text)) {
    text = `'${text}`
  }

  // Escape double quotes
  text = text.replace(/"/g, '""')

  // Wrap cell in double quotes
  return `"${text}"`
}

// ==========================================
// EXPORT REPORT TO CSV
// ==========================================

export async function exportReportToCsv(
  filters: ReportFilter,
): Promise<string> {
  try {
    const { details } = await getReportData(filters)

    const headers = [
      "Platform",
      "Project",
      "Document Name",
      "Document Type",
      "Status",
      "Monitoring Month",
      "Monitoring Year",
      "PIC",
      "Word URL",
      "PDF URL",
    ]

    const rows = details.map((doc) => [
      doc.platform,
      doc.projectName,
      doc.name,
      doc.type,
      doc.status,
      doc.monitoringMonth,
      doc.monitoringYear,
      doc.picNames.join("; "),
      doc.wordDocumentUrl,
      doc.pdfDocumentUrl,
    ])

    const csvContent = [
      headers.map(escapeCsvCell).join(","),
      ...rows.map((row) => row.map(escapeCsvCell).join(",")),
    ].join("\r\n")

    return "\uFEFF" + csvContent
  } catch (error) {
    console.error("Error exporting report:", error)

    throw new Error(
      error instanceof Error ? error.message : "Failed to export report",
    )
  }
}
