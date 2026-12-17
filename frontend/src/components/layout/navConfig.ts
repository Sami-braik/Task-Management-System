import {
  LayoutDashboard,
  ListChecks,
  User,
  Users,
  Network,
  ClipboardList,
  CheckSquare,
  UserPlus,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Role } from '@/types/employee'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
}

const SHARED_ITEMS: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/profile', label: 'Profile', icon: User },
]

const MY_TASKS_ITEM: NavItem = { to: '/my-tasks', label: 'My Tasks', icon: ListChecks }

// A Manager's own tasks are self-assigned and auto-approved — distinct
// from "Approvals" (pending review) and "All Tasks" (everyone's tasks).
const PERSONAL_TASKS_ITEM: NavItem = { to: '/my-tasks', label: 'Personal Tasks', icon: ListChecks }

const TEAM_LEADER_ITEMS: NavItem[] = [
  { to: '/my-developers', label: 'My Developers', icon: Users },
  { to: '/team-tasks', label: 'Team Tasks', icon: ClipboardList },
  { to: '/approvals', label: 'Approvals', icon: CheckSquare },
]

const MANAGER_ITEMS: NavItem[] = [
  { to: '/employees', label: 'Employees', icon: Users },
  { to: '/employees/new', label: 'Add Employee', icon: UserPlus },
  { to: '/hierarchy', label: 'Hierarchy', icon: Network },
  { to: '/tasks', label: 'All Tasks', icon: ClipboardList },
  { to: '/approvals', label: 'Approvals', icon: CheckSquare },
]

/** Sidebar links change per role — this is UX only; RoleRoute enforces access. */
export function getNavItemsForRole(role: Role): NavItem[] {
  switch (role) {
    case 'MANAGER':
      return [...SHARED_ITEMS, PERSONAL_TASKS_ITEM, ...MANAGER_ITEMS]
    case 'TEAM_LEADER':
      return [...SHARED_ITEMS, MY_TASKS_ITEM, ...TEAM_LEADER_ITEMS]
    case 'DEVELOPER':
      return [...SHARED_ITEMS, MY_TASKS_ITEM]
  }
}
