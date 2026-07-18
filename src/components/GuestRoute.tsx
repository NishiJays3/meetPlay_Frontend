import { useEffect, useState, type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { fetchMe, homePathForRole, type Role } from '../lib/auth'

// For public pages (landing, login): if the user is already authenticated,
// redirect them to their role's dashboard instead of showing the page.
export function GuestRoute({ children }: { children: ReactNode }) {
  const [state, setState] = useState<'checking' | 'guest' | 'authed'>(
    'checking'
  )
  const [role, setRole] = useState<Role | null>(null)

  useEffect(() => {
    let active = true
    fetchMe().then((user) => {
      if (!active) return
      setRole(user?.role ?? null)
      setState(user ? 'authed' : 'guest')
    })
    return () => {
      active = false
    }
  }, [])

  if (state === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-50">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-ink-200 border-t-brand-600" />
      </div>
    )
  }

  if (state === 'authed' && role) {
    return <Navigate to={homePathForRole(role)} replace />
  }

  return <>{children}</>
}
