import { useParams } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { PageLoader } from '@/components/feedback/PageLoader'
import { ErrorState } from '@/components/feedback/ErrorState'
import { TaskForm } from '@/features/tasks/TaskForm'
import { useTask } from '@/features/tasks/hooks'

export function TaskEditPage() {
  const { taskId } = useParams<{ taskId: string }>()
  const id = Number(taskId)
  const { data: task, isLoading, isError, refetch } = useTask(id)

  if (isLoading) return <PageLoader label="Loading task…" />
  if (isError || !task) {
    return <ErrorState message="We could not load this task." onRetry={() => void refetch()} />
  }

  return (
    <div>
      <PageHeader
        title={`Edit "${task.title}"`}
        breadcrumbs={
          <Breadcrumbs
            items={[{ label: 'Tasks', to: '/my-tasks' }, { label: task.title, to: `/tasks/${task.id}` }, { label: 'Edit' }]}
          />
        }
      />
      <Card className="max-w-2xl p-6">
        <TaskForm task={task} />
      </Card>
    </div>
  )
}
