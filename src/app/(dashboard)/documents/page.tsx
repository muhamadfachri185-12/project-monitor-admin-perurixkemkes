"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, FileText, AlertCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import { DocumentTable } from "@/features/documents/components/DocumentTable"
import DocumentForm from "@/features/documents/components/DocumentForm"

import { useDocumentStore } from "@/features/documents/store/useDocumentStore"
import type { Document } from "@/features/documents/types"

export default function DocumentPage() {
  const router = useRouter()

  //Document Store
  const documents = useDocumentStore((state) => state.documents)
  const isLoading = useDocumentStore((state) => state.isLoading)
  const error = useDocumentStore((state) => state.error)

  const fetchDocuments = useDocumentStore((state) => state.fetchDocuments)

  const deleteDocument = useDocumentStore((state) => state.deleteDocument)

  const clearError = useDocumentStore((state) => state.clearError)

  // Local Store
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedDocument, setSelectedDocument] = useState<
    Document | undefined
  >(undefined)

  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const documentToDelete = documents.find((item) => item.id === pendingDeleteId)

  // Fetch documents when page loads
  useEffect(() => {
    void fetchDocuments()
  }, [fetchDocuments])

  // Open create form
  const handleCreate = () => {
    clearError()
    setSelectedDocument(undefined)
    setIsFormOpen(true)
  }

  // Open edit form
  const handleEdit = (document: Document) => {
    clearError()
    setSelectedDocument(document)
    setIsFormOpen(true)
  }

  // Cloase Form
  const handleCloseForm = () => {
    setIsFormOpen(false)
    setSelectedDocument(undefined)
  }

  // After successful submission
  const handleFormSuccess = () => {
    handleCloseForm()
  }

  // Open document detail
  const handleView = (document: Document) => {
    router.push(`/documents/${document.id}`)
  }

  // Delete document
  const handleDelete = (id: string) => {
    setPendingDeleteId(id)
  }

  const handleConfirmDelete = async () => {
    if (!pendingDeleteId) return

    try {
      setIsDeleting(true)
      clearError()

      await deleteDocument(pendingDeleteId)

      setPendingDeleteId(null)
    } catch {
      // Error ditampilkan melalui store
    } finally {
      setIsDeleting(false)
    }
  }
  return (
    <div className='space-y-6'>
      {/* Page Header */}
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <div className='flex items-center gap-2'>
            <FileText className='h-6 w-6 text-slate-700' />
            <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
              Documents
            </h1>
          </div>

          <p className='mt-1 text-sm text-slate-500'>
            Manage and monitor project documents.
          </p>
        </div>

        <Button onClick={handleCreate}>
          <Plus className='mr-2 h-4 w-4' />
          Add Document
        </Button>
      </div>
      {/* Error Message */}
      {error && (
        <div className='flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700'>
          <AlertCircle className='mt-0.5 h-4 w-4 shrink-0' />

          <div className='flex-1'>
            <p className='font-medium'>Something went wrong</p>
            <p className='mt-1'>{error}</p>
          </div>

          <button
            type='button'
            onClick={clearError}
            className='text-xs font-medium underline'
          >
            Dismiss
          </button>
        </div>
      )}
      {/* Document Table */}
      <DocumentTable
        documents={documents}
        loading={isLoading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      {/* Create / Edit Dialog */}
      <Dialog
        open={isFormOpen}
        onOpenChange={(open) => {
          if (!open) handleCloseForm()
          else setIsFormOpen(true)
        }}
      >
        <DialogContent className='max-h-[90vh] overflow-y-auto sm:max-w-2xl'>
          <DialogHeader>
            <DialogTitle>
              {selectedDocument ? "Edit Document" : "Add New Document"}
            </DialogTitle>

            <DialogDescription>
              {selectedDocument
                ? "Update the document information below."
                : "Fill in the information to create a new document."}
            </DialogDescription>
          </DialogHeader>

          <DocumentForm
            key={selectedDocument?.id ?? "create"}
            initialData={selectedDocument}
            onSuccess={handleFormSuccess}
            onCancel={handleCloseForm}
          />
        </DialogContent>
      </Dialog>
      {/* Delete confirmation Dialog */}
      <AlertDialog
        open={Boolean(pendingDeleteId)}
        onOpenChange={(open) => {
          if (!open && !isDeleting) {
            setPendingDeleteId(null)
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Document?</AlertDialogTitle>

            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <strong>{documentToDelete?.name ?? "this document"}</strong>? This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>

            <AlertDialogAction
              type='button'
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className='bg-red-600 hover:bg-red-700'
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
