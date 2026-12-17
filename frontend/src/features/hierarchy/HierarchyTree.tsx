import { ChevronDown, Crown, User as UserIcon, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { HierarchyTree as HierarchyTreeData } from './hooks'
import { fullName } from '@/utils/labels'
import { Card } from '@/components/ui/Card'

/** Manager at the top, Team Leaders below, their Developers nested inside — readable on mobile via stacked <details>. */
export function HierarchyTree({ hierarchy }: { hierarchy: HierarchyTreeData }) {
  return (
    <div className="space-y-6">
      {hierarchy.manager && (
        <Card className="flex items-center gap-3 border-primary-200 bg-primary-50 p-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white">
            <Crown className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-primary-900">{fullName(hierarchy.manager)}</p>
            <p className="text-xs text-primary-700">Manager</p>
          </div>
        </Card>
      )}

      <div className="space-y-3 border-l-2 border-slate-200 pl-4 sm:pl-6">
        {hierarchy.teamLeaders.map((leader) => (
          <details key={leader.id} className="group rounded-card border border-slate-200 bg-white shadow-card" open>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4">
              <Link to={`/employees/${leader.id}`} className="flex items-center gap-3 hover:underline">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                  <Users className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-medium text-slate-900">{fullName(leader)}</p>
                  <p className="text-xs text-slate-500">Team Leader · {leader.developers.length} developers</p>
                </div>
              </Link>
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
            </summary>

            <div className="space-y-2 border-t border-slate-100 p-4 pt-3">
              {leader.developers.length === 0 ? (
                <p className="text-sm text-slate-400">No developers assigned.</p>
              ) : (
                leader.developers.map((developer) => (
                  <Link
                    key={developer.id}
                    to={`/employees/${developer.id}`}
                    className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-surface-muted"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-muted text-slate-500">
                      <UserIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm text-slate-700">{fullName(developer)}</span>
                  </Link>
                ))
              )}
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
