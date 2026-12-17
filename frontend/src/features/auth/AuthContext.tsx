import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '@/api/authApi'
import { axiosClient } from '@/api/axiosClient'
import {
  clearTokens,
  getCachedUser,
  getRefreshToken,
  onSessionExpired,
  setAccessToken,
  setSession,
} from '@/api/tokenStore'
import { parseApiError } from '@/utils/apiError'
import type { AuthenticatedUser, LoginCredentials, ManagerSignupInput } from '@/types/auth'

export interface AuthContextValue {
  user: AuthenticatedUser | null
  /** True only while the app is trying to restore a session on first load. */
  isBootstrapping: boolean
  isAuthenticated: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  managerSignup: (input: ManagerSignupInput) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthenticatedUser | null>(null)
  const [isBootstrapping, setIsBootstrapping] = useState(true)
  const navigate = useNavigate()

  const logout = useCallback(() => {
    const refresh = getRefreshToken()

    // Best-effort: blacklist the refresh token server-side before clearing
    // local state. This must be awaited (not fired-and-forgotten) — the
    // request interceptor reads the access token asynchronously, so
    // clearing it first races the request and sends it unauthenticated.
    async function run() {
      if (refresh) {
        try {
          await authApi.logout(refresh)
        } catch {
          // Ignore — the token may already be expired/blacklisted.
        }
      }
      clearTokens()
      setUser(null)
      navigate('/login', { replace: true })
    }

    void run()
  }, [navigate])

  // If the interceptor fails to refresh an expired access token, it calls
  // this so the UI drops back to a logged-out state instead of hanging.
  useEffect(() => {
    onSessionExpired(() => {
      clearTokens()
      setUser(null)
      navigate('/login', { replace: true })
    })
  }, [navigate])

  // On first load, restore the session from the cached profile if a
  // refresh token survived from this browser session. The backend has no
  // GET /me/-style endpoint, so the profile is whatever login/signup last
  // returned — refreshing the access token first confirms it's still valid.
  useEffect(() => {
    let cancelled = false

    async function bootstrap() {
      const refresh = getRefreshToken()
      const cachedUser = getCachedUser()

      if (!refresh || !cachedUser) {
        clearTokens()
        setIsBootstrapping(false)
        return
      }

      try {
        // axiosClient's interceptor only refreshes reactively on a 401, so
        // proactively validate the refresh token with a lightweight call.
        const { data } = await axiosClient.post<{ access: string }>(
          'auth/token/refresh/',
          { refresh },
        )
        setAccessToken(data.access)
        if (!cancelled) setUser(cachedUser)
      } catch {
        clearTokens()
      } finally {
        if (!cancelled) setIsBootstrapping(false)
      }
    }

    void bootstrap()
    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      const response = await authApi.login(credentials)
      setSession(response.access, response.refresh, response.user)
      setUser(response.user)
    } catch (error) {
      throw parseApiError(error)
    }
  }, [])

  const managerSignup = useCallback(async (input: ManagerSignupInput) => {
    try {
      const response = await authApi.managerSignup(input)
      setSession(response.access, response.refresh, response.user)
      setUser(response.user)
    } catch (error) {
      throw parseApiError(error)
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isBootstrapping,
      isAuthenticated: user !== null,
      login,
      managerSignup,
      logout,
    }),
    [user, isBootstrapping, login, managerSignup, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
