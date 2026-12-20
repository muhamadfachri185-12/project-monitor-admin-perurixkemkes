import { create } from "zustand"
import axios from "axios"

import { documentTypeApi } from "../api/documentTypeApi"

import type {
  DocumentType,
  CreateDocumentTypeInput,
  UpdateDocumentTypeInput,
} from "../types"

interface DocumentTypeState {
  documentTypes: DocumentType[]
  searchResults: DocumentType[]

  isLoading: boolean
  isSubmitting: boolean
  error: string | null
  hasFetched: boolean

  fetchDocumentTypes: (activeOnly?: boolean, force?: boolean) => Promise<void>

  createDocumentType: (input: CreateDocumentTypeInput) => Promise<DocumentType>

  updateDocumentType: (input: UpdateDocumentTypeInput) => Promise<DocumentType>

  searchDocumentTypes: (query: string) => Promise<void>

  clearSearchResults: () => void
  clearError: () => void
}

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.error ??
      error.response?.data?.message ??
      error.message
    )
  }

  if (error instanceof Error) {
    return error.message
  }

  return "Something went wrong."
}

export const useDocumentTypeStore = create<DocumentTypeState>((set, get) => ({
  documentTypes: [],
  searchResults: [],

  isLoading: false,
  isSubmitting: false,
  error: null,
  hasFetched: false,

  // GET DOCUMENT TYPES
  fetchDocumentTypes: async (activeOnly = false, force = false) => {
    if (get().isLoading) return
    if (get().hasFetched && !force) return

    set({
      isLoading: true,
      error: null,
    })

    try {
      const documentTypes = await documentTypeApi.getAll()

      set({
        documentTypes,
        hasFetched: true,
      })
    } catch (error) {
      set({
        error: getErrorMessage(error),
      })
    } finally {
      set({ isLoading: false })
    }
  },

  // CREATE DOCUMENT TYPE
  createDocumentType: async (input) => {
    set({
      isSubmitting: true,
      error: null,
    })

    try {
      const documentType = await documentTypeApi.create(input)

      set((state) => ({
        documentTypes: [documentType, ...state.documentTypes],
      }))

      return documentType
    } catch (error) {
      set({ error: getErrorMessage(error) })
      throw error
    } finally {
      set({ isSubmitting: false })
    }
  },

  // UPDATE DOCUMENT TYPE
  updateDocumentType: async (input) => {
    set({
      isSubmitting: true,
      error: null,
    })

    try {
      const documentType = await documentTypeApi.update(input)

      set((state) => ({
        documentTypes: state.documentTypes.map((item) =>
          item.id === documentType.id ? documentType : item,
        ),
        searchResults: state.searchResults.map((item) =>
          item.id === documentType.id ? documentType : item,
        ),
      }))

      return documentType
    } catch (error) {
      set({ error: getErrorMessage(error) })
      throw error
    } finally {
      set({ isSubmitting: false })
    }
  },

  // SEARCH DOCUMENT TYPES
  searchDocumentTypes: async (query) => {
    if (!query.trim()) {
      set({ searchResults: [] })
      return
    }

    set({
      isLoading: true,
      error: null,
    })

    try {
      const searchResults = await documentTypeApi.search(query)

      set({ searchResults })
    } catch (error) {
      set({ error: getErrorMessage(error) })
    } finally {
      set({ isLoading: false })
    }
  },

  clearSearchResults: () => set({ searchResults: [] }),

  clearError: () => set({ error: null }),
}))
