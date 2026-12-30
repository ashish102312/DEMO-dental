import { motion } from 'framer-motion'

const DOCTORS = [
  {
    name: 'Dr. Maya Patel, DDS',
    role: 'Lead Cosmetic & Restorative Dentist',
    experience: '12+ years experience • NYU College of Dentistry',
  },
  {
    name: 'Dr. Ethan Brooks, DMD',
    role: 'Orthodontist & Airway Specialist',
    experience: '9+ years experience • University of Pennsylvania',
  },
  {
    name: 'Dr. Sofia Alvarez, DDS',
    role: 'Pediatric & Preventive Dentist',
    experience: '10+ years experience • UCSF School of Dentistry',
  },
]

export default function DoctorsSection() {
  return (
    <section
      id="doctors"
      className="border-y border-slate-200/80 bg-white/60 py-20"
    >
      <div className="w-full px-6 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#004B50]">
            Meet Our Team
          </p>
          <h2 className="mt-2 text-3xl font-light tracking-tight text-slate-900">
            Experienced, compassionate specialists
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {DOCTORS.map((doc, idx) => (
            <motion.div
              key={doc.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
              className="group rounded-none border border-slate-200 border-t-4 border-t-transparent bg-white p-7 shadow-sm hover:-translate-y-1.5 hover:border-[#004B50]/40 hover:border-t-[#004B50] hover:shadow-lg transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#004B50]/10 text-[#004B50] font-semibold text-lg">
                {doc.name.split(' ')[1][0]}
              </div>
              <h3 className="mt-4 text-lg font-medium text-slate-900">
                {doc.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#004B50]">
                {doc.role}
              </p>
              <p className="mt-3 text-xs text-slate-500">{doc.experience}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
