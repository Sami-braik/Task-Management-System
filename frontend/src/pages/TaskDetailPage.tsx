import { useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Pencil, Trash2, X } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { PageLoader } from '@/components/feedback/PageLoader'
import { ErrorState } from '@/components/feedback/ErrorState'
import { Alert } from '@/components/feedback/Alert'
import { ConfirmDialog } from '@/components/forms/ConfirmDialog'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { ApprovalBadge } from '@/components/ui/ApprovalBadge'
import { PriorityBadge } from '@/components/ui/PriorityBadge'
import { StatusActions } from '@/features/tasks/StatusActions'
import { useDeleteTask, useUpdateApproval, useTask } from '@/features/tasks/hooks'
import { canDeleteTask } from '@/features/tasks/taskPermissions'
import { useAuth } from '@/hooks/useAuth'
import { formatDateTime } from '@/utils/formatDate'
import { parseApiError } from '@/utils/apiError'

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-slate-100 py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-800">{value}</span>
    </div>
  )
}

export function TaskDetailPage() {
  const { taskId } = useParams<{ taskId: string }>()
  const id = Number(taskId)
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data: task, isLoading, isError, refetch } = useTask(id)
  const [pendingApproval, setPendingApproval] = useState<'APPROVED' | 'REJECTED' | null>(null)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [feedback, setFeedback] = useState<{ variant: 'success' | 'error'; message: string } | null>(null)

  const updateApprovalMutation = useUpdateApproval(id)
  const deleteTaskMutation = useDeleteTask(id)

  if (isLoading) return <PageLoader label="Loading task…" />
  if (isError || !task) {
    return <ErrorState message="We could not load this task." onRetry={() => void refetch()} />
  }

  // A Team Leader only ever proposes tasks for themselves (never on
  // behalf of another Team Leader), so excluding self-authored tasks here
  // is a complete proxy for the backend's real rule — a Team Leader
  // reviews their own Developers' proposals, a Manager reviews Team
  // Leaders' proposals, and nobody reviews their own.
  const canReviewApproval =
    (user?.role === 'MANAGER' || user?.role === 'TEAM_LEADER')
    && task.approval_status === 'PENDING'
    && task.created_by_name !== user.username
  const canEdit = user?.role === 'MANAGER' || user?.role === 'TEAM_LEADER'
  const canDelete = canDeleteTask(task, user)

  function handleConfirmDelete() {
    deleteTaskMutation.mutate(undefined, {
      onSuccess: () => {
        navigate(-1)
      },
      onError: (error) => {
        setFeedback({ variant: 'error', message: parseApiError(error).message })
        setIsDeleteOpen(false)
      },
    })
  }

  function handleConfirmApproval() {
    if (!pendingApproval) return

    updateApprovalMutation.mutate(
      { approval_status: pendingApproval },
      {
        onSuccess: () => {
          setFeedback({
            variant: 'success',
            message: `Task ${pendingApproval === 'APPROVED' ? 'approved' : 'rejected'}.`,
          })
          setPendingApproval(null)
        },
        onError: (error) => {
          setFeedback({ variant: 'error', message: parseApiError(error).message })
          setPendingApproval(null)
        },
      },
    )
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
        title={task.title}
        breadcrumbs={<Breadcrumbs items={[{ label: 'My Tasks', to: '/my-tasks' }, { label: task.title }]} />}
        actions={
          (canEdit || canDelete) && (
            <div className="flex gap-2">
              {canEdit && (
                <Link to={`/tasks/${task.id}/edit`}>
                  <Button variant="secondary" leftIcon={<Pencil className="h-4 w-4" />}>
                    Edit
                  </Button>
                </Link>
              )}
              {canDelete && (
                <Button
                  variant="danger"
                  leftIcon={<Trash2 className="h-4 w-4" />}
                  onClick={() => setIsDeleteOpen(true)}
                >
                  Delete
                </Button>
              )}
            </div>
          )
        }
      />

      {feedback && (
        <div className="mb-4">
          <Alert variant={feedback.variant}>{feedback.message}</Alert>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <StatusBadge status={task.status} />
            <ApprovalBadge status={task.approval_status} />
            <PriorityBadge priority={task.priority} />
          </div>
          <h2 className="text-sm font-semibold text-slate-500">Description</h2>
          <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">{task.description}</p>

          <div className="mt-6 space-y-3">
            <StatusActions task={task} />

            {canReviewApproval && (
              <div className="flex flex-wrap gap-2">
                <Button
                  leftIcon={<Check className="h-4 w-4" />}
                  onClick={() => setPendingApproval('APPROVED')}
                >
                  Approve task
                </Button>
                <Button
                  variant="danger"
                  leftIcon={<X className="h-4 w-4" />}
                  onClick={() => setPendingApproval('REJECTED')}
                >
                  Reject task
                </Button>
              </div>
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="mb-2 text-sm font-semibold text-slate-500">Details</h2>
          <DetailRow label="Creator" value={task.created_by_name} />
          <DetailRow label="Assigned employee" value={task.assigned_to_name ?? '—'} />
          <DetailRow label="Approver" value={task.approved_by_name ?? '—'} />
          <DetailRow label="Due date" value={formatDateTime(task.due_date)} />
          <DetailRow label="Created" value={formatDateTime(task.created_at)} />
          <DetailRow label="Updated" value={formatDateTime(task.updated_at)} />
        </Card>
      </div>

      <ConfirmDialog
        isOpen={!!pendingApproval}
        title={pendingApproval === 'APPROVED' ? 'Approve task' : 'Reject task'}
        message={`${pendingApproval === 'APPROVED' ? 'Approve' : 'Reject'} "${task.title}"?`}
        confirmLabel={pendingApproval === 'APPROVED' ? 'Approve' : 'Reject'}
        variant={pendingApproval === 'APPROVED' ? 'primary' : 'danger'}
        isLoading={updateApprovalMutation.isPending}
        onCancel={() => setPendingApproval(null)}
        onConfirm={handleConfirmApproval}
      />

      <ConfirmDialog
        isOpen={isDeleteOpen}
        title="Delete task"
        message={`Delete "${task.title}"? This cannot be undone.`}
        confirmLabel="Delete"
        variant="danger"
        isLoading={deleteTaskMutation.isPending}
        onCancel={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
