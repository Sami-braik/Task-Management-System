import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { useAuth } from '@/hooks/useAuth'
import { fullName, initials, ROLE_LABELS } from '@/utils/labels'

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-slate-100 py-3 text-sm last:border-0">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800">{value}</span>
    </div>
  )
}

export function ProfilePage() {
  const { user } = useAuth()
  if (!user) return null

  return (
    <div>
      <PageHeader title="My Profile" />
      <Card className="max-w-xl p-6">
        <div className="mb-6 flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-lg font-semibold text-primary-700">
            {initials(user)}
          </span>
          <div>
            <p className="text-lg font-semibold text-slate-900">{fullName(user)}</p>
            <p className="text-sm text-slate-500">{ROLE_LABELS[user.role]}</p>
          </div>
        </div>
        <DetailRow label="Username" value={user.username} />
        <DetailRow label="Email" value={user.email} />
        <DetailRow label="Role" value={ROLE_LABELS[user.role]} />
      </Card>
    </div>
  )
}
