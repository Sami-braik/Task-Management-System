import { LoadingSpinner } from './LoadingSpinner'

interface PageLoaderProps {
  label?: string
}

/** Full-height loading state used while a page's primary data is in flight. */
export function PageLoader({ label = 'Loading…' }: PageLoaderProps) {
  return (
    <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-3">
      <LoadingSpinner size="lg" />
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  )
}
