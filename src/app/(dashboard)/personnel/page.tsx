"use client"

import { useState } from "react"

import { usePersonnel } from "@/features/personnel/hooks/usePersonnel"

import { PersonnelHeader } from "@/features/personnel/components/PersonnelHeader"
import { PersonnelTable } from "@/features/personnel/components/PersonnelTable"
import { PersonnelForm } from "@/features/personnel/components/PersonnelForm"

import type { Personnel } from "@/features/personnel/types"

export default function PersonnelPage() {
  const {
    personnel,
    loading,
    error,

    searchQuery,
    setSearchQuery,

    statusFilter,
    setStatusFilter,

    handleCreate,
    handleUpdate,
    handleDeactivate,
  } = usePersonnel()

  const [showForm, setShowForm] = useState(false)
  const [selectedPersonnel, setSelectedPersonnel] = useState<Personnel | null>(
    null,
  )

  // Open Form
  const handleOpenForm = (data?: Personnel) => {
    setSelectedPersonnel(data ?? null)
    setShowForm(true)
  }

  // Close Form
  const handleCloseForm = () => {
    setShowForm(false)
    setSelectedPersonnel(null)
  }

  return (
    <div className='space-y-6'>
      {/* Header */}
      <PersonnelHeader
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        onAdd={() => handleOpenForm()}
      />

      {/* Table */}
      <PersonnelTable
        personnel={personnel}
        loading={loading}
        error={error}
        onEdit={handleOpenForm}
        onDeactivate={handleDeactivate}
      />

      {/* Form */}
      {showForm && (
        <PersonnelForm
          initialData={selectedPersonnel}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onDeactivate={handleDeactivate}
          onClose={handleCloseForm}
        />
      )}
    </div>
  )
}
