"use client"

import { useEffect } from "react"
import { useDocumentStore } from "../store/useDocumentStore"

export function useDocument(id: string) {
  const document = useDocumentStore((state) => state.selectedDocument)

  const isLoading = useDocumentStore((state) => state.isLoading)

  const error = useDocumentStore((state) => state.error)

  const fetchDocumentById = useDocumentStore((state) => state.fetchDocumentById)

  useEffect(() => {
    if (id) {
      void fetchDocumentById(id)
    }
  }, [id, fetchDocumentById])

  return {
    document: document?.id === id ? document : null,
    isLoading,
    error,
  }
}
