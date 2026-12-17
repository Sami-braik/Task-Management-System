import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { TaskTable } from '@/features/tasks/TaskTable'
import { useTeamTasks } from '@/features/tasks/hooks'

export function TeamTasksPage() {
  const { data, isLoading, isError, refetch } = useTeamTasks()

  return (
    <div>
      <PageHeader
        title="Team Tasks"
        description="Tasks assigned across your team, plus proposals awaiting your review."
        actions={
          <Link
            to="/tasks/new"
            className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
          >
            <Plus className="h-4 w-4" />
            Assign task
          </Link>
        }
      />
      <TaskTable
        tasks={data}
        isLoading={isLoading}
        isError={isError}
        onRetry={() => void refetch()}
        emptyTitle="No team tasks yet"
        emptyDescription="Assign a task to get your team started."
      />
    </div>
  )
}
