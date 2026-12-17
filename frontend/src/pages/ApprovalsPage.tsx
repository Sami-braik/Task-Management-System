import { PageHeader } from '@/components/ui/PageHeader'
import { ApprovalTable } from '@/features/tasks/ApprovalTable'

export function ApprovalsPage() {
  return (
    <div>
      <PageHeader title="Pending Approvals" description="Review and approve or reject submitted tasks." />
      <ApprovalTable />
    </div>
  )
}
