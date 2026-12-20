"use client"

import type { Dispatch, SetStateAction } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { Search, Plus, Users } from "lucide-react"

interface PersonnelHeaderProps {
  searchQuery: string
  setSearchQuery: Dispatch<SetStateAction<string>>

  statusFilter: "ACTIVE" | "INACTIVE" | "ALL"
  setStatusFilter: Dispatch<SetStateAction<"ACTIVE" | "INACTIVE" | "ALL">>

  onAdd: () => void
}

export function PersonnelHeader({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  onAdd,
}: PersonnelHeaderProps) {
  return (
    <div className='space-y-5'>
      {/* Title */}
      <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <div className='flex items-center gap-2'>
            <Users className='h-6 w-6 text-blue-600' />

            <h1 className='text-2xl font-bold tracking-tight'>
              Personnel Management
            </h1>
          </div>

          <p className='mt-1 text-sm text-muted-foreground'>
            Manage and organize your personnel data.
          </p>
        </div>

        <Button onClick={onAdd} className='gap-2'>
          <Plus className='h-4 w-4' />
          Add Personnel
        </Button>
      </div>

      {/* Search and Filter */}
      <div className='flex flex-col gap-3 sm:flex-row'>
        {/* Search */}
        <div className='relative flex-1'>
          <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />

          <Input
            placeholder='Search by name or position...'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className='pl-9'
          />
        </div>

        {/* Filter */}
        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as "ACTIVE" | "INACTIVE" | "ALL")
          }
          className='h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring'
        >
          <option value='ALL'>All Personnel</option>
          <option value='ACTIVE'>Active</option>
          <option value='INACTIVE'>Inactive</option>
        </select>
      </div>
    </div>
  )
}
