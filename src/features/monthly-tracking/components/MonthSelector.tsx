import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import type { MonthYear } from "../types"

interface MonthSelectorProps {
  currentMonth: number
  currentYear: number
  availableMonthsYears?: MonthYear[]
  onMonthChange: (month: number, year: number) => void
}

export function MonthSelector({
  currentMonth,
  currentYear,
  availableMonthsYears = [],
  onMonthChange,
}: MonthSelectorProps) {
  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value

    if (!value) return

    const [month, year] = value.split("/").map(Number)

    if (month >= 1 && month <= 12 && year >= 2000) {
      onMonthChange(month, year)
    }
  }

  const handleCurrentMonth = () => {
    const now = new Date()

    onMonthChange(now.getMonth() + 1, now.getFullYear())
  }

  return (
    <div className='flex items-center gap-4'>
      <Label htmlFor='month-select'>Bulan/Tahun</Label>

      <select
        id='month-select'
        value={
          availableMonthsYears.some(
            (my) => my.month === currentMonth && my.year === currentYear,
          )
            ? `${currentMonth}/${currentYear}`
            : ""
        }
        onChange={handleMonthChange}
        className='min-w-[200px] rounded-md border border-gray-300 bg-white px-3 py-2 text-sm'
      >
        <option value='' disabled>
          Pilih Bulan/Tahun
        </option>

        {availableMonthsYears.map((my) => (
          <option
            key={`${my.month}-${my.year}`}
            value={`${my.month}/${my.year}`}
          >
            {my.label}
          </option>
        ))}
      </select>

      <Button onClick={handleCurrentMonth}>Sekarang</Button>
    </div>
  )
}
