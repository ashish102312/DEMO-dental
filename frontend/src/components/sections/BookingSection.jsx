import { useState } from 'react'

export default function BookingSection() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
    smsConsent: false,
    termsAccepted: false,
  })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="book"
      className="relative w-full border-t border-slate-200/70 bg-white/80 pt-16 pb-0"
    >
      <div className="grid w-full gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:items-end lg:px-14">
        {/* Left Form Column */}
        <div className="pb-16 lg:col-span-6">
          <h2 className="text-4xl font-semibold tracking-tight text-[#004B50] sm:text-5xl">
            Schedule Your Visit Today
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Experience dentistry designed around your health, comfort, and
            confidence. Call{' '}
            <a
              href="tel:5550192834"
              className="font-medium text-[#004B50] underline underline-offset-2"
            >
              (555) 019-2834
            </a>{' '}
            or schedule online through our appointment form to get started.
          </p>

          {submitted ? (
            <div className="mt-8 border border-[#004B50]/20 bg-[#FAF8F5] p-8">
              <div className="flex h-12 w-12 items-center justify-center bg-[#004B50] text-[#FAF8F5] text-xl font-bold">
                ✓
              </div>
              <h3 className="mt-4 text-xl font-semibold text-[#004B50]">
                Request Received!
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Thank you, {form.firstName || 'Patient'}. We will reach out to{' '}
                {form.phone || form.email || 'you'} shortly to confirm your
                visit.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-none bg-[#004B50] px-6 py-3 text-sm font-medium text-[#FAF8F5] hover:bg-[#00383c] transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.firstName}
                    onChange={(e) =>
                      setForm({ ...form, firstName: e.target.value })
                    }
                    placeholder="John"
                    className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#004B50] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.lastName}
                    onChange={(e) =>
                      setForm({ ...form, lastName: e.target.value })
                    }
                    placeholder="Ken"
                    className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#004B50] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="(555) 019-2834"
                    className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#004B50] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="contact@email.com"
                    className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#004B50] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Type your message..."
                  className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#004B50] focus:outline-none"
                />
              </div>

              <div className="space-y-3 text-xs text-slate-600">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.smsConsent}
                    onChange={(e) =>
                      setForm({ ...form, smsConsent: e.target.checked })
                    }
                    className="mt-0.5 h-4 w-4 accent-[#004B50]"
                  />
                  <span>
                    By checking this box, you agree to receive SMS care related
                    updates from{' '}
                    <span className="font-semibold text-slate-800">
                      BrightSmile Orthodontics
                    </span>{' '}
                    at the phone number provided. Reply STOP to opt out or HELP
                    for help.
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={form.termsAccepted}
                    onChange={(e) =>
                      setForm({ ...form, termsAccepted: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#004B50]"
                  />
                  <span>
                    I have read and agree to the{' '}
                    <a
                      href="#book"
                      className="underline text-[#004B50] font-medium"
                    >
                      Privacy Policy
                    </a>{' '}
                    and{' '}
                    <a
                      href="#book"
                      className="underline text-[#004B50] font-medium"
                    >
                      Terms Of Use
                    </a>
                    . *
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="rounded-none bg-[#004B50] px-8 py-3.5 text-sm font-medium text-[#FAF8F5] shadow-sm hover:bg-[#00383c] transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Right Image Column */}
        <div className="relative flex flex-col items-center lg:col-span-6 lg:items-end">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
            alt="Smiling patient booking an appointment on her phone"
            className="h-[360px] w-full max-w-md object-cover object-top sm:h-[440px] lg:h-[500px]"
          />
        </div>
      </div>
    </section>
  )
}
