import { Link } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmployeeTable } from '@/features/employees/EmployeeTable'

export function EmployeesListPage() {
  return (
    <div>
      <PageHeader
        title="Employees"
        description="Everyone in the company, across every team."
        actions={
          <Link
            to="/employees/new"
            className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
          >
            <UserPlus className="h-4 w-4" />
            Add employee
          </Link>
        }
      />
      <EmployeeTable />
    </div>
  )
}
