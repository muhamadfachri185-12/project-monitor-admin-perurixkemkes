import { create } from "zustand"
import axios from "axios"

import { documentApi } from "../api/documentApi"

import type {
  Document,
  CreateDocumentInput,
  UpdateDocumentInput,
} from "../types"

interface DocumentState {
  documents: Document[]
  selectedDocument: Document | null

  isLoading: boolean
  isLoadingDetail: boolean
  isSubmitting: boolean
  error: string | null
  hasFetched: boolean

  fetchDocuments: (force?: boolean) => Promise<void>
  fetchDocumentById: (id: string) => Promise<void>

  createDocument: (input: CreateDocumentInput) => Promise<Document>

  updateDocument: (input: UpdateDocumentInput) => Promise<Document>

  deleteDocument: (id: string) => Promise<void>

  clearError: () => void
  clearSelectedDocument: () => void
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

export const useDocumentStore = create<DocumentState>((set, get) => ({
  documents: [],
  selectedDocument: null,

  isLoading: false,
  isLoadingDetail: false,
  isSubmitting: false,
  error: null,
  hasFetched: false,

  // GET ALL DOCUMENTS
  fetchDocuments: async (force = false) => {
    const state = get()

    if (state.isLoading) return
    if (state.hasFetched && !force) return

    set({
      isLoading: true,
      error: null,
    })

    try {
      const documents = await documentApi.getAll()

      set({
        documents,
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

  // GET DOCUMENT BY ID
  fetchDocumentById: async (id) => {
    set({
      isLoadingDetail: true,
      error: null,
    })

    try {
      const document = await documentApi.getById(id)

      set({
        selectedDocument: document,
      })
    } catch (error) {
      set({
        error: getErrorMessage(error),
        selectedDocument: null,
      })
    } finally {
      set({
        isLoadingDetail: false,
      })
    }
  },

  // CREATE DOCUMENT
  createDocument: async (input) => {
    set({
      isSubmitting: true,
      error: null,
    })

    try {
      const document = await documentApi.create(input)

      set((state) => ({
        documents: [document, ...state.documents],
        selectedDocument: document,
        hasFetched: true,
      }))

      return document
    } catch (error) {
      const message = getErrorMessage(error)
      set({ error: message })
      throw error
    } finally {
      set({ isSubmitting: false })
    }
  },

  // UPDATE DOCUMENT
  updateDocument: async (input) => {
    set({
      isSubmitting: true,
      error: null,
    })

    try {
      const document = await documentApi.update(input)

      set((state) => ({
        documents: state.documents.map((item) =>
          item.id === document.id ? document : item,
        ),
        selectedDocument: document,
      }))

      return document
    } catch (error) {
      const message = getErrorMessage(error)
      set({ error: message })
      throw error
    } finally {
      set({ isSubmitting: false })
    }
  },

  // DELETE DOCUMENT
  deleteDocument: async (id) => {
    set({
      isSubmitting: true,
      error: null,
    })

    try {
      await documentApi.delete(id)

      set((state) => ({
        documents: state.documents.filter((item) => item.id !== id),
        selectedDocument:
          state.selectedDocument?.id === id ? null : state.selectedDocument,
      }))
    } catch (error) {
      const message = getErrorMessage(error)
      set({ error: message })
      throw error
    } finally {
      set({ isSubmitting: false })
    }
  },

  clearError: () => set({ error: null }),

  clearSelectedDocument: () => set({ selectedDocument: null }),
}))
