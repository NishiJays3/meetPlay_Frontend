import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  PageHeader,
  Card,
  EmptyState,
  btnPrimary,
  RelationshipBadge,
} from '../../components/ui'
import { listResidents, type Resident } from '../../lib/residents'

export default function AdminResidentsPage() {
  const [residents, setResidents] = useState<Resident[] | null>(null)

  useEffect(() => {
    listResidents().then(setResidents).catch(() => setResidents([]))
  }, [])

  return (
    <div className="space-y-6">
      <PageHeader
        title="Residents"
        subtitle="Manage resident accounts and their flat assignments."
        action={
          <Link to="/admin/residents/new" className={btnPrimary}>
            + New Resident
          </Link>
        }
      />

      {residents === null ? (
        <Card className="p-6 text-sm text-ink-400">Loading…</Card>
      ) : residents.length === 0 ? (
        <EmptyState
          title="No residents yet"
          subtitle="Create the first resident account to get started."
          action={
            <Link to="/admin/residents/new" className={btnPrimary}>
              + New Resident
            </Link>
          }
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-ink-100 bg-ink-50/60 text-xs uppercase tracking-wide text-ink-500">
                <tr>
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Email</th>
                  <th className="px-6 py-3 font-medium">Phone</th>
                  <th className="px-6 py-3 font-medium">Flats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {residents.map((r) => (
                  <tr key={r.id} className="hover:bg-ink-50/40">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                          {r.fullName.charAt(0)}
                        </span>
                        <span className="font-medium text-ink-900">
                          {r.fullName}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-ink-600">{r.email}</td>
                    <td className="px-6 py-4 text-ink-600">
                      {r.phone ?? '—'}
                    </td>
                    <td className="px-6 py-4">
                      {r.flats.length === 0 ? (
                        <span className="text-ink-400">Unassigned</span>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {r.flats.map((f) => (
                            <span
                              key={f.id}
                              className="inline-flex items-center gap-1.5 rounded-full bg-ink-100 px-2.5 py-0.5 text-xs font-medium text-ink-700"
                            >
                              {f.number}
                              <RelationshipBadge value={f.relationship} />
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}
