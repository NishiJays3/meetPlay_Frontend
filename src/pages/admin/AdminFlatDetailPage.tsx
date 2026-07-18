import { useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  PageHeader,
  Card,
  Alert,
  SelectField,
  btnPrimary,
  RelationshipBadge,
} from '../../components/ui'
import {
  getFlat,
  assignResident,
  removeResident,
  type FlatDetail,
  type Relationship,
} from '../../lib/flats'
import { listResidents, type Resident } from '../../lib/residents'

export default function AdminFlatDetailPage() {
  const { slug = '' } = useParams()
  const [flat, setFlat] = useState<FlatDetail | null>(null)
  const [allResidents, setAllResidents] = useState<Resident[]>([])
  const [error, setError] = useState<string | null>(null)
  const [assignError, setAssignError] = useState<string | null>(null)
  const [form, setForm] = useState({
    residentId: '',
    relationship: 'owner' as Relationship,
    isPrimary: false,
  })
  const [busy, setBusy] = useState(false)

  function reload() {
    getFlat(slug)
      .then(setFlat)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load'))
  }

  useEffect(() => {
    reload()
    listResidents().then(setAllResidents).catch(() => setAllResidents([]))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  async function handleAssign(e: FormEvent) {
    e.preventDefault()
    if (!flat || !form.residentId) return
    setAssignError(null)
    setBusy(true)
    try {
      await assignResident(flat.id, {
        residentId: form.residentId,
        relationship: form.relationship,
        isPrimary: form.isPrimary,
      })
      setForm({ residentId: '', relationship: 'owner', isPrimary: false })
      reload()
    } catch (err) {
      setAssignError(err instanceof Error ? err.message : 'Failed to assign.')
    } finally {
      setBusy(false)
    }
  }

  async function handleRemove(residentId: string) {
    if (!flat) return
    await removeResident(flat.id, residentId)
    reload()
  }

  if (error) return <Alert>{error}</Alert>
  if (!flat) return <Card className="p-6 text-sm text-ink-400">Loading…</Card>

  const assignedIds = new Set(flat.residents.map((r) => r.id))
  const assignable = allResidents.filter((r) => !assignedIds.has(r.id))

  const facts = [
    { label: 'Block', value: flat.block ?? '—' },
    { label: 'Floor', value: flat.floor ?? '—' },
    { label: 'BHK', value: flat.bhk ?? '—' },
    { label: 'Area', value: flat.areaSqft ? `${flat.areaSqft} sq.ft` : '—' },
    { label: 'Owner', value: flat.ownerName ?? '—' },
    { label: 'Status', value: flat.isOccupied ? 'Occupied' : 'Vacant' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/admin/flats"
          className="text-sm font-medium text-ink-500 hover:text-ink-800"
        >
          ← Back to flats
        </Link>
      </div>

      <PageHeader title={`${flat.number} · ${flat.name}`} subtitle={`Slug: ${flat.slug}`} />

      <Card className="p-6">
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                {f.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink-900">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
        {flat.notes && (
          <p className="mt-4 border-t border-ink-100 pt-4 text-sm text-ink-600">
            {flat.notes}
          </p>
        )}
      </Card>

      {/* Residents */}
      <Card className="p-6">
        <h2 className="text-base font-semibold text-ink-900">
          Residents ({flat.residents.length})
        </h2>
        <div className="mt-4 divide-y divide-ink-100">
          {flat.residents.length === 0 && (
            <p className="py-3 text-sm text-ink-400">
              No residents assigned yet.
            </p>
          )}
          {flat.residents.map((r) => (
            <div
              key={r.membershipId}
              className="flex items-center justify-between py-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                  {r.fullName.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink-900">
                    {r.fullName}
                    {r.isPrimary && (
                      <span className="ml-2 rounded-full bg-ink-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                        Primary
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-ink-500">{r.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <RelationshipBadge value={r.relationship} />
                <button
                  onClick={() => handleRemove(r.id)}
                  className="text-xs font-medium text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Assign existing resident */}
      <Card className="p-6">
        <h2 className="text-base font-semibold text-ink-900">
          Add a resident to this flat
        </h2>
        <form
          onSubmit={handleAssign}
          className="mt-4 grid gap-4 sm:grid-cols-[2fr_1fr_auto] sm:items-end"
        >
          <SelectField
            label="Resident"
            value={form.residentId}
            onChange={(e) =>
              setForm((f) => ({ ...f, residentId: e.target.value }))
            }
          >
            <option value="">
              {assignable.length ? '— Select resident —' : 'No available residents'}
            </option>
            {assignable.map((r) => (
              <option key={r.id} value={r.id}>
                {r.fullName} · {r.email}
              </option>
            ))}
          </SelectField>
          <SelectField
            label="Relationship"
            value={form.relationship}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                relationship: e.target.value as Relationship,
              }))
            }
          >
            <option value="owner">Owner</option>
            <option value="tenant">Tenant</option>
            <option value="family">Family</option>
          </SelectField>
          <button
            type="submit"
            disabled={busy || !form.residentId}
            className={btnPrimary}
          >
            {busy ? 'Adding…' : 'Add'}
          </button>
        </form>
        <label className="mt-3 flex items-center gap-2 text-sm text-ink-700">
          <input
            type="checkbox"
            checked={form.isPrimary}
            onChange={(e) =>
              setForm((f) => ({ ...f, isPrimary: e.target.checked }))
            }
            className="h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500"
          />
          Mark as primary resident
        </label>
        {assignError && (
          <div className="mt-3">
            <Alert>{assignError}</Alert>
          </div>
        )}
        <p className="mt-3 text-xs text-ink-400">
          Need a new person?{' '}
          <Link
            to="/admin/residents/new"
            className="font-medium text-brand-600 hover:text-brand-700"
          >
            Create a resident
          </Link>
          .
        </p>
      </Card>
    </div>
  )
}
