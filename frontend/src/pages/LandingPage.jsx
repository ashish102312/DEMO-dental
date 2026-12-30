import { useState } from 'react'

const SERVICES = [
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
    title: 'Clear Aligners & Braces',
    description:
      'Discreet orthodontic solutions tailored for teens and adults to align your bite comfortably.',
    tag: 'Orthodontics',
  },
  {
    title: 'Dental Implants',
    description:
      'Permanent, natural-feeling tooth replacements engineered for long-term strength and aesthetics.',
    tag: 'Restorative',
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

const DOCTORS = [
  {
    name: 'Dr. Maya Patel, DDS',
    role: 'Lead Cosmetic & Restorative Dentist',
    experience: '12+ years experience • NYU College of Dentistry',
  },
  {
    name: 'Dr. Ethan Brooks, DMD',
    role: 'Orthodontist & Clear Aligner Specialist',
    experience: '9+ years experience • University of Pennsylvania',
  },
  {
    name: 'Dr. Sofia Alvarez, DDS',
    role: 'Pediatric & Preventive Dentist',
    experience: '10+ years experience • UCSF School of Dentistry',
  },
]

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

export default function LandingPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'General & Preventive Care',
    date: '',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-700">
              Accepting New Patients • Same-Week Visits
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl leading-tight">
              Gentle, modern dentistry for a healthier, brighter smile.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              From routine checkups to cosmetic whitening and clear aligners, our
              experienced team delivers comfortable, transparent care using the
              latest digital technology.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#book"
                className="rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors"
              >
                Schedule Your Visit
              </a>
              <a
                href="#services"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
              <div>
                <div className="text-2xl font-bold text-slate-900">4.9★</div>
                <div className="mt-1 text-xs text-slate-500">500+ Patient Reviews</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">15+</div>
                <div className="mt-1 text-xs text-slate-500">Years Serving Families</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">100%</div>
                <div className="mt-1 text-xs text-slate-500">Digital & Pain-Free</div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                  Clinic Hours
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-900">
                  Open 6 Days a Week
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Open Today
              </span>
            </div>

            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Monday – Friday</dt>
                <dd className="font-medium text-slate-900">8:00 AM – 6:30 PM</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Saturday</dt>
                <dd className="font-medium text-slate-900">9:00 AM – 3:00 PM</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Sunday</dt>
                <dd className="font-medium text-slate-500">Emergency On-Call</dd>
              </div>
            </dl>

            <div className="mt-8 rounded-2xl bg-slate-50 p-5 border border-slate-100">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Insurance & Financing
              </p>
              <p className="mt-2 text-sm text-slate-600">
                We accept most major PPO dental plans and offer 0% APR monthly
                payment options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
            Our Services
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Complete dental care under one roof
          </h2>
          <p className="mt-3 text-slate-600">
            Thoughtful, evidence-based treatments tailored to your comfort and
            long-term oral health.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-teal-300 hover:shadow-md transition-all"
            >
              <span className="inline-block rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                {service.tag}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Doctors */}
      <section id="doctors" className="bg-slate-50 border-y border-slate-200/80 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
              Meet Our Team
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Experienced, compassionate specialists
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {DOCTORS.map((doc) => (
              <div
                key={doc.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-700 font-bold text-lg">
                  {doc.name.split(' ')[1][0]}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {doc.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-teal-700">{doc.role}</p>
                <p className="mt-3 text-xs text-slate-500">{doc.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
            Patient Stories
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Trusted by families across the community
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm leading-relaxed text-slate-700">
                “{item.quote}”
              </p>
              <footer className="mt-6 border-t border-slate-100 pt-4">
                <div className="text-sm font-semibold text-slate-900">
                  {item.author}
                </div>
                <div className="text-xs text-slate-500">{item.visit}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Booking Form */}
      <section id="book" className="bg-teal-900 text-white py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
              Book an Appointment
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              Ready for your next visit?
            </h2>
            <p className="mt-4 text-teal-100 leading-relaxed">
              Request an appointment online and our front desk will confirm your
              exact time within 2 business hours.
            </p>

            <div className="mt-8 space-y-3 text-sm text-teal-100">
              <p>📍 420 Maplewood Ave, Suite 200</p>
              <p>📞 (555) 234-5678</p>
              <p>✉️ care@brightsmiledental.example</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-8 text-slate-900 shadow-xl">
            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xl font-bold">
                  ✓
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">
                  Request Received!
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Thank you, {form.name || 'Patient'}. We will call you at{' '}
                  {form.phone || 'your number'} shortly to confirm your{' '}
                  {form.service} visit.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
                >
                  Book Another Visit
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Johnson"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="(555) 123-4567"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) =>
                        setForm({ ...form, date: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Service
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) =>
                      setForm({ ...form, service: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    placeholder="Any symptoms, questions, or preferred time of day..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors"
                >
                  Request Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
