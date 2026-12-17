import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useChangeTaskStatus } from './hooks'
import { Button } from '@/components/ui/Button'
import { Alert } from '@/components/feedback/Alert'
import { TASK_STATUS_TRANSITIONS } from '@/types/task'
import { TASK_STATUS_LABELS } from '@/utils/labels'
import { parseApiError } from '@/utils/apiError'
import type { Task } from '@/types/task'

/**
 * Only ever offers the single next status in the workflow (never lets the
 * UI skip a step), and only to whoever the task is assigned to — the
 * backend's ChangeTaskStatusAPIView allows Developer, Team Leader, or
 * Manager, as long as they own the task (TaskService.update_task_status).
 */
export function StatusActions({ task }: { task: Task }) {
  const { user } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const mutation = useChangeTaskStatus(task.id)

  const nextStatuses = TASK_STATUS_TRANSITIONS[task.status]
  const canAdvance =
    !!user
    && user.id === task.assigned_to
    && task.approval_status === 'APPROVED'
    && nextStatuses.length > 0

  if (!canAdvance) return null

  return (
    <div className="space-y-2">
      {error && <Alert variant="error">{error}</Alert>}
      {mutation.isSuccess && <Alert variant="success">Task status updated.</Alert>}
      <div className="flex flex-wrap gap-2">
        {nextStatuses.map((next) => (
          <Button
            key={next}
            variant="primary"
            isLoading={mutation.isPending}
            leftIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => {
              setError(null)
              mutation.mutate(
                { status: next },
                { onError: (mutationError) => setError(parseApiError(mutationError).message) },
              )
            }}
          >
            Mark as {TASK_STATUS_LABELS[next]}
          </Button>
        ))}
      </div>
    </div>
  )
}
