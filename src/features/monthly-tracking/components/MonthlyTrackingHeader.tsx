import { Button } from "@/components/ui/button"
import type { MonthYear } from "../types"

interface MonthlyTrackingHeaderProps {
  currentMonth: number
  currentYear: number
  availableMonthsYears: MonthYear[]
  onMonthChange: (month: number, year: number) => void
}

export function MonthlyTrackingHeader({
  currentMonth,
  currentYear,
  availableMonthsYears,
  onMonthChange,
}: MonthlyTrackingHeaderProps) {
  const handleMonthSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value

    if (!value) return

    const [month, year] = value.split("/").map(Number)

    if (month >= 1 && month <= 12 && year >= 2000) {
      onMonthChange(month, year)
    }
  }

  return (
    <div className='mb-6 flex flex-col items-center justify-between gap-4 sm:flex-row'>
      <div>
        <h1 className='text-2xl font-bold'>Monthly Tracking</h1>

        <p className='text-sm text-gray-500'>
          Review monthly progress and performance
        </p>
      </div>

      <div className='flex items-center gap-2'>
        {/* Month Selector */}
        <select
          value={`${currentMonth}/${currentYear}`}
          onChange={handleMonthSelectChange}
          className='min-w-[180px] rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
        >
          {availableMonthsYears.map((my) => (
            <option
              key={`${my.month}-${my.year}`}
              value={`${my.month}/${my.year}`}
            >
              {my.label}
            </option>
          ))}
        </select>

        {/* Current Month Button */}
        <Button
          onClick={() => {
            const now = new Date()
            onMonthChange(now.getMonth() + 1, now.getFullYear())
          }}
        >
          Sekarang
        </Button>
      </div>
    </div>
  )
}
