import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { personalTaskSchema, type PersonalTaskFormValues } from './schemas'
import { useCreatePersonalTask } from './hooks'
import { FormField, inputClassName } from '@/components/forms/FormField'
import { Button } from '@/components/ui/Button'
import { Alert } from '@/components/feedback/Alert'
import { PRIORITIES, type Priority } from '@/types/task'
import { PRIORITY_LABELS } from '@/utils/labels'
import type { ApiError } from '@/types/api'

/**
 * POST tasks/my/ — Manager creates a task for themself. No assignee field:
 * the backend always self-assigns it and approves it immediately, so there
 * is no review step at all (unlike ProposeTaskForm, which starts PENDING).
 */
export function CreatePersonalTaskForm() {
  const navigate = useNavigate()
  const [apiError, setApiError] = useState<string | null>(null)
  const createMutation = useCreatePersonalTask()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<PersonalTaskFormValues>({
    resolver: zodResolver(personalTaskSchema),
    defaultValues: { priority: 'MEDIUM' },
  })

  async function onSubmit(values: PersonalTaskFormValues) {
    setApiError(null)
    try {
      const created = await createMutation.mutateAsync({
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
          setError(field as keyof PersonalTaskFormValues, { message: apiErr.fieldErrors[field]?.join(' ') })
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
        <Button type="submit" isLoading={createMutation.isPending}>
          Create task
        </Button>
      </div>
    </form>
  )
}
