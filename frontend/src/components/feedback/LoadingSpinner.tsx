import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  label?: string
}

const SIZE_CLASSES: Record<NonNullable<LoadingSpinnerProps['size']>, string> = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-9 w-9',
}

export function LoadingSpinner({ size = 'md', className, label }: LoadingSpinnerProps) {
  return (
    <span className="inline-flex items-center gap-2" role="status">
      <Loader2 className={cn('animate-spin text-primary-600', SIZE_CLASSES[size], className)} />
      {label && <span className="text-sm text-slate-600">{label}</span>}
      <span className="sr-only">{label ?? 'Loading'}</span>
    </span>
  )
}
