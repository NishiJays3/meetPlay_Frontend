import { useEffect, useState, type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { fetchMe, homePathForRole, type Role, type User } from '../lib/auth'

// Validates the httpOnly session cookie against the backend before rendering.
// If `role` is given, users of another role are redirected to their own home.
export function ProtectedRoute({
  children,
  role,
}: {
  children: ReactNode
  role?: Role
}) {
  const [state, setState] = useState<'checking' | 'guest' | 'authed'>(
    'checking'
  )
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    let active = true
    fetchMe().then((u) => {
      if (!active) return
      setUser(u)
      setState(u ? 'authed' : 'guest')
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

  if (state === 'guest' || !user) {
    return <Navigate to="/login" replace />
  }

  if (role && user.role !== role) {
    return <Navigate to={homePathForRole(user.role)} replace />
  }

  return <>{children}</>
}
