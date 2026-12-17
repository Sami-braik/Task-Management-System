import { Link } from 'react-router-dom'
import { CalendarClock, CheckCircle2, ClipboardList, FlaskConical, ListTodo, Loader, Plus } from 'lucide-react'
import { StatCard } from '@/components/ui/StatCard'
import { TaskCard } from '@/components/ui/TaskCard'
import { PageLoader } from '@/components/feedback/PageLoader'
import { ErrorState } from '@/components/feedback/ErrorState'
import { EmptyState } from '@/components/feedback/EmptyState'
import { useMyTasks } from '@/features/tasks/hooks'
import { formatDate } from '@/utils/formatDate'

export function DeveloperDashboard() {
  const { data: tasks = [], isLoading, isError, refetch } = useMyTasks()

  if (isLoading) return <PageLoader label="Loading your tasks…" />
  if (isError) return <ErrorState message="We could not load your tasks." onRetry={() => void refetch()} />

  const todo = tasks.filter((t) => t.status === 'TODO').length
  const inProgress = tasks.filter((t) => t.status === 'IN_PROGRESS').length
  const readyForTest = tasks.filter((t) => t.status === 'READY_FOR_TEST').length
  const completed = tasks.filter((t) => t.status === 'COMPLETED').length

  const upcoming = [...tasks]
    .filter((t) => t.due_date && t.status !== 'COMPLETED')
    .sort((a, b) => new Date(a.due_date!).getTime() - new Date(b.due_date!).getTime())
    .slice(0, 4)

  const recent = [...tasks]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 4)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total assigned" value={tasks.length} icon={ClipboardList} accent="primary" />
        <StatCard label="To Do" value={todo} icon={ListTodo} accent="neutral" />
        <StatCard label="In Progress" value={inProgress} icon={Loader} accent="neutral" />
        <StatCard label="Ready for Test" value={readyForTest} icon={FlaskConical} accent="neutral" />
        <StatCard label="Completed" value={completed} icon={CheckCircle2} accent="accent" />
      </div>

      <Link
        to="/tasks/propose"
        className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
      >
        <Plus className="h-4 w-4" />
        Propose a task
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
            <CalendarClock className="h-4 w-4" />
            Upcoming due dates
          </h2>
          {upcoming.length === 0 ? (
            <EmptyState title="Nothing due soon" description="You're all caught up." />
          ) : (
            <ul className="space-y-2">
              {upcoming.map((task) => (
                <li key={task.id} className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm">
                  <span className="truncate font-medium text-slate-800">{task.title}</span>
                  <span className="ml-2 shrink-0 text-slate-500">{formatDate(task.due_date)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-slate-700">Recent tasks</h2>
          {recent.length === 0 ? (
            <EmptyState title="No tasks assigned yet" description="New work will show up here." />
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {recent.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
