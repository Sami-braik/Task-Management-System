import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react'
import type { Priority } from '@/types/task'
import { PRIORITY_LABELS } from '@/utils/labels'
import { cn } from '@/utils/cn'

const PRIORITY_STYLES: Record<Priority, string> = {
  LOW: 'bg-slate-100 text-slate-600',
  MEDIUM: 'bg-primary-50 text-primary-700',
  HIGH: 'bg-red-50 text-red-700',
}

const PRIORITY_ICONS: Record<Priority, typeof ArrowUp> = {
  LOW: ArrowDown,
  MEDIUM: ArrowRight,
  HIGH: ArrowUp,
}

export function PriorityBadge({ priority, className }: { priority: Priority; className?: string }) {
  const Icon = PRIORITY_ICONS[priority]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
        PRIORITY_STYLES[priority],
        className,
      )}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {PRIORITY_LABELS[priority]}
    </span>
  )
}
