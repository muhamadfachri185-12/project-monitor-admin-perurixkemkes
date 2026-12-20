import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus } from "lucide-react"
import type { useProjects } from "../hooks/useProjects"

interface ProjectHeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  statusFilter: "NOT_STARTED" | "IN_PROGRESS" | "DONE" | "CARRY_OVER"
  onFilterChange: (
    value: "NOT_STARTED" | "IN_PROGRESS" | "DONE" | "CARRY_OVER",
  ) => void
  onAddClick: () => void
}

export function ProjectHeader({
  searchQuery,
  onSearchChange,
  statusFilter,
  onFilterChange,
  onAddClick,
}: ProjectHeaderProps) {
  return (
    <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
      {/* Title Section */}
      <div>
        <h1 className='text-2xl font-bold'>Projects</h1>
        <p className='text-sm text-gray-500'>
          Manage projects and monitoring periods
        </p>
      </div>

      {/* Actions: Search + Filter + Add Button */}
      <div className='flex gap-2 sm:w-full'>
        {/* Search Input */}
        <div className='relative flex-1'>
          <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
          <Input
            type='text'
            placeholder='Search projects...'
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className='pl-8 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) =>
            onFilterChange(
              e.target.value as
                | "NOT_STARTED"
                | "IN_PROGRESS"
                | "DONE"
                | "CARRY_OVER",
            )
          }
          className='rounded-md border border-gray-300 bg-white px-3 py-2 text-sm mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
        >
          <option value='NOT_STARTED'>All Status</option>
          <option value='NOT_STARTED'>Not Started</option>
          <option value='IN_PROGRESS'>In Progress</option>
          <option value='DONE'>Done</option>
          <option value='CARRY_OVER'>Carry Over</option>
        </select>

        {/* Add Project Button */}
        <Button onClick={onAddClick} className='flex-1'>
          <Plus className='mr-2 h-4 w-4' />
          Add Project
        </Button>
      </div>
    </div>
  )
}
