"use client"

import { useState, useCallback, useEffect } from "react"

import type { DashboardMetrics, ProjectStatusDistribution } from "../types"

import { getDashboardMetrics, getProjectStatusDistribution } from "../services"

export function useDashboard() {
  const [stats, setStats] = useState<DashboardMetrics | null>(null)

  const [projectStatusDistribution, setProjectStatusDistribution] = useState<
    ProjectStatusDistribution[]
  >([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDashboardData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const [metrics, statusDistribution] = await Promise.all([
        getDashboardMetrics(),
        getProjectStatusDistribution(),
      ])

      setStats(metrics)
      setProjectStatusDistribution(statusDistribution)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch dashboard data",
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  return {
    stats,
    projectStatusDistribution,
    loading,
    error,
    refetch: fetchDashboardData,
  }
}
