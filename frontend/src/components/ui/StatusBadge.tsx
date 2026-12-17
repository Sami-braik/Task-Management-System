import type { TaskStatus } from '@/types/task'
import { TASK_STATUS_LABELS } from '@/utils/labels'
import { cn } from '@/utils/cn'

const STATUS_STYLES: Record<TaskStatus, string> = {
  TODO: 'bg-slate-100 text-slate-700 ring-1 ring-slate-300',
  IN_PROGRESS: 'bg-primary-50 text-primary-700 ring-1 ring-primary-200',
  READY_FOR_TEST: 'bg-violet-50 text-violet-700 ring-1 ring-violet-200',
  COMPLETED: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
}

export function StatusBadge({ status, className }: { status: TaskStatus; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        STATUS_STYLES[status],
        className,
      )}
    >
      {TASK_STATUS_LABELS[status]}
    </span>
  )
}
