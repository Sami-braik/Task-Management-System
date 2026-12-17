import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { TaskTable } from '@/features/tasks/TaskTable'
import { useAllTasks } from '@/features/tasks/hooks'

const ASSIGN_ACTION = (
  <Link
    to="/tasks/new"
    className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
  >
    <Plus className="h-4 w-4" />
    Assign a task
  </Link>
)

export function AllTasksPage() {
  const { data, isLoading, isError, refetch } = useAllTasks()

  return (
    <div>
      <PageHeader title="All Tasks" description="Every task across the company." actions={ASSIGN_ACTION} />
      <TaskTable
        tasks={data}
        isLoading={isLoading}
        isError={isError}
        onRetry={() => void refetch()}
      />
    </div>
  )
}
