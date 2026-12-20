import type { PlatformBreakdown as PlatfromBreakdownType } from "@/features/documents/types"

interface PlatformBreakdownProps {
  data: PlatfromBreakdownType[]
}

const platformLabels: Record<string, string> = {
  SATUSEHAT_PLATFORM: "SATUSEHAT Platform",
  SATUSEHAT_PORTAL: "SATUSEHAT Portal",
  SATUSEHAT_MOBILE: "SATUSEHAT Mobile",
}

export default function PlatformBreakdown({ data }: PlatformBreakdownProps) {
  return (
    <div className='rounded-xl border bg-card shadow-sm'>
      <div className='border-b p-5'>
        <h2 className='font-semibold'>Platform Breakdown</h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          Document distribution across SATUSEHAT platforms.
        </p>
      </div>

      <div className='space-y-5 p-5'>
        {data.map((item) => {
          const percentage =
            item.total === 0 ? 0 : (item.statuses.done / item.total) * 100

          return (
            <div key={item.platform} className='space-y-2'>
              <div className='flex items-center justify-between gap-3'>
                <p className='text-sm font-medium'>
                  {platformLabels[item.platform] ?? item.platform}
                </p>
                <p className='text-sm text-muted-foreground'>
                  {item.total} documents
                </p>
              </div>

              <div className='flex h-2.5 overflow-hidden rounded-full bg-muted'>
                {item.total > 0 && (
                  <>
                    <div
                      className='bg-green-500'
                      style={{
                        width: `${(item.statuses.done / item.total) * 100}%`,
                      }}
                    />
                    <div
                      className='bg-blue-500'
                      style={{
                        width: `${(item.statuses.inProgress / item.total) * 100}%`,
                      }}
                    />
                    <div
                      className='bg-gray-400'
                      style={{
                        width: `${(item.statuses.notstarted / item.total) * 100}%`,
                      }}
                    />
                    <div
                      className='bg-orange-500'
                      style={{
                        width: `${(item.statuses.carryOver / item.total) * 100}%`,
                      }}
                    />
                  </>
                )}
              </div>

              <div className='flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground'>
                <span>Done: {item.statuses.done}</span>
                <span>In Progress: {item.statuses.inProgress}</span>
                <span>Not Started: {item.statuses.notstarted}</span>
                <span>Carry Over: {item.statuses.carryOver}</span>
              </div>

              <p className='text-xs text-muted-foreground'>
                Completion: {percentage.toFixed(1)}%
              </p>
            </div>
          )
        })}

        {data.length === 0 && (
          <p className='py-6 text-center text-sm text-muted-foreground'>
            No platform data available.
          </p>
        )}
      </div>
    </div>
  )
}
