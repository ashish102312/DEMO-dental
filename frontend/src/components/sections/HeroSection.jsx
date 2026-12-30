export default function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-84px)] items-center overflow-hidden bg-transparent">
      <div className="grid w-full items-center gap-10 py-8 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:py-10">
        {/* Left Column */}
        <div className="px-6 sm:px-10 lg:col-span-6 lg:pl-14 lg:pr-8">
          <h1 className="text-4xl font-semibold tracking-normal text-[#FAF8F5] drop-shadow-[0_4px_12px_rgba(0,75,80,0.65)] sm:text-5xl lg:text-6xl xl:text-[66px] lg:leading-[1.14]">
            Modern Dental &amp;{' '}
            <span className="font-bold text-[#004B50] drop-shadow-none">
              Airway Care
            </span>{' '}
            Focused on Comfort and{' '}
            <span className="font-bold text-[#004B50] drop-shadow-none">
              Lasting Results
            </span>
          </h1>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="tel:5550192834"
              className="inline-flex items-center rounded-none border border-[#004B50] bg-[#FAF8F5] px-8 py-4 text-base font-medium text-[#004B50] hover:bg-[#004B50] hover:text-[#FAF8F5] transition-colors"
            >
              Call us: (555) 019-2834
            </a>
            <a
              href="#book"
              className="inline-flex items-center rounded-none border border-[#004B50] bg-[#004B50] px-8 py-4 text-base font-medium text-[#FAF8F5] shadow-sm hover:bg-[#FAF8F5] hover:text-[#004B50] transition-colors"
            >
              Book Your Appointment
            </a>
          </div>

          {/* Social Icons */}
          <div className="mt-12 flex items-center gap-5">
            <a
              href="#book"
              aria-label="Facebook"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#004B50]/10 text-[#004B50] hover:bg-[#004B50] hover:text-[#FAF8F5] transition-colors"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href="#book"
              aria-label="Instagram"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#004B50]/10 text-[#004B50] hover:bg-[#004B50] hover:text-[#FAF8F5] transition-colors"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a
              href="#book"
              aria-label="Google"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#004B50]/10 text-[#004B50] font-semibold text-base hover:bg-[#004B50] hover:text-[#FAF8F5] transition-colors"
            >
              G
            </a>
          </div>
        </div>

        {/* Right Column: Arched D-shaped Photo flush to right edge */}
        <div className="px-6 sm:px-10 lg:col-span-6 lg:px-0">
          <div className="relative ml-auto h-[300px] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-sm sm:h-[400px] lg:h-[560px] xl:h-[620px] lg:rounded-none lg:rounded-l-full">
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80"
              alt="Friendly dental team welcoming a patient in a bright modern clinic"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
