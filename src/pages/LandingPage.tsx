import { Link } from 'react-router-dom'
import { SiteHeader } from '../components/SiteHeader'
import { Logo } from '../components/Logo'

const stats = [
  { value: '480', label: 'Residences' },
  { value: '12', label: 'Acres of Greenery' },
  { value: '18+', label: 'Amenities' },
  { value: '24/7', label: 'Security & Support' },
]

const amenities = [
  {
    title: 'Clubhouse & Lounge',
    description:
      "A 15,000 sq. ft. clubhouse with a members' lounge, banquet hall, and café for gatherings big and small.",
    icon: 'M4 20V9l8-5 8 5v11M9 20v-6h6v6',
  },
  {
    title: 'Swimming Pool',
    description:
      'Temperature-controlled lap pool with a separate splash zone for children and poolside deck seating.',
    icon: 'M3 18c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1M6 14V6a2 2 0 0 1 4 0M14 14V6a2 2 0 0 1 4 0',
  },
  {
    title: 'Fitness Center',
    description:
      'A fully equipped gymnasium with cardio, strength, and a dedicated yoga and aerobics studio.',
    icon: 'M6.5 6.5v11M17.5 6.5v11M4 9v6M20 9v6M6.5 12h11',
  },
  {
    title: 'Sports Courts',
    description:
      'Floodlit tennis and badminton courts, a half basketball court, and an all-weather cricket pitch.',
    icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM5 5c4 3 10 3 14 0M5 19c4-3 10-3 14 0',
  },
  {
    title: 'Landscaped Gardens',
    description:
      'Manicured lawns, a jogging trail, meditation garden, and shaded seating woven through the campus.',
    icon: 'M12 22V11m0 0a4 4 0 0 1 4-4 4 4 0 0 1-4 4Zm0 0A4 4 0 0 0 8 7a4 4 0 0 0 4 4Z',
  },
  {
    title: "Kids' Play Area",
    description:
      'A safe, soft-surface play zone with age-appropriate equipment and a supervised activity room.',
    icon: 'M12 4v6m0 0-4 10m4-10 4 10M8 7h8M9 4a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z',
  },
]

const residentFeatures = [
  {
    title: 'Book Amenities in Seconds',
    description:
      'Reserve the clubhouse, courts, or banquet hall from your phone. Real-time availability, no paperwork, instant confirmation.',
  },
  {
    title: 'Manage Your Flat',
    description:
      'View maintenance dues, download receipts, and keep your household and vehicle details up to date in one place.',
  },
  {
    title: 'Raise & Track Requests',
    description:
      'Log a plumbing, electrical, or housekeeping request and follow it through to resolution with live status updates.',
  },
  {
    title: 'Stay in the Loop',
    description:
      'Society notices, event invites, and community polls delivered straight to you — never miss what matters.',
  },
]

const contactItems = [
  {
    label: 'Address',
    value: 'Willowgrove Residency, Sarjapur Road, Bengaluru 560035',
  },
  { label: 'Management Office', value: '+91 80 4123 8800' },
  { label: 'Email', value: 'office@willowgrove.example' },
  { label: 'Office Hours', value: 'Mon–Sun · 9:00 AM – 7:00 PM' },
]

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-ink-900">
          <div
            className="absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, #2f7d5c 0, transparent 45%), radial-gradient(circle at 80% 0%, #4a9a76 0, transparent 40%)',
            }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="max-w-2xl animate-rise">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-brand-100">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                Established 2016 · A RERA-Registered Community
              </span>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Willowgrove Residency
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-200">
                A thoughtfully designed gated community where comfort meets
                convenience. Manage your home, book amenities, and stay
                connected with neighbours — everything your society needs, in
                one elegant portal.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-elevated transition-all hover:bg-brand-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
                >
                  Resident Login
                  <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                    <path
                      d="M4 10h12m0 0-5-5m5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <a
                  href="#amenities"
                  className="inline-flex items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                >
                  Explore Amenities
                </a>
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="relative border-t border-white/10 bg-black/20">
            <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
              {stats.map((stat) => (
                <div key={stat.label} className="py-8 text-center sm:text-left">
                  <dt className="text-sm font-medium text-ink-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-3xl font-semibold text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-16 bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
                  About the Society
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                  A community built around the way you live
                </h2>
              </div>
              <div className="space-y-6 text-base leading-relaxed text-ink-600">
                <p>
                  Spread across 12 acres of landscaped greenery, Willowgrove
                  Residency is home to 480 families across six low-rise towers.
                  Every corner of the campus is designed for calm, connection,
                  and everyday ease.
                </p>
                <p>
                  Managed by a resident-elected committee and a dedicated
                  facilities team, the society blends warm community living with
                  professional-grade management — from round-the-clock security
                  to transparent maintenance and seamless amenity access.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Amenities */}
        <section id="amenities" className="scroll-mt-16 bg-ink-50 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
                Amenities
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                Everything you need, a short walk away
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                World-class facilities maintained to the highest standards —
                available to book directly from your resident portal.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {amenities.map((amenity) => (
                <div
                  key={amenity.title}
                  className="group rounded-2xl border border-ink-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-elevated"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                      aria-hidden="true"
                    >
                      <path d={amenity.icon} />
                    </svg>
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-ink-900">
                    {amenity.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {amenity.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* For residents */}
        <section id="residents" className="scroll-mt-16 bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
                  For Residents
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                  Your society, at your fingertips
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-600">
                  The resident portal brings amenity booking, flat management,
                  and community updates together in one secure place.
                </p>
                <Link
                  to="/login"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                >
                  Log in to your account
                  <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                    <path
                      d="M4 10h12m0 0-5-5m5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {residentFeatures.map((feature, index) => (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-ink-100 bg-ink-50/60 p-6"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-sm font-semibold text-white">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-ink-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact / CTA */}
        <section id="contact" className="scroll-mt-16 bg-ink-50 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-3xl bg-ink-900 shadow-elevated">
              <div className="grid gap-10 p-10 sm:p-14 lg:grid-cols-2 lg:gap-16">
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Visit or reach the management office
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink-300">
                    Our facilities team is available seven days a week to assist
                    residents, prospective buyers, and guests.
                  </p>
                  <Link
                    to="/login"
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
                  >
                    Resident Login
                  </Link>
                </div>
                <dl className="grid gap-6 sm:grid-cols-2">
                  {contactItems.map((item) => (
                    <div
                      key={item.label}
                      className="border-t border-white/10 pt-4"
                    >
                      <dt className="text-xs font-medium uppercase tracking-[0.16em] text-ink-400">
                        {item.label}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-ink-100">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-ink-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
          <Logo />
          <p className="text-sm text-ink-500">
            © 2016–2026 Willowgrove Residents' Welfare Association. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
