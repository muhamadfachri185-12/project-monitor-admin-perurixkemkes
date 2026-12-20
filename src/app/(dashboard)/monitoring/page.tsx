"use client"

import { useEffect } from "react"
import { useMonitoringStore } from "@/features/monitoring/stores/useMonitoringStore"
import DocumentTypeBreakdown from "@/features/monitoring/components/DocumentTypeBreakdown"
import DocumentMonitoringTable from "@/features/monitoring/components/DocumentMonitoringTable"
import PlatformBreakdown from "@/features/monitoring/components/PlatformBreakdown"
import MonthlyProgressChart from "@/features/monitoring/components/MonthlyProgressChart"
import MonthlyComparison from "@/features/monitoring/components/MonthlyComparison"

export default function MonitoringPage() {
  const {
    monitoring,
    filters,
    isLoading,
    error,
    fetchMonitoring,
    setFilters,
    resetTableFilters,
  } = useMonitoringStore()

  useEffect(() => {
    fetchMonitoring()
  }, [filters, fetchMonitoring])

  const statusCards = [
    {
      label: "Not Started",
      value: monitoring?.summary.notstarted ?? 0,
      color: "text-gray-600",
    },
    {
      label: "In Progress",
      value: monitoring?.summary.inProgress ?? 0,
      color: "text-blue-600",
    },
    {
      label: "Done",
      value: monitoring?.summary.done ?? 0,
      color: "text-green-600",
    },
    {
      label: "Carry Over",
      value: monitoring?.summary.carryOver ?? 0,
      color: "text-orange-600",
    },
  ]

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  return (
    <div className='space-y-6'>
      {/* PAGE HEADER */}
      <div>
        <h1 className='text-2xl font-bold'>Monitoring Dashboard</h1>
        <p className='text-sm text-muted-foreground'>
          Monitor document progress across SATUSEHAT platforms.
        </p>
      </div>

      {/* FILTERS */}
      <div className='flex flex-wrap gap-3'>
        <select
          className='rounded-md border px-3 py-2 text-sm'
          value={filters.month}
          onChange={(e) => setFilters({ month: Number(e.target.value) })}
        >
          {months.map((month, index) => (
            <option key={index + 1} value={index + 1}>
              {month}
            </option>
          ))}
        </select>

        <select
          className='rounded-md border px-3 py-2 text-sm'
          value={filters.year}
          onChange={(e) => setFilters({ year: Number(e.target.value) })}
        >
          {[2025, 2026, 2027].map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        <select
          className='rounded-md border px-3 py-2 text-sm'
          value={filters.platform ?? ""}
          onChange={(e) =>
            setFilters({
              platform: e.target.value
                ? (e.target.value as typeof filters.platform)
                : undefined,
            })
          }
        >
          <option value=''>All Platforms</option>
          <option value='SATUSEHAT_PLATFORM'>SATUSEHAT Platform</option>
          <option value='SATUSEHAT_PORTAL'>SATUSEHAT Portal</option>
          <option value='SATUSEHAT_MOBILE'>SATUSEHAT Mobile</option>
        </select>
      </div>

      {/* LOADING & ERROR */}
      {isLoading && (
        <p className='text-sm text-muted-foreground'>
          Loading monitoring data...
        </p>
      )}

      {error && (
        <div className='rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-600'>
          {error}
        </div>
      )}

      {/* SUMMARY */}
      {!isLoading && monitoring && (
        <>
          {/* STATUS CARDS */}
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {statusCards.map((card) => (
              <div
                key={card.label}
                className='rounded-xl border bg-card p-5 shadow-sm'
              >
                <p className='text-sm text-muted-foreground'>{card.label}</p>
                <p className={`mt-2 text-3xl font-bold ${card.color}`}>
                  {card.value}
                </p>
              </div>
            ))}
          </div>

          {/* COMPLETION */}
          <div className='rounded-xl border bg-card p-5 shadow-sm'>
            <div className='flex items-center justify-between'>
              <h2 className='font-semibold'>Completion Progress</h2>
              <span className='text-2xl font-bold'>
                {monitoring.summary.completionPercentage}%
              </span>
            </div>

            <div className='mt-4 h-3 overflow-hidden rounded-full bg-muted'>
              <div
                className='h-full rounded-full bg-green-500 transition-all'
                style={{
                  width: `${monitoring.summary.completionPercentage}%`,
                }}
              />
            </div>

            <p className='mt-2 text-sm text-muted-foreground'>
              {monitoring.summary.done} of {monitoring.summary.total} documents
              completed
            </p>
          </div>

          {/* TOTAL DOCUMENTS */}
          <div className='rounded-xl border bg-card p-5 shadow-sm'>
            <p className='text-sm text-muted-foreground'>Total Documents</p>
            <p className='mt-2 text-3xl font-bold'>
              {monitoring.summary.total}
            </p>
          </div>

          {/* DOCUMENT TYPE BREAKDOWN */}
          <DocumentTypeBreakdown
            data={monitoring.byDocumentType}
            onStatusClick={(documentTypeId, status) => {
              setFilters({
                documentTypeId,
                status,
              })
            }}
          />

          {/* PLATFORM BREAKDOWN */}
          <PlatformBreakdown data={monitoring.byPlatform} />

          {/* MONTHLY PROGRESS CHART */}
          <MonthlyProgressChart data={monitoring.monthlyProgress} />

          {/* MONTHLY COMPARISON CHART */}
          <MonthlyComparison data={monitoring.monthlyProgress} />

          {/* DOCUMENT MONITORING  */}
          <DocumentMonitoringTable
            documents={monitoring.documents}
            filters={filters}
            documentTypes={monitoring.byDocumentType}
            onFilterChange={setFilters}
            onReset={resetTableFilters}
          />
        </>
      )}

      {/* EMPTY STATE */}
      {!isLoading && !error && !monitoring && (
        <p className='text-sm text-muted-foreground'>
          No monitoring data available.
        </p>
      )}
    </div>
  )
}
