import { create } from "zustand"
import axios from "axios"

import { documentFormApi } from "../api/documentFormApi"

import type { ProjectOption, PersonnelOption } from "../api/documentFormApi"

interface DocumentFormState {
  projects: ProjectOption[]
  personnel: PersonnelOption[]

  isLoading: boolean
  error: string | null
  hasFetched: boolean

  fetchFormOptions: (force?: boolean) => Promise<void>
}

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.error ?? error.message
  }

  if (error instanceof Error) return error.message

  return "Failed to load form options."
}

export const useDocumentFormStore = create<DocumentFormState>((set, get) => ({
  projects: [],
  personnel: [],

  isLoading: false,
  error: null,
  hasFetched: false,

  fetchFormOptions: async (force = false) => {
    const state = get()

    if (state.isLoading) return
    if (state.hasFetched && !force) return

    set({
      isLoading: true,
      error: null,
    })

    try {
      const [projects, personnel] = await Promise.all([
        documentFormApi.getProjects(),
        documentFormApi.getPersonnel(),
      ])

      set({
        projects,
        personnel,
        hasFetched: true,
        error: null,
      })
    } catch (error) {
      set({
        error: getErrorMessage(error),
      })
    } finally {
      set({ isLoading: false })
    }
  },
}))
