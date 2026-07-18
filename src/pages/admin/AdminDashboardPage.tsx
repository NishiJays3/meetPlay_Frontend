import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader, Card, btnPrimary, btnGhost } from '../../components/ui'
import { listResidents, type Resident } from '../../lib/residents'
import { listFlats, type Flat } from '../../lib/flats'

export default function AdminDashboardPage() {
  const [residents, setResidents] = useState<Resident[] | null>(null)
  const [flats, setFlats] = useState<Flat[] | null>(null)

  useEffect(() => {
    listResidents().then(setResidents).catch(() => setResidents([]))
    listFlats().then(setFlats).catch(() => setFlats([]))
  }, [])

  const occupied = flats?.filter((f) => f.isOccupied).length ?? 0
  const vacant = (flats?.length ?? 0) - occupied

  const stats = [
    { label: 'Total Residents', value: residents?.length ?? '—' },
    { label: 'Total Flats', value: flats?.length ?? '—' },
    { label: 'Occupied Flats', value: flats ? occupied : '—' },
    { label: 'Vacant Flats', value: flats ? vacant : '—' },
  ]

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of Willowgrove Residency."
        action={
          <div className="flex flex-wrap gap-3">
            <Link to="/admin/residents/new" className={btnGhost}>
              + New Resident
            </Link>
            <Link to="/admin/flats/new" className={btnPrimary}>
              + New Flat
            </Link>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-sm font-medium text-ink-500">{s.label}</p>
            <p className="mt-2 text-3xl font-semibold text-ink-900">{s.value}</p>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-ink-900">
            Recent Residents
          </h2>
          <Link
            to="/admin/residents"
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            View all
          </Link>
        </div>
        <div className="mt-5 divide-y divide-ink-100">
          {residents === null && (
            <p className="py-4 text-sm text-ink-400">Loading…</p>
          )}
          {residents?.length === 0 && (
            <p className="py-4 text-sm text-ink-400">No residents yet.</p>
          )}
          {residents?.slice(0, 5).map((r) => (
            <div key={r.id} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                  {r.fullName.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink-900">
                    {r.fullName}
                  </p>
                  <p className="text-xs text-ink-500">{r.email}</p>
                </div>
              </div>
              <span className="text-xs text-ink-400">
                {r.flats.length
                  ? r.flats.map((f) => f.number).join(', ')
                  : 'No flat'}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
