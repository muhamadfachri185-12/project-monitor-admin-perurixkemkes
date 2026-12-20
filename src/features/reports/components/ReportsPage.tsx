"use client"

import { useEffect } from "react"

import { useReports } from "@/features/reports/hooks/useReports"

import { ReportFilters } from "@/features/reports/components/ReportFilters"
import { ReportTable } from "@/features/reports/components/ReportTable"

import { Button } from "@/components/ui/button"

import type { ReportFilter } from "@/features/reports/types"

export default function ReportsPage() {
  const {
    data,
    loading,
    exportLoading,
    error,
    filters,
    loadReport,
    handleExport,
  } = useReports()

  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {
    loadReport({})
  }, [loadReport])

  // ==========================================
  // APPLY FILTERS
  // ==========================================

  const handleApplyFilters = (newFilters: ReportFilter) => {
    loadReport(newFilters)
  }

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className='space-y-6 p-6'>
      {/* PAGE HEADER */}
      <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight'>Reports</h1>

          <p className='mt-1 text-sm text-muted-foreground'>
            Monitor and analyze project deliverables.
          </p>
        </div>

        <Button
          onClick={handleExport}
          disabled={exportLoading || loading || !data?.details.length}
        >
          {exportLoading ? "Exporting..." : "Export CSV"}
        </Button>
      </div>

      {/* FILTER SECTION */}
      <div className='rounded-lg border bg-white'>
        <ReportFilters initialFilters={filters} onApply={handleApplyFilters} />
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className='rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-600'>
          {error}
        </div>
      )}

      {/* LOADING STATE */}
      {loading && (
        <div className='rounded-lg border p-8 text-center'>
          <p className='text-sm text-muted-foreground'>
            Loading report data...
          </p>
        </div>
      )}

      {/* REPORT CONTENT */}
      {!loading && data && (
        <div className='space-y-6'>
          {data.details.length > 0 ? (
            <ReportTable summary={data.summary} details={data.details} />
          ) : (
            <div className='rounded-lg border p-10 text-center'>
              <h3 className='font-semibold'>No Reports Found</h3>

              <p className='mt-2 text-sm text-muted-foreground'>
                Tidak ada data laporan yang sesuai dengan filter.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
