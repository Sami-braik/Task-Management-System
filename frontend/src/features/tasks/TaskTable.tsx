import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { useDebounce } from '@/hooks/useDebounce'
import { DataTable, type Column, type SortState } from '@/components/tables/DataTable'
import { SearchInput } from '@/components/tables/SearchInput'
import { FilterSelect } from '@/components/tables/FilterSelect'
import { Pagination } from '@/components/tables/Pagination'
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { Alert } from '@/components/feedback/Alert'
import { ConfirmDialog } from '@/components/forms/ConfirmDialog'
import { Button } from '@/components/ui/Button'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { ApprovalBadge } from '@/components/ui/ApprovalBadge'
import { PriorityBadge } from '@/components/ui/PriorityBadge'
import { useAuth } from '@/hooks/useAuth'
import { useDeleteTask } from './hooks'
import { canDeleteTask } from './taskPermissions'
import { formatDate } from '@/utils/formatDate'
import { parseApiError } from '@/utils/apiError'
import { APPROVAL_STATUS_LABELS, PRIORITY_LABELS, TASK_STATUS_LABELS } from '@/utils/labels'
import { APPROVAL_STATUSES, PRIORITIES, TASK_STATUSES } from '@/types/task'
import type { TaskListItem } from '@/types/task'

const PAGE_SIZE = 10

const STATUS_OPTIONS = TASK_STATUSES.map((status) => ({ value: status, label: TASK_STATUS_LABELS[status] }))
const APPROVAL_OPTIONS = APPROVAL_STATUSES.map((status) => ({ value: status, label: APPROVAL_STATUS_LABELS[status] }))
const PRIORITY_OPTIONS = PRIORITIES.map((priority) => ({ value: priority, label: PRIORITY_LABELS[priority] }))

interface TaskTableProps {
  tasks: TaskListItem[] | undefined
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  emptyTitle?: string
  emptyDescription?: string
}

/**
 * Shared table for every task list (My Tasks, Team Tasks, All Tasks).
 * Search/filter/sort/pagination run client-side against the fetched page —
 * see api/taskApi.ts for the backend query-param TODOs.
 */
export function TaskTable({
  tasks,
  isLoading,
  isError,
  onRetry,
  emptyTitle = 'No tasks found',
  emptyDescription = 'Try adjusting your search or filters.',
}: TaskTableProps) {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [approvalStatus, setApprovalStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState<SortState>({ key: 'due_date', direction: 'asc' })
  const debouncedSearch = useDebounce(search, 300)

  const [pendingDelete, setPendingDelete] = useState<TaskListItem | null>(null)
  const [feedback, setFeedback] = useState<{ variant: 'success' | 'error'; message: string } | null>(null)
  const deleteTaskMutation = useDeleteTask(pendingDelete?.id ?? 0)

  function handleConfirmDelete() {
    if (!pendingDelete) return

    deleteTaskMutation.mutate(undefined, {
      onSuccess: () => {
        setFeedback({ variant: 'success', message: `"${pendingDelete.title}" was deleted.` })
        setPendingDelete(null)
      },
      onError: (error) => {
        setFeedback({ variant: 'error', message: parseApiError(error).message })
        setPendingDelete(null)
      },
    })
  }

  const filteredSorted = useMemo(() => {
    let results = tasks ?? []
    const query = debouncedSearch.trim().toLowerCase()

    if (query) {
      results = results.filter(
        (task) =>
          task.title.toLowerCase().includes(query) || task.description.toLowerCase().includes(query),
      )
    }
    if (status) results = results.filter((task) => task.status === status)
    if (approvalStatus) results = results.filter((task) => task.approval_status === approvalStatus)
    if (priority) results = results.filter((task) => task.priority === priority)

    return [...results].sort((a, b) => {
      const direction = sort.direction === 'asc' ? 1 : -1
      if (sort.key === 'title') return direction * a.title.localeCompare(b.title)
      if (sort.key === 'priority') return direction * a.priority.localeCompare(b.priority)
      if (sort.key === 'due_date') {
        const aTime = a.due_date ? new Date(a.due_date).getTime() : Infinity
        const bTime = b.due_date ? new Date(b.due_date).getTime() : Infinity
        return direction * (aTime - bTime)
      }
      return 0
    })
  }, [tasks, debouncedSearch, status, approvalStatus, priority, sort])

  const total = filteredSorted.length
  const pageStart = (page - 1) * PAGE_SIZE
  const pageItems = filteredSorted.slice(pageStart, pageStart + PAGE_SIZE)

  const columns: Column<TaskListItem>[] = [
    {
      key: 'title',
      header: 'Task',
      sortable: true,
      render: (task) => (
        <div className="max-w-xs">
          <p className="truncate font-medium text-slate-900">{task.title}</p>
          <p className="truncate text-xs text-slate-500">{task.assigned_to_name ?? 'Unassigned'}</p>
        </div>
      ),
    },
    { key: 'status', header: 'Status', render: (task) => <StatusBadge status={task.status} /> },
    { key: 'approval', header: 'Approval', render: (task) => <ApprovalBadge status={task.approval_status} /> },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (task) => <PriorityBadge priority={task.priority} />,
    },
    { key: 'due_date', header: 'Due', sortable: true, render: (task) => formatDate(task.due_date) },
    {
      key: 'actions',
      header: '',
      className: 'text-right',
      render: (task) =>
        canDeleteTask(task, user) && (
          <Button
            size="sm"
            variant="ghost"
            className="text-red-600 hover:bg-red-50"
            leftIcon={<Trash2 className="h-3.5 w-3.5" />}
            onClick={(event) => {
              event.stopPropagation()
              setPendingDelete(task)
            }}
          >
            Delete
          </Button>
        ),
    },
  ]

  return (
    <div className="space-y-4">
      {feedback && (
        <Alert variant={feedback.variant} title={feedback.variant === 'success' ? 'Done' : 'Something went wrong'}>
          {feedback.message}
        </Alert>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="sm:w-64">
          <SearchInput
            label="Search tasks"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
          />
        </div>
        <FilterSelect
          label="Filter by status"
          allLabel="All statuses"
          options={STATUS_OPTIONS}
          value={status}
          onChange={(event) => {
            setStatus(event.target.value)
            setPage(1)
          }}
        />
        <FilterSelect
          label="Filter by approval"
          allLabel="All approvals"
          options={APPROVAL_OPTIONS}
          value={approvalStatus}
          onChange={(event) => {
            setApprovalStatus(event.target.value)
            setPage(1)
          }}
        />
        <FilterSelect
          label="Filter by priority"
          allLabel="All priorities"
          options={PRIORITY_OPTIONS}
          value={priority}
          onChange={(event) => {
            setPriority(event.target.value)
            setPage(1)
          }}
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner size="lg" label="Loading tasks…" />
        </div>
      ) : isError ? (
        <ErrorState message="We could not load tasks. Please try again." onRetry={onRetry} />
      ) : pageItems.length === 0 ? (
        <EmptyState title={emptyTitle} description={emptyDescription} />
      ) : (
        <>
          <DataTable
            columns={columns}
            data={pageItems}
            keyExtractor={(task) => task.id}
            sort={sort}
            onSortChange={setSort}
            onRowClick={(task) => navigate(`/tasks/${task.id}`)}
          />
          <Pagination page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        isOpen={!!pendingDelete}
        title="Delete task"
        message={pendingDelete ? `Delete "${pendingDelete.title}"? This cannot be undone.` : ''}
        confirmLabel="Delete"
        variant="danger"
        isLoading={deleteTaskMutation.isPending}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
