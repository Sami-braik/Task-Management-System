import { Card } from '@/components/ui/Card'
import { TASK_STATUSES, type TaskListItem } from '@/types/task'
import { TASK_STATUS_LABELS } from '@/utils/labels'

/** Simple grouped-by-status breakdown, reused across every dashboard. */
export function TasksByStatus({ tasks }: { tasks: TaskListItem[] }) {
  const total = tasks.length

  return (
    <Card className="p-5">
      <h2 className="mb-4 text-sm font-semibold text-slate-700">Tasks by status</h2>
      <div className="space-y-3">
        {TASK_STATUSES.map((status) => {
          const count = tasks.filter((task) => task.status === status).length
          const percent = total === 0 ? 0 : Math.round((count / total) * 100)

          return (
            <div key={status}>
              <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
                <span>{TASK_STATUS_LABELS[status]}</span>
                <span>{count}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                <div className="h-full rounded-full bg-primary-500" style={{ width: `${percent}%` }} />
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
