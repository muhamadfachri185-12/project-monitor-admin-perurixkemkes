"use client"

import { useState, useCallback, useEffect } from "react"

import type { MonthlySummary, MonthlyComparison, MonthYear } from "../types"

import {
  getMonthlySummary,
  getMonthlyComparison,
  getAvailableMonthsYears,
} from "../services"

export function useMonthlyTracking() {
  // Selected month and year
  const [currentMonth, setCurrentMonth] = useState<number | null>(null)
  const [currentYear, setCurrentYear] = useState<number | null>(null)

  // Monthly data
  const [summary, setSummary] = useState<MonthlySummary | null>(null)
  const [comparison, setComparison] = useState<MonthlyComparison | null>(null)

  // Loading states
  const [summaryLoading, setSummaryLoading] = useState(false)
  const [comparisonLoading, setComparisonLoading] = useState(false)
  const [searchLoading, setSearchLoading] = useState(false)

  const loading = summaryLoading || comparisonLoading

  // Error state
  const [error, setError] = useState<string | null>(null)

  // Available months and years
  const [availableMonthsYears, setAvailableMonthsYears] = useState<MonthYear[]>(
    [],
  )

  // Initialize current month and year
  useEffect(() => {
    const now = new Date()

    setCurrentMonth(now.getMonth() + 1)
    setCurrentYear(now.getFullYear())
  }, [])

  // Fetch available months/years
  const fetchAvailableMonthsYears = useCallback(async () => {
    setSearchLoading(true)

    try {
      const result = await getAvailableMonthsYears()
      setAvailableMonthsYears(result)

      console.log("Available periods:", result)
    } catch (error) {
      console.error("Error fetching available periods:", error)
    } finally {
      setSearchLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAvailableMonthsYears()
  }, [fetchAvailableMonthsYears])

  // Fetch monthly summary
  const fetchSummary = useCallback(async (month: number, year: number) => {
    setSummaryLoading(true)
    setError(null)

    try {
      const result = await getMonthlySummary(month, year)
      setSummary(result)
    } catch (err) {
      console.error("Error fetching monthly summary:", err)

      setError(
        err instanceof Error ? err.message : "Failed to fetch monthly summary",
      )
    } finally {
      setSummaryLoading(false)
    }
  }, [])

  // Fetch monthly comparison
  const fetchComparison = useCallback(async (month: number, year: number) => {
    let previousMonth = month - 1
    let previousYear = year

    // Handle January: previous month is December of previous year
    if (previousMonth < 1) {
      previousMonth = 12
      previousYear = year - 1
    }

    setComparisonLoading(true)
    setError(null)

    try {
      const result = await getMonthlyComparison(
        month,
        year,
        previousMonth,
        previousYear,
      )

      setComparison(result)
    } catch (err) {
      console.error("Error fetching monthly comparison:", err)

      setError(
        err instanceof Error
          ? err.message
          : "Failed to fetch monthly comparison",
      )
    } finally {
      setComparisonLoading(false)
    }
  }, [])

  // Change selected month/year
  const changeMonth = useCallback((month: number, year: number) => {
    setCurrentMonth(month)
    setCurrentYear(year)
  }, [])

  return {
    // State
    currentMonth,
    currentYear,
    summary,
    comparison,
    loading,
    summaryLoading,
    comparisonLoading,
    error,
    availableMonthsYears,
    searchLoading,

    // Actions
    fetchSummary,
    fetchComparison,
    fetchAvailableMonthsYears,
    changeMonth,
    setCurrentMonth,
    setCurrentYear,
  }
}
