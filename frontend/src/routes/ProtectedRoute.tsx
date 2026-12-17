import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { PageLoader } from '@/components/feedback/PageLoader'

/**
 * Guards every authenticated route. This is the real enforcement boundary
 * on the client (in addition to hiding nav links) — direct URL access by a
 * signed-out user always bounces to /login. The Django backend remains the
 * actual security boundary; this only shapes navigation/UX.
 */
export function ProtectedRoute() {
  const { isAuthenticated, isBootstrapping } = useAuth()
  const location = useLocation()

  if (isBootstrapping) {
    return <PageLoader label="Loading your session…" />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <Outlet />
}
