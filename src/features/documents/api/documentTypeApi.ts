import { api } from "@/lib/axios"

import type {
  DocumentType,
  CreateDocumentTypeInput,
  UpdateDocumentTypeInput,
} from "../types"

interface GetDocumentTypesParams {
  search?: string
  activeOnly?: boolean
}

export const documentTypeApi = {
  getAll: async (params?: GetDocumentTypesParams): Promise<DocumentType[]> => {
    const response = await api.get("/document-types", {
      params,
    })

    return response.data
  },

  create: async (input: CreateDocumentTypeInput): Promise<DocumentType> => {
    const response = await api.post("/document-types", input)

    return response.data
  },

  update: async (input: UpdateDocumentTypeInput): Promise<DocumentType> => {
    const { id, ...payload } = input

    const response = await api.put(`/document-types/${id}`, payload)

    return response.data
  },

  search: async (query: string): Promise<DocumentType[]> => {
    const response = await api.get("/document-types", {
      params: {
        search: query,
        activeOnly: true,
      },
    })

    return response.data
  },
}
