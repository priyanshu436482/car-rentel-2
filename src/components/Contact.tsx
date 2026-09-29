import { useState, type FormEvent, type ReactNode } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-brand">
            Get In Touch
          </span>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Contact us
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Questions about a booking or our fleet? We're happy to help.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2 space-y-6">
            <ContactRow icon={<Phone className="h-5 w-5" />} label="Phone" value="+1 (555) 123-4567" />
            <ContactRow icon={<Mail className="h-5 w-5" />} label="Email" value="hello@driveeasy.com" />
            <ContactRow icon={<MapPin className="h-5 w-5" />} label="Headquarters" value="200 Main Street, Austin, TX" />
          </div>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-3 grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            {sent && (
              <p className="rounded-lg bg-brand/10 px-4 py-3 text-sm font-medium text-brand-dark">
                Thanks! Your message has been sent.
              </p>
            )}
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-slate-700">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-slate-700">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                placeholder="How can we help?"
                className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function ContactRow({
  icon,
  label,
  value,
}: {
  icon: ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
        <p className="mt-0.5 text-sm text-slate-800">{value}</p>
      </div>
    </div>
  )
}
