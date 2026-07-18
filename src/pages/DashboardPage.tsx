import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Logo } from '../components/Logo'
import { RelationshipBadge } from '../components/ui'
import { getStoredUser, logout, type User } from '../lib/auth'
import { listMyFlats, type MyFlat } from '../lib/flats'

const quickActions = [
  { title: 'Book an Amenity', desc: 'Clubhouse, courts, banquet hall' },
  { title: 'Pay Maintenance', desc: 'View dues & download receipts' },
  { title: 'Raise a Request', desc: 'Plumbing, electrical, housekeeping' },
  { title: 'Community Notices', desc: 'Announcements & events' },
]

export default function DashboardPage() {
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(null)
  const [flats, setFlats] = useState<MyFlat[] | null>(null)

  useEffect(() => {
    setUser(getStoredUser())
    listMyFlats().then(setFlats).catch(() => setFlats([]))
  }, [])

  async function handleLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  const firstName = user?.fullName?.split(' ')[0] ?? 'Resident'

  return (
    <div className="flex min-h-screen flex-col bg-ink-50">
      <header className="border-b border-ink-100 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-ink-900">
                {user?.fullName ?? '—'}
              </p>
              <p className="text-xs capitalize text-ink-500">
                {user?.role ?? 'resident'}
              </p>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
              {firstName.charAt(0).toUpperCase()}
            </span>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-ink-200 px-3 py-2 text-sm font-medium text-ink-700 transition-colors hover:bg-ink-50"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
            Welcome back, {firstName}
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Here's what's happening at Willowgrove Residency today.
          </p>
        </div>

        {/* My flats — real data */}
        <section className="mt-8">
          <h2 className="text-base font-semibold text-ink-900">My Flat</h2>
          {flats === null ? (
            <div className="mt-4 rounded-2xl border border-ink-100 bg-white p-6 text-sm text-ink-400 shadow-sm">
              Loading…
            </div>
          ) : flats.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-ink-200 bg-white p-6 text-sm text-ink-500 shadow-sm">
              No flat has been assigned to your account yet. Please contact the
              society office.
            </div>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {flats.map((f) => (
                <div
                  key={f.id}
                  className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-lg font-semibold text-ink-900">
                        {f.number}
                      </p>
                      <p className="text-sm text-ink-500">{f.name}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <RelationshipBadge value={f.relationship} />
                      {f.isPrimary && (
                        <span className="rounded-full bg-ink-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                          Primary
                        </span>
                      )}
                    </div>
                  </div>
                  <dl className="mt-5 grid grid-cols-4 gap-2 text-center">
                    {[
                      { label: 'BHK', value: f.bhk ?? '—' },
                      { label: 'Block', value: f.block ?? '—' },
                      { label: 'Floor', value: f.floor ?? '—' },
                      { label: 'Sq.ft', value: f.areaSqft ?? '—' },
                    ].map((d) => (
                      <div key={d.label} className="rounded-lg bg-ink-50/70 py-2">
                        <dt className="text-[11px] text-ink-400">{d.label}</dt>
                        <dd className="text-sm font-semibold text-ink-800">
                          {d.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Co-residents on this flat */}
                  <div className="mt-5 border-t border-ink-100 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                      Residents ({f.residents.length})
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {f.residents.map((r) => (
                        <li
                          key={r.id}
                          className="flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-50 text-[11px] font-semibold text-brand-700">
                              {r.fullName.charAt(0)}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-ink-900">
                                {r.fullName}
                                {r.isYou && (
                                  <span className="ml-1.5 text-xs font-normal text-ink-400">
                                    (You)
                                  </span>
                                )}
                              </p>
                              <p className="truncate text-xs text-ink-500">
                                {r.phone ?? r.email}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <RelationshipBadge value={r.relationship} />
                            {r.isPrimary && (
                              <span className="rounded-full bg-ink-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                                Primary
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Quick actions (placeholders) */}
        <section className="mt-8">
          <h2 className="text-base font-semibold text-ink-900">Quick Actions</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => (
              <button
                key={action.title}
                className="group flex flex-col rounded-2xl border border-ink-100 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow"
              >
                <span className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">
                  {action.title}
                </span>
                <span className="mt-1 text-xs text-ink-500">{action.desc}</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
