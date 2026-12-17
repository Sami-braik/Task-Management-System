import { PageHeader } from '@/components/ui/PageHeader'
import { useAuth } from '@/hooks/useAuth'
import { ManagerDashboard } from '@/features/dashboard/ManagerDashboard'
import { TeamLeaderDashboard } from '@/features/dashboard/TeamLeaderDashboard'
import { DeveloperDashboard } from '@/features/dashboard/DeveloperDashboard'
import { fullName } from '@/utils/labels'

export function DashboardPage() {
  const { user } = useAuth()
  if (!user) return null

  return (
    <div>
      <PageHeader title={`Welcome back, ${fullName(user).split(' ')[0]}`} />
      {user.role === 'MANAGER' && <ManagerDashboard />}
      {user.role === 'TEAM_LEADER' && <TeamLeaderDashboard />}
      {user.role === 'DEVELOPER' && <DeveloperDashboard />}
    </div>
  )
}
