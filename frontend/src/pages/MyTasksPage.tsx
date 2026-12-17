import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { TaskTable } from '@/features/tasks/TaskTable'
import { useMyTasks } from '@/features/tasks/hooks'
import { useAuth } from '@/hooks/useAuth'
import type { TaskListItem } from '@/types/task'

const PROPOSE_ACTION = (
  <Link
    to="/tasks/propose"
    className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
  >
    <Plus className="h-4 w-4" />
    Propose a task
  </Link>
)

const NEW_PERSONAL_TASK_ACTION = (
  <Link
    to="/tasks/personal/new"
    className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
  >
    <Plus className="h-4 w-4" />
    New personal task
  </Link>
)

/**
 * Both Developers and Team Leaders get the same two-section split, just
 * with different wording for who hands them their assigned work:
 * a Developer's assigned section comes from their Team Leader, while a
 * Team Leader's comes from their Manager.
 */
const ASSIGNED_SECTION_COPY = {
  DEVELOPER: {
    title: 'Team Tasks',
    description: 'Tasks assigned to you by your team leader.',
    emptyTitle: 'No team tasks yet',
    emptyDescription: 'Tasks your team leader assigns to you will show up here.',
  },
  TEAM_LEADER: {
    title: 'Assigned Tasks',
    description: 'Tasks assigned to you by your manager.',
    emptyTitle: 'No assigned tasks yet',
    emptyDescription: 'Tasks your manager assigns to you will show up here.',
  },
} as const

export function MyTasksPage() {
  const { user } = useAuth()
  const { data, isLoading, isError, refetch } = useMyTasks()
  const isDeveloper = user?.role === 'DEVELOPER'
  const isTeamLeader = user?.role === 'TEAM_LEADER'
  const isManager = user?.role === 'MANAGER'
  const hasPersonalSplit = isDeveloper || isTeamLeader

  // Developers and Team Leaders both get two sections: tasks their lead
  // assigned to them, and their own proposals once approved.
  // `created_by_name` is the plain username (see TaskSerializer), so it's
  // directly comparable to the logged-in user's own username to tell the
  // two apart.
  const { assignedTasks, personalTasks } = useMemo(() => {
    const tasks = data ?? []
    if (!hasPersonalSplit || !user) return { assignedTasks: tasks, personalTasks: [] as TaskListItem[] }

    return {
      assignedTasks: tasks.filter((task) => task.created_by_name !== user.username),
      personalTasks: tasks.filter(
        (task) => task.created_by_name === user.username && task.approval_status === 'APPROVED',
      ),
    }
  }, [data, hasPersonalSplit, user])

  // A Manager has nobody above them to assign work, so there's no
  // "assigned to you" section — just the tasks they created for
  // themself, always auto-approved (see TaskService.create_personal_task).
  if (isManager) {
    return (
      <div>
        <PageHeader
          title="Personal Tasks"
          description="Tasks assigned directly to you — no approval needed."
          actions={NEW_PERSONAL_TASK_ACTION}
        />
        <TaskTable
          tasks={data}
          isLoading={isLoading}
          isError={isError}
          onRetry={() => void refetch()}
          emptyTitle="No personal tasks yet"
          emptyDescription="Tasks you create for yourself will show up here."
        />
      </div>
    )
  }

  if (!hasPersonalSplit) {
    return (
      <div>
        <PageHeader title="My Tasks" description="Tasks assigned to you." />
        <TaskTable
          tasks={data}
          isLoading={isLoading}
          isError={isError}
          onRetry={() => void refetch()}
          emptyTitle="No tasks assigned yet"
          emptyDescription="Tasks assigned to you will show up here."
        />
      </div>
    )
  }

  const assignedCopy = ASSIGNED_SECTION_COPY[isDeveloper ? 'DEVELOPER' : 'TEAM_LEADER']

  return (
    <div className="space-y-10">
      <PageHeader title="My Tasks" description="Tasks assigned to you and your own proposals." actions={PROPOSE_ACTION} />

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">{assignedCopy.title}</h2>
        <p className="-mt-2 mb-4 text-sm text-slate-500">{assignedCopy.description}</p>
        <TaskTable
          tasks={assignedTasks}
          isLoading={isLoading}
          isError={isError}
          onRetry={() => void refetch()}
          emptyTitle={assignedCopy.emptyTitle}
          emptyDescription={assignedCopy.emptyDescription}
        />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">My Personal Tasks</h2>
        <p className="-mt-2 mb-4 text-sm text-slate-500">Your own proposals, once approved by your leader.</p>
        <TaskTable
          tasks={personalTasks}
          isLoading={isLoading}
          isError={isError}
          onRetry={() => void refetch()}
          emptyTitle="No approved personal tasks yet"
          emptyDescription="Proposals you create will show up here once your leader approves them."
        />
      </section>
    </div>
  )
}
