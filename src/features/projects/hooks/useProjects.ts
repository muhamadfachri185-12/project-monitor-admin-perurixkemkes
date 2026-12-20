"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { projectApi } from "../api/projectApi"

import type {
  CreateProjectInput,
  ProjectFilters,
  ProjectListItem,
  UpdateProjectInput,
} from "../types"

interface ActionResult {
  success: boolean
  error?: string
}

export function useProjects() {
  const [projects, setProjects] = useState<ProjectListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Menyimpan filter terakhir agar bisa digunakan saat refresh CRUD.
  const filtersRef = useRef<ProjectFilters>({})

  const fetchProjects = useCallback(async (nextFilters?: ProjectFilters) => {
    const activeFilters = nextFilters ?? filtersRef.current

    if (nextFilters !== undefined) {
      filtersRef.current = nextFilters
    }

    setLoading(true)
    setError(null)

    try {
      const result = await projectApi.getAll(activeFilters)
      setProjects(result)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal mengambil data project.",
      )
    } finally {
      setLoading(false)
    }
  }, [])

  const addProject = async (
    input: CreateProjectInput,
  ): Promise<ActionResult> => {
    try {
      await projectApi.create(input)
      await fetchProjects()

      return { success: true }
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : "Gagal membuat project.",
      }
    }
  }

  const editProject = async (
    id: string,
    input: UpdateProjectInput,
  ): Promise<ActionResult> => {
    try {
      await projectApi.update(id, input)
      await fetchProjects()

      return { success: true }
    } catch (err) {
      return {
        success: false,
        error:
          err instanceof Error ? err.message : "Gagal memperbarui project.",
      }
    }
  }

  const removeProject = async (id: string): Promise<ActionResult> => {
    try {
      await projectApi.delete(id)
      await fetchProjects()

      return { success: true }
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : "Gagal menghapus project.",
      }
    }
  }

  useEffect(() => {
    void fetchProjects()
  }, [fetchProjects])

  return {
    projects,
    loading,
    error,
    fetchProjects,
    addProject,
    editProject,
    removeProject,
  }
}
