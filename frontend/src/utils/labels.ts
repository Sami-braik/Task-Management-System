import type { Role } from '@/types/employee'
import type { ApprovalStatus, Priority, TaskStatus } from '@/types/task'

export const ROLE_LABELS: Record<Role, string> = {
  MANAGER: 'Manager',
  TEAM_LEADER: 'Team Leader',
  DEVELOPER: 'Developer',
}

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  READY_FOR_TEST: 'Ready for Test',
  COMPLETED: 'Completed',
}

export const APPROVAL_STATUS_LABELS: Record<ApprovalStatus, string> = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
}

/** Builds "Firstname Lastname", falling back to the username. */
export function fullName(person: {
  first_name: string
  last_name: string
  username: string
}): string {
  const name = `${person.first_name} ${person.last_name}`.trim()
  return name.length > 0 ? name : person.username
}

/** Initials used by the profile avatar in the top navbar. */
export function initials(person: { first_name: string; last_name: string }): string {
  const first = person.first_name.trim().charAt(0)
  const last = person.last_name.trim().charAt(0)
  const combined = `${first}${last}`.toUpperCase()
  return combined || '?'
}
