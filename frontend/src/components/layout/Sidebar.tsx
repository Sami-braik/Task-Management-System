import { NavLink } from 'react-router-dom'
import { ClipboardCheck, X } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { getNavItemsForRole } from './navConfig'
import { cn } from '@/utils/cn'

interface SidebarProps {
  /** Controls the slide-over presentation on small screens. Always visible on md+. */
  isMobileOpen: boolean
  onCloseMobile: () => void
}

function SidebarLinks({ onNavigate }: { onNavigate?: () => void }) {
  const { user } = useAuth()
  if (!user) return null
  const items = getNavItemsForRole(user.role)

  return (
    <nav className="flex flex-1 flex-col gap-1 px-3">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition',
              isActive
                ? 'bg-primary-50 text-primary-700'
                : 'text-slate-600 hover:bg-surface-muted hover:text-slate-900',
            )
          }
        >
          <item.icon className="h-4.5 w-4.5" aria-hidden="true" />
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

function BrandMark() {
  return (
    <div className="flex h-16 shrink-0 items-center gap-2 px-5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white">
        <ClipboardCheck className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <span className="text-base font-bold text-slate-900">TaskFlow</span>
    </div>
  )
}

export function Sidebar({ isMobileOpen, onCloseMobile }: SidebarProps) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
        <BrandMark />
        <SidebarLinks />
      </aside>

      {/* Mobile slide-over */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-slate-900/40" onClick={onCloseMobile} aria-hidden="true" />
          <div className="relative flex h-full w-64 flex-col bg-white shadow-xl">
            <div className="flex h-16 shrink-0 items-center justify-between pr-4">
              <BrandMark />
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close menu"
                className="rounded-md p-1 text-slate-400 hover:bg-surface-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarLinks onNavigate={onCloseMobile} />
          </div>
        </div>
      )}
    </>
  )
}
