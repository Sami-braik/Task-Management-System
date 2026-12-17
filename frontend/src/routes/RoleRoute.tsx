import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import type { Role } from '@/types/employee'

interface RoleRouteProps {
  allow: Role[]
}

/**
 * Restricts a route subtree to specific roles. Combine with ProtectedRoute
 * (already-authenticated is assumed). Anyone outside `allow` is redirected
 * to /unauthorized rather than the link simply being hidden, so typing the
 * URL directly doesn't bypass anything on the client.
 */
export function RoleRoute({ allow }: RoleRouteProps) {
  const { user } = useAuth()

  if (!user || !allow.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />
  }

  return <Outlet />
}
