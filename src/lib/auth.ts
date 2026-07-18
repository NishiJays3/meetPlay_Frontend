// Base URL of the backend API. Override via VITE_API_URL in a .env file.
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

// The JWT lives in an httpOnly cookie (set by the backend) and is NOT
// readable from JS. We cache only the non-sensitive user object for instant
// UI; the cookie is the source of truth and is validated via /auth/me.
const USER_KEY = 'meetplay_user'

export type Role = 'resident' | 'admin'

export interface User {
  id: string
  email: string
  fullName: string
  phone: string | null
  role: Role
  isActive: boolean
  createdAt: string
  updatedAt: string
}

// Where each role lands after authenticating.
export function homePathForRole(role: Role): string {
  return role === 'admin' ? '/admin' : '/dashboard'
}

// --- cached user -----------------------------------------------------------

export function getStoredUser(): User | null {
  const raw = localStorage.getItem(USER_KEY)
  return raw ? (JSON.parse(raw) as User) : null
}

function setStoredUser(user: User) {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

function clearStoredUser() {
  localStorage.removeItem(USER_KEY)
}

// --- API calls (credentials: 'include' sends & receives the auth cookie) ---

export async function login(email: string, password: string): Promise<User> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.message ?? 'Login failed. Please try again.')
  }

  setStoredUser(data.user)
  return data.user as User
}

// Validates the session cookie server-side. Returns the user or null.
export async function fetchMe(): Promise<User | null> {
  try {
    const res = await fetch(`${API_URL}/auth/me`, { credentials: 'include' })
    if (!res.ok) {
      clearStoredUser()
      return null
    }
    const data = await res.json()
    setStoredUser(data.user)
    return data.user as User
  } catch {
    return null
  }
}

export async function logout(): Promise<void> {
  try {
    await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    })
  } finally {
    clearStoredUser()
  }
}
