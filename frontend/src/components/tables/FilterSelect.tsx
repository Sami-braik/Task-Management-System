import type { SelectHTMLAttributes } from 'react'

interface FilterOption {
  value: string
  label: string
}

interface FilterSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label: string
  options: FilterOption[]
  /** Label for the "no filter" option, defaults to "All". */
  allLabel?: string
}

export function FilterSelect({ label, options, allLabel = 'All', ...props }: FilterSelectProps) {
  return (
    <label className="block text-sm">
      <span className="sr-only">{label}</span>
      <select
        className="rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-8 text-sm text-slate-700 focus:border-primary-500"
        {...props}
      >
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
