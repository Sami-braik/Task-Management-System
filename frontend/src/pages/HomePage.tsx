import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardCheck, Network, ShieldCheck, Workflow } from 'lucide-react'

const FEATURES = [
  {
    icon: Workflow,
    title: 'Clear task workflow',
    description: 'Every task moves through To Do, In Progress, Ready for Test and Completed — no skipped steps.',
  },
  {
    icon: Network,
    title: 'Built for the hierarchy',
    description: 'Managers, Team Leaders and Developers each see exactly the work that belongs to them.',
  },
  {
    icon: ShieldCheck,
    title: 'Approvals that stick',
    description: 'Nothing is marked done without sign-off from the right approver, tracked end to end.',
  },
]

export function HomePage() {
  return (
    <div className="min-h-screen bg-surface">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white">
            <ClipboardCheck className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold text-slate-900">TaskFlow</span>
        </div>
        <Link
          to="/login"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Sign in
        </Link>
      </header>

      <main className="mx-auto max-w-4xl px-6 pb-24 pt-10 text-center sm:pt-20">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl">
          Your team. Your tasks.
          <br />
          <span className="rounded-lg bg-accent-400 px-2 py-1">Fully accounted for.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base text-slate-600 sm:text-lg">
          A single place for Managers, Team Leaders and Developers to assign, track and approve work —
          with the right person always accountable.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-primary-700"
          >
            Sign in to your workspace
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-20 grid gap-5 text-left sm:grid-cols-3">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="rounded-card border border-slate-200 bg-white p-5 shadow-card">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
                <feature.icon className="h-5 w-5 text-primary-600" />
              </span>
              <p className="mt-4 font-semibold text-slate-900">{feature.title}</p>
              <p className="mt-1 text-sm text-slate-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
