import { api } from "@/lib/axios"

import type {
  DocumentMonitoringFilters,
  DocumentMonitoringResult,
} from "@/features/documents/types"

export const monitoringApi = {
  getMonitoring: async (
    filters: DocumentMonitoringFilters,
  ): Promise<DocumentMonitoringResult> => {
    const response = await api.get<DocumentMonitoringResult>("monitoring", {
      params: filters,
    })

    return response.data
  },
}
