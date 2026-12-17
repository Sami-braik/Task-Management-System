import type { ApprovalStatus } from '@/types/task'
import { APPROVAL_STATUS_LABELS } from '@/utils/labels'
import { cn } from '@/utils/cn'

const APPROVAL_STYLES: Record<ApprovalStatus, string> = {
  PENDING: 'bg-accent-300/40 text-amber-800 ring-1 ring-amber-300',
  APPROVED: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  REJECTED: 'bg-red-50 text-red-700 ring-1 ring-red-200',
}

export function ApprovalBadge({
  status,
  className,
}: {
  status: ApprovalStatus
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        APPROVAL_STYLES[status],
        className,
      )}
    >
      {APPROVAL_STATUS_LABELS[status]}
    </span>
  )
}
