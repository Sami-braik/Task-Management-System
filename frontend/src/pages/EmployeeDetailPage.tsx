import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil, UserX } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { PageLoader } from '@/components/feedback/PageLoader'
import { ErrorState } from '@/components/feedback/ErrorState'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/forms/ConfirmDialog'
import { EmptyState } from '@/components/feedback/EmptyState'
import { TaskCard } from '@/components/ui/TaskCard'
import { useDeactivateEmployee, useEmployee, useEmployeeTasks } from '@/features/employees/hooks'
import { useAuth } from '@/hooks/useAuth'
import { fullName, ROLE_LABELS } from '@/utils/labels'
import { formatDate } from '@/utils/formatDate'

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-slate-100 py-3 text-sm last:border-0">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800">{value}</span>
    </div>
  )
}

export function EmployeeDetailPage() {
  const { employeeId } = useParams<{ employeeId: string }>()
  const id = Number(employeeId)
  const navigate = useNavigate()
  const { user } = useAuth()
  const isManager = user?.role === 'MANAGER'
  const { data: employee, isLoading, isError, refetch } = useEmployee(id)
  const { data: employeeTasks } = useEmployeeTasks(id)
  const deactivateMutation = useDeactivateEmployee()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  if (isLoading) return <PageLoader label="Loading employee…" />
  if (isError || !employee) {
    return <ErrorState message="We could not load this employee." onRetry={() => void refetch()} />
  }

  return (
    <div>
      <Button
        variant="ghost"
        size="sm"
        leftIcon={<ArrowLeft className="h-4 w-4" />}
        onClick={() => navigate(-1)}
        className="mb-2 -ml-3"
      >
        Back
      </Button>

      <PageHeader
        title={fullName(employee)}
        description={`@${employee.username}`}
        breadcrumbs={
          <Breadcrumbs
            items={[
              isManager ? { label: 'Employees', to: '/employees' } : { label: 'My Developers', to: '/my-developers' },
              { label: fullName(employee) },
            ]}
          />
        }
        actions={
          isManager ? (
            <>
              <Link to={`/employees/${employee.id}/edit`}>
                <Button variant="secondary" leftIcon={<Pencil className="h-4 w-4" />}>
                  Edit
                </Button>
              </Link>
              {employee.is_active && (
                <Button
                  variant="danger"
                  leftIcon={<UserX className="h-4 w-4" />}
                  onClick={() => setIsConfirmOpen(true)}
                >
                  Deactivate
                </Button>
              )}
            </>
          ) : undefined
        }
      />

      <Card className="max-w-2xl p-6">
        <DetailRow label="Full name" value={fullName(employee)} />
        <DetailRow label="Username" value={employee.username} />
        <DetailRow label="Email" value={employee.email} />
        <DetailRow label="Role" value={ROLE_LABELS[employee.role]} />
        <DetailRow
          label={employee.role === 'TEAM_LEADER' ? 'Manager' : 'Team Leader'}
          value={employee.team_leader_username ?? employee.team_leader_name ?? '—'}
        />
        <DetailRow label="Status" value={employee.is_active ? 'Active' : 'Inactive'} />
        <DetailRow label="Joined" value={formatDate(employee.date_joined)} />
      </Card>

      <div className="mt-6 max-w-2xl">
        <h2 className="mb-3 text-sm font-semibold text-slate-700">Tasks</h2>
        {!employeeTasks || employeeTasks.length === 0 ? (
          <EmptyState title="No tasks yet" description={`${fullName(employee)} has no tasks assigned.`} />
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {employeeTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Deactivate employee"
        message={`Deactivate ${fullName(employee)}? They will no longer be able to sign in.`}
        confirmLabel="Deactivate"
        variant="danger"
        isLoading={deactivateMutation.isPending}
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          deactivateMutation.mutate(employee.id, { onSuccess: () => setIsConfirmOpen(false) })
        }}
      />
    </div>
  )
}
