"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import type { Document } from "../types"

interface DocumentTableProps {
  documents: Document[]
  loading: boolean
  onView: (document: Document) => void
  onEdit: (document: Document) => void
  onDelete: (id: string) => void
}

const ITEMS_PER_PAGE = 10

const statusLabels: Record<Document["status"], string> = {
  NOT_STARTED: "Not Started",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
  CARRY_OVER: "Carry Over",
}

const statusStyles: Record<Document["status"], string> = {
  NOT_STARTED: "bg-gray-100 text-gray-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  DONE: "bg-green-100 text-green-700",
  CARRY_OVER: "bg-red-100 text-red-700",
}

export function DocumentTable({
  documents,
  loading,
  onView,
  onEdit,
  onDelete,
}: DocumentTableProps) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("ALL")
  const [typeFilter, setTypeFilter] = useState("ALL")
  const [projectFilter, setProjectFilter] = useState("ALL")
  const [currentPage, setCurrentPage] = useState(1)

  // Unique Document Types
  const documentTypes = useMemo(() => {
    return Array.from(
      new Map(
        documents.map((document) => [
          document.documentType.id,
          document.documentType,
        ]),
      ).values(),
    )
  }, [documents])

  // Unique Projects
  const projects = useMemo(() => {
    return Array.from(
      new Map(
        documents.map((document) => [document.project.id, document.project]),
      ).values(),
    )
  }, [documents])

  // Search and Filter
  const filteredDocuments = useMemo(() => {
    return documents.filter((document) => {
      const keyword = search.toLowerCase().trim()

      const matchesSearch =
        keyword === "" ||
        document.name.toLowerCase().includes(keyword) ||
        document.project.name.toLowerCase().includes(keyword) ||
        document.documentType.name.toLowerCase().includes(keyword) ||
        document.picAssignments.some((assignment) =>
          assignment.personnel.name.toLowerCase().includes(keyword),
        )

      const matchesStatus =
        statusFilter === "ALL" || document.status === statusFilter

      const matchesType =
        typeFilter === "ALL" || document.documentTypeId === typeFilter

      const matchesProject =
        projectFilter === "ALL" || document.projectId === projectFilter

      return matchesSearch && matchesStatus && matchesType && matchesProject
    })
  }, [documents, search, statusFilter, typeFilter, projectFilter])

  // Pagination
  const totalPages = Math.ceil(filteredDocuments.length / ITEMS_PER_PAGE)

  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1))

  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE

  const paginatedDocuments = filteredDocuments.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  )

  const handleFilterChange = (
    setter: (value: string) => void,
    value: string,
  ) => {
    setter(value)
    setCurrentPage(1)
  }

  // Loading State
  if (loading) {
    return (
      <div className='rounded-lg border p-8 text-center'>
        <p className='text-sm text-muted-foreground'>Loading documents...</p>
      </div>
    )
  }

  return (
    <div className='space-y-4'>
      {/* Search and Filters */}
      <div className='grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4'>
        <Input
          placeholder='Search documents, projects, PIC...'
          value={search}
          onChange={(event) => {
            setSearch(event.target.value)
            setCurrentPage(1)
          }}
          className='lg:col-span-1'
        />

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(event) =>
            handleFilterChange(setStatusFilter, event.target.value)
          }
          className='h-10 rounded-md border bg-background px-3 text-sm'
        >
          <option value='ALL'>All Status</option>
          <option value='NOT_STARTED'>Not Started</option>
          <option value='IN_PROGRESS'>In Progress</option>
          <option value='DONE'>Done</option>
          <option value='CARRY_OVER'>Carry Over</option>
        </select>

        {/* Document Type Filter */}
        <select
          value={typeFilter}
          onChange={(event) =>
            handleFilterChange(setTypeFilter, event.target.value)
          }
          className='h-10 rounded-md border bg-background px-3 text-sm'
        >
          <option value='ALL'>All Document Types</option>

          {documentTypes.map((type) => (
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
        </select>

        {/* Project Filter */}
        <select
          value={projectFilter}
          onChange={(event) =>
            handleFilterChange(setProjectFilter, event.target.value)
          }
          className='h-10 rounded-md border bg-background px-3 text-sm'
        >
          <option value='ALL'>All Projects</option>

          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className='overflow-x-auto rounded-lg border'>
        <table className='w-full min-w-[1000px]'>
          <thead className='border-b bg-muted/50'>
            <tr>
              <th className='px-4 py-3 text-left text-sm font-medium'>
                Document Name
              </th>

              <th className='px-4 py-3 text-left text-sm font-medium'>Type</th>

              <th className='px-4 py-3 text-left text-sm font-medium'>
                Project
              </th>

              <th className='px-4 py-3 text-left text-sm font-medium'>
                Period
              </th>

              <th className='px-4 py-3 text-left text-sm font-medium'>PIC</th>

              <th className='px-4 py-3 text-left text-sm font-medium'>
                Status
              </th>

              <th className='px-4 py-3 text-right text-sm font-medium'>
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedDocuments.length === 0 ? (
              <tr>
                <td colSpan={7} className='px-4 py-10 text-center'>
                  <p className='text-sm font-medium'>No documents found</p>

                  <p className='mt-1 text-xs text-muted-foreground'>
                    Try changing your search or filters.
                  </p>
                </td>
              </tr>
            ) : (
              paginatedDocuments.map((document) => (
                <tr
                  key={document.id}
                  className='border-b last:border-0 hover:bg-muted/30'
                >
                  {/* Document Name */}
                  <td className='px-4 py-3'>
                    <p className='text-sm font-medium'>{document.name}</p>
                  </td>

                  {/* Type */}
                  <td className='px-4 py-3 text-sm'>
                    {document.documentType.name}
                  </td>

                  {/* Project */}
                  <td className='px-4 py-3 text-sm'>{document.project.name}</td>

                  {/* Period */}
                  <td className='px-4 py-3 text-sm whitespace-nowrap'>
                    {new Date(document.year, document.month - 1).toLocaleString(
                      "en",
                      {
                        month: "short",
                        year: "numeric",
                      },
                    )}
                  </td>

                  {/* PIC */}
                  <td className='px-4 py-3'>
                    <div className='flex flex-col gap-1'>
                      {document.picAssignments.length === 0 ? (
                        <span className='text-xs text-muted-foreground'>
                          Unassigned
                        </span>
                      ) : (
                        document.picAssignments.map((assignment) => (
                          <span
                            key={assignment.personnelId}
                            className='text-xs'
                          >
                            {assignment.personnel.name}
                          </span>
                        ))
                      )}
                    </div>
                  </td>

                  {/* Status */}
                  <td className='px-4 py-3'>
                    <span
                      className={`rounded-md px-2 py-1 text-xs font-medium ${
                        statusStyles[document.status]
                      }`}
                    >
                      {statusLabels[document.status]}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className='px-4 py-3 text-right'>
                    <div className='flex justify-end gap-2'>
                      <Button
                        size='sm'
                        variant='outline'
                        onClick={() => onView(document)}
                      >
                        View
                      </Button>

                      <Button
                        size='sm'
                        variant='outline'
                        onClick={() => onEdit(document)}
                      >
                        Edit
                      </Button>

                      <Button
                        size='sm'
                        variant='ghost'
                        onClick={() => onDelete(document.id)}
                        className='text-destructive hover:text-destructive'
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className='flex flex-col items-center justify-between gap-3 sm:flex-row'>
        <p className='text-sm text-muted-foreground'>
          Showing {filteredDocuments.length === 0 ? 0 : startIndex + 1}
          {" - "}
          {Math.min(startIndex + ITEMS_PER_PAGE, filteredDocuments.length)}
          {" of "}
          {filteredDocuments.length} documents
        </p>

        <div className='flex items-center gap-2'>
          <Button
            size='sm'
            variant='outline'
            disabled={safeCurrentPage <= 1}
            onClick={() => setCurrentPage((page) => page - 1)}
          >
            Previous
          </Button>

          <span className='text-sm'>
            Page {safeCurrentPage} of {Math.max(totalPages, 1)}
          </span>

          <Button
            size='sm'
            variant='outline'
            disabled={safeCurrentPage >= totalPages || totalPages === 0}
            onClick={() => setCurrentPage((page) => page + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
