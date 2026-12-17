/** Mirrors the backend's User.Role TextChoices exactly. */
export type Role = 'MANAGER' | 'TEAM_LEADER' | 'DEVELOPER'

export const ROLES: Role[] = ['MANAGER', 'TEAM_LEADER', 'DEVELOPER']

/** A role a Manager is allowed to create via the employee form. */
export type CreatableRole = Extract<Role, 'TEAM_LEADER' | 'DEVELOPER'>

/**
 * Full employee/user record as returned by the employee list & detail
 * endpoints (backend's EmployeeSerializer / UserDetailSerializer).
 */
export interface Employee {
  id: number
  username: string
  email: string
  first_name: string
  last_name: string
  role: Role
  team_leader: number | null
  team_leader_username?: string | null
  team_leader_name?: string | null
  is_active: boolean
  date_joined?: string
}

/**
 * Alias matching the spec's domain-model naming. `Employee` is used
 * throughout the employee-management feature since that's what the
 * endpoints are called; `User` is the same shape under the name used
 * for the underlying Django auth model.
 */
export type User = Employee

export interface CreateEmployeeInput {
  username: string
  email: string
  password: string
  first_name: string
  last_name: string
  role: CreatableRole
  team_leader?: number | null
}

/** Password is intentionally omitted; changing it belongs to a separate flow. */
export interface UpdateEmployeeInput {
  username?: string
  email?: string
  first_name?: string
  last_name?: string
  role?: CreatableRole
  team_leader?: number | null
  is_active?: boolean
}
