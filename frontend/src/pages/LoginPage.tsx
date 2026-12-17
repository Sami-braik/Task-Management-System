import { Navigate } from 'react-router-dom'
import { ClipboardCheck } from 'lucide-react'
import { LoginForm } from '@/features/auth/LoginForm'
import { useAuth } from '@/hooks/useAuth'

export function LoginPage() {
  const { isAuthenticated, isBootstrapping } = useAuth()

  if (!isBootstrapping && isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-600 text-white">
            <ClipboardCheck className="h-5.5 w-5.5" />
          </span>
          <h1 className="mt-4 text-xl font-bold text-slate-900">Sign in to TaskFlow</h1>
          <p className="mt-1 text-sm text-slate-500">Use the credentials your manager provided.</p>
        </div>

        <div className="rounded-card border border-slate-200 bg-white p-6 shadow-card">
          <LoginForm />
        </div>
      </div>
    </div>
  )
}
