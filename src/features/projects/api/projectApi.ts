import { api } from "@/lib/axios"
import type { ApiResponse } from "@/lib/api-types"

import type {
  ProjectListItem,
  ProjectDetail,
  CreateProjectInput,
  UpdateProjectInput,
  ProjectFilters,
} from "../types"

export const projectApi = {
  // GET /api/projects
  getAll: async (filters: ProjectFilters = {}): Promise<ProjectListItem[]> => {
    const response = await api.get<ApiResponse<ProjectListItem[]>>(
      "/projects",
      { params: filters },
    )

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    return response.data.data
  },

  // GET /api/projects/[id]
  getById: async (id: string): Promise<ProjectDetail> => {
    const response = await api.get<ApiResponse<ProjectDetail>>(
      `/projects/${id}`,
    )

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    return response.data.data
  },

  // POST /api/projects
  create: async (input: CreateProjectInput): Promise<ProjectListItem> => {
    const response = await api.post<ApiResponse<ProjectListItem>>(
      "/projects",
      input,
    )

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    return response.data.data
  },

  // PATCH /api/projects/[id]
  update: async (
    id: string,
    input: UpdateProjectInput,
  ): Promise<ProjectListItem> => {
    const response = await api.patch<ApiResponse<ProjectListItem>>(
      `/projects/${id}`,
      input,
    )

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    return response.data.data
  },

  // DELETE /api/projects/[id]
  delete: async (id: string): Promise<void> => {
    const response = await api.delete<ApiResponse<null>>(`/projects/${id}`)

    if (!response.data.success) {
      throw new Error(response.data.message)
    }
  },
}
