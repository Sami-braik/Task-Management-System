import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { ProposeTaskForm } from '@/features/tasks/ProposeTaskForm'

export function TaskProposePage() {
  return (
    <div>
      <PageHeader
        title="Propose a task"
        description="Starts pending — your lead reviews and approves it before it's assigned."
        breadcrumbs={<Breadcrumbs items={[{ label: 'My Tasks', to: '/my-tasks' }, { label: 'Propose task' }]} />}
      />
      <Card className="max-w-2xl p-6">
        <ProposeTaskForm />
      </Card>
    </div>
  )
}
