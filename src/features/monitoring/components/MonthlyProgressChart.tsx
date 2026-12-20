import type { MonthlyProgress } from "@/features/documents/types"

interface MonthlyProgressChartProps {
  data: MonthlyProgress[]
}

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

export default function MonthlyProgressChart({
  data,
}: MonthlyProgressChartProps) {
  return (
    <div className='rounded-xl border bg-card shadow-sm'>
      <div className='border-b p-5'>
        <h2 className='font-semibold'>Monthly Progress</h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          Monthly document completion throughout the year.
        </p>
      </div>

      <div className='p-5'>
        <div className='flex h-64 items-end gap-2 sm:gap-4'>
          {data.map((item) => (
            <div
              key={item.month}
              className='flex h-full flex-1 flex-col items-center justify-end gap-2'
            >
              <span className='text-xs font-medium'>
                {item.completionPercentage}%
              </span>

              <div className='flex h-full w-full items-end overflow-hidden rounded-t-md bg-muted'>
                <div
                  className='w-full rounded-t-md bg-green-500 transition-all'
                  style={{
                    height: `${item.completionPercentage}%`,
                    minHeight: item.completionPercentage > 0 ? "4px" : "0",
                  }}
                  title={`${item.total} documents`}
                />
              </div>

              <span className='text-xs text-muted-foreground'>
                {monthNames[item.month - 1]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
