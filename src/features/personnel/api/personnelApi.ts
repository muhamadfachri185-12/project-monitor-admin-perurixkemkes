import { api } from "@/lib/axios"
import type { ApiResponse } from "@/lib/api-types"

import type {
  Personnel,
  CreatePersonnelInput,
  UpdatePersonnelInput,
  PersonnelFilters,
} from "../types"

export const personnelApi = {
  getAll: async (filters: PersonnelFilters = {}): Promise<Personnel[]> => {
    const response = await api.get<ApiResponse<Personnel[]>>("/personnel", {
      params: filters,
    })

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    return response.data.data
  },

  getById: async (id: string): Promise<Personnel> => {
    const response = await api.get<ApiResponse<Personnel>>(`/personnel/${id}`)

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    return response.data.data
  },

  create: async (input: CreatePersonnelInput): Promise<Personnel> => {
    const response = await api.post<ApiResponse<Personnel>>("/personnel", input)

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    return response.data.data
  },

  update: async (
    id: string,
    input: UpdatePersonnelInput,
  ): Promise<Personnel> => {
    const response = await api.patch<ApiResponse<Personnel>>(
      `/personnel/${id}`,
      input,
    )

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    return response.data.data
  },

  deactivate: async (id: string): Promise<Personnel> => {
    const response = await api.delete<ApiResponse<Personnel>>(
      `/personnel/${id}`,
    )

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    return response.data.data
  },
}
