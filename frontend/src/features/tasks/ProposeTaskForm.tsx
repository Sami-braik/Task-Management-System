import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { proposeTaskSchema, type ProposeTaskFormValues } from './schemas'
import { useProposeTask } from './hooks'
import { FormField, inputClassName } from '@/components/forms/FormField'
import { Button } from '@/components/ui/Button'
import { Alert } from '@/components/feedback/Alert'
import { PRIORITIES, type Priority } from '@/types/task'
import { PRIORITY_LABELS } from '@/utils/labels'
import type { ApiError } from '@/types/api'

/**
 * POST tasks/ — Developer or Team Leader proposes a task for themselves.
 * No assignee field: the backend leaves it unassigned and PENDING until
 * the creator's lead approves it, at which point it's auto-assigned to
 * that lead.
 */
export function ProposeTaskForm() {
  const navigate = useNavigate()
  const [apiError, setApiError] = useState<string | null>(null)
  const proposeMutation = useProposeTask()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ProposeTaskFormValues>({
    resolver: zodResolver(proposeTaskSchema),
    defaultValues: { priority: 'MEDIUM' },
  })

  async function onSubmit(values: ProposeTaskFormValues) {
    setApiError(null)
    try {
      const created = await proposeMutation.mutateAsync({
        title: values.title,
        description: values.description,
        priority: values.priority as Priority,
        due_date: values.due_date ? new Date(values.due_date).toISOString() : null,
      })
      navigate(`/tasks/${created.id}`)
    } catch (error) {
      const apiErr = error as ApiError
      const fieldNames = Object.keys(apiErr.fieldErrors)
      if (fieldNames.length > 0) {
        for (const field of fieldNames) {
          setError(field as keyof ProposeTaskFormValues, { message: apiErr.fieldErrors[field]?.join(' ') })
        }
      } else {
        setApiError(apiErr.message)
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {apiError && <Alert variant="error">{apiError}</Alert>}

      <FormField label="Title" htmlFor="title" error={errors.title?.message} required>
        <input id="title" className={inputClassName(!!errors.title)} {...register('title')} />
      </FormField>

      <FormField label="Description" htmlFor="description" error={errors.description?.message} required>
        <textarea
          id="description"
          rows={4}
          className={inputClassName(!!errors.description)}
          {...register('description')}
        />
      </FormField>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Priority" htmlFor="priority" error={errors.priority?.message} required>
          <select id="priority" className={inputClassName(!!errors.priority)} {...register('priority')}>
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {PRIORITY_LABELS[priority]}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Due date" htmlFor="due_date" error={errors.due_date?.message}>
          <input id="due_date" type="date" className={inputClassName(!!errors.due_date)} {...register('due_date')} />
        </FormField>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button type="submit" isLoading={proposeMutation.isPending}>
          Submit for approval
        </Button>
      </div>
    </form>
  )
}
