import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  PageHeader,
  Card,
  Alert,
  TextField,
  btnPrimary,
  btnGhost,
} from '../../components/ui'
import { createFlat } from '../../lib/flats'

export default function AdminCreateFlatPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    number: '',
    block: '',
    floor: '',
    bhk: '',
    areaSqft: '',
    ownerName: '',
    notes: '',
  })
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  function set(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      const flat = await createFlat({
        name: form.name,
        number: form.number,
        block: form.block || undefined,
        floor: form.floor || undefined,
        bhk: form.bhk || undefined,
        areaSqft: form.areaSqft || undefined,
        ownerName: form.ownerName || undefined,
        notes: form.notes || undefined,
      })
      navigate(`/admin/flats/${flat.slug}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create flat.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="New Flat"
        subtitle="Add a unit to the society. A URL slug is generated automatically."
      />

      <Card className="max-w-2xl p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && <Alert>{error}</Alert>}

          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              label="Flat number"
              required
              value={form.number}
              onChange={(e) => set('number', e.target.value)}
              placeholder="A-1204"
            />
            <TextField
              label="Name"
              required
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="Sunview Corner"
            />
            <TextField
              label="Block / Tower"
              value={form.block}
              onChange={(e) => set('block', e.target.value)}
              placeholder="A"
            />
            <TextField
              label="Floor"
              type="number"
              value={form.floor}
              onChange={(e) => set('floor', e.target.value)}
              placeholder="12"
            />
            <TextField
              label="BHK"
              type="number"
              value={form.bhk}
              onChange={(e) => set('bhk', e.target.value)}
              placeholder="3"
            />
            <TextField
              label="Area (sq.ft)"
              type="number"
              value={form.areaSqft}
              onChange={(e) => set('areaSqft', e.target.value)}
              placeholder="1450"
            />
            <TextField
              label="Owner name"
              value={form.ownerName}
              onChange={(e) => set('ownerName', e.target.value)}
              placeholder="Ravi Sharma"
            />
          </div>

          <TextField
            label="Notes"
            value={form.notes}
            onChange={(e) => set('notes', e.target.value)}
            placeholder="Optional remarks"
          />

          <div className="flex items-center gap-3 pt-2">
            <button type="submit" disabled={submitting} className={btnPrimary}>
              {submitting ? 'Creating…' : 'Create Flat'}
            </button>
            <Link to="/admin/flats" className={btnGhost}>
              Cancel
            </Link>
          </div>
        </form>
      </Card>
    </div>
  )
}
