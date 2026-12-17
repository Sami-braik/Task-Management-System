import { z } from 'zod'

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required.'),
  password: z.string().min(1, 'Password is required.'),
})

export type LoginFormValues = z.infer<typeof loginSchema>

// Mirrors the backend's create_user password rules as closely as the client
// can — Django's own validators (similarity, common-password, numeric-only)
// still run server-side and remain the source of truth.
export const managerSignupSchema = z
  .object({
    username: z.string().min(3, 'Username must be at least 3 characters.'),
    first_name: z.string().min(1, 'First name is required.'),
    last_name: z.string().min(1, 'Last name is required.'),
    email: z.string().email('Enter a valid email address.'),
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  })

export type ManagerSignupFormValues = z.infer<typeof managerSignupSchema>
