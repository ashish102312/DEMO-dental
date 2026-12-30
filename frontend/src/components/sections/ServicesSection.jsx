import { motion } from 'framer-motion'

const SERVICES = [
  {
    title: 'Airway-Focused Orthodontics',
    description:
      'Gentle expansion and alignment designed to support healthy breathing, sleep, and facial balance.',
    tag: 'Airway',
  },
  {
    title: 'Clear Aligners & Braces',
    description:
      'Discreet orthodontic solutions tailored for teens and adults to align your bite comfortably.',
    tag: 'Orthodontics',
  },
  {
    title: 'General & Preventive Care',
    description:
      'Comprehensive exams, digital X-rays, gentle cleanings, and personalized oral health plans.',
    tag: 'Routine',
  },
  {
    title: 'Teeth Whitening',
    description:
      'In-office and take-home whitening treatments for a noticeably brighter, natural-looking smile.',
    tag: 'Cosmetic',
  },
  {
    title: 'Pediatric Dentistry',
    description:
      'Calm, kid-friendly visits designed to build lifelong healthy habits without dental anxiety.',
    tag: 'Family',
  },
  {
    title: 'Same-Day Emergency Care',
    description:
      'Prompt relief for toothaches, chipped teeth, and urgent dental issues when you need it most.',
    tag: 'Urgent',
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="w-full px-6 py-20 sm:px-10 lg:px-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-[#004B50]">
          Our Services
        </p>
        <h2 className="mt-2 text-3xl font-light tracking-tight text-slate-900">
          Complete dental &amp; airway care under one roof
        </h2>
        <p className="mt-3 text-slate-600">
          Thoughtful, evidence-based treatments tailored to your comfort and
          long-term health.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, idx) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: 'easeOut' }}
            className="group relative rounded-none border border-slate-200 border-t-4 border-t-transparent bg-white p-7 shadow-sm hover:-translate-y-1.5 hover:border-[#004B50]/40 hover:border-t-[#004B50] hover:shadow-lg transition-all duration-300"
          >
            <span className="inline-block rounded-none bg-[#004B50]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#004B50] group-hover:bg-[#004B50] group-hover:text-[#FAF8F5] transition-colors">
              {service.tag}
            </span>
            <h3 className="mt-4 text-lg font-medium text-slate-900 group-hover:text-[#004B50] transition-colors">
              {service.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
