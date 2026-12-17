import { AlertCircle, CheckCircle2, Info, XCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

type AlertVariant = 'success' | 'error' | 'info' | 'warning'

interface AlertProps {
  variant: AlertVariant
  title?: string
  children: ReactNode
  className?: string
}

const VARIANT_STYLES: Record<AlertVariant, { container: string; icon: typeof Info }> = {
  success: { container: 'bg-emerald-50 text-emerald-800 border-emerald-200', icon: CheckCircle2 },
  error: { container: 'bg-red-50 text-red-800 border-red-200', icon: XCircle },
  info: { container: 'bg-primary-50 text-primary-800 border-primary-200', icon: Info },
  warning: { container: 'bg-amber-50 text-amber-900 border-amber-200', icon: AlertCircle },
}

export function Alert({ variant, title, children, className }: AlertProps) {
  const { container, icon: Icon } = VARIANT_STYLES[variant]

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn('flex items-start gap-3 rounded-lg border px-4 py-3 text-sm', container, className)}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div>
        {title && <p className="font-medium">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  )
}
