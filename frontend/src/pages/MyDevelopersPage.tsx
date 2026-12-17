import { PageHeader } from '@/components/ui/PageHeader'
import { EmployeeCard } from '@/components/ui/EmployeeCard'
import { PageLoader } from '@/components/feedback/PageLoader'
import { ErrorState } from '@/components/feedback/ErrorState'
import { EmptyState } from '@/components/feedback/EmptyState'
import { useMyDevelopers } from '@/features/employees/hooks'

export function MyDevelopersPage() {
  const { data: developers, isLoading, isError, refetch } = useMyDevelopers()

  return (
    <div>
      <PageHeader title="My Developers" description="Developers assigned to your team." />

      {isLoading ? (
        <PageLoader label="Loading your team…" />
      ) : isError ? (
        <ErrorState message="We could not load your developers." onRetry={() => void refetch()} />
      ) : !developers || developers.length === 0 ? (
        <EmptyState title="No developers yet" description="Ask a manager to assign developers to your team." />
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {developers.map((developer) => (
            <EmployeeCard key={developer.id} employee={developer} />
          ))}
        </div>
      )}
    </div>
  )
}
