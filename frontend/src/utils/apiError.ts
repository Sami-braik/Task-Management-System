import axios from 'axios'
import type { ApiError } from '@/types/api'

/**
 * Normalizes any thrown error (Axios error, DRF validation payload, or a
 * plain Error) into the app-wide ApiError shape so every hook/page can
 * render feedback the same way.
 */
export function parseApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? null
    const data = error.response?.data as unknown

    if (data && typeof data === 'object') {
      const record = data as Record<string, unknown>
      const fieldErrors: Record<string, string[]> = {}
      let message: string | null = null

      for (const [key, value] of Object.entries(record)) {
        const messages = Array.isArray(value)
          ? value.map(String)
          : typeof value === 'string'
            ? [value]
            : null

        if (!messages) continue

        if (key === 'detail' || key === 'non_field_errors') {
          message = messages.join(' ')
        } else {
          fieldErrors[key] = messages
        }
      }

      return {
        message: message ?? (Object.keys(fieldErrors).length > 0
          ? 'Please correct the highlighted fields.'
          : 'Something went wrong. Please try again.'),
        status,
        fieldErrors,
      }
    }

    return {
      message: error.message || 'Network error. Please try again.',
      status,
      fieldErrors: {},
    }
  }

  if (error instanceof Error) {
    return { message: error.message, status: null, fieldErrors: {} }
  }

  return { message: 'An unexpected error occurred.', status: null, fieldErrors: {} }
}
