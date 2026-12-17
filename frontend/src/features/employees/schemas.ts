import { z } from 'zod'

/**
 * One schema covers both create and edit: `password` is required only when
 * creating, `is_active` only matters when editing. Using a single shape
 * keeps the form's TypeScript type consistent instead of juggling two
 * incompatible `useForm<T>` generics.
 */
export function buildEmployeeSchema(mode: 'create' | 'edit') {
  return z
    .object({
      username: z.string().min(3, 'Username must be at least 3 characters.'),
      first_name: z.string().min(1, 'First name is required.'),
      last_name: z.string().min(1, 'Last name is required.'),
      email: z.string().email('Enter a valid email address.'),
      role: z.enum(['TEAM_LEADER', 'DEVELOPER']),
      team_leader: z.string().optional(),
      password: mode === 'create'
        ? z.string().min(8, 'Password must be at least 8 characters.')
        : z.string().optional(),
      is_active: z.boolean().optional(),
    })
    // Every employee needs a leader: a Developer's leader must be a Team
    // Leader, a Team Leader's leader must be a Manager — mirrors the
    // backend's validate_user_data(). superRefine (not refine) because
    // Zod v4's refine() only takes a static message, not one derived
    // from the value being validated.
    .superRefine((data, ctx) => {
      if (data.team_leader) return

      ctx.addIssue({
        code: 'custom',
        message: data.role === 'DEVELOPER'
          ? 'Select a team leader for this developer.'
          : 'Select a manager for this team leader.',
        path: ['team_leader'],
      })
    })
}

export type EmployeeFormValues = z.infer<ReturnType<typeof buildEmployeeSchema>>
