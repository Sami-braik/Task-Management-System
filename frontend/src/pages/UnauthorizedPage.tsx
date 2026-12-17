import { Link } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'

export function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
        <ShieldAlert className="h-7 w-7 text-red-600" />
      </span>
      <h1 className="mt-5 text-2xl font-bold text-slate-900">You don't have access to this page</h1>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        Your account role doesn't permit this action. If you believe this is a mistake, contact your manager.
      </p>
      <Link
        to="/dashboard"
        className="mt-6 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
      >
        Back to dashboard
      </Link>
    </div>
  )
}
