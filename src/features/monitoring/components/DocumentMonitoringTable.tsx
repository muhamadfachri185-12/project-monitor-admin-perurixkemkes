import Link from "next/link"
import { useEffect, useState } from "react"

import type {
  Document,
  DocumentStatus,
  DocumentMonitoringFilters,
  DocumentTypeBreakdown,
} from "@/features/documents/types"

interface DocumentMonitoringTableProps {
  documents: Document[]
  filters: DocumentMonitoringFilters
  documentTypes: DocumentTypeBreakdown[]
  onFilterChange: (filters: Partial<DocumentMonitoringFilters>) => void
  onReset: () => void
}

const statusConfig: Record<
  DocumentStatus,
  { label: string; className: string }
> = {
  NOT_STARTED: {
    label: "Not Started",
    className: "bg-gray-100 text-gray-700",
  },
  IN_PROGRESS: {
    label: "In Progress",
    className: "bg-blue-100 text-blue-700",
  },
  DONE: {
    label: "Done",
    className: "bg-green-100 text-green-700",
  },
  CARRY_OVER: {
    label: "Carry Over",
    className: "bg-orange-100 text-orange-700",
  },
}

export default function DocumentMonitoringTable({
  documents,
  filters,
  documentTypes,
  onFilterChange,
  onReset,
}: DocumentMonitoringTableProps) {
  const hasActiveTableFilters = Boolean(
    filters.documentTypeId || filters.status || filters.search,
  )

  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  const totalPages = Math.ceil(documents.length / pageSize)

  const paginatedDocuments = documents.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  useEffect(() => {
    setCurrentPage(1)
  }, [
    filters.month,
    filters.year,
    filters.platform,
    filters.documentTypeId,
    filters.status,
    filters.search,
  ])

  return (
    <div className='rounded-xl border bg-card shadow-sm'>
      {/* HEADER */}
      <div className='border-b p-5'>
        <h2 className='font-semibold'>Document Monitoring</h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          Monitor and track document progress for the selected period.
        </p>
      </div>

      {/* FILTERS */}
      <div className='flex flex-col gap-3 border-b p-5 md:flex-row'>
        <input
          type='text'
          placeholder='Search document or project...'
          value={filters.search ?? ""}
          onChange={(e) =>
            onFilterChange({ search: e.target.value || undefined })
          }
          className='w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary md:max-w-sm'
        />

        <select
          value={filters.documentTypeId ?? ""}
          onChange={(e) =>
            onFilterChange({
              documentTypeId: e.target.value || undefined,
            })
          }
          className='rounded-md border bg-background px-3 py-2 text-sm'
        >
          <option value=''>All Document Types</option>
          {documentTypes.map((type) => (
            <option key={type.documentTypeId} value={type.documentTypeId}>
              {type.documentTypeName}
            </option>
          ))}
        </select>

        <select
          value={filters.status ?? ""}
          onChange={(e) =>
            onFilterChange({
              status: (e.target.value || undefined) as
                | DocumentStatus
                | undefined,
            })
          }
          className='rounded-md border bg-background px-3 py-2 text-sm'
        >
          <option value=''>All Statuses</option>
          <option value='NOT_STARTED'>Not Started</option>
          <option value='IN_PROGRESS'>In Progress</option>
          <option value='DONE'>Done</option>
          <option value='CARRY_OVER'>Carry Over</option>
        </select>

        {hasActiveTableFilters && (
          <button
            type='button'
            onClick={onReset}
            className='rounded-md border px-3 py-2 text-sm hover:bg-muted'
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* TABLE */}
      <div className='overflow-x-auto'>
        <table className='w-full text-sm'>
          <thead className='bg-muted/50'>
            <tr>
              <th className='px-5 py-3 text-left font-medium'>Document</th>
              <th className='px-4 py-3 text-left font-medium'>Project</th>
              <th className='px-4 py-3 text-left font-medium'>Type</th>
              <th className='px-4 py-3 text-left font-medium'>Platform</th>
              <th className='px-4 py-3 text-left font-medium'>PIC</th>
              <th className='px-4 py-3 text-left font-medium'>Status</th>
              <th className='px-5 py-3 text-right font-medium'>Action</th>
            </tr>
          </thead>

          <tbody className='divide-y'>
            {paginatedDocuments.map((document) => {
              const status = statusConfig[document.status]

              return (
                <tr key={document.id} className='hover:bg-muted/30'>
                  <td className='px-5 py-4'>
                    <p className='font-medium'>{document.name}</p>
                    <p className='mt-1 text-xs text-muted-foreground'>
                      {document.month}/{document.year}
                    </p>
                  </td>

                  <td className='px-4 py-4'>{document.project.name}</td>

                  <td className='px-4 py-4'>{document.documentType.name}</td>

                  <td className='px-4 py-4'>
                    <span className='whitespace-nowrap'>
                      {document.project.platform.replaceAll("_", " ")}
                    </span>
                  </td>

                  <td className='px-4 py-4'>
                    <div className='flex flex-col gap-1'>
                      {document.picAssignments.length > 0 ? (
                        document.picAssignments.map((assignment) => (
                          <span key={assignment.personnelId}>
                            {assignment.personnel.name}
                          </span>
                        ))
                      ) : (
                        <span className='text-muted-foreground'>-</span>
                      )}
                    </div>
                  </td>

                  <td className='px-4 py-4'>
                    <span
                      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </td>

                  <td className='px-5 py-4 text-right'>
                    <Link
                      href={`/documents/${document.id}`}
                      className='font-medium text-primary hover:underline'
                    >
                      View Detail
                    </Link>
                  </td>
                </tr>
              )
            })}

            {documents.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className='px-5 py-10 text-center text-muted-foreground'
                >
                  No documents found for the selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* FOOTER */}
      <div className='flex flex-col gap-3 border-t px-5 py-4 sm:flex-row sm:items-center sm:justify-between'>
        <p className='text-xs text-muted-foreground'>
          Showing{" "}
          {documents.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
          {" - "}
          {Math.min(currentPage * pageSize, documents.length)}
          {" of "}
          {documents.length} documents
        </p>

        <div className='flex items-center gap-2'>
          <button
            type='button'
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => page - 1)}
            className='rounded-md border px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-40'
          >
            Previous
          </button>

          <span className='text-sm'>
            Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
          </span>

          <button
            type='button'
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((page) => page + 1)}
            className='rounded-md border px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-40'
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
