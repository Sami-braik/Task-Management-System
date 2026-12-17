import type { Role } from './employee'

/** Payload sent to POST /users/login/. */
export interface LoginCredentials {
  username: string
  password: string
}

/**
 * Shape returned by the SimpleJWT login endpoint, extended by the backend's
 * LoginSerializer to also embed a compact `user` object.
 */
export interface TokenResponse {
  access: string
  refresh: string
  user: AuthenticatedUser
}

/** Minimal user info embedded directly in the login response. */
export interface AuthenticatedUser {
  id: number
  username: string
  email: string
  first_name: string
  last_name: string
  role: Role
}

/** Payload for the initial manager bootstrap registration. */
export interface ManagerSignupInput {
  username: string
  email: string
  password: string
  first_name: string
  last_name: string
}
