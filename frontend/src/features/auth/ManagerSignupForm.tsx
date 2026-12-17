import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { managerSignupSchema, type ManagerSignupFormValues } from './schemas'
import { FormField, inputClassName } from '@/components/forms/FormField'
import { Button } from '@/components/ui/Button'
import { Alert } from '@/components/feedback/Alert'
import type { ApiError } from '@/types/api'

export function ManagerSignupForm() {
  const { managerSignup } = useAuth()
  const navigate = useNavigate()
  const [apiError, setApiError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ManagerSignupFormValues>({ resolver: zodResolver(managerSignupSchema) })

  async function onSubmit(values: ManagerSignupFormValues) {
    setApiError(null)
    const { confirmPassword: _confirmPassword, ...payload } = values

    try {
      await managerSignup(payload)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      const apiErr = error as ApiError
      const fieldNames = Object.keys(apiErr.fieldErrors) as Array<keyof ManagerSignupFormValues>
      if (fieldNames.length > 0) {
        for (const field of fieldNames) {
          setError(field, {
            message: apiErr.fieldErrors[field]?.join(' '),
          })
        }
      } else {
        setApiError(apiErr.message)
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {apiError && <Alert variant="error">{apiError}</Alert>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="First name" htmlFor="first_name" error={errors.first_name?.message} required>
          <input id="first_name" className={inputClassName(!!errors.first_name)} {...register('first_name')} />
        </FormField>
        <FormField label="Last name" htmlFor="last_name" error={errors.last_name?.message} required>
          <input id="last_name" className={inputClassName(!!errors.last_name)} {...register('last_name')} />
        </FormField>
      </div>

      <FormField label="Username" htmlFor="username" error={errors.username?.message} required>
        <input
          id="username"
          autoComplete="username"
          className={inputClassName(!!errors.username)}
          {...register('username')}
        />
      </FormField>

      <FormField label="Email" htmlFor="email" error={errors.email?.message} required>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className={inputClassName(!!errors.email)}
          {...register('email')}
        />
      </FormField>

      <FormField label="Password" htmlFor="password" error={errors.password?.message} required>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          className={inputClassName(!!errors.password)}
          {...register('password')}
        />
      </FormField>

      <FormField
        label="Confirm password"
        htmlFor="confirmPassword"
        error={errors.confirmPassword?.message}
        required
      >
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          className={inputClassName(!!errors.confirmPassword)}
          {...register('confirmPassword')}
        />
      </FormField>

      <Button type="submit" className="w-full" isLoading={isSubmitting}>
        Create manager account
      </Button>
    </form>
  )
}
