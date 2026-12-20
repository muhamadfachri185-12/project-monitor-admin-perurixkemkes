import type { DocumentTypeBreakdown } from "@/features/documents/types"

interface DocumentTypeBreakdonProps {
  data: DocumentTypeBreakdown[]
  onStatusClick: (
    documentTypeId: string,
    status: "NOT_STARTED" | "IN_PROGRESS" | "DONE" | "CARRY_OVER",
  ) => void
}

export default function DocumentTypeBreakdown({
  data,
  onStatusClick,
}: DocumentTypeBreakdonProps) {
  return (
    <div className='rounded-xl border bg-card shadow-sm'>
      <div className='border-b p-5'>
        <h2 className='font-semibold'>Document Type Breakdown</h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          Document distribution by type and status.
        </p>
      </div>

      <div className='overflow-x-auto'>
        <table className='w-full text-sm'>
          <thead className='bg-muted/50'>
            <tr>
              <th className='px-5 py-3 text-left font-medium'>Document Type</th>
              <th className='px-4 py-3 text-center font-medium'>Not Started</th>
              <th className='px-4 py-3 text-center font-medium'>In Progress</th>
              <th className='px-4 py-3 text-center font-medium'>Done</th>
              <th className='px-4 py-3 text-center font-medium'>Carry Over</th>
              <th className='px-5 py-3 text-center font-medium'>Total</th>
            </tr>
          </thead>

          <tbody className='divide-y'>
            {data.map((item) => (
              <tr key={item.documentTypeId}>
                <td className='px-5 py-4 font-medium'>
                  {item.documentTypeName}
                </td>

                <td className='px-4 py-4 text-center'>
                  <button
                    onClick={() =>
                      onStatusClick(item.documentTypeId, "NOT_STARTED")
                    }
                    className='font-medium text-gray-600 hover:underline'
                  >
                    {item.statuses.notstarted}
                  </button>
                </td>

                <td className='px-4 py-4 text-center'>
                  <button
                    onClick={() =>
                      onStatusClick(item.documentTypeId, "IN_PROGRESS")
                    }
                    className='font-medium text-blue-600 hover:underline'
                  >
                    {item.statuses.inProgress}
                  </button>
                </td>

                <td className='px-4 py-4 text-center'>
                  <button
                    onClick={() => onStatusClick(item.documentTypeId, "DONE")}
                    className='font-medium text-green-600 hover:underline'
                  >
                    {item.statuses.done}
                  </button>
                </td>

                <td className='px-4 py-4 text-center'>
                  <button
                    onClick={() =>
                      onStatusClick(item.documentTypeId, "CARRY_OVER")
                    }
                    className='font-medium text-orange-600 hover:underline'
                  >
                    {item.statuses.carryOver}
                  </button>
                </td>

                <td className='px-5 py-4 text-center font-semibold'>
                  {item.total}
                </td>
              </tr>
            ))}

            {data.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className='px-5 py-8 text-center text-muted-foreground'
                >
                  No document data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
