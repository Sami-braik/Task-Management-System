/** Mirrors the backend's Task.Status TextChoices exactly. */
export type TaskStatus =
  | 'TODO'
  | 'IN_PROGRESS'
  | 'READY_FOR_TEST'
  | 'COMPLETED'

export const TASK_STATUSES: TaskStatus[] = [
  'TODO',
  'IN_PROGRESS',
  'READY_FOR_TEST',
  'COMPLETED',
]

/** Mirrors the backend's Task.ApprovalStatus TextChoices exactly. */
export type ApprovalStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

export const APPROVAL_STATUSES: ApprovalStatus[] = [
  'PENDING',
  'APPROVED',
  'REJECTED',
]

/** Mirrors the backend's Task.Priority TextChoices exactly. */
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH'

export const PRIORITIES: Priority[] = ['LOW', 'MEDIUM', 'HIGH']

/**
 * The forward status workflow enforced by the backend
 * (TaskService.update_task_status). The UI must only ever offer the next
 * transition(s) listed here.
 */
export const TASK_STATUS_TRANSITIONS: Record<TaskStatus, TaskStatus[]> = {
  TODO: ['IN_PROGRESS'],
  IN_PROGRESS: ['READY_FOR_TEST'],
  READY_FOR_TEST: ['IN_PROGRESS', 'COMPLETED'],
  COMPLETED: [],
}

/**
 * Shape returned by list endpoints (TaskSerializer on the backend):
 * GET tasks/my/, team/tasks/, tasks/ (all), tasks/pending-approvals/,
 * employees/:id/tasks/. Only *_name strings are included, not the
 * underlying user ids, and there's no updated_at.
 */
export interface TaskListItem {
  id: number
  title: string
  description: string
  status: TaskStatus
  approval_status: ApprovalStatus
  priority: Priority
  created_by_name: string
  assigned_to_name: string | null
  approved_by_name: string | null
  due_date: string | null
  approved_at: string | null
  created_at: string
}

/**
 * Shape returned by single-task endpoints (TaskDetailsSerializer):
 * GET/PATCH tasks/:id/, POST tasks/, POST team/tasks/,
 * PATCH tasks/:id/status/, PATCH tasks/:id/approval/.
 */
export interface Task extends TaskListItem {
  created_by: number
  assigned_to: number | null
  approved_by: number | null
  updated_at: string
}

/**
 * POST team/tasks/ — Team Leader assigns to their Developer, or Manager
 * assigns to a Team Leader. Auto-approved by the backend immediately.
 */
export interface AssignTaskInput {
  title: string
  description: string
  priority: Priority
  assigned_to: number
  due_date: string | null
}

/**
 * POST tasks/ — Developer or Team Leader proposes a task with no
 * assignee. Starts PENDING and is auto-assigned to the creator's lead
 * once approved.
 */
export interface ProposeTaskInput {
  title: string
  description: string
  priority: Priority
  due_date: string | null
}

/**
 * POST tasks/my/ — Manager creates a task for themself. Auto-assigned to
 * the Manager and auto-approved immediately, no review step at all.
 */
export interface CreatePersonalTaskInput {
  title: string
  description: string
  priority: Priority
  due_date: string | null
}

/** PATCH tasks/:id/ — partial edit; blocked once status is COMPLETED. */
export interface UpdateTaskInput {
  title?: string
  description?: string
  priority?: Priority
  assigned_to?: number
  due_date?: string | null
}

export interface ChangeTaskStatusInput {
  status: TaskStatus
}

/** PATCH tasks/:id/approval/ — the only approve/reject endpoint. */
export interface UpdateApprovalInput {
  approval_status: Extract<ApprovalStatus, 'APPROVED' | 'REJECTED'>
}
