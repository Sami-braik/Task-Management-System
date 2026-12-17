import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { EmployeeForm } from '@/features/employees/EmployeeForm'

export function EmployeeNewPage() {
  return (
    <div>
      <PageHeader
        title="Add employee"
        description="Create a Team Leader or Developer account."
        breadcrumbs={
          <Breadcrumbs items={[{ label: 'Employees', to: '/employees' }, { label: 'Add employee' }]} />
        }
      />
      <Card className="max-w-2xl p-6">
        <EmployeeForm />
      </Card>
    </div>
  )
}
