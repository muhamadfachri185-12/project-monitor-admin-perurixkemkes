"use client"

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Checkbox } from "@/components/ui/checkbox"

import {
  documentSchema,
  type DocumentFormValues,
} from "../schemas/documentSchema"

import { useDocumentTypes } from "../hooks/useDocumentTypes"
import { useDocumentStore } from "../store/useDocumentStore"
import { useDocumentTypeStore } from "../store/useDocumentTypeStore"
import { useDocumentFormStore } from "../store/useDocumentFormStore"

import type { Document } from "../types"

interface DocumentFormProps {
  initialData?: Document
  onSuccess?: () => void
  onCancel?: () => void
}

export default function DocumentForm({
  initialData,
  onSuccess,
  onCancel,
}: DocumentFormProps) {
  const isEdit = Boolean(initialData)

  const createDocument = useDocumentStore((state) => state.createDocument)

  const updateDocument = useDocumentStore((state) => state.updateDocument)

  const isSubmitting = useDocumentStore((state) => state.isSubmitting)

  const projects = useDocumentFormStore((state) => state.projects)

  const personnel = useDocumentFormStore((state) => state.personnel)

  const isLoadingOptions = useDocumentFormStore((state) => state.isLoading)

  const fetchFormOptions = useDocumentFormStore(
    (state) => state.fetchFormOptions,
  )

  const { documentTypes, isLoading: isLoadingTypes } = useDocumentTypes(true)

  const form = useForm<DocumentFormValues>({
    resolver: zodResolver(documentSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      projectId: initialData?.projectId ?? "",
      documentTypeId: initialData?.documentTypeId ?? "",
      month: initialData?.month ?? new Date().getMonth() + 1,
      year: initialData?.year ?? new Date().getFullYear(),
      personnelIds:
        initialData?.picAssignments.map((item) => item.personnelId) ?? [],
      status: initialData?.status ?? "NOT_STARTED",
      wordDocumentUrl: initialData?.wordDocumentUrl ?? "",
      pdfDocumentUrl: initialData?.pdfDocumentUrl ?? "",
      description: initialData?.description ?? "",
      notes: initialData?.notes ?? "",
    },
  })

  const selectedProjectId = form.watch("projectId")

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId,
  )

  useEffect(() => {
    void fetchFormOptions()
  }, [fetchFormOptions])

  const onSubmit = async (values: DocumentFormValues) => {
    try {
      const payload = {
        ...values,
        wordDocumentUrl: values.wordDocumentUrl || undefined,
        pdfDocumentUrl: values.pdfDocumentUrl || undefined,
        description: values.description || undefined,
        notes: values.notes || undefined,
      }

      if (initialData) {
        await updateDocument({
          id: initialData.id,
          ...payload,
        })
      } else {
        await createDocument(payload)
      }

      onSuccess?.()
    } catch {
      // Error ditampilkan melalui store
    }
  }

  const togglePersonnel = (personnelId: string, checked: boolean) => {
    const current = form.getValues("personnelIds")

    form.setValue(
      "personnelIds",
      checked
        ? [...current, personnelId]
        : current.filter((id) => id !== personnelId),
      { shouldDirty: true },
    )
  }

  const selectedPersonnelIds = form.watch("personnelIds")

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
      {/* Document Name */}
      <div className='space-y-2'>
        <Label>Document Name</Label>
        <Input {...form.register("name")} placeholder='Enter document name' />
        <p className='text-sm text-destructive'>
          {form.formState.errors.name?.message}
        </p>
      </div>

      {/* Document Type */}
      <div className='space-y-2'>
        <Label>Document Type</Label>
        <Select
          value={form.watch("documentTypeId")}
          onValueChange={(value) =>
            form.setValue("documentTypeId", value ?? "", {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder='Select document type' />
          </SelectTrigger>
          <SelectContent>
            {documentTypes.map((type) => (
              <SelectItem key={type.id} value={type.id}>
                {type.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Project */}
      <div className='space-y-2'>
        <Label>Project</Label>
        <Select
          value={selectedProjectId}
          onValueChange={(value) =>
            form.setValue("projectId", value ?? "", {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder='Select project' />
          </SelectTrigger>
          <SelectContent>
            {projects.map((project) => (
              <SelectItem key={project.id} value={project.id}>
                {project.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Platform */}
      <div className='space-y-2'>
        <Label>Platform</Label>
        <Input
          value={selectedProject?.platform ?? ""}
          disabled
          placeholder='Automatically selected from project'
        />
      </div>

      {/* Period */}
      <div className='grid grid-cols-2 gap-4'>
        <div className='space-y-2'>
          <Label>Month</Label>
          <Select
            value={String(form.watch("month"))}
            onValueChange={(value) => form.setValue("month", Number(value))}
          >
            <SelectTrigger>
              <SelectValue placeholder='Select month' />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 12 }, (_, index) => (
                <SelectItem key={index + 1} value={String(index + 1)}>
                  {new Date(2000, index).toLocaleString("en", {
                    month: "long",
                  })}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className='space-y-2'>
          <Label>Year</Label>
          <Input
            type='number'
            {...form.register("year", {
              valueAsNumber: true,
            })}
          />
        </div>
      </div>

      {/* Multiple PIC */}
      <div className='space-y-3'>
        <Label>Person in Charge (PIC)</Label>

        {personnel.map((person) => (
          <div key={person.id} className='flex items-center gap-3'>
            <Checkbox
              checked={selectedPersonnelIds.includes(person.id)}
              onCheckedChange={(checked) =>
                togglePersonnel(person.id, checked === true)
              }
            />

            <div>
              <p className='text-sm font-medium'>{person.name}</p>
              <p className='text-xs text-muted-foreground'>{person.position}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Status */}
      <div className='space-y-2'>
        <Label>Status</Label>
        <Select
          value={form.watch("status")}
          onValueChange={(value) =>
            form.setValue("status", value as DocumentFormValues["status"])
          }
        >
          <SelectTrigger>
            <SelectValue placeholder='Select status' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='NOT_STARTED'>Not Started</SelectItem>
            <SelectItem value='IN_PROGRESS'>In Progress</SelectItem>
            <SelectItem value='DONE'>Done</SelectItem>
            <SelectItem value='CARRY_OVER'>Carry Over</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Word URL */}
      <div className='space-y-2'>
        <Label>Word Document URL</Label>
        <Input
          {...form.register("wordDocumentUrl")}
          placeholder='https://...'
        />
      </div>

      {/* PDF URL */}
      <div className='space-y-2'>
        <Label>PDF Document URL</Label>
        <Input {...form.register("pdfDocumentUrl")} placeholder='https://...' />
      </div>

      {/* Description */}
      <div className='space-y-2'>
        <Label>Description</Label>
        <Textarea
          {...form.register("description")}
          placeholder='Enter document description'
        />
      </div>

      {/* Notes */}
      <div className='space-y-2'>
        <Label>Notes</Label>
        <Textarea
          {...form.register("notes")}
          placeholder='Enter additional notes'
        />
      </div>

      {/* Actions */}
      <div className='flex justify-end gap-3'>
        <Button type='button' variant='outline' onClick={onCancel}>
          Cancel
        </Button>

        <Button
          type='submit'
          disabled={isSubmitting || isLoadingOptions || isLoadingTypes}
        >
          {isSubmitting
            ? "Saving..."
            : isEdit
              ? "Update Document"
              : "Create Document"}
        </Button>
      </div>
    </form>
  )
}
