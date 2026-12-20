"use client"

import { useState } from "react"
import type { FormEvent } from "react"

import type {
  Personnel,
  CreatePersonnelInput,
  UpdatePersonnelInput,
} from "../types"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface PersonnelFormProps {
  initialData: Personnel | null

  onCreate: (data: CreatePersonnelInput) => Promise<Personnel>

  onUpdate: (id: string, data: UpdatePersonnelInput) => Promise<Personnel>

  onDeactivate: (id: string) => Promise<Personnel>

  onClose: () => void
}

export function PersonnelForm({
  initialData,
  onCreate,
  onUpdate,
  onDeactivate,
  onClose,
}: PersonnelFormProps) {
  const isEditing = !!initialData

  const [name, setName] = useState(initialData?.name ?? "")
  const [position, setPosition] = useState(initialData?.position ?? "")

  const [status, setStatus] = useState<Personnel["status"]>(
    initialData?.status ?? "ACTIVE",
  )

  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Submit Form
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!name.trim() || !position.trim()) {
      setError("Name and position are required.")
      return
    }

    try {
      setIsSaving(true)
      setError(null)

      if (isEditing && initialData) {
        await onUpdate(initialData.id, {
          name: name.trim(),
          position: position.trim(),
          status,
        })
      } else {
        await onCreate({
          name: name.trim(),
          position: position.trim(),
        })
      }

      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save personnel")
    } finally {
      setIsSaving(false)
    }
  }

  // Deactivate
  const handleDeactivate = async () => {
    if (!initialData) return

    const confirmed = window.confirm(
      "Are you sure you want to deactivate this personnel?",
    )

    if (!confirmed) return

    try {
      setIsDeleting(true)
      setError(null)

      await onDeactivate(initialData.id)

      onClose()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to deactivate personnel",
      )
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Dialog
      open={true}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent className='overflow-hidden p-0 sm:max-w-[480px]'>
        {/* Header */}
        <DialogHeader className='border-b px-6 py-5 text-left'>
          <DialogTitle>
            {isEditing ? "Edit Personnel" : "Add Personnel"}
          </DialogTitle>

          <DialogDescription>
            {isEditing
              ? "Update personnel information."
              : "Fill in the information to register new personnel."}
          </DialogDescription>
        </DialogHeader>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className='space-y-5 px-6 py-6'>
            {/* Name */}
            <div className='space-y-2'>
              <Label htmlFor='name'>Full Name</Label>

              <Input
                id='name'
                placeholder='Enter personnel name'
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isSaving}
              />
            </div>

            {/* Position */}
            <div className='space-y-2'>
              <Label htmlFor='position'>Position</Label>

              <Input
                id='position'
                placeholder='Enter personnel position'
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                disabled={isSaving}
              />
            </div>

            {/* Status - Edit Only */}
            {isEditing && (
              <div className='space-y-2'>
                <Label>Status</Label>

                <Select
                  value={status}
                  onValueChange={(value) =>
                    setStatus(value as Personnel["status"])
                  }
                  disabled={isSaving}
                >
                  <SelectTrigger>
                    <SelectValue placeholder='Select status' />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value='ACTIVE'>Active</SelectItem>

                    <SelectItem value='INACTIVE'>Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className='rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-600'>
                {error}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className='flex items-center justify-between border-t bg-gray-50 px-6 py-4'>
            <div>
              {isEditing && initialData.status === "ACTIVE" && (
                <Button
                  type='button'
                  variant='destructive'
                  onClick={handleDeactivate}
                  disabled={isDeleting || isSaving}
                >
                  {isDeleting ? "Processing..." : "Deactivate"}
                </Button>
              )}
            </div>

            <div className='flex gap-2'>
              <Button
                type='button'
                variant='outline'
                onClick={onClose}
                disabled={isSaving || isDeleting}
              >
                Cancel
              </Button>

              <Button type='submit' disabled={isSaving || isDeleting}>
                {isSaving
                  ? "Saving..."
                  : isEditing
                    ? "Save Changes"
                    : "Add Personnel"}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
