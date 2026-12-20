"use client"

import { useState } from "react"

import type { Personnel } from "../types"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import { Pencil, UserX, Users } from "lucide-react"

interface PersonnelTableProps {
  personnel: Personnel[]
  loading: boolean
  error: string | null

  onEdit: (data: Personnel) => void
  onDeactivate: (id: string) => Promise<Personnel>
}

export function PersonnelTable({
  personnel,
  loading,
  error,
  onEdit,
  onDeactivate,
}: PersonnelTableProps) {
  const [deactivatingId, setDeactivatingId] = useState<string | null>(null)

  const handleDeactivate = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to deactivate this personnel?",
    )

    if (!confirmed) return

    try {
      setDeactivatingId(id)

      await onDeactivate(id)
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Failed to deactivate personnel",
      )
    } finally {
      setDeactivatingId(null)
    }
  }

  // Loading
  if (loading) {
    return (
      <div className='rounded-lg border bg-white p-10 text-center'>
        <p className='text-sm text-muted-foreground'>Loading personnel...</p>
      </div>
    )
  }

  // Error
  if (error) {
    return (
      <div className='rounded-lg border border-red-200 bg-red-50 p-6 text-center'>
        <p className='text-sm text-red-600'>{error}</p>
      </div>
    )
  }

  return (
    <div className='overflow-hidden rounded-xl border bg-white shadow-sm'>
      {/* Table Header */}
      <div className='border-b px-6 py-4'>
        <h2 className='font-semibold'>Personnel List</h2>

        <p className='mt-1 text-sm text-muted-foreground'>
          List of registered personnel.
        </p>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Position</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className='text-right'>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {personnel.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4}>
                <div className='flex flex-col items-center justify-center py-10 text-center'>
                  <Users className='mb-3 h-10 w-10 text-muted-foreground/50' />

                  <p className='font-medium'>No personnel found</p>

                  <p className='mt-1 text-sm text-muted-foreground'>
                    Try changing your search or filter.
                  </p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            personnel.map((person) => (
              <TableRow key={person.id}>
                <TableCell className='font-medium'>{person.name}</TableCell>

                <TableCell>{person.position}</TableCell>

                <TableCell>
                  <Badge
                    variant={
                      person.status === "ACTIVE" ? "default" : "secondary"
                    }
                  >
                    {person.status}
                  </Badge>
                </TableCell>

                <TableCell>
                  <div className='flex justify-end gap-2'>
                    {/* Edit */}
                    <Button
                      variant='outline'
                      size='sm'
                      onClick={() => onEdit(person)}
                    >
                      <Pencil className='mr-1 h-4 w-4' />
                      Edit
                    </Button>

                    {/* Deactivate */}
                    {person.status === "ACTIVE" && (
                      <Button
                        variant='outline'
                        size='sm'
                        disabled={deactivatingId === person.id}
                        onClick={() => handleDeactivate(person.id)}
                        className='text-red-600 hover:bg-red-50 hover:text-red-700'
                      >
                        <UserX className='mr-1 h-4 w-4' />

                        {deactivatingId === person.id
                          ? "Processing..."
                          : "Deactivate"}
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* Footer */}
      <div className='border-t px-6 py-3'>
        <p className='text-sm text-muted-foreground'>
          Total: {personnel.length} personnel
        </p>
      </div>
    </div>
  )
}
