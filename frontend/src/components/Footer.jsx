export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="flex w-full flex-col items-center justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row sm:px-10 lg:px-14">
        <p>© {new Date().getFullYear()} BrightSmile Dental Clinic. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#services" className="hover:text-slate-900">
            Services
          </a>
          <a href="#doctors" className="hover:text-slate-900">
            Doctors
          </a>
          <a href="#book" className="hover:text-slate-900">
            Book Now
          </a>
        </div>
      </div>
    </footer>
  )
}
