import type { LucideIcon } from 'lucide-react'
import { Card } from './Card'
import { cn } from '@/utils/cn'

interface StatCardProps {
  label: string
  value: number | string
  icon: LucideIcon
  accent?: 'primary' | 'accent' | 'neutral'
}

const ACCENT_STYLES: Record<NonNullable<StatCardProps['accent']>, string> = {
  primary: 'bg-primary-50 text-primary-600',
  accent: 'bg-accent-300/40 text-amber-700',
  neutral: 'bg-surface-muted text-slate-600',
}

/** Compact metric tile used across every role's dashboard. */
export function StatCard({ label, value, icon: Icon, accent = 'neutral' }: StatCardProps) {
  return (
    <Card className="flex items-center gap-4 p-5">
      <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-lg', ACCENT_STYLES[accent])}>
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        <p className="text-sm text-slate-500">{label}</p>
      </div>
    </Card>
  )
}
