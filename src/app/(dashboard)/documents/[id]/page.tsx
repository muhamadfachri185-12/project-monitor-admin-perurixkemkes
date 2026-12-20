"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import {
  ArrowLeft,
  CalendarDays,
  ExternalLink,
  FileText,
  Pencil,
  Users,
  FolderKanban,
  Globe,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import DocumentForm from "@/features/documents/components/DocumentForm"
import { useDocumentStore } from "@/features/documents/store/useDocumentStore"
import type { DocumentStatus } from "@/features/documents/types"

const statusStyles: Record<DocumentStatus, string> = {
  NOT_STARTED: "bg-slate-100 text-slate-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  DONE: "bg-green-100 text-green-700",
  CARRY_OVER: "bg-orange-100 text-orange-700",
}

const statusLabels: Record<DocumentStatus, string> = {
  NOT_STARTED: "Not Started",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
  CARRY_OVER: "Carry Over",
}

const platformLabels: Record<string, string> = {
  SATUSEHAT_MOBILE: "SATUSEHAT Mobile",
  SATUSEHAT_PLATFORM: "SATUSEHAT Platform",
  SATUSEHAT_PORTAL: "SATUSEHAT Portal",
}

const monthNames = [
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

export default function DocumentDetailPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const documentId = params.id

  const selectedDocument = useDocumentStore((state) => state.selectedDocument)
  const isLoading = useDocumentStore((state) => state.isLoading)
  const error = useDocumentStore((state) => state.error)

  const fetchDocumentById = useDocumentStore((state) => state.fetchDocumentById)
  const clearError = useDocumentStore((state) => state.clearError)

  const [isEditOpen, setIsEditOpen] = useState(false)

  useEffect(() => {
    clearError()
    void fetchDocumentById(documentId)
  }, [documentId, fetchDocumentById, clearError])

  const handleEditSuccess = async () => {
    setIsEditOpen(false)
    await fetchDocumentById(documentId)
  }

  if (isLoading && !selectedDocument) {
    return (
      <div className='p-6 text-sm text-slate-500'>
        Loading document details...
      </div>
    )
  }

  if (error || !selectedDocument) {
    return (
      <div className='space-y-4 p-6'>
        <Button variant='outline' onClick={() => router.push("/documents")}>
          <ArrowLeft className='mr-2 h-4 w-4' />
          Back to Documents
        </Button>

        <div className='rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700'>
          {error || "Document not found."}
        </div>
      </div>
    )
  }

  const document = selectedDocument

  return (
    <div className='space-y-6'>
      {/* Header */}
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div className='space-y-2'>
          <Button
            variant='ghost'
            size='sm'
            onClick={() => router.push("/documents")}
            className='-ml-2'
          >
            <ArrowLeft className='mr-2 h-4 w-4' />
            Back to Documents
          </Button>

          <div>
            <h1 className='text-2xl font-bold text-slate-900'>
              {document.name}
            </h1>
            <p className='mt-1 text-sm text-slate-500'>
              Document details and information
            </p>
          </div>
        </div>

        <Button onClick={() => setIsEditOpen(true)}>
          <Pencil className='mr-2 h-4 w-4' />
          Edit Document
        </Button>
      </div>

      {/* Main Information */}
      <div className='grid gap-6 lg:grid-cols-3'>
        <div className='space-y-6 lg:col-span-2'>
          {/* Document Information */}
          <section className='rounded-xl border bg-white p-5 shadow-sm'>
            <div className='mb-5 flex items-center gap-2'>
              <FileText className='h-5 w-5 text-slate-600' />
              <h2 className='font-semibold text-slate-900'>
                Document Information
              </h2>
            </div>

            <div className='grid gap-5 sm:grid-cols-2'>
              <div>
                <p className='text-sm text-slate-500'>Document Name</p>
                <p className='mt-1 font-medium text-slate-900'>
                  {document.name}
                </p>
              </div>

              <div>
                <p className='text-sm text-slate-500'>Document Type</p>
                <p className='mt-1 font-medium text-slate-900'>
                  {document.documentType.name}
                </p>
              </div>

              <div>
                <p className='text-sm text-slate-500'>Period</p>
                <p className='mt-1 flex items-center gap-2 font-medium text-slate-900'>
                  <CalendarDays className='h-4 w-4 text-slate-400' />
                  {monthNames[document.month - 1]} {document.year}
                </p>
              </div>

              <div>
                <p className='text-sm text-slate-500'>Status</p>
                <span
                  className={`mt-1 inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyles[document.status]}`}
                >
                  {statusLabels[document.status]}
                </span>
              </div>
            </div>

            {document.description && (
              <div className='mt-5 border-t pt-5'>
                <p className='text-sm text-slate-500'>Description</p>
                <p className='mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700'>
                  {document.description}
                </p>
              </div>
            )}

            {document.notes && (
              <div className='mt-5 border-t pt-5'>
                <p className='text-sm text-slate-500'>Notes</p>
                <p className='mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700'>
                  {document.notes}
                </p>
              </div>
            )}
          </section>

          {/* Project Information */}
          <section className='rounded-xl border bg-white p-5 shadow-sm'>
            <div className='mb-5 flex items-center gap-2'>
              <FolderKanban className='h-5 w-5 text-slate-600' />
              <h2 className='font-semibold text-slate-900'>
                Project Information
              </h2>
            </div>

            <div className='grid gap-5 sm:grid-cols-2'>
              <div>
                <p className='text-sm text-slate-500'>Project Name</p>
                <p className='mt-1 font-medium text-slate-900'>
                  {document.project.name}
                </p>
              </div>

              <div>
                <p className='text-sm text-slate-500'>Platform</p>
                <p className='mt-1 flex items-center gap-2 font-medium text-slate-900'>
                  <Globe className='h-4 w-4 text-slate-400' />
                  {platformLabels[document.project.platform] ??
                    document.project.platform}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className='space-y-6'>
          {/* PIC */}
          <section className='rounded-xl border bg-white p-5 shadow-sm'>
            <div className='mb-4 flex items-center gap-2'>
              <Users className='h-5 w-5 text-slate-600' />
              <h2 className='font-semibold text-slate-900'>Person in Charge</h2>
            </div>

            {document.picAssignments.length > 0 ? (
              <div className='space-y-3'>
                {document.picAssignments.map((assignment) => (
                  <div
                    key={assignment.personnelId}
                    className='rounded-lg bg-slate-50 p-3'
                  >
                    <p className='font-medium text-slate-900'>
                      {assignment.personnel.name}
                    </p>
                    <p className='mt-1 text-xs text-slate-500'>
                      {assignment.personnel.position}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className='text-sm text-slate-500'>No PIC assigned.</p>
            )}
          </section>

          {/* Document Files */}
          <section className='rounded-xl border bg-white p-5 shadow-sm'>
            <div className='mb-4 flex items-center gap-2'>
              <FileText className='h-5 w-5 text-slate-600' />
              <h2 className='font-semibold text-slate-900'>Document Files</h2>
            </div>

            <div className='space-y-3'>
              {document.wordDocumentUrl && (
                <a
                  href={document.wordDocumentUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center justify-between rounded-lg border p-3 text-sm transition hover:bg-slate-50'
                >
                  <span className='font-medium text-slate-700'>
                    Word Document
                  </span>
                  <ExternalLink className='h-4 w-4 text-slate-400' />
                </a>
              )}

              {document.pdfDocumentUrl && (
                <a
                  href={document.pdfDocumentUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center justify-between rounded-lg border p-3 text-sm transition hover:bg-slate-50'
                >
                  <span className='font-medium text-slate-700'>
                    PDF Document
                  </span>
                  <ExternalLink className='h-4 w-4 text-slate-400' />
                </a>
              )}

              {!document.wordDocumentUrl && !document.pdfDocumentUrl && (
                <p className='text-sm text-slate-500'>
                  No document files attached.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className='max-h-[90vh] overflow-y-auto sm:max-w-2xl'>
          <DialogHeader>
            <DialogTitle>Edit Document</DialogTitle>
            <DialogDescription>
              Update the document information below.
            </DialogDescription>
          </DialogHeader>

          <DocumentForm
            key={document.id}
            initialData={document}
            onSuccess={handleEditSuccess}
            onCancel={() => setIsEditOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
