export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white font-bold text-lg">
            B
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            BrightSmile <span className="text-teal-600">Dental</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#services" className="hover:text-teal-600 transition-colors">
            Services
          </a>
          <a href="#doctors" className="hover:text-teal-600 transition-colors">
            Our Team
          </a>
          <a href="#testimonials" className="hover:text-teal-600 transition-colors">
            Reviews
          </a>
          <a href="#book" className="hover:text-teal-600 transition-colors">
            Contact
          </a>
        </nav>

        <a
          href="#book"
          className="rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors"
        >
          Book Appointment
        </a>
      </div>
    </header>
  )
}
