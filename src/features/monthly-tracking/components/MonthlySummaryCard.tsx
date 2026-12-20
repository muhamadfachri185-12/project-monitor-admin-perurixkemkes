import { getMonthName } from "../utils/date"

interface MonthlySummaryCardProps {
  summary: {
    month: number
    year: number
    totalDeliverables: number
    doneCount: number
    inProgressCount: number
    notStartedCount: number
    carryOverCount: number
    completionPercentage: number
  }
}

export function MonthlySummaryCard({ summary }: MonthlySummaryCardProps) {
  const completionClass =
    summary.completionPercentage >= 80
      ? "text-green-600"
      : summary.completionPercentage >= 50
        ? "text-blue-600"
        : "text-red-600"

  return (
    <div className='rounded-lg border bg-white p-6 shadow-sm'>
      <div className='flex items-start justify-between'>
        <div>
          <p className='text-sm text-gray-500'>
            {getMonthName(summary.month)} {summary.year}
          </p>

          <h2 className='text-2xl font-bold'>{summary.totalDeliverables}</h2>

          <p className='text-sm text-gray-500'>Total Deliverables</p>
        </div>

        <div className='text-right'>
          <p className={`${completionClass} text-2xl font-bold`}>
            {summary.completionPercentage}%
          </p>

          <p className='text-xs text-gray-500'>Completion</p>
        </div>
      </div>

      <div className='mt-4 flex gap-2'>
        <div className='flex-1'>
          <p className='text-xs text-gray-500'>Done</p>
          <p className='font-bold text-green-600'>{summary.doneCount}</p>
        </div>

        <div className='flex-1'>
          <p className='text-xs text-gray-500'>In Progress</p>
          <p className='font-bold text-blue-600'>{summary.inProgressCount}</p>
        </div>

        <div className='flex-1'>
          <p className='text-xs text-gray-500'>Not Started</p>
          <p className='font-bold text-gray-600'>{summary.notStartedCount}</p>
        </div>

        {summary.carryOverCount > 0 && (
          <div className='flex-1'>
            <p className='text-xs text-gray-500'>Carry Over</p>
            <p className='font-bold text-orange-600'>
              {summary.carryOverCount}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
