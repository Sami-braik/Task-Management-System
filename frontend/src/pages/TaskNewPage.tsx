import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { TaskForm } from '@/features/tasks/TaskForm'
import { useAuth } from '@/hooks/useAuth'

/** Shared by Team Leaders (assigning their Developers) and Managers
 * (assigning any Team Leader or Developer) — the "back to" breadcrumb
 * differs since a Manager gets here from All Tasks, not My Tasks. */
export function TaskNewPage() {
  const { user } = useAuth()
  const isManager = user?.role === 'MANAGER'

  return (
    <div>
      <PageHeader
        title="Assign a task"
        description="Auto-approved immediately — the creator and approver are set automatically."
        breadcrumbs={
          <Breadcrumbs
            items={[
              isManager ? { label: 'All Tasks', to: '/tasks' } : { label: 'My Tasks', to: '/my-tasks' },
              { label: 'Assign task' },
            ]}
          />
        }
      />
      <Card className="max-w-2xl p-6">
        <TaskForm />
      </Card>
    </div>
  )
}
