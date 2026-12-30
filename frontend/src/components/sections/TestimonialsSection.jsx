import { motion } from 'framer-motion'

const TESTIMONIALS = [
  {
    quote:
      'The most gentle cleaning I have ever had. Everything was explained clearly and there were zero surprise fees.',
    author: 'Rachel M.',
    visit: 'Routine Checkup',
  },
  {
    quote:
      'I finished my clear aligner treatment in 7 months and could not be happier with the results.',
    author: 'Daniel K.',
    visit: 'Clear Aligners',
  },
  {
    quote:
      'My kids actually look forward to going to the dentist now. The whole team is warm and patient.',
    author: 'Priya S.',
    visit: 'Pediatric Care',
  },
]

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-full px-6 py-20 sm:px-10 lg:px-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-[#004B50]">
          Patient Stories
        </p>
        <h2 className="mt-2 text-3xl font-light tracking-tight text-slate-900">
          Trusted by families across the community
        </h2>
      </motion.div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((item, idx) => (
          <motion.blockquote
            key={item.author}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
            className="group flex flex-col justify-between rounded-none border border-slate-200 border-t-4 border-t-transparent bg-white p-7 shadow-sm hover:-translate-y-1.5 hover:border-[#004B50]/40 hover:border-t-[#004B50] hover:shadow-lg transition-all duration-300"
          >
            <p className="text-sm leading-relaxed text-slate-700">
              “{item.quote}”
            </p>
            <footer className="mt-6 border-t border-slate-100 pt-4">
              <div className="text-sm font-medium text-slate-900">
                {item.author}
              </div>
              <div className="text-xs text-slate-500">{item.visit}</div>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  )
}
