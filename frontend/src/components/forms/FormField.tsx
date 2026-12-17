import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface FormFieldProps {
  label: string
  htmlFor: string
  error?: string
  required?: boolean
  description?: string
  children: ReactNode
}

/**
 * Wraps a single form control with a label, optional description, and
 * error message. The input itself is passed as `children` (typically
 * spread with react-hook-form's `register`) so this stays input-agnostic.
 */
export function FormField({ label, htmlFor, error, required, description, children }: FormFieldProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      {description && <p className="text-xs text-slate-500">{description}</p>}
      {children}
      {error && (
        <p className="text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export const inputClassName = (hasError?: boolean) =>
  cn(
    'w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400',
    hasError ? 'border-red-400 focus:border-red-500' : 'border-slate-300 focus:border-primary-500',
  )
