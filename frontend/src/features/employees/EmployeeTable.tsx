import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, Pencil, UserX } from 'lucide-react'
import { useDebounce } from '@/hooks/useDebounce'
import { useDeactivateEmployee, useEmployees } from './hooks'
import { DataTable, type Column, type SortState } from '@/components/tables/DataTable'
import { SearchInput } from '@/components/tables/SearchInput'
import { FilterSelect } from '@/components/tables/FilterSelect'
import { Pagination } from '@/components/tables/Pagination'
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { ConfirmDialog } from '@/components/forms/ConfirmDialog'
import { fullName, ROLE_LABELS } from '@/utils/labels'
import { formatDate } from '@/utils/formatDate'
import type { Employee, Role } from '@/types/employee'

const PAGE_SIZE = 10

const ROLE_OPTIONS = [
  { value: 'TEAM_LEADER', label: 'Team Leader' },
  { value: 'DEVELOPER', label: 'Developer' },
]

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
]

export function EmployeeTable() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [role, setRole] = useState<Role | ''>('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState<SortState>({ key: 'name', direction: 'asc' })
  const [pendingDeactivation, setPendingDeactivation] = useState<Employee | null>(null)

  const debouncedSearch = useDebounce(search, 300)
  const deactivateMutation = useDeactivateEmployee()

  const { data, isLoading, isError, refetch } = useEmployees()

  // The backend list endpoint only supports `?ordering=` — no search,
  // role, status, or pagination params — so all of it runs client-side.
  const filteredSortedEmployees = useMemo(() => {
    let results = data ?? []
    const query = debouncedSearch.trim().toLowerCase()

    if (query) {
      results = results.filter(
        (employee) =>
          fullName(employee).toLowerCase().includes(query)
          || employee.username.toLowerCase().includes(query)
          || employee.email.toLowerCase().includes(query),
      )
    }

    if (role) {
      results = results.filter((employee) => employee.role === role)
    }

    if (status) {
      results = results.filter((employee) => (status === 'active' ? employee.is_active : !employee.is_active))
    }

    const sorted = [...results].sort((a, b) => {
      const direction = sort.direction === 'asc' ? 1 : -1
      if (sort.key === 'name') return direction * fullName(a).localeCompare(fullName(b))
      if (sort.key === 'role') return direction * a.role.localeCompare(b.role)
      return 0
    })

    return sorted
  }, [data, debouncedSearch, role, status, sort])

  const totalCount = filteredSortedEmployees.length
  const pageStart = (page - 1) * PAGE_SIZE
  const pageItems = filteredSortedEmployees.slice(pageStart, pageStart + PAGE_SIZE)

  const columns: Column<Employee>[] = [
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      render: (employee) => (
        <div>
          <p className="font-medium text-slate-900">{fullName(employee)}</p>
          <p className="text-xs text-slate-500">@{employee.username}</p>
        </div>
      ),
    },
    { key: 'email', header: 'Email', render: (employee) => employee.email },
    {
      key: 'role',
      header: 'Role',
      sortable: true,
      render: (employee) => ROLE_LABELS[employee.role],
    },
    {
      // "Reports to" since this column mixes rows with different leader
      // kinds — a Developer's leader is a Team Leader, a Team Leader's is
      // a Manager.
      key: 'team_leader',
      header: 'Reports To',
      render: (employee) => employee.team_leader_username ?? employee.team_leader_name ?? '—',
    },
    {
      key: 'status',
      header: 'Status',
      render: (employee) => (
        <span
          className={
            employee.is_active
              ? 'rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700'
              : 'rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500'
          }
        >
          {employee.is_active ? 'Active' : 'Inactive'}
        </span>
      ),
    },
    {
      key: 'date_joined',
      header: 'Joined',
      render: (employee) => formatDate(employee.date_joined),
    },
    {
      key: 'actions',
      header: '',
      className: 'text-right',
      render: (employee) => (
        <div className="flex justify-end gap-1">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              navigate(`/employees/${employee.id}`)
            }}
            aria-label={`View ${fullName(employee)}`}
            className="rounded-md p-1.5 text-slate-500 hover:bg-surface-muted hover:text-primary-600"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              navigate(`/employees/${employee.id}/edit`)
            }}
            aria-label={`Edit ${fullName(employee)}`}
            className="rounded-md p-1.5 text-slate-500 hover:bg-surface-muted hover:text-primary-600"
          >
            <Pencil className="h-4 w-4" />
          </button>
          {employee.is_active && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                setPendingDeactivation(employee)
              }}
              aria-label={`Deactivate ${fullName(employee)}`}
              className="rounded-md p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
            >
              <UserX className="h-4 w-4" />
            </button>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:w-72">
          <SearchInput
            label="Search by name, username, or email"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
          />
        </div>
        <FilterSelect
          label="Filter by role"
          allLabel="All roles"
          options={ROLE_OPTIONS}
          value={role}
          onChange={(event) => {
            setRole(event.target.value as Role | '')
            setPage(1)
          }}
        />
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
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner size="lg" label="Loading employees…" />
        </div>
      ) : isError ? (
        <ErrorState message="We could not load employees. Please try again." onRetry={() => void refetch()} />
      ) : pageItems.length === 0 ? (
        <EmptyState
          title="No employees found"
          description="Try adjusting your search or filters."
        />
      ) : (
        <>
          <DataTable
            columns={columns}
            data={pageItems}
            keyExtractor={(employee) => employee.id}
            sort={sort}
            onSortChange={setSort}
            onRowClick={(employee) => navigate(`/employees/${employee.id}`)}
          />
          <Pagination page={page} pageSize={PAGE_SIZE} total={totalCount} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        isOpen={!!pendingDeactivation}
        title="Deactivate employee"
        message={
          pendingDeactivation
            ? `Deactivate ${fullName(pendingDeactivation)}? They will no longer be able to sign in.`
            : ''
        }
        confirmLabel="Deactivate"
        variant="danger"
        isLoading={deactivateMutation.isPending}
        onCancel={() => setPendingDeactivation(null)}
        onConfirm={() => {
          if (!pendingDeactivation) return
          deactivateMutation.mutate(pendingDeactivation.id, {
            onSuccess: () => setPendingDeactivation(null),
          })
        }}
      />
    </div>
  )
}
