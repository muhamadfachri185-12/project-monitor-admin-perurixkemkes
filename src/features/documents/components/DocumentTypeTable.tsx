import { Button } from "@/components/ui/button"
import type { DocumentType } from "@/features/documents/types"

interface DocumentTypeTableProps {
  types: DocumentType[]
  loading: boolean
  onEdit: (type: DocumentType) => void
  onDelete: (id: string) => void
}

export function DocumentTypeTable({
  types,
  loading,
  onEdit,
  onDelete,
}: DocumentTypeTableProps) {
  if (loading) {
    return (
      <div className='rounded-lg border p-8 text-center'>
        <p className='text-gray-500'>Loading document types...</p>
      </div>
    )
  }

  if (types.length === 0) {
    return (
      <div className='rounded-lg border p-8 text-center'>
        <p className='text-gray-500'>No document types found</p>
        <p className='mt-2 text-xs text-gray-400'>
          Add new types to get started
        </p>
      </div>
    )
  }

  return (
    <div className='overflow-x-auto rounded-lg border'>
      <table className='w-full'>
        <thead className='border-b bg-gray-50'>
          <tr>
            <th className='px-4 py-3 text-left text-sm font-medium'>
              Type Name
            </th>
            <th className='px-4 py-3 text-left text-sm font-medium'>Status</th>
            <th className='px-4 py-3 text-right text-sm font-medium'>
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {types.map((type) => (
            <tr
              key={type.id}
              className='border-b last:border-0 hover:bg-gray-50'
            >
              <td className='px-4 py-3 text-sm font-medium'>{type.name}</td>

              <td className='px-4 py-3 text-sm'>
                <span
                  className={
                    type.isActive
                      ? "rounded bg-green-100 px-2 py-1 text-xs text-green-800"
                      : "rounded bg-gray-100 px-2 py-1 text-xs text-gray-800"
                  }
                >
                  {type.isActive ? "Active" : "Inactive"}
                </span>
              </td>

              <td className='px-4 py-3 text-right'>
                <Button
                  size='sm'
                  variant='outline'
                  onClick={() => onEdit(type)}
                  className='text-blue-600 hover:text-blue-800'
                >
                  Edit
                </Button>

                {type.isActive && (
                  <Button
                    size='sm'
                    variant='ghost'
                    onClick={() => onDelete(type.id)}
                    className='ml-2 text-red-600 hover:text-red-800'
                  >
                    Deactivate
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
