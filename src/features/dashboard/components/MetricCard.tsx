import { cn } from "@/lib/utils"

interface MetricCardProps {
  title: string
  value: string | number
  description?: string
  suffix?: string
  className?: string
  variant?: "primary" | "success" | "warning" | "danger"
}

const variants = {
  primary: {
    value: "text-gray-900",
    accent: "bg-gray-400",
  },
  success: {
    value: "text-green-600",
    accent: "bg-green-500",
  },
  warning: {
    value: "text-amber-600",
    accent: "bg-amber-500",
  },
  danger: {
    value: "text-red-600",
    accent: "bg-red-500",
  },
}

export function MetricCard({
  title,
  value,
  description,
  suffix = "",
  className,
  variant = "primary",
}: MetricCardProps) {
  const style = variants[variant]

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border bg-white p-5 shadow-sm",
        className,
      )}
    >
      <div className={cn("absolute left-0 top-0 h-full w-1", style.accent)} />

      <div className='space-y-2 pl-1'>
        <p className='text-sm font-medium text-gray-500'>{title}</p>

        <p className={cn("text-3xl font-bold tracking-tight", style.value)}>
          {value}
          {suffix}
        </p>

        {description && <p className='text-xs text-gray-400'>{description}</p>}
      </div>
    </div>
  )
}
