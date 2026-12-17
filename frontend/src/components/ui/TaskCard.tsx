import { Link } from 'react-router-dom'
import { CalendarClock } from 'lucide-react'
import type { TaskListItem } from '@/types/task'
import { StatusBadge } from './StatusBadge'
import { PriorityBadge } from './PriorityBadge'
import { formatDate, isOverdue } from '@/utils/formatDate'
import { cn } from '@/utils/cn'

/** Compact task summary used on dashboards and recent-activity lists. */
export function TaskCard({ task }: { task: TaskListItem }) {
  const overdue = isOverdue(task.due_date) && task.status !== 'COMPLETED'

  return (
    <Link
      to={`/tasks/${task.id}`}
      className="block rounded-card border border-slate-200 bg-white p-4 shadow-card transition hover:border-primary-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-medium text-slate-900">{task.title}</p>
        <StatusBadge status={task.status} className="shrink-0" />
      </div>
      <p className="mt-1 line-clamp-2 text-sm text-slate-500">{task.description}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <PriorityBadge priority={task.priority} />
        {task.assigned_to_name && (
          <span className="rounded-full bg-surface-muted px-2 py-0.5">{task.assigned_to_name}</span>
        )}
        {task.due_date && (
          <span className={cn('inline-flex items-center gap-1', overdue && 'font-medium text-red-600')}>
            <CalendarClock className="h-3.5 w-3.5" />
            {formatDate(task.due_date)}
          </span>
        )}
      </div>
    </Link>
  )
}
