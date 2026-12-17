import { PageHeader } from '@/components/ui/PageHeader'
import { PageLoader } from '@/components/feedback/PageLoader'
import { ErrorState } from '@/components/feedback/ErrorState'
import { HierarchyTree } from '@/features/hierarchy/HierarchyTree'
import { useHierarchyTree } from '@/features/hierarchy/hooks'

export function HierarchyPage() {
  const { data: hierarchy, isLoading, isError, refetch } = useHierarchyTree()

  return (
    <div>
      <PageHeader title="Company Hierarchy" description="Manager, Team Leaders, and their Developers." />

      {isLoading ? (
        <PageLoader label="Loading hierarchy…" />
      ) : isError || !hierarchy ? (
        <ErrorState message="We could not load the company hierarchy." onRetry={() => void refetch()} />
      ) : (
        <HierarchyTree hierarchy={hierarchy} />
      )}
    </div>
  )
}
