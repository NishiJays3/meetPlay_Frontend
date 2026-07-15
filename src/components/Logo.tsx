import { Link } from 'react-router-dom'

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const text = tone === 'light' ? 'text-white' : 'text-ink-900'
  const sub = tone === 'light' ? 'text-white/70' : 'text-ink-500'

  return (
    <Link to="/" className="group flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 shadow-sm ring-1 ring-brand-700/20 transition-transform group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5 text-white"
          aria-hidden="true"
        >
          <path
            d="M3 10.5 12 4l9 6.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 9.5V20h14V9.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 20v-5h4v5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className={`text-base font-semibold tracking-tight ${text}`}>
          Willowgrove Residency
        </span>
        <span
          className={`text-[11px] font-medium uppercase tracking-[0.18em] ${sub}`}
        >
          Community Portal
        </span>
      </span>
    </Link>
  )
}
