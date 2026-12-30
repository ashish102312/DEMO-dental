import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function HeroSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-84px)] items-center overflow-hidden bg-slate-900"
    >
      {/* Parallax Background Video */}
      <motion.video
        style={{ y: videoY }}
        autoPlay
        loop
        muted
        playsInline
        src="/smile.mp4"
        className="absolute inset-0 h-[118%] w-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-slate-900/45" />

      <div className="relative z-10 grid w-full items-center gap-10 py-8 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:py-10">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="px-6 sm:px-10 lg:col-span-6 lg:pl-14 lg:pr-8"
        >
          <h1 className="text-4xl font-bold tracking-normal text-[#FAF8F5] drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl xl:text-[66px] lg:leading-[1.14]">
            Modern Dental &amp;{' '}
            <span className="font-extrabold text-[#004B50] drop-shadow-[0_0_12px_rgba(255,255,255,0.85)]">
              Airway Care
            </span>{' '}
            Focused on Comfort and{' '}
            <span className="font-extrabold text-[#004B50] drop-shadow-[0_0_12px_rgba(255,255,255,0.85)]">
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
              className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200/90 text-[#004B50] shadow-sm hover:bg-[#004B50] hover:text-[#FAF8F5] transition-colors"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href="#book"
              aria-label="Instagram"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200/90 text-[#004B50] shadow-sm hover:bg-[#004B50] hover:text-[#FAF8F5] transition-colors"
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
              className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200/90 text-[#004B50] font-semibold text-base shadow-sm hover:bg-[#004B50] hover:text-[#FAF8F5] transition-colors"
            >
              G
            </a>
          </div>
        </motion.div>

        {/* Right Column: Arched D-shaped Photo flush to right edge */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="px-6 sm:px-10 lg:col-span-6 lg:px-0"
        >
          <div className="relative ml-auto h-[300px] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-sm sm:h-[400px] lg:h-[560px] xl:h-[620px] lg:rounded-none lg:rounded-l-full">
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80"
              alt="Friendly dental team welcoming a patient in a bright modern clinic"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
