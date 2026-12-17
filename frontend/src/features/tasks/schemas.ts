import { z } from 'zod'
import { PRIORITIES } from '@/types/task'

/** True when the given yyyy-MM-dd string is today or later. */
function isTodayOrLater(value: string): boolean {
  if (!value) return true
  const due = new Date(value)
  const startOfToday = new Date()
  startOfToday.setHours(0, 0, 0, 0)
  return due.getTime() >= startOfToday.getTime()
}

const sharedFields = {
  title: z.string().min(1, 'Title is required.').max(255, 'Title must be 255 characters or fewer.'),
  description: z
    .string()
    .min(1, 'Description is required.')
    .max(255, 'Description must be 255 characters or fewer.'),
  priority: z.enum(PRIORITIES as [string, ...string[]]),
  due_date: z
    .string()
    .optional()
    .refine((value) => !value || isTodayOrLater(value), 'Due date cannot be in the past.'),
}

/**
 * Used for both "assign a task" (create, assignee required) and "edit a
 * task" (assignee optional — PATCH tasks/:id/ only requires fields that
 * are actually changing).
 */
export function buildAssignTaskSchema(mode: 'assign' | 'edit') {
  return z.object({
    ...sharedFields,
    assigned_to:
      mode === 'assign'
        ? z.string().min(1, 'Assign this task to someone.')
        : z.string().optional(),
  })
}

export type AssignTaskFormValues = z.infer<ReturnType<typeof buildAssignTaskSchema>>

/** Used for "propose a task" — no assignee; the backend derives it on approval. */
export const proposeTaskSchema = z.object(sharedFields)

export type ProposeTaskFormValues = z.infer<typeof proposeTaskSchema>

/**
 * Used for "create a personal task" (Manager only) — same field set as
 * proposeTaskSchema (no assignee), but the resulting task is
 * self-assigned and auto-approved rather than entering a review flow.
 */
export const personalTaskSchema = z.object(sharedFields)

export type PersonalTaskFormValues = z.infer<typeof personalTaskSchema>
