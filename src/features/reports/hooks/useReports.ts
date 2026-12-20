"use client"

// ==========================================
// IMPORTS
// ==========================================

import { useState, useCallback } from "react"

import type { ReportFilter, ReportData } from "../types"

import { getReportData, exportReportToCsv } from "../services"

// ==========================================
// USE REPORTS
// ==========================================

export function useReports() {
  const [data, setData] = useState<ReportData | null>(null)
  const [loading, setLoading] = useState(false)
  const [exportLoading, setExportLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [filters, setFilters] = useState<ReportFilter>({})

  // ==========================================
  // LOAD REPORT
  // ==========================================

  const loadReport = useCallback(async (newFilters: ReportFilter) => {
    setLoading(true)
    setError(null)

    try {
      const result = await getReportData(newFilters)

      setData(result)
      setFilters(newFilters)
    } catch (err) {
      console.error("Error loading report:", err)

      setError(err instanceof Error ? err.message : "Failed to load report")
    } finally {
      setLoading(false)
    }
  }, [])

  // ==========================================
  // EXPORT REPORT TO CSV
  // ==========================================

  const handleExport = useCallback(async () => {
    if (!data || data.details.length === 0) {
      setError("Tidak ada data laporan untuk diekspor")
      return
    }

    setExportLoading(true)
    setError(null)

    try {
      const csvContent = await exportReportToCsv(filters)

      // Convert CSV string into Blob
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })

      // Create download URL
      const url = window.URL.createObjectURL(blob)

      // Create temporary download element
      const link = document.createElement("a")

      link.href = url
      link.download = `project-monitoring-${
        new Date().toISOString().split("T")[0]
      }.csv`

      document.body.appendChild(link)
      link.click()

      // Cleanup
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error("Error exporting report:", err)

      setError(err instanceof Error ? err.message : "Failed to export report")
    } finally {
      setExportLoading(false)
    }
  }, [filters, data])

  // ==========================================
  // RETURN
  // ==========================================

  return {
    data,
    loading,
    exportLoading,
    error,
    filters,
    setFilters,
    loadReport,
    handleExport,
  }
}
