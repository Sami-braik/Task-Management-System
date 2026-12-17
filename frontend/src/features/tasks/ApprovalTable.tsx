import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { DataTable, type Column } from '@/components/tables/DataTable'
import { PriorityBadge } from '@/components/ui/PriorityBadge'
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { Alert } from '@/components/feedback/Alert'
import { ConfirmDialog } from '@/components/forms/ConfirmDialog'
import { Button } from '@/components/ui/Button'
import { usePendingApprovals, useUpdateApproval } from './hooks'
import { formatDate } from '@/utils/formatDate'
import { parseApiError } from '@/utils/apiError'
import type { TaskListItem } from '@/types/task'

interface PendingAction {
  task: TaskListItem
  action: 'APPROVED' | 'REJECTED'
}

function ApprovalRowActions({
  task,
  onRequest,
}: {
  task: TaskListItem
  onRequest: (action: PendingAction) => void
}) {
  return (
    <div className="flex justify-end gap-2">
      <Button
        size="sm"
        variant="primary"
        leftIcon={<Check className="h-3.5 w-3.5" />}
        onClick={() => onRequest({ task, action: 'APPROVED' })}
      >
        Approve
      </Button>
      <Button
        size="sm"
        variant="danger"
        leftIcon={<X className="h-3.5 w-3.5" />}
        onClick={() => onRequest({ task, action: 'REJECTED' })}
      >
        Reject
      </Button>
    </div>
  )
}

/**
 * Pending-approval table with per-row approve/reject, each behind a
 * confirmation dialog. Both actions hit the same backend endpoint —
 * PATCH tasks/:id/approval/ with { approval_status }.
 */
export function ApprovalTable() {
  const { data: tasks, isLoading, isError, refetch } = usePendingApprovals()
  const [pending, setPending] = useState<PendingAction | null>(null)
  const [feedback, setFeedback] = useState<{ variant: 'success' | 'error'; message: string } | null>(null)

  const updateApprovalMutation = useUpdateApproval(pending?.task.id ?? 0)

  function handleConfirm() {
    if (!pending) return

    updateApprovalMutation.mutate(
      { approval_status: pending.action },
      {
        onSuccess: () => {
          setFeedback({
            variant: 'success',
            message: `"${pending.task.title}" was ${pending.action === 'APPROVED' ? 'approved' : 'rejected'}.`,
          })
          setPending(null)
        },
        onError: (error) => {
          setFeedback({ variant: 'error', message: parseApiError(error).message })
          setPending(null)
        },
      },
    )
  }

  const columns: Column<TaskListItem>[] = [
    { key: 'title', header: 'Task', render: (task) => <span className="font-medium text-slate-900">{task.title}</span> },
    { key: 'creator', header: 'Creator', render: (task) => task.created_by_name },
    { key: 'assignee', header: 'Assigned employee', render: (task) => task.assigned_to_name ?? '—' },
    { key: 'priority', header: 'Priority', render: (task) => <PriorityBadge priority={task.priority} /> },
    { key: 'due_date', header: 'Due date', render: (task) => formatDate(task.due_date) },
    {
      key: 'actions',
      header: '',
      className: 'text-right',
      render: (task) => <ApprovalRowActions task={task} onRequest={setPending} />,
    },
  ]

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <LoadingSpinner size="lg" label="Loading pending approvals…" />
      </div>
    )
  }

  if (isError) {
    return <ErrorState message="We could not load pending approvals." onRetry={() => void refetch()} />
  }

  return (
    <div className="space-y-4">
      {feedback && (
        <Alert variant={feedback.variant} title={feedback.variant === 'success' ? 'Done' : 'Something went wrong'}>
          {feedback.message}
        </Alert>
      )}

      {!tasks || tasks.length === 0 ? (
        <EmptyState title="No pending approvals" description="Every task has been reviewed." />
      ) : (
        <DataTable columns={columns} data={tasks} keyExtractor={(task) => task.id} />
      )}

      <ConfirmDialog
        isOpen={!!pending}
        title={pending?.action === 'APPROVED' ? 'Approve task' : 'Reject task'}
        message={
          pending
            ? `${pending.action === 'APPROVED' ? 'Approve' : 'Reject'} "${pending.task.title}"? This will notify the assigned employee.`
            : ''
        }
        confirmLabel={pending?.action === 'APPROVED' ? 'Approve' : 'Reject'}
        variant={pending?.action === 'APPROVED' ? 'primary' : 'danger'}
        isLoading={updateApprovalMutation.isPending}
        onCancel={() => setPending(null)}
        onConfirm={handleConfirm}
      />
    </div>
  )
}
