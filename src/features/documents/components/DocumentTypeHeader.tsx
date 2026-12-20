import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus } from "lucide-react"
import type { useDocumentTypes } from "../hooks/useDocumentTypes"

interface DocumentTypeHeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onAddClick: () => void
}

export function DocumentTypeHeader({
  searchQuery,
  onSearchChange,
  onAddClick,
}: DocumentTypeHeaderProps) {
  return (
    <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
      <div>
        <h1 className='text-2xl font-bold'>Document Types</h1>
        <p className='text-sm text-gray-500'>Manage document type categories</p>
      </div>

      <div className='flex gap-2'>
        {/* Search */}
        <div className='relative'>
          <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
          <Input
            type='text'
            placeholder='Search type name'
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className='pl-8 w-64'
          />
        </div>

        {/* Add Button */}
        <Button onClick={onAddClick}>
          <Plus className='mr-2 h-4 w-4' />
          Add Type
        </Button>
      </div>
    </div>
  )
}
