import { Link } from 'react-router-dom'
import { CheckSquare, ClipboardList, UserPlus, Users, UserCheck, Hourglass } from 'lucide-react'
import { StatCard } from '@/components/ui/StatCard'
import { TaskCard } from '@/components/ui/TaskCard'
import { PageLoader } from '@/components/feedback/PageLoader'
import { ErrorState } from '@/components/feedback/ErrorState'
import { EmptyState } from '@/components/feedback/EmptyState'
import { useEmployees } from '@/features/employees/hooks'
import { useAllTasks, usePendingApprovals } from '@/features/tasks/hooks'
import { TasksByStatus } from './TasksByStatus'

export function ManagerDashboard() {
  const { data: employees, isLoading: loadingEmployees, isError: errorEmployees } = useEmployees()
  const { data: tasks = [], isLoading: loadingTasks, isError: errorTasks, refetch } = useAllTasks()
  const { data: pendingApprovals } = usePendingApprovals()

  if (loadingEmployees || loadingTasks) return <PageLoader label="Loading dashboard…" />
  if (errorEmployees || errorTasks) {
    return <ErrorState message="We could not load the dashboard." onRetry={() => void refetch()} />
  }

  const allEmployees = employees ?? []
  const teamLeaderCount = allEmployees.filter((e) => e.role === 'TEAM_LEADER').length
  const developerCount = allEmployees.filter((e) => e.role === 'DEVELOPER').length
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 4)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total employees" value={allEmployees.length} icon={Users} accent="primary" />
        <StatCard label="Team Leaders" value={teamLeaderCount} icon={UserCheck} accent="neutral" />
        <StatCard label="Developers" value={developerCount} icon={Users} accent="neutral" />
        <StatCard label="Total tasks" value={tasks.length} icon={ClipboardList} accent="primary" />
        <StatCard label="Pending approvals" value={pendingApprovals?.length ?? 0} icon={Hourglass} accent="accent" />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/employees/new"
          className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
        >
          <UserPlus className="h-4 w-4" />
          Add employee
        </Link>
        <Link
          to="/approvals"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          <CheckSquare className="h-4 w-4" />
          Review pending tasks
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <TasksByStatus tasks={tasks} />
        <div className="lg:col-span-2">
          <h2 className="mb-3 text-sm font-semibold text-slate-700">Recent tasks</h2>
          {recentTasks.length === 0 ? (
            <EmptyState title="No tasks yet" description="Tasks will appear here once created." />
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {recentTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
