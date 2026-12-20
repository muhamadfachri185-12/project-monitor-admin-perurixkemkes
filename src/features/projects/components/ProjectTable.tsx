"use client"

import type { ProjectListItem } from "../types"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Pencil, Trash2 } from "lucide-react"

interface ProjectTableProps {
  projects: ProjectListItem[]
  loading: boolean
  onEdit: (project: ProjectListItem) => void
  onDelete: (project: ProjectListItem) => void
}

const platformLabels: Record<string, string> = {
  SATUSEHAT_MOBILE: "SSM",
  SATUSEHAT_PLATFORM: "Platform",
  SATUSEHAT_PORTAL: "Portal",
}

const statusConfig: Record<string, { label: string; className: string }> = {
  NOT_STARTED: {
    label: "Not Started",
    className: "bg-slate-100 text-slate-700",
  },
  IN_PROGRESS: {
    label: "In Progress",
    className: "bg-blue-100 text-blue-700",
  },
  DONE: {
    label: "Done",
    className: "bg-green-100 text-green-700",
  },
  CARRY_OVER: {
    label: "Carry Over",
    className: "bg-amber-100 text-amber-700",
  },
}

export function ProjectTable({
  projects,
  loading,
  onEdit,
  onDelete,
}: ProjectTableProps) {
  if (loading) {
    return <div className='p-8 text-center'>Loading projects...</div>
  }

  if (projects.length === 0) {
    return (
      <div className='rounded-lg border p-10 text-center'>
        <p className='font-medium'>No projects found</p>
        <p className='mt-1 text-sm text-muted-foreground'>
          Create your first project to get started.
        </p>
      </div>
    )
  }

  return (
    <div className='overflow-x-auto rounded-lg border'>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Project</TableHead>
            <TableHead>Period</TableHead>
            <TableHead>Platform</TableHead>
            <TableHead>Project PIC</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Notes</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Documents</TableHead>
            <TableHead className='text-right'>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {projects.map((project) => {
            const status = statusConfig[project.status]

            return (
              <TableRow key={project.id}>
                <TableCell className='min-w-48 font-medium'>
                  {project.name}
                </TableCell>

                <TableCell className='whitespace-nowrap'>
                  {new Date(project.year, project.month - 1).toLocaleString(
                    "en-US",
                    {
                      month: "short",
                      year: "numeric",
                    },
                  )}
                </TableCell>

                <TableCell>
                  <Badge variant='outline'>
                    {platformLabels[project.platform]}
                  </Badge>
                </TableCell>

                <TableCell className='min-w-44'>
                  <div className='flex flex-wrap gap-1'>
                    {project.picAssignments.map((assignment) => (
                      <Badge key={assignment.personnelId} variant='secondary'>
                        {assignment.personnel.name}
                      </Badge>
                    ))}
                  </div>
                </TableCell>

                <TableCell className='max-w-52'>
                  <p className='line-clamp-2 text-sm'>
                    {project.description || "-"}
                  </p>
                </TableCell>

                <TableCell className='max-w-52'>
                  <p className='line-clamp-2 text-sm'>{project.notes || "-"}</p>
                </TableCell>

                <TableCell>
                  <Badge className={status.className}>{status.label}</Badge>
                </TableCell>

                <TableCell>{project._count.documents}</TableCell>

                <TableCell>
                  <div className='flex justify-end gap-2'>
                    <Button
                      variant='outline'
                      size='icon'
                      onClick={() => onEdit(project)}
                      aria-label='Edit project'
                    >
                      <Pencil className='h-4 w-4' />
                    </Button>

                    <Button
                      variant='destructive'
                      size='icon'
                      onClick={() => onDelete(project)}
                      aria-label='Delete project'
                    >
                      <Trash2 className='h-4 w-4' />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
