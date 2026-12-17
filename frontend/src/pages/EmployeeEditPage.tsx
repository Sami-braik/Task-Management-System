import { useParams } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { PageLoader } from '@/components/feedback/PageLoader'
import { ErrorState } from '@/components/feedback/ErrorState'
import { EmployeeForm } from '@/features/employees/EmployeeForm'
import { useEmployee } from '@/features/employees/hooks'
import { fullName } from '@/utils/labels'

export function EmployeeEditPage() {
  const { employeeId } = useParams<{ employeeId: string }>()
  const id = Number(employeeId)
  const { data: employee, isLoading, isError, refetch } = useEmployee(id)

  if (isLoading) return <PageLoader label="Loading employee…" />
  if (isError || !employee) {
    return <ErrorState message="We could not load this employee." onRetry={() => void refetch()} />
  }

  return (
    <div>
      <PageHeader
        title={`Edit ${fullName(employee)}`}
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: 'Employees', to: '/employees' },
              { label: fullName(employee), to: `/employees/${employee.id}` },
              { label: 'Edit' },
            ]}
          />
        }
      />
      <Card className="max-w-2xl p-6">
        <EmployeeForm employee={employee} />
      </Card>
    </div>
  )
}
