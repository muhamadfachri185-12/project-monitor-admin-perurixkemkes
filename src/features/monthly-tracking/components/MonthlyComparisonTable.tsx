import { ArrowUpDownIcon } from "lucide-react"

interface MonthlyComparisonTableProps {
  comparison: {
    currentSummary: {
      totalDeliverables: number
      doneCount: number
      inProgressCount: number
      notStartedCount: number
      carryOverCount: number
      completionPercentage: number
    }

    previousSummary: {
      totalDeliverables: number
      doneCount: number
      inProgressCount: number
      notStartedCount: number
      carryOverCount: number
      completionPercentage: number
    }

    changes: {
      totalDeliverables: number
      doneCount: number
      inProgressCount: number
      notStartedCount: number
      carryOverCount: number
      completionPercentage: number
    }
  }
}

export function MonthlyComparisonTable({
  comparison,
}: MonthlyComparisonTableProps) {
  const getChangeColor = (change: number) => {
    if (change > 0) return "text-green-600"
    if (change < 0) return "text-red-600"
    return "text-gray-500"
  }
  return (
    <div className='overflow-x-auto'>
      <table className='w-full'>
        <thead className='border-b bg-gray-50'>
          <tr>
            <th className='px-4 py-3 text-left text-sm font-medium'>Metric</th>
            <th className='px-4 py-3 text-left text-sm font-medium'>Current</th>
            <th className='px-4 py-3 text-left text-sm font-medium'>
              Previous
            </th>
            <th className='px-4 py-3 text-left text-sm font-medium'>Change</th>
          </tr>
        </thead>
        <tbody>
          <tr className='border-b'>
            <td className='px-4 py-3 text-sm font-medium'>
              Total Deliverables
            </td>
            <td className='px-4 py-3 text-sm font-bold'>
              {comparison.currentSummary.totalDeliverables}
            </td>
            <td className='px-4 py-3 text-sm'>
              {comparison.previousSummary.totalDeliverables}
            </td>
            <td className='px-4 py-3'>
              <span
                className={getChangeColor(comparison.changes.totalDeliverables)}
              >
                {comparison.changes.totalDeliverables}{" "}
                <ArrowUpDownIcon className='mr-1 h-4 w-4' />
              </span>
            </td>
          </tr>
          <tr className='border-b'>
            <td className='px-4 py-3 text-sm font-medium'>Done</td>
            <td className='px-4 py-3 text-sm font-bold text-green-600'>
              {comparison.currentSummary.doneCount}
            </td>
            <td className='px-4 py-3 text-sm text-gray-500'>
              {comparison.previousSummary.doneCount}
            </td>
            <td className='px-4 py-3'>
              <span className={getChangeColor(comparison.changes.doneCount)}>
                {comparison.changes.doneCount}{" "}
                <ArrowUpDownIcon className='mr-1 h-4 w-4' />
              </span>
            </td>
          </tr>
          <tr className='border-b'>
            <td className='px-4 py-3 text-sm font-medium'>In Progress</td>
            <td className='px-4 py-3 text-sm font-bold text-blue-600'>
              {comparison.currentSummary.inProgressCount}
            </td>
            <td className='px-4 py-3 text-sm text-gray-500'>
              {comparison.previousSummary.inProgressCount}
            </td>
            <td className='px-4 py-3'>
              <span
                className={getChangeColor(comparison.changes.inProgressCount)}
              >
                {comparison.changes.inProgressCount}{" "}
                <ArrowUpDownIcon className='mr-1 h-4 w-4' />
              </span>
            </td>
          </tr>
          <tr className='border-b'>
            <td className='px-4 py-3 text-sm font-medium'>Not Started</td>
            <td className='px-4 py-3 text-sm font-bold text-gray-600'>
              {comparison.currentSummary.notStartedCount}
            </td>
            <td className='px-4 py-3 text-sm text-gray-500'>
              {comparison.previousSummary.notStartedCount}
            </td>
            <td className='px-4 py-3'>
              <span
                className={getChangeColor(comparison.changes.notStartedCount)}
              >
                {comparison.changes.notStartedCount}{" "}
                <ArrowUpDownIcon className='mr-1 h-4 w-4' />
              </span>
            </td>
          </tr>
          <tr className='border-b'>
            <td className='px-4 py-3 text-sm font-medium'>Carry Over</td>
            <td className='px-4 py-3 text-sm font-bold text-orange-600'>
              {comparison.currentSummary.carryOverCount}
            </td>
            <td className='px-4 py-3 text-sm text-gray-500'>
              {comparison.previousSummary.carryOverCount}
            </td>
            <td className='px-4 py-3'>
              <span
                className={getChangeColor(comparison.changes.carryOverCount)}
              >
                {comparison.changes.carryOverCount}{" "}
                <ArrowUpDownIcon className='mr-1 h-4 w-4' />
              </span>
            </td>
          </tr>
          <tr className='border-t font-bold'>
            <td className='px-4 py-3 text-sm font-medium'>Completion %</td>
            <td className='px-4 py-3 text-sm'>
              {comparison.currentSummary.completionPercentage}%
            </td>
            <td className='px-4 py-3 text-sm text-gray-500'>
              {comparison.previousSummary.completionPercentage}%
            </td>
            <td className='px-4 py-3'>
              <span
                className={getChangeColor(
                  comparison.changes.completionPercentage,
                )}
              >
                {comparison.changes.completionPercentage}%{" "}
                <ArrowUpDownIcon className='mr-1 h-4 w-4' />
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
