import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { buildEmployeeSchema, type EmployeeFormValues } from './schemas'
import { useCreateEmployee, useEmployees, useManagers, useUpdateEmployee } from './hooks'
import { FormField, inputClassName } from '@/components/forms/FormField'
import { Button } from '@/components/ui/Button'
import { Alert } from '@/components/feedback/Alert'
import type { Employee } from '@/types/employee'
import type { ApiError } from '@/types/api'

interface EmployeeFormProps {
  employee?: Employee
}

/** Single form that creates a new employee, or edits an existing one, per `employee` being set. */
export function EmployeeForm({ employee }: EmployeeFormProps) {
  const isEditMode = !!employee
  const navigate = useNavigate()
  const [apiError, setApiError] = useState<string | null>(null)

  const { data: employees } = useEmployees()
  const teamLeaders = employees?.filter((e) => e.role === 'TEAM_LEADER')
  const { data: managers } = useManagers()
  const createMutation = useCreateEmployee()
  const updateMutation = useUpdateEmployee(employee?.id ?? 0)
  const isSubmittingMutation = createMutation.isPending || updateMutation.isPending

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(buildEmployeeSchema(isEditMode ? 'edit' : 'create')),
    defaultValues: employee
      ? {
          username: employee.username,
          first_name: employee.first_name,
          last_name: employee.last_name,
          email: employee.email,
          role: employee.role === 'MANAGER' ? 'TEAM_LEADER' : employee.role,
          team_leader: employee.team_leader ? String(employee.team_leader) : '',
          is_active: employee.is_active,
        }
      : { role: 'DEVELOPER' },
  })

  const selectedRole = watch('role')

  async function onSubmit(values: EmployeeFormValues) {
    setApiError(null)
    // superRefine already guarantees team_leader is set at this point,
    // whichever role was picked — a Developer's leader is a Team Leader,
    // a Team Leader's leader is a Manager.
    const teamLeaderId = Number(values.team_leader)

    try {
      if (isEditMode && employee) {
        await updateMutation.mutateAsync({
          username: values.username,
          first_name: values.first_name,
          last_name: values.last_name,
          email: values.email,
          role: values.role,
          team_leader: teamLeaderId,
          is_active: values.is_active ?? employee.is_active,
        })
        navigate(`/employees/${employee.id}`)
      } else {
        const created = await createMutation.mutateAsync({
          username: values.username,
          first_name: values.first_name,
          last_name: values.last_name,
          email: values.email,
          // Required by buildEmployeeSchema('create'); safe to assert non-empty here.
          password: values.password ?? '',
          role: values.role,
          team_leader: teamLeaderId,
        })
        navigate(`/employees/${created.id}`)
      }
    } catch (error) {
      const apiErr = error as ApiError
      const fieldNames = Object.keys(apiErr.fieldErrors)
      if (fieldNames.length > 0) {
        for (const field of fieldNames) {
          setError(field as keyof EmployeeFormValues, {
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
        <input id="username" className={inputClassName(!!errors.username)} {...register('username')} />
      </FormField>

      <FormField label="Email" htmlFor="email" error={errors.email?.message} required>
        <input id="email" type="email" className={inputClassName(!!errors.email)} {...register('email')} />
      </FormField>

      {!isEditMode && (
        <FormField label="Password" htmlFor="password" error={errors.password?.message} required>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            className={inputClassName(!!errors.password)}
            {...register('password')}
          />
        </FormField>
      )}

      <FormField label="Role" htmlFor="role" error={errors.role?.message} required>
        <select id="role" className={inputClassName(!!errors.role)} {...register('role')}>
          <option value="DEVELOPER">Developer</option>
          <option value="TEAM_LEADER">Team Leader</option>
        </select>
      </FormField>

      {selectedRole === 'DEVELOPER' && (
        <FormField
          label="Team Leader"
          htmlFor="team_leader"
          error={errors.team_leader?.message}
          required
          description="Every developer must report to a team leader."
        >
          <select id="team_leader" className={inputClassName(!!errors.team_leader)} {...register('team_leader')}>
            <option value="">Select a team leader…</option>
            {teamLeaders?.map((leader) => (
              <option key={leader.id} value={leader.id}>
                {leader.first_name} {leader.last_name}
              </option>
            ))}
          </select>
        </FormField>
      )}

      {selectedRole === 'TEAM_LEADER' && (
        <FormField
          label="Manager"
          htmlFor="team_leader"
          error={errors.team_leader?.message}
          required
          description="Every team leader must report to a manager."
        >
          <select id="team_leader" className={inputClassName(!!errors.team_leader)} {...register('team_leader')}>
            <option value="">Select a manager…</option>
            {managers?.map((manager) => (
              <option key={manager.id} value={manager.id}>
                {manager.first_name} {manager.last_name}
              </option>
            ))}
          </select>
        </FormField>
      )}

      {isEditMode && (
        <FormField label="Status" htmlFor="is_active">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input id="is_active" type="checkbox" className="h-4 w-4 rounded border-slate-300" {...register('is_active')} />
            Active
          </label>
        </FormField>
      )}

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmittingMutation}>
          {isEditMode ? 'Save changes' : 'Create employee'}
        </Button>
      </div>
    </form>
  )
}
