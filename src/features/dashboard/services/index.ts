"use server"

import { prisma } from "@/lib/prisma"
import type {
  DashboardMetrics,
  ProjectStatus,
  ProjectStatusDistribution,
} from "../types"

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  try {
    const [
      totalProjects,
      activeProjects,
      completedProjects,
      notStartedProjects,
      carryOverProjects,
      totalDocuments,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({
        where: { status: "IN_PROGRESS" },
      }),
      prisma.project.count({
        where: { status: "DONE" },
      }),
      prisma.project.count({
        where: { status: "NOT_STARTED" },
      }),
      prisma.project.count({
        where: { status: "CARRY_OVER" },
      }),
      prisma.document.count(),
    ])

    return {
      totalProjects,
      activeProjects,
      completedProjects,
      notStartedProjects,
      carryOverProjects,
      totalDocuments,
    }
  } catch (error) {
    console.error("Error fetching dashboard metrics:", error)
    throw error
  }
}

export async function getProjectStatusDistribution(): Promise<
  ProjectStatusDistribution[]
> {
  try {
    const statusGroups = await prisma.project.groupBy({
      by: ["status"],
      _count: {
        _all: true,
      },
    })

    const totalProjects = statusGroups.reduce(
      (total, item) => total + item._count._all,
      0,
    )

    const statuses: ProjectStatus[] = [
      "NOT_STARTED",
      "IN_PROGRESS",
      "DONE",
      "CARRY_OVER",
    ]

    return statuses.map((status) => {
      const existingGroup = statusGroups.find((item) => item.status === status)

      const count = existingGroup?._count._all ?? 0

      return {
        status,
        count,
        percentage:
          totalProjects > 0 ? Math.round((count / totalProjects) * 100) : 0,
      }
    })
  } catch (error) {
    console.error("Error fetching project status distribution:", error)
    throw error
  }
}
