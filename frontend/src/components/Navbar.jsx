import { useState } from 'react'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Our Team', href: '#doctors' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#book' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="flex w-full items-center justify-between px-6 py-5 sm:px-10 lg:px-14">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="h-10 w-10 text-slate-900"
            aria-hidden="true"
          >
            <path
              d="M12 14c4-4 14-4 20 0M10 18c2 10 8 18 14 20 6-2 12-10 14-20"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M18 22c2 3 10 3 12 0"
              stroke="#004B50"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <div className="leading-none">
            <span className="block text-2xl font-light tracking-wide text-slate-900">
              BrightSmile
            </span>
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.28em] text-slate-500">
              Orthodontics
            </span>
          </div>
        </a>

        {/* Desktop Nav Links with Hover Scale & Underline */}
        <nav className="hidden lg:ml-auto lg:mr-8 lg:flex items-center gap-8 text-base font-medium text-slate-700">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group relative py-1 text-slate-700 hover:scale-110 hover:text-[#004B50] transition-all duration-200"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 scale-x-0 bg-[#004B50] transition-transform duration-200 origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="tel:5550192834"
            className="hidden sm:inline-flex items-center rounded-none border border-[#004B50] bg-[#FAF8F5] px-5 py-2.5 text-sm font-medium text-[#004B50] hover:bg-[#004B50] hover:text-[#FAF8F5] transition-colors"
          >
            Call us: (555) 019-2834
          </a>
          <a
            href="#book"
            className="inline-flex items-center rounded-none border border-[#004B50] bg-[#004B50] px-5 py-2.5 text-sm font-medium text-[#FAF8F5] shadow-sm hover:bg-[#FAF8F5] hover:text-[#004B50] transition-colors"
          >
            Book Your Appointment
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            className="ml-1 flex flex-col justify-center gap-1.5 p-2 text-[#004B50] hover:opacity-80 transition-opacity lg:hidden"
          >
            <span className="block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current" />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Menu */}
      {menuOpen && (
        <div className="border-t border-slate-200/70 bg-white/95 px-6 py-4 shadow-sm lg:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-slate-700">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-1.5 hover:text-[#004B50] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Hanging Accepting New Patients Banner */}
      <div className="pointer-events-none absolute right-6 top-full z-20 flex flex-col items-center sm:right-10 lg:right-14">
        <div className="-mt-1.5 h-2.5 w-2.5 rounded-full bg-[#004B50]" />
        <div className="animate-pendulum flex flex-col items-center">
          <svg
            viewBox="0 0 80 28"
            className="h-6 w-20 text-[#004B50]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M40 0 L8 28 M40 0 L72 28"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          <div className="bg-[#004B50] px-5 py-3 text-center text-xs font-semibold leading-tight text-[#FAF8F5] shadow-md sm:text-sm">
            Accepting
            <br />
            New Patients
          </div>
        </div>
      </div>
    </header>
  )
}
