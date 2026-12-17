import { Link } from 'react-router-dom'
import { CheckSquare, ClipboardList, Hourglass, ListChecks, Plus, Users } from 'lucide-react'
import { StatCard } from '@/components/ui/StatCard'
import { TaskCard } from '@/components/ui/TaskCard'
import { PageLoader } from '@/components/feedback/PageLoader'
import { ErrorState } from '@/components/feedback/ErrorState'
import { EmptyState } from '@/components/feedback/EmptyState'
import { useMyDevelopers } from '@/features/employees/hooks'
import { useMyTasks, useTeamTasks, usePendingApprovals } from '@/features/tasks/hooks'
import { TasksByStatus } from './TasksByStatus'

export function TeamLeaderDashboard() {
  const { data: developers, isLoading: loadingDevs } = useMyDevelopers()
  const { data: teamTasks = [], isLoading: loadingTeamTasks, isError, refetch } = useTeamTasks()
  const { data: myTasks, isLoading: loadingMyTasks } = useMyTasks()
  const { data: pendingApprovals } = usePendingApprovals()

  if (loadingDevs || loadingTeamTasks || loadingMyTasks) return <PageLoader label="Loading dashboard…" />
  if (isError) return <ErrorState message="We could not load the dashboard." onRetry={() => void refetch()} />

  const myTaskCount = myTasks?.length ?? 0
  const recentTeamTasks = [...teamTasks]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 4)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Developers on team" value={developers?.length ?? 0} icon={Users} accent="primary" />
        <StatCard label="Team tasks" value={teamTasks.length} icon={ClipboardList} accent="neutral" />
        <StatCard label="My tasks" value={myTaskCount} icon={ListChecks} accent="neutral" />
        <StatCard label="Pending approvals" value={pendingApprovals?.length ?? 0} icon={Hourglass} accent="accent" />
      </div>

      <Link
        to="/tasks/new"
        className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
      >
        <Plus className="h-4 w-4" />
        Assign a task
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <TasksByStatus tasks={teamTasks} />
        <div className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-700">Recent team tasks</h2>
            <Link to="/approvals" className="inline-flex items-center gap-1 text-sm text-primary-600 hover:underline">
              <CheckSquare className="h-3.5 w-3.5" />
              View approvals
            </Link>
          </div>
          {recentTeamTasks.length === 0 ? (
            <EmptyState title="No team tasks yet" description="Assign work to your developers to get started." />
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {recentTeamTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
