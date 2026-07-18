import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  PageHeader,
  Card,
  EmptyState,
  btnPrimary,
} from '../../components/ui'
import { listFlats, type Flat } from '../../lib/flats'

export default function AdminFlatsPage() {
  const [flats, setFlats] = useState<Flat[] | null>(null)

  useEffect(() => {
    listFlats().then(setFlats).catch(() => setFlats([]))
  }, [])

  return (
    <div className="space-y-6">
      <PageHeader
        title="Flats"
        subtitle="All units in the society and their occupancy."
        action={
          <Link to="/admin/flats/new" className={btnPrimary}>
            + New Flat
          </Link>
        }
      />

      {flats === null ? (
        <Card className="p-6 text-sm text-ink-400">Loading…</Card>
      ) : flats.length === 0 ? (
        <EmptyState
          title="No flats yet"
          subtitle="Add the society's units to start assigning residents."
          action={
            <Link to="/admin/flats/new" className={btnPrimary}>
              + New Flat
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {flats.map((f) => (
            <Link
              key={f.id}
              to={`/admin/flats/${f.slug}`}
              className="group rounded-2xl border border-ink-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-elevated"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-lg font-semibold text-ink-900 group-hover:text-brand-700">
                    {f.number}
                  </p>
                  <p className="text-sm text-ink-500">{f.name}</p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    f.isOccupied
                      ? 'bg-brand-50 text-brand-700'
                      : 'bg-ink-100 text-ink-500'
                  }`}
                >
                  {f.isOccupied ? 'Occupied' : 'Vacant'}
                </span>
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-ink-50/70 py-2">
                  <dt className="text-[11px] text-ink-400">BHK</dt>
                  <dd className="text-sm font-semibold text-ink-800">
                    {f.bhk ?? '—'}
                  </dd>
                </div>
                <div className="rounded-lg bg-ink-50/70 py-2">
                  <dt className="text-[11px] text-ink-400">Block</dt>
                  <dd className="text-sm font-semibold text-ink-800">
                    {f.block ?? '—'}
                  </dd>
                </div>
                <div className="rounded-lg bg-ink-50/70 py-2">
                  <dt className="text-[11px] text-ink-400">Sq.ft</dt>
                  <dd className="text-sm font-semibold text-ink-800">
                    {f.areaSqft ?? '—'}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-ink-500">
                {f.residentCount ?? 0} resident
                {(f.residentCount ?? 0) === 1 ? '' : 's'}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
