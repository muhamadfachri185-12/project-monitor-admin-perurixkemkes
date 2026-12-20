"use client"

import type { ReportDetail, ReportSummary } from "@/features/reports/types"

import { Button } from "@/components/ui/button"

interface ReportTableProps {
  details: ReportDetail[]
  summary: ReportSummary
  onDelete?: (id: string) => void
}

// ==========================================
// STATUS CONFIGURATION
// ==========================================

const statusConfig = {
  DONE: {
    label: "Done",
    className: "bg-green-100 text-green-700",
  },
  IN_PROGRESS: {
    label: "In Progress",
    className: "bg-blue-100 text-blue-700",
  },
  NOT_STARTED: {
    label: "Not Started",
    className: "bg-gray-100 text-gray-700",
  },
  CARRY_OVER: {
    label: "Carry Over",
    className: "bg-orange-100 text-orange-700",
  },
} as const

// ==========================================
// PLATFORM LABEL
// ==========================================

function getPlatformLabel(platform: ReportDetail["platform"]) {
  const platformLabels = {
    SATUSEHAT_MOBILE: "SSM",
    SATUSEHAT_PLATFORM: "Platform",
    SATUSEHAT_PORTAL: "Portal",
  }

  return platformLabels[platform]
}

// ==========================================
// REPORT TABLE
// ==========================================

export function ReportTable({ details, summary, onDelete }: ReportTableProps) {
  // ==========================================
  // EMPTY STATE
  // ==========================================

  if (!details || details.length === 0) {
    return (
      <div className='rounded-lg border p-8 text-center'>
        <p className='text-sm text-muted-foreground'>
          Tidak ada data yang sesuai dengan filter.
        </p>
      </div>
    )
  }

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className='space-y-6'>
      {/* ======================================
          SUMMARY
      ====================================== */}

      <div className='grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5'>
        <div className='rounded-lg border bg-white p-4'>
          <p className='text-sm text-muted-foreground'>Total Deliverables</p>
          <p className='mt-2 text-2xl font-bold'>{summary.totalDeliverables}</p>
        </div>

        <div className='rounded-lg border bg-white p-4'>
          <p className='text-sm text-muted-foreground'>Done</p>
          <p className='mt-2 text-2xl font-bold text-green-600'>
            {summary.doneCount}
          </p>
        </div>

        <div className='rounded-lg border bg-white p-4'>
          <p className='text-sm text-muted-foreground'>In Progress</p>
          <p className='mt-2 text-2xl font-bold text-blue-600'>
            {summary.inProgressCount}
          </p>
        </div>

        <div className='rounded-lg border bg-white p-4'>
          <p className='text-sm text-muted-foreground'>Not Started</p>
          <p className='mt-2 text-2xl font-bold text-gray-600'>
            {summary.notStartedCount}
          </p>
        </div>

        <div className='rounded-lg border bg-white p-4'>
          <p className='text-sm text-muted-foreground'>Carry Over</p>
          <p className='mt-2 text-2xl font-bold text-orange-600'>
            {summary.carryOverCount}
          </p>
        </div>
      </div>

      {/* ======================================
          COMPLETION
      ====================================== */}

      <div className='rounded-lg border bg-white p-4'>
        <div className='mb-2 flex items-center justify-between'>
          <p className='text-sm font-medium'>Completion Rate</p>

          <p className='text-sm font-semibold'>
            {summary.completionPercentage}%
          </p>
        </div>

        <div className='h-2 w-full overflow-hidden rounded-full bg-gray-100'>
          <div
            className='h-full rounded-full bg-green-500 transition-all'
            style={{
              width: `${summary.completionPercentage}%`,
            }}
          />
        </div>
      </div>

      {/* ======================================
          TABLE
      ====================================== */}

      <div className='overflow-x-auto rounded-lg border bg-white'>
        <table className='w-full min-w-[1100px]'>
          <thead className='border-b bg-gray-50'>
            <tr>
              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500'>
                Project
              </th>

              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500'>
                Document
              </th>

              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500'>
                Type
              </th>

              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500'>
                PIC
              </th>

              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500'>
                Status
              </th>

              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500'>
                Platform
              </th>

              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500'>
                Monitoring
              </th>

              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500'>
                Word
              </th>

              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500'>
                PDF
              </th>

              {onDelete && (
                <th className='px-4 py-3 text-right text-xs font-semibold uppercase text-gray-500'>
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className='divide-y'>
            {details.map((doc) => {
              const status = statusConfig[doc.status]

              return (
                <tr key={doc.id} className='transition-colors hover:bg-gray-50'>
                  {/* PROJECT */}
                  <td className='px-4 py-3 text-sm font-medium text-gray-900'>
                    {doc.projectName}
                  </td>

                  {/* DOCUMENT */}
                  <td className='px-4 py-3 text-sm text-gray-700'>
                    {doc.name}
                  </td>

                  {/* TYPE */}
                  <td className='px-4 py-3 text-sm text-gray-600'>
                    {doc.type || "-"}
                  </td>

                  {/* PIC */}
                  <td className='px-4 py-3 text-sm text-gray-600'>
                    {doc.picNames.length > 0 ? doc.picNames.join(", ") : "-"}
                  </td>

                  {/* STATUS */}
                  <td className='px-4 py-3'>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </td>

                  {/* PLATFORM */}
                  <td className='px-4 py-3 text-sm text-gray-600'>
                    {getPlatformLabel(doc.platform)}
                  </td>

                  {/* MONITORING */}
                  <td className='px-4 py-3 text-sm text-gray-600'>
                    {`${doc.monitoringMonth}/${doc.monitoringYear}`}
                  </td>

                  {/* WORD URL */}
                  <td className='px-4 py-3 text-sm'>
                    {doc.wordDocumentUrl ? (
                      <a
                        href={doc.wordDocumentUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='font-medium text-blue-600 hover:underline'
                      >
                        View
                      </a>
                    ) : (
                      <span className='text-gray-400'>-</span>
                    )}
                  </td>

                  {/* PDF URL */}
                  <td className='px-4 py-3 text-sm'>
                    {doc.pdfDocumentUrl ? (
                      <a
                        href={doc.pdfDocumentUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='font-medium text-blue-600 hover:underline'
                      >
                        View
                      </a>
                    ) : (
                      <span className='text-gray-400'>-</span>
                    )}
                  </td>

                  {/* ACTIONS */}
                  {onDelete && (
                    <td className='px-4 py-3 text-right'>
                      <Button
                        size='sm'
                        variant='ghost'
                        onClick={() => onDelete(doc.id)}
                        className='text-red-600 hover:bg-red-50 hover:text-red-800'
                      >
                        Hapus
                      </Button>
                    </td>
                  )}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* TABLE FOOTER */}
      <div className='text-right text-sm text-muted-foreground'>
        Total {details.length} deliverables
      </div>
    </div>
  )
}
