import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { buildAssignTaskSchema, type AssignTaskFormValues } from './schemas'
import { useAssignTask, useUpdateTask } from './hooks'
import { useEmployees, useMyDevelopers } from '@/features/employees/hooks'
import { useAuth } from '@/hooks/useAuth'
import { FormField, inputClassName } from '@/components/forms/FormField'
import { Button } from '@/components/ui/Button'
import { Alert } from '@/components/feedback/Alert'
import { toDateInputValue } from '@/utils/formatDate'
import { PRIORITIES } from '@/types/task'
import { PRIORITY_LABELS, ROLE_LABELS } from '@/utils/labels'
import type { Task } from '@/types/task'
import type { ApiError } from '@/types/api'

interface TaskFormProps {
  task?: Task
}

/**
 * Handles two backend flows that share the same field set:
 * - Create (no `task` prop): POST team/tasks/ — Team Leader assigns to a
 *   Developer, or Manager assigns to a Team Leader. Assignee is required
 *   and the task is auto-approved.
 * - Edit (`task` prop set): PATCH tasks/:id/ — Manager or the owning Team
 *   Leader. Assignee is optional; omitting it leaves it unchanged.
 *
 * Protected fields (creator, approver, approval status, timestamps) are
 * never part of this form — the backend derives them.
 */
export function TaskForm({ task }: TaskFormProps) {
  const isEditMode = !!task
  const navigate = useNavigate()
  const { user } = useAuth()
  const [apiError, setApiError] = useState<string | null>(null)

  // A Team Leader assigns within their own team; a Manager can assign to
  // any Team Leader or Developer (filtered client-side — the backend list
  // has no role param).
  const { data: myDevelopers } = useMyDevelopers()
  const { data: employees } = useEmployees()
  const managerAssignees = employees?.filter((e) => e.role === 'TEAM_LEADER' || e.role === 'DEVELOPER')
  const isManager = user?.role === 'MANAGER'
  const assigneeOptions = isManager ? managerAssignees : myDevelopers

  const assignMutation = useAssignTask()
  const updateMutation = useUpdateTask(task?.id ?? 0)
  const isSubmittingMutation = assignMutation.isPending || updateMutation.isPending

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<AssignTaskFormValues>({
    resolver: zodResolver(buildAssignTaskSchema(isEditMode ? 'edit' : 'assign')),
    defaultValues: task
      ? {
          title: task.title,
          description: task.description,
          priority: task.priority,
          assigned_to: task.assigned_to ? String(task.assigned_to) : '',
          due_date: toDateInputValue(task.due_date),
        }
      : { priority: 'MEDIUM' },
  })

  async function onSubmit(values: AssignTaskFormValues) {
    setApiError(null)
    const dueDate = values.due_date ? new Date(values.due_date).toISOString() : null

    try {
      if (isEditMode && task) {
        await updateMutation.mutateAsync({
          title: values.title,
          description: values.description,
          priority: values.priority as Task['priority'],
          ...(values.assigned_to ? { assigned_to: Number(values.assigned_to) } : {}),
          due_date: dueDate,
        })
        navigate(`/tasks/${task.id}`)
      } else {
        const created = await assignMutation.mutateAsync({
          title: values.title,
          description: values.description,
          priority: values.priority as Task['priority'],
          assigned_to: Number(values.assigned_to),
          due_date: dueDate,
        })
        navigate(`/tasks/${created.id}`)
      }
    } catch (error) {
      const apiErr = error as ApiError
      const fieldNames = Object.keys(apiErr.fieldErrors)
      if (fieldNames.length > 0) {
        for (const field of fieldNames) {
          setError(field as keyof AssignTaskFormValues, { message: apiErr.fieldErrors[field]?.join(' ') })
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

      <FormField
        label="Assigned to"
        htmlFor="assigned_to"
        error={errors.assigned_to?.message}
        required={!isEditMode}
        description={isEditMode ? 'Leave unchanged to keep the current assignee.' : undefined}
      >
        <select id="assigned_to" className={inputClassName(!!errors.assigned_to)} {...register('assigned_to')}>
          <option value="">{isEditMode ? 'Keep current assignee' : 'Select an assignee…'}</option>
          {assigneeOptions?.map((assignee) => (
            <option key={assignee.id} value={assignee.id}>
              {assignee.first_name} {assignee.last_name}
              {isManager ? ` (${ROLE_LABELS[assignee.role]})` : ''}
            </option>
          ))}
        </select>
      </FormField>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmittingMutation}>
          {isEditMode ? 'Save changes' : 'Assign task'}
        </Button>
      </div>
    </form>
  )
}
