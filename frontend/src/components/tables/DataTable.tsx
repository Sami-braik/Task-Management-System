import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

export interface Column<T> {
  key: string
  header: string
  sortable?: boolean
  className?: string
  render: (row: T) => ReactNode
}

export interface SortState {
  key: string
  direction: 'asc' | 'desc'
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  keyExtractor: (row: T) => string | number
  sort?: SortState
  onSortChange?: (next: SortState) => void
  /** Optional row click, e.g. to navigate to a detail page. */
  onRowClick?: (row: T) => void
}

/**
 * Presentational table only — loading/empty/error states are composed by the
 * caller with LoadingSpinner/EmptyState/ErrorState so each stays reusable on
 * its own. Wrapped in an overflow-x container so wide tables stay usable on
 * mobile instead of squeezing columns unreadably.
 */
export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  sort,
  onSortChange,
  onRowClick,
}: DataTableProps<T>) {
  function toggleSort(column: Column<T>) {
    if (!column.sortable || !onSortChange) return
    const direction = sort?.key === column.key && sort.direction === 'asc' ? 'desc' : 'asc'
    onSortChange({ key: column.key, direction })
  }

  return (
    <div className="overflow-x-auto rounded-card border border-slate-200 bg-white shadow-card">
      <table className="w-full min-w-max text-left text-sm">
        <thead className="border-b border-slate-200 bg-surface-muted/60 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            {columns.map((column) => {
              const isActive = sort?.key === column.key
              const SortIcon = isActive
                ? sort.direction === 'asc'
                  ? ArrowUp
                  : ArrowDown
                : ArrowUpDown

              return (
                <th key={column.key} scope="col" className={cn('px-4 py-3 font-medium', column.className)}>
                  {column.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(column)}
                      className="inline-flex items-center gap-1 hover:text-slate-800"
                    >
                      {column.header}
                      <SortIcon className={cn('h-3.5 w-3.5', isActive ? 'text-primary-600' : 'text-slate-400')} />
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((row) => (
            <tr
              key={keyExtractor(row)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={cn(
                'text-slate-700',
                onRowClick && 'cursor-pointer hover:bg-surface-muted/60',
              )}
            >
              {columns.map((column) => (
                <td key={column.key} className={cn('px-4 py-3', column.className)}>
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
