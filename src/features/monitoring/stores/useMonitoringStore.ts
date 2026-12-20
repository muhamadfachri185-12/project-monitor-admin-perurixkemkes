import { create } from "zustand"
import axios from "axios"

import { monitoringApi } from "../services/monitoringApi"

import type {
  DocumentMonitoringFilters,
  DocumentMonitoringResult,
} from "@/features/documents/types"

interface MonitoringState {
  monitoring: DocumentMonitoringResult | null
  filters: DocumentMonitoringFilters
  isLoading: boolean
  error: string | null
  hasFetched: boolean
  fetchMonitoring: () => Promise<void>
  setFilters: (filters: Partial<DocumentMonitoringFilters>) => void
  resetTableFilters: () => void
  clearError: () => void
}

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ??
      error.response?.data?.message ??
      error.message
    )
  }
  if (error instanceof Error) {
    return error.message
  }

  return "Something went wrong"
}

const now = new Date()

export const useMonitoringStore = create<MonitoringState>((set, get) => ({
  monitoring: null,

  filters: {
    month: now.getMonth() + 1,
    year: now.getFullYear(),
  },

  isLoading: false,
  error: null,
  hasFetched: false,

  // FETCH MONITORING DATA
  fetchMonitoring: async () => {
    set({
      isLoading: true,
      error: null,
    })

    try {
      const monitoring = await monitoringApi.getMonitoring(get().filters)

      set({
        monitoring,
        hasFetched: true,
      })
    } catch (error) {
      set({
        error: getErrorMessage(error),
      })
    } finally {
      set({
        isLoading: false,
      })
    }
  },

  // UPDATE FILTERS
  setFilters: (newFilters) => {
    set((state) => ({
      filters: {
        ...state.filters,
        ...newFilters,
      },
    }))
  },

  // RESET TABLE FILTERS
  resetTableFilters: () => {
    set((state) => ({
      filters: {
        month: state.filters.month,
        year: state.filters.year,
        ...(state.filters.platform ? { platform: state.filters.platform } : {}),
      },
    }))
  },

  clearError: () => set({ error: null }),
}))