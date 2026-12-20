import { cn } from "@/lib/utils"
import type { ProjectStatus } from "../types"

interface StatusBadgeProjectProps {
  status: ProjectStatus
  className?: string
}

const variants: Record<ProjectStatus, string> = {
  NOT_STARTED: "bg-slate-100 text-slate-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  DONE: "bg-green-100 text-green-700",
  CARRY_OVER: "bg-amber-100 text-amber-700",
}

const labels: Record<ProjectStatus, string> = {
  NOT_STARTED: "Not Started",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
  CARRY_OVER: "Carry Over",
}

export function StatusBadgeProject({
  status,
  className,
}: StatusBadgeProjectProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        variants[status],
        className,
      )}
    >
      {labels[status]}
    </span>
  )
}
