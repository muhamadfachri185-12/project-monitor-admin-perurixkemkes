"use client"

import { useState } from "react"
import { Plus, FolderKanban } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ProjectForm } from "@/features/projects/components/ProjectForm"
import { ProjectTable } from "@/features/projects/components/ProjectTable"
import { DeleteProjectDialog } from "@/features/projects/components/DeleteProjectDialog"
import { useProjects } from "@/features/projects/hooks/useProjects"
import { getActivePersonnel } from "@/features/projects/services"

import type {
  ProjectListItem,
  PersonnelSummary,
  CreateProjectInput,
  UpdateProjectInput,
} from "@/features/projects/types"

export default function ProjectsPage() {
  const { projects, loading, error, addProject, editProject, removeProject } =
    useProjects()

  const [personnel, setPersonnel] = useState<PersonnelSummary[]>([])
  const [formOpen, setFormOpen] = useState(false)
  const [selectedProject, setSelectedProject] =
    useState<ProjectListItem | null>(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<ProjectListItem | null>(null)

  const loadPersonnel = async () => {
    try {
      const result = await getActivePersonnel()
      setPersonnel(result)
    } catch (error) {
      console.error(error)
    }
  }

  const openCreate = async () => {
    setSelectedProject(null)
    await loadPersonnel()
    setFormOpen(true)
  }

  const openEdit = async (project: ProjectListItem) => {
    setSelectedProject(project)
    await loadPersonnel()
    setFormOpen(true)
  }

  const handleSubmit = async (
    input: CreateProjectInput | UpdateProjectInput,
  ) => {
    const result = selectedProject
      ? await editProject(selectedProject.id, input as UpdateProjectInput)
      : await addProject(input as CreateProjectInput)

    if (!result.success) {
      throw new Error(result.error)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return

    const result = await removeProject(deleteTarget.id)

    if (!result.success) {
      alert(result.error)
      return
    }

    setDeleteOpen(false)
    setDeleteTarget(null)
  }

  return (
    <div className='space-y-6 p-6'>
      <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
        <div>
          <h1 className='text-2xl font-bold'>Projects</h1>
          <p className='text-sm text-muted-foreground'>
            Manage projects and monthly monitoring.
          </p>
        </div>

        <Button onClick={openCreate}>
          <Plus className='mr-2 h-4 w-4' />
          Add Project
        </Button>
      </div>

      <div className='grid gap-4 sm:grid-cols-3'>
        <div className='rounded-lg border bg-white p-4'>
          <p className='text-sm text-muted-foreground'>Total Projects</p>
          <p className='mt-1 text-2xl font-bold'>{projects.length}</p>
        </div>

        <div className='rounded-lg border bg-white p-4'>
          <p className='text-sm text-muted-foreground'>In Progress</p>
          <p className='mt-1 text-2xl font-bold'>
            {projects.filter((p) => p.status === "IN_PROGRESS").length}
          </p>
        </div>

        <div className='rounded-lg border bg-white p-4'>
          <p className='text-sm text-muted-foreground'>Completed</p>
          <p className='mt-1 text-2xl font-bold'>
            {projects.filter((p) => p.status === "DONE").length}
          </p>
        </div>
      </div>

      {error && (
        <div className='rounded-md bg-destructive/10 p-3 text-sm text-destructive'>
          {error}
        </div>
      )}

      <ProjectTable
        projects={projects}
        loading={loading}
        onEdit={openEdit}
        onDelete={(project) => {
          setDeleteTarget(project)
          setDeleteOpen(true)
        }}
      />

      <ProjectForm
        open={formOpen}
        onOpenChange={setFormOpen}
        personnel={personnel}
        project={selectedProject}
        onSubmit={handleSubmit}
      />

      <DeleteProjectDialog
        project={deleteTarget}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={handleDelete}
      />
    </div>
  )
}
