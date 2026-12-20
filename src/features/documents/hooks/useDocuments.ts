"use client"

import { useEffect } from "react"
import { useDocumentStore } from "../store/useDocumentStore"

export function useDocuments() {
  const documents = useDocumentStore((state) => state.documents)

  const isLoading = useDocumentStore((state) => state.isLoading)

  const error = useDocumentStore((state) => state.error)

  const fetchDocuments = useDocumentStore((state) => state.fetchDocuments)

  useEffect(() => {
    void fetchDocuments()
  }, [fetchDocuments])

  return {
    documents,
    isLoading,
    error,
    refetch: () => fetchDocuments(true),
  }
}
