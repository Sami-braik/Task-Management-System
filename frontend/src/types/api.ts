/** Normalized shape every API error is converted into before reaching UI code. */
export interface ApiError {
  message: string
  status: number | null
  /** Field-level validation errors, e.g. { email: ["This field is required."] } */
  fieldErrors: Record<string, string[]>
}
