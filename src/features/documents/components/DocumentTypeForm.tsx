import { useEffect, useState } from "react"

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

import type { DocumentType } from "../types"

interface DocumentTypeFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: { name: string }) => Promise<void>
  initialData?: DocumentType | null
  mode: "create" | "edit"
}

export function DocumentTypeForm({
  open,
  onOpenChange,
  onSubmit,
  initialData,
  mode,
}: DocumentTypeFormProps) {
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Sync form data when opening or changing edit data
  useEffect(() => {
    if (open) {
      setName(initialData?.name ?? "")
      setError(null)
    }
  }, [open, initialData])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const trimmedName = name.trim()

    if (!trimmedName) {
      setError("Document type name is required")
      return
    }

    setLoading(true)
    setError(null)

    try {
      await onSubmit({ name: trimmedName })

      setName("")
      onOpenChange(false)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save document type",
      )
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (loading) return

    setName("")
    setError(null)
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value) {
          setError(null)
        }
        onOpenChange(value)
      }}
    >
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle>
            {mode === "edit" ? "Edit Document Type" : "Add Document Type"}
          </DialogTitle>

          <DialogDescription>
            {mode === "edit"
              ? "Update document type information below."
              : "Add a new document type category."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className='space-y-4'>
          {error && (
            <div className='rounded-md bg-red-50 p-3 text-sm text-red-600'>
              {error}
            </div>
          )}

          <div className='space-y-2'>
            <Label htmlFor='name'>Type Name *</Label>

            <Input
              id='name'
              placeholder='e.g. BRD, PRD, TSD'
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={loading}
              autoFocus
            />
          </div>

          <div className='flex gap-2 pt-4'>
            <Button
              type='button'
              variant='outline'
              onClick={handleClose}
              disabled={loading}
              className='flex-1'
            >
              Cancel
            </Button>

            <Button
              type='submit'
              disabled={loading || !name.trim()}
              className='flex-1'
            >
              {loading ? "Saving..." : mode === "edit" ? "Update" : "Add"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
