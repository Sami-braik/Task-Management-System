import { useMemo } from 'react'
import { useEmployees } from '@/features/employees/hooks'
import { useAuth } from '@/hooks/useAuth'
import type { Employee } from '@/types/employee'
import type { AuthenticatedUser } from '@/types/auth'

export interface HierarchyTeamLeader extends Employee {
  developers: Employee[]
}

export interface HierarchyTree {
  manager: AuthenticatedUser | null
  teamLeaders: HierarchyTeamLeader[]
}

/**
 * There's no dedicated hierarchy endpoint on the backend. The Manager's
 * flat employee list already carries `team_leader`, so the tree is fully
 * reconstructable client-side from data already being fetched for
 * /employees — no extra request needed. The Manager at the root comes
 * from the current session, since only a Manager can view this page.
 */
export function useHierarchyTree() {
  const { user } = useAuth()
  const query = useEmployees()

  const tree = useMemo<HierarchyTree>(() => {
    const employees = query.data ?? []
    const teamLeaders = employees.filter((e) => e.role === 'TEAM_LEADER')
    const developers = employees.filter((e) => e.role === 'DEVELOPER')

    return {
      manager: user,
      teamLeaders: teamLeaders.map((leader) => ({
        ...leader,
        developers: developers.filter((dev) => dev.team_leader === leader.id),
      })),
    }
  }, [query.data, user])

  return { ...query, data: tree }
}
