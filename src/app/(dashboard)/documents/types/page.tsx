"use client"

import { useState } from "react"

import {
  useDocumentTypes,
  useSearchDocumentTypes,
} from "@/features/documents/hooks/useDocumentTypes"

import { DocumentTypeHeader } from "@/features/documents/components/DocumentTypeHeader"
import { DocumentTypeTable } from "@/features/documents/components/DocumentTypeTable"
import { DocumentTypeForm } from "@/features/documents/components/DocumentTypeForm"

import type { DocumentType } from "@/features/documents/types"

export default function DocumentTypePage() {
  const {
    documentTypes,
    isLoading,
    isSubmitting,
    error,
    refetch,
    createDocumentType,
    updateDocumentType,
    ClearError,
  } = useDocumentTypes()

  const { searchResults, search, clearSearch } = useSearchDocumentTypes()

  // Search state
  const [searchQuery, setSearchQuery] = useState("")

  // Form state
  const [formOpen, setFormOpen] = useState(false)
  const [formMode, setFormMode] = useState<"create" | "edit">("create")
  const [selectedType, setSelectedType] = useState<DocumentType | null>(null)

  // Determine displayed document types
  const displayedTypes = searchQuery.trim() ? searchResults : documentTypes

  // Handle search
  const handleSearchChange = (value: string) => {
    setSearchQuery(value)

    if (value.trim()) {
      void search(value)
    } else {
      clearSearch()
    }
  }

  // Open create form
  const handleAdd = () => {
    ClearError()
    setFormMode("create")
    setSelectedType(null)
    setFormOpen(true)
  }

  // Open edit form
  const handleEdit = (type: DocumentType) => {
    ClearError()
    setFormMode("edit")
    setSelectedType(type)
    setFormOpen(true)
  }

  // Deactivate document type
  const handleDeleteClick = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to deactivate this document type?",
    )

    if (!confirmed) return

    try {
      const target = documentTypes.find((item) => item.id === id)

      if (!target) {
        throw new Error("Document type not found")
      }

      await updateDocumentType({
        id: target.id,
        name: target.name,
        isActive: false,
      })

      await refetch()

      if (searchQuery.trim()) {
        await search(searchQuery)
      }
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to deactivate document type",
      )
    }
  }

  // Submit create/edit form
  const handleFormSubmit = async (data: { name: string }) => {
    try {
      if (formMode === "edit" && selectedType) {
        await updateDocumentType({
          id: selectedType.id,
          name: data.name,
          isActive: selectedType.isActive,
        })
      } else {
        await createDocumentType({
          name: data.name,
        })
      }

      await refetch()

      clearSearch()
      setSearchQuery("")
      setFormOpen(false)
      setSelectedType(null)
    } catch (error) {
      console.error("Failed to save document type:", error)
    }
  }

  return (
    <div className='space-y-6'>
      <DocumentTypeHeader
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onAddClick={handleAdd}
      />

      {error && <div className='text-sm text-red-500'>{error}</div>}

      <DocumentTypeTable
        types={displayedTypes}
        loading={isLoading || isSubmitting}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
      />

      <DocumentTypeForm
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={handleFormSubmit}
        initialData={selectedType}
        mode={formMode}
      />
    </div>
  )
}
