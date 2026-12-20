"use client"

import { useEffect } from "react"
import { useDocumentTypeStore } from "../store/useDocumentTypeStore"

export function useDocumentTypes(activeOnly = false) {
  const documentTypes = useDocumentTypeStore((state) => state.documentTypes)

  const isLoading = useDocumentTypeStore((state) => state.isLoading)

  const isSubmitting = useDocumentTypeStore((state) => state.isSubmitting)

  const error = useDocumentTypeStore((state) => state.error)

  const fetchDocumentTypes = useDocumentTypeStore(
    (state) => state.fetchDocumentTypes,
  )

  const createDocumentType = useDocumentTypeStore(
    (state) => state.createDocumentType
  )

  const updateDocumentType = useDocumentTypeStore(
    (state) => state.updateDocumentType
  )

  const ClearError = useDocumentTypeStore(
    (state) => state.clearError
  )

  useEffect(() => {
    void fetchDocumentTypes(activeOnly)
  }, [activeOnly, fetchDocumentTypes])

  return {
    documentTypes: activeOnly
      ? documentTypes.filter((item) => item.isActive)
      : documentTypes,
    isLoading,
    isSubmitting,
    error,
    refetch: () => fetchDocumentTypes(activeOnly, true),

    createDocumentType,
    updateDocumentType,
    ClearError
  }
}

export function useSearchDocumentTypes() {
  const searchResults = useDocumentTypeStore((state) => state.searchResults)

  const isLoading = useDocumentTypeStore((state) => state.isLoading)

  const error = useDocumentTypeStore((state) => state.error)

  const searchDocumentTypes = useDocumentTypeStore(
    (state) => state.searchDocumentTypes,
  )

  const clearSearchResults = useDocumentTypeStore(
    (state) => state.clearSearchResults,
  )

  return {
    searchResults,
    isLoading,
    error,
    search: searchDocumentTypes,
    clearSearch: clearSearchResults,
  }
}
