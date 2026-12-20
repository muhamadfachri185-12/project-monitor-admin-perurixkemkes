import { api } from "@/lib/axios"

import type {
  Document,
  CreateDocumentInput,
  UpdateDocumentInput,
} from "../types"

export const documentApi = {
  getAll: async (): Promise<Document[]> => {
    const response = await api.get("/documents")
    return response.data.data
  },

  getById: async (id: string): Promise<Document> => {
    const response = await api.get(`/documents/${id}`)
    return response.data.data
  },

  create: async (input: CreateDocumentInput): Promise<Document> => {
    const response = await api.post("/documents", input)
    return response.data.data
  },

  update: async (input: UpdateDocumentInput): Promise<Document> => {
    const { id, ...payload } = input

    const response = await api.put(`/documents/${id}`, payload)

    return response.data.data
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/documents/${id}`)
  },
}
