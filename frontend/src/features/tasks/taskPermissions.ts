import type { AuthenticatedUser } from '@/types/auth'
import type { TaskListItem } from '@/types/task'

/**
 * Mirrors the backend's TaskService.delete_task exactly: a Manager may
 * delete any task; a Developer or Team Leader may only delete a task they
 * created themselves (no restriction based on status/approval_status).
 *
 * `created_by_name` is the plain username (see TaskSerializer), so it's
 * compared directly against the logged-in user's own username — same
 * convention already used for `canReviewApproval` on TaskDetailPage.
 */
export function canDeleteTask(
  task: Pick<TaskListItem, 'created_by_name'>,
  user: AuthenticatedUser | null | undefined,
): boolean {
  if (!user) return false
  if (user.role === 'MANAGER') return true
  if (user.role === 'DEVELOPER' || user.role === 'TEAM_LEADER') {
    return task.created_by_name === user.username
  }
  return false
}
