import type { AuthenticatedUser } from '@/types/auth'

/**
 * Holds auth tokens outside of React state so the Axios interceptors (plain
 * modules, not components) can read/write them without a context indirection.
 *
 * - The access token lives only in a module-level variable (memory) and is
 *   never persisted — it disappears on refresh/close, which is the point.
 * - The refresh token is kept in sessionStorage so a page reload within the
 *   same tab doesn't force a re-login, while a closed tab still clears it.
 *   The backend issues raw JWTs in the response body rather than httpOnly
 *   cookies, so this is the least-bad option available on the client; an
 *   httpOnly refresh cookie set by the backend would be strictly better.
 * - A small, non-sensitive profile cache (username/email/role/names) rides
 *   alongside the refresh token so a reload can restore `user` without a
 *   backend call — the backend has no GET /me/-style endpoint, but the
 *   login/signup responses already hand back everything needed.
 */

const REFRESH_TOKEN_KEY = 'tms_refresh_token'
const USER_CACHE_KEY = 'tms_user_cache'

let accessToken: string | null = null

type SessionExpiredHandler = () => void
let sessionExpiredHandler: SessionExpiredHandler | null = null

export function getAccessToken(): string | null {
  return accessToken
}

export function setAccessToken(token: string | null): void {
  accessToken = token
}

export function getRefreshToken(): string | null {
  return sessionStorage.getItem(REFRESH_TOKEN_KEY)
}

export function setRefreshToken(token: string | null): void {
  if (token) {
    sessionStorage.setItem(REFRESH_TOKEN_KEY, token)
  } else {
    sessionStorage.removeItem(REFRESH_TOKEN_KEY)
  }
}

export function getCachedUser(): AuthenticatedUser | null {
  const raw = sessionStorage.getItem(USER_CACHE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AuthenticatedUser
  } catch {
    return null
  }
}

export function setCachedUser(user: AuthenticatedUser | null): void {
  if (user) {
    sessionStorage.setItem(USER_CACHE_KEY, JSON.stringify(user))
  } else {
    sessionStorage.removeItem(USER_CACHE_KEY)
  }
}

export function setSession(access: string, refresh: string, user: AuthenticatedUser): void {
  setAccessToken(access)
  setRefreshToken(refresh)
  setCachedUser(user)
}

export function clearTokens(): void {
  setAccessToken(null)
  setRefreshToken(null)
  setCachedUser(null)
}

/** Registered by AuthProvider so the Axios layer can trigger a logout + redirect. */
export function onSessionExpired(handler: SessionExpiredHandler): void {
  sessionExpiredHandler = handler
}

export function notifySessionExpired(): void {
  sessionExpiredHandler?.()
}
