import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  PageHeader,
  Card,
  Alert,
  TextField,
  SelectField,
  btnPrimary,
  btnGhost,
} from '../../components/ui'
import { createResident } from '../../lib/residents'
import { listFlats, type Flat, type Relationship } from '../../lib/flats'

export default function AdminCreateResidentPage() {
  const navigate = useNavigate()
  const [flats, setFlats] = useState<Flat[]>([])
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    flatId: '',
    relationship: 'owner' as Relationship,
    isPrimary: false,
  })
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    listFlats().then(setFlats).catch(() => setFlats([]))
  }, [])

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await createResident({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        phone: form.phone || undefined,
        flatId: form.flatId || undefined,
        relationship: form.flatId ? form.relationship : undefined,
        isPrimary: form.flatId ? form.isPrimary : undefined,
      })
      navigate('/admin/residents')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create resident.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="New Resident"
        subtitle="Create a resident account and optionally assign a flat."
      />

      <Card className="max-w-2xl p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && <Alert>{error}</Alert>}

          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              label="Full name"
              required
              value={form.fullName}
              onChange={(e) => set('fullName', e.target.value)}
              placeholder="Ravi Sharma"
            />
            <TextField
              label="Phone"
              value={form.phone}
              onChange={(e) => set('phone', e.target.value)}
              placeholder="+91 90000 00000"
            />
            <TextField
              label="Email"
              type="email"
              required
              value={form.email}
              onChange={(e) => set('email', e.target.value)}
              placeholder="resident@example.com"
            />
            <TextField
              label="Password"
              type="text"
              required
              value={form.password}
              onChange={(e) => set('password', e.target.value)}
              placeholder="Set an initial password"
              hint="Stored as plain text (dev)."
            />
          </div>

          <div className="rounded-xl border border-ink-100 bg-ink-50/50 p-5">
            <p className="text-sm font-semibold text-ink-800">
              Flat assignment{' '}
              <span className="font-normal text-ink-400">(optional)</span>
            </p>
            <div className="mt-4 grid gap-5 sm:grid-cols-3">
              <div className="sm:col-span-1">
                <SelectField
                  label="Flat"
                  value={form.flatId}
                  onChange={(e) => set('flatId', e.target.value)}
                >
                  <option value="">— None —</option>
                  {flats.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.number} · {f.name}
                    </option>
                  ))}
                </SelectField>
              </div>
              <SelectField
                label="Relationship"
                value={form.relationship}
                disabled={!form.flatId}
                onChange={(e) =>
                  set('relationship', e.target.value as Relationship)
                }
              >
                <option value="owner">Owner</option>
                <option value="tenant">Tenant</option>
                <option value="family">Family</option>
              </SelectField>
              <label className="flex items-end gap-2 pb-2.5 text-sm text-ink-700">
                <input
                  type="checkbox"
                  disabled={!form.flatId}
                  checked={form.isPrimary}
                  onChange={(e) => set('isPrimary', e.target.checked)}
                  className="h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500"
                />
                Primary resident
              </label>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button type="submit" disabled={submitting} className={btnPrimary}>
              {submitting ? 'Creating…' : 'Create Resident'}
            </button>
            <Link to="/admin/residents" className={btnGhost}>
              Cancel
            </Link>
          </div>
        </form>
      </Card>
    </div>
  )
}
