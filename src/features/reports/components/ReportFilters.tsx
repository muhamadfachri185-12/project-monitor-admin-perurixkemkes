"use client"

import { useState } from "react"

import type { ReportFilter } from "@/features/reports/types"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface ReportFiltersProps {
  onApply: (filters: ReportFilter) => void
  initialFilters?: ReportFilter
}

export function ReportFilters({
  onApply,
  initialFilters = {},
}: ReportFiltersProps) {
  const [platform, setPlatform] = useState(initialFilters.platform ?? "")
  const [projectId, setProjectId] = useState(initialFilters.projectId ?? "")
  const [month, setMonth] = useState(initialFilters.month?.toString() ?? "")
  const [year, setYear] = useState(initialFilters.year?.toString() ?? "")
  const [documentType, setDocumentType] = useState(
    initialFilters.documentType ?? "",
  )
  const [status, setStatus] = useState(initialFilters.status ?? "")
  const [search, setSearch] = useState(initialFilters.search ?? "")

  // ==========================================
  // APPLY FILTERS
  // ==========================================

  const applyFilters = () => {
    const newFilters: ReportFilter = {
      platform: platform ? (platform as ReportFilter["platform"]) : undefined,

      projectId: projectId || undefined,
      month: month ? Number(month) : undefined,
      year: year ? Number(year) : undefined,
      documentType: documentType || undefined,

      status: status ? (status as ReportFilter["status"]) : undefined,

      search: search.trim() || undefined,
    }

    onApply(newFilters)
  }

  // ==========================================
  // RESET FILTERS
  // ==========================================

  const resetFilters = () => {
    setPlatform("")
    setProjectId("")
    setMonth("")
    setYear("")
    setDocumentType("")
    setStatus("")
    setSearch("")

    onApply({})
  }

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className='border-b p-4'>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {/* PLATFORM */}
        <div>
          <label className='mb-1 block text-sm font-medium'>Platform</label>

          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
          >
            <option value=''>Semua Platform</option>
            <option value='SATUSEHAT_MOBILE'>SSM</option>
            <option value='SATUSEHAT_PLATFORM'>Platform</option>
            <option value='SATUSEHAT_PORTAL'>Portal</option>
          </select>
        </div>

        {/* PROJECT ID */}
        <div>
          <label className='mb-1 block text-sm font-medium'>Project ID</label>

          <Input
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            placeholder='Masukkan Project ID'
          />
        </div>

        {/* MONTH */}
        <div>
          <label className='mb-1 block text-sm font-medium'>Bulan</label>

          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
          >
            <option value=''>Semua Bulan</option>

            {[
              "Januari",
              "Februari",
              "Maret",
              "April",
              "Mei",
              "Juni",
              "Juli",
              "Agustus",
              "September",
              "Oktober",
              "November",
              "Desember",
            ].map((name, index) => (
              <option key={index + 1} value={index + 1}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {/* YEAR */}
        <div>
          <label className='mb-1 block text-sm font-medium'>Tahun</label>

          <Input
            type='number'
            min={2000}
            max={2100}
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder='Contoh: 2026'
          />
        </div>

        {/* DOCUMENT TYPE */}
        <div>
          <label className='mb-1 block text-sm font-medium'>
            Document Type ID
          </label>

          <Input
            value={documentType}
            onChange={(e) => setDocumentType(e.target.value)}
            placeholder='Masukkan Document Type ID'
          />
        </div>

        {/* STATUS */}
        <div>
          <label className='mb-1 block text-sm font-medium'>Status</label>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
          >
            <option value=''>Semua Status</option>
            <option value='NOT_STARTED'>Not Started</option>
            <option value='IN_PROGRESS'>In Progress</option>
            <option value='DONE'>Done</option>
            <option value='CARRY_OVER'>Carry Over</option>
          </select>
        </div>

        {/* SEARCH */}
        <div className='sm:col-span-2 lg:col-span-3'>
          <label className='mb-1 block text-sm font-medium'>Pencarian</label>

          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder='Cari berdasarkan nama dokumen...'
          />
        </div>
      </div>

      {/* ACTIONS */}
      <div className='mt-4 flex justify-end gap-2'>
        <Button variant='outline' onClick={resetFilters}>
          Reset
        </Button>

        <Button onClick={applyFilters}>Terapkan Filter</Button>
      </div>
    </div>
  )
}
