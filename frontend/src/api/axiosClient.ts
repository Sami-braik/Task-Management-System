import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  notifySessionExpired,
  setAccessToken,
} from './tokenStore'

const baseURL = import.meta.env.VITE_API_BASE_URL

if (!baseURL) {
  // Fail loudly in dev rather than silently hitting a relative URL.
  // eslint-disable-next-line no-console
  console.error('VITE_API_BASE_URL is not set. Copy .env.example to .env.')
}

export const axiosClient = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

// A second, interceptor-free instance so the refresh call itself can never
// recurse into the 401 handler below.
const refreshClient = axios.create({ baseURL })

axiosClient.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`)
  }
  return config
})

interface RetryableConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

// Ensures concurrent 401s trigger a single refresh call, not one per request.
let refreshPromise: Promise<string> | null = null

async function refreshAccessToken(): Promise<string> {
  const refresh = getRefreshToken()
  if (!refresh) {
    throw new Error('No refresh token available.')
  }

  const { data } = await refreshClient.post<{ access: string }>(
    'auth/token/refresh/',
    { refresh },
  )
  setAccessToken(data.access)
  return data.access
}

axiosClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableConfig | undefined
    const status = error.response?.status
    const isAuthEndpoint = originalRequest?.url?.includes('auth/login/')
      || originalRequest?.url?.includes('auth/token/refresh/')

    if (status !== 401 || !originalRequest || originalRequest._retry || isAuthEndpoint) {
      return Promise.reject(error)
    }

    if (!getRefreshToken()) {
      clearTokens()
      notifySessionExpired()
      return Promise.reject(error)
    }

    originalRequest._retry = true

    try {
      refreshPromise ??= refreshAccessToken().finally(() => {
        refreshPromise = null
      })
      const newAccessToken = await refreshPromise
      originalRequest.headers.set('Authorization', `Bearer ${newAccessToken}`)
      return axiosClient(originalRequest)
    } catch (refreshError) {
      clearTokens()
      notifySessionExpired()
      return Promise.reject(refreshError)
    }
  },
)
