"use client"

import { useEffect, useState } from "react"
import type {
  CreateProjectInput,
  UpdateProjectInput,
  ProjectListItem,
  Platform,
  ProjectStatus,
  PersonnelSummary,
} from "../types"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"

interface ProjectFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  personnel: PersonnelSummary[]
  project?: ProjectListItem | null
  onSubmit: (input: CreateProjectInput | UpdateProjectInput) => Promise<void>
}

const platforms: { value: Platform; label: string }[] = [
  { value: "SATUSEHAT_MOBILE", label: "SATUSEHAT Mobile" },
  { value: "SATUSEHAT_PLATFORM", label: "SATUSEHAT Platform" },
  { value: "SATUSEHAT_PORTAL", label: "SATUSEHAT Portal" },
]

const statuses: { value: ProjectStatus; label: string }[] = [
  { value: "NOT_STARTED", label: "Not Started" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "DONE", label: "Done" },
  { value: "CARRY_OVER", label: "Carry Over" },
]

export function ProjectForm({
  open,
  onOpenChange,
  personnel,
  project,
  onSubmit,
}: ProjectFormProps) {
  const isEdit = Boolean(project)

  const [name, setName] = useState("")
  const [month, setMonth] = useState<string | null>("")
  const [year, setYear] = useState("")
  const [platform, setPlatform] = useState<Platform | "">("")
  const [status, setStatus] = useState<ProjectStatus>("NOT_STARTED")
  const [projectPicIds, setProjectPicIds] = useState<string[]>([])
  const [description, setDescription] = useState("")
  const [notes, setNotes] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return

    setName(project?.name ?? "")
    setMonth(project?.month.toString() ?? "")
    setYear(project?.year.toString() ?? "")
    setPlatform(project?.platform ?? "")
    setStatus(project?.status ?? "NOT_STARTED")
    setProjectPicIds(
      project?.picAssignments.map((assignment) => assignment.personnelId) ?? [],
    )
    setDescription(project?.description ?? "")
    setNotes(project?.notes ?? "")
    setError(null)
  }, [open, project])

  const togglePIC = (personnelId: string, checked: boolean) => {
    setProjectPicIds((current) =>
      checked
        ? [...current, personnelId]
        : current.filter((id) => id !== personnelId),
    )
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!name.trim()) {
      setError("Project name wajib diisi.")
      return
    }

    if (!month || Number(month) < 1 || Number(month) > 12) {
      setError("Pilih bulan yang valid.")
      return
    }

    if (!year || !Number.isInteger(Number(year))) {
      setError("Masukkan tahun yang valid.")
      return
    }

    if (!platform) {
      setError("Pilih platform.")
      return
    }

    if (projectPicIds.length === 0) {
      setError("Pilih minimal satu Project PIC.")
      return
    }

    const input = {
      name: name.trim(),
      month: Number(month),
      year: Number(year),
      platform,
      status,
      projectPicIds,
      description: description.trim(),
      notes: notes.trim(),
    }

    setSaving(true)

    try {
      await onSubmit(input)
      onOpenChange(false)
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Gagal menyimpan project.",
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-h-[90vh] overflow-y-auto sm:max-w-2xl'>
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Edit Project" : "Create Project"}
          </DialogTitle>
          <DialogDescription>
            Lengkapi informasi project dan monitoring period.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className='space-y-5'>
          <div className='space-y-2'>
            <Label>Project Name *</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='Enter project name'
              required
            />
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div className='space-y-2'>
              <Label>Month *</Label>
              <Select value={month} onValueChange={(value) => setMonth(value)}>
                <SelectTrigger>
                  <SelectValue placeholder='Select month' />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 12 }, (_, index) => (
                    <SelectItem key={index + 1} value={String(index + 1)}>
                      {new Date(2000, index).toLocaleString("en-US", {
                        month: "long",
                      })}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className='space-y-2'>
              <Label>Year *</Label>
              <Input
                type='number'
                min='2000'
                max='2100'
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder='2026'
                required
              />
            </div>
          </div>

          <div className='space-y-2'>
            <Label>Platform *</Label>
            <Select
              value={platform}
              onValueChange={(value) => setPlatform(value as Platform)}
            >
              <SelectTrigger>
                <SelectValue placeholder='Select platform' />
              </SelectTrigger>
              <SelectContent>
                {platforms.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className='space-y-2'>
            <Label>Project PIC *</Label>
            <ScrollArea className='h-40 rounded-md border p-3'>
              <div className='space-y-3'>
                {personnel.map((person) => (
                  <div key={person.id} className='flex items-center gap-3'>
                    <Checkbox
                      id={person.id}
                      checked={projectPicIds.includes(person.id)}
                      onCheckedChange={(checked) =>
                        togglePIC(person.id, checked === true)
                      }
                    />

                    <Label
                      htmlFor={person.id}
                      className='cursor-pointer font-normal'
                    >
                      <span className='block'>{person.name}</span>
                      <span className='text-xs text-muted-foreground'>
                        {person.position}
                      </span>
                    </Label>
                  </div>
                ))}

                {personnel.length === 0 && (
                  <p className='text-sm text-muted-foreground'>
                    No active personnel available.
                  </p>
                )}
              </div>
            </ScrollArea>

            <p className='text-xs text-muted-foreground'>
              {projectPicIds.length} PIC selected
            </p>
          </div>

          <div className='space-y-2'>
            <Label>Description</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder='Describe the project...'
              rows={3}
            />
          </div>

          <div className='space-y-2'>
            <Label>Notes</Label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder='Current project notes...'
              rows={3}
            />
          </div>

          <div className='space-y-2'>
            <Label>Status *</Label>
            <Select
              value={status}
              onValueChange={(value) => setStatus(value as ProjectStatus)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {error && (
            <p className='rounded-md bg-destructive/10 p-3 text-sm text-destructive'>
              {error}
            </p>
          )}

          <DialogFooter>
            <Button
              type='button'
              variant='outline'
              onClick={() => onOpenChange(false)}
              disabled={saving}
            >
              Cancel
            </Button>

            <Button type='submit' disabled={saving}>
              {saving
                ? "Saving..."
                : isEdit
                  ? "Save Changes"
                  : "Create Project"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
