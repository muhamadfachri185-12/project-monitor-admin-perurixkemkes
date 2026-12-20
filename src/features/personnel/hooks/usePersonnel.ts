"use client"

import { useCallback, useEffect, useState } from "react"

import { personnelApi } from "../api/personnelApi"

import type {
  Personnel,
  CreatePersonnelInput,
  UpdatePersonnelInput,
} from "../types"

export function usePersonnel() {
  const [personnel, setPersonnel] = useState<Personnel[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<
    "ACTIVE" | "INACTIVE" | "ALL"
  >("ACTIVE")

  const fetchPersonnel = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const results = await personnelApi.getAll({
        search: searchQuery.trim() || undefined,
        status: statusFilter === "ALL" ? undefined : statusFilter,
      })

      setPersonnel(results)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal mengambil data personnel.",
      )
    } finally {
      setLoading(false)
    }
  }, [searchQuery, statusFilter])

  const handleCreate = useCallback(
    async (data: CreatePersonnelInput) => {
      const result = await personnelApi.create(data)
      await fetchPersonnel()
      return result
    },
    [fetchPersonnel],
  )

  const handleUpdate = useCallback(
    async (id: string, data: UpdatePersonnelInput) => {
      const result = await personnelApi.update(id, data)
      await fetchPersonnel()
      return result
    },
    [fetchPersonnel],
  )

  const handleDeactivate = useCallback(
    async (id: string) => {
      const result = await personnelApi.deactivate(id)
      await fetchPersonnel()
      return result
    },
    [fetchPersonnel],
  )

  useEffect(() => {
    void fetchPersonnel()
  }, [fetchPersonnel])

  return {
    personnel,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    fetchPersonnel,
    handleCreate,
    handleUpdate,
    handleDeactivate,
  }
}
