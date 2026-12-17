import { axiosClient } from './axiosClient'
import type {
  LoginCredentials,
  ManagerSignupInput,
  TokenResponse,
} from '@/types/auth'

const ENDPOINTS = {
  login: 'auth/login/',
  refresh: 'auth/token/refresh/',
  logout: 'auth/logout/',
  managerSignup: 'auth/manager-signup/',
} as const

export const authApi = {
  async login(credentials: LoginCredentials): Promise<TokenResponse> {
    const { data } = await axiosClient.post<TokenResponse>(ENDPOINTS.login, credentials)
    return data
  },

  /** Blacklists the refresh token server-side. Best-effort — callers should
   *  clear local state regardless of whether this succeeds. */
  async logout(refresh: string): Promise<void> {
    await axiosClient.post(ENDPOINTS.logout, { refresh })
  },

  async managerSignup(input: ManagerSignupInput): Promise<TokenResponse> {
    const { data } = await axiosClient.post<TokenResponse>(ENDPOINTS.managerSignup, input)
    return data
  },
}
