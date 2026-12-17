import { Link } from 'react-router-dom'
import type { Employee } from '@/types/employee'
import { fullName, initials, ROLE_LABELS } from '@/utils/labels'
import { cn } from '@/utils/cn'

/** Compact employee summary used in the hierarchy view and dashboards. */
export function EmployeeCard({ employee }: { employee: Employee }) {
  return (
    <Link
      to={`/employees/${employee.id}`}
      className="flex items-center gap-3 rounded-card border border-slate-200 bg-white p-3 shadow-card transition hover:border-primary-300 hover:shadow-md"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
        {initials(employee)}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-slate-900">{fullName(employee)}</p>
        <p className="text-xs text-slate-500">{ROLE_LABELS[employee.role]}</p>
      </div>
      <span
        className={cn(
          'ml-auto shrink-0 rounded-full px-2 py-0.5 text-xs font-medium',
          employee.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500',
        )}
      >
        {employee.is_active ? 'Active' : 'Inactive'}
      </span>
    </Link>
  )
}
