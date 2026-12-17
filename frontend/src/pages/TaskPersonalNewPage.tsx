import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { CreatePersonalTaskForm } from '@/features/tasks/CreatePersonalTaskForm'

export function TaskPersonalNewPage() {
  return (
    <div>
      <PageHeader
        title="New personal task"
        description="Assigned directly to you — no approval needed."
        breadcrumbs={<Breadcrumbs items={[{ label: 'Personal Tasks', to: '/my-tasks' }, { label: 'New task' }]} />}
      />
      <Card className="max-w-2xl p-6">
        <CreatePersonalTaskForm />
      </Card>
    </div>
  )
}
