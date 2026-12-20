"use server"

import { prisma } from "@/lib/prisma"
import type { Platform } from "@/features/projects/types"

import type {
  MonthlySummary,
  DocumentTypeSummary,
  PlatformSummary,
  MonthlyComparison,
  MonthYear,
} from "../types"

import { getMonthYearLabel } from "../utils/date"

// === PLATFORM HELPER ===

function getPlatformName(platform: Platform): string {
  switch (platform) {
    case "SATUSEHAT_MOBILE":
      return "SSM"
    case "SATUSEHAT_PLATFORM":
      return "Platform"
    case "SATUSEHAT_PORTAL":
      return "Portal"
    default:
      return platform
  }
}

// === MONTHLY SUMMARY CALCULATION ===

export async function getMonthlySummary(
  month: number,
  year: number,
): Promise<MonthlySummary> {
  try {
    const documents = await prisma.document.findMany({
      where: {
        month,
        year,
      },
      select: {
        status: true,
        documentTypeId: true,
        documentType: {
          select: {
            name: true,
          },
        },
        project: {
          select: {
            platform: true,
          },
        },
      },
    })

    let totalDeliverables = 0
    let doneCount = 0
    let inProgressCount = 0
    let notStartedCount = 0
    let carryOverCount = 0

    const typeMap = new Map<
      string,
      {
        name: string
        notStarted: number
        inProgress: number
        done: number
        carryOver: number
        total: number
      }
    >()

    const platformMap = new Map<
      Platform,
      {
        name: string
        notStarted: number
        inProgress: number
        done: number
        carryOver: number
        total: number
      }
    >()

    documents.forEach((doc) => {
      totalDeliverables++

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

      // Document Type Summary
      const typeKey = doc.documentTypeId

      const typeData = typeMap.get(typeKey) || {
        name: doc.documentType.name,
        notStarted: 0,
        inProgress: 0,
        done: 0,
        carryOver: 0,
        total: 0,
      }

      typeData.total++

      switch (doc.status) {
        case "DONE":
          typeData.done++
          break
        case "IN_PROGRESS":
          typeData.inProgress++
          break
        case "NOT_STARTED":
          typeData.notStarted++
          break
        case "CARRY_OVER":
          typeData.carryOver++
          break
      }

      typeMap.set(typeKey, typeData)

      // Platform Summary
      const platformKey = doc.project.platform

      const platformData = platformMap.get(platformKey) || {
        name: getPlatformName(platformKey),
        notStarted: 0,
        inProgress: 0,
        done: 0,
        carryOver: 0,
        total: 0,
      }

      platformData.total++

      switch (doc.status) {
        case "DONE":
          platformData.done++
          break
        case "IN_PROGRESS":
          platformData.inProgress++
          break
        case "NOT_STARTED":
          platformData.notStarted++
          break
        case "CARRY_OVER":
          platformData.carryOver++
          break
      }

      platformMap.set(platformKey, platformData)
    })

    const completionPercentage =
      totalDeliverables > 0 ? (doneCount / totalDeliverables) * 100 : 0

    const documentTypeSummary: DocumentTypeSummary[] = Array.from(
      typeMap.entries(),
    ).map(([documentTypeId, item]) => ({
      documentTypeId,
      documentTypeName: item.name,
      notStarted: item.notStarted,
      inProgress: item.inProgress,
      done: item.done,
      carryOver: item.carryOver,
      total: item.total,
    }))

    const platformSummary: PlatformSummary[] = Array.from(
      platformMap.entries(),
    ).map(([platform, item]) => ({
      platform,
      platformName: item.name,
      notStarted: item.notStarted,
      inProgress: item.inProgress,
      done: item.done,
      carryOver: item.carryOver,
      total: item.total,
    }))

    return {
      month,
      year,
      totalDeliverables,
      doneCount,
      inProgressCount,
      notStartedCount,
      carryOverCount,
      completionPercentage: Math.round(completionPercentage),
      documentTypeSummary,
      platformSummary,
    }
  } catch (error) {
    console.error("Error fetching monthly summary:", error)

    throw new Error(
      error instanceof Error
        ? error.message
        : "Unknown error while fetching monthly summary",
    )
  }
}

// === MONTHLY COMPARISON ===

export async function getMonthlyComparison(
  currentMonth: number,
  currentYear: number,
  previousMonth: number,
  previousYear: number,
): Promise<MonthlyComparison> {
  try {
    const currentSummary = await getMonthlySummary(currentMonth, currentYear)

    const previousSummary = await getMonthlySummary(previousMonth, previousYear)

    const changes = {
      totalDeliverables:
        currentSummary.totalDeliverables - previousSummary.totalDeliverables,

      doneCount: currentSummary.doneCount - previousSummary.doneCount,

      inProgressCount:
        currentSummary.inProgressCount - previousSummary.inProgressCount,

      notStartedCount:
        currentSummary.notStartedCount - previousSummary.notStartedCount,

      carryOverCount:
        currentSummary.carryOverCount - previousSummary.carryOverCount,

      completionPercentage:
        currentSummary.completionPercentage -
        previousSummary.completionPercentage,
    }

    return {
      currentMonth,
      currentYear,
      previousMonth,
      previousYear,
      currentSummary,
      previousSummary,
      changes,
    }
  } catch (error) {
    console.error("Error fetching monthly comparison:", error)

    throw new Error(
      error instanceof Error
        ? error.message
        : "Unknown error while fetching monthly comparison",
    )
  }
}

// === GET AVAILABLE MONTHS YEARS ===

export async function getAvailableMonthsYears(): Promise<MonthYear[]> {
  try {
    const allPeriods = await prisma.document.findMany({
      distinct: ["month", "year"],
      orderBy: [{ year: "desc" }, { month: "desc" }],
      select: {
        month: true,
        year: true,
      },
    })

    return allPeriods.map((period) => ({
      month: period.month,
      year: period.year,
      label: getMonthYearLabel(period.month, period.year),
    }))
  } catch (error) {
    console.error("Error fetching available months/years:", error)

    throw new Error(
      error instanceof Error
        ? error.message
        : "Unknown error while fetching available months/years",
    )
  }
}
