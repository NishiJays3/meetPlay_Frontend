export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

// Thrown for any non-2xx response; carries the server message + status.
export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

// Fetch wrapper: always sends the auth cookie, parses JSON, throws ApiError.
export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    credentials: 'include',
    headers:
      options.body != null
        ? { 'Content-Type': 'application/json', ...options.headers }
        : options.headers,
    ...options,
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new ApiError(
      (data as { message?: string }).message ?? `Request failed (${res.status})`,
      res.status
    )
  }
  return data as T
}
