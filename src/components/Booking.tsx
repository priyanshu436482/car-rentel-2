import { useState, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2 } from 'lucide-react'

const CAR_OPTIONS = ['Nova Compact', 'Summit SUV', 'Horizon Convertible']
const STORAGE_KEY = 'driveeasy-bookings'
// TODO: replace with DriveEasy's real WhatsApp business number, in international
// format with no "+", spaces or leading zero (e.g. country code + number).
const WHATSAPP_NUMBER = '15551234567'

interface BookingRecord {
  name: string
  email: string
  car: string
  pickupDate: string
  returnDate: string
  location: string
  submittedAt: string
}

export function Booking() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    const record: BookingRecord = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      car: String(data.get('car') ?? ''),
      pickupDate: String(data.get('pickupDate') ?? ''),
      returnDate: String(data.get('returnDate') ?? ''),
      location: String(data.get('location') ?? '').trim(),
      submittedAt: new Date().toISOString(),
    }

    if (!record.name || !record.email || !record.pickupDate || !record.returnDate || !record.location) {
      setError('Please fill in all required fields.')
      return
    }
    if (record.returnDate < record.pickupDate) {
      setError('Return date must be after the pickup date.')
      return
    }

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as BookingRecord[]
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, record]))
    } catch {
      // Ignore storage errors; the confirmation still shows.
    }

    setError(null)
    setSubmitted(true)
    form.reset()

    const message = [
      'Hi DriveEasy! I would like to confirm my car booking:',
      `Name: ${record.name}`,
      `Email: ${record.email}`,
      `Car: ${record.car}`,
      `Pickup Location: ${record.location}`,
      `Pickup Date: ${record.pickupDate}`,
      `Return Date: ${record.returnDate}`,
    ].join('\n')

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="booking" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-brand">
            Reserve Now
          </span>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Book your car
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Fill out the form below and we'll confirm your reservation by email.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {submitted ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <CheckCircle2 className="h-12 w-12 text-brand" />
              <h3 className="text-xl font-semibold text-slate-900">
                Booking request received!
              </h3>
              <p className="max-w-sm text-sm text-slate-600">
                Thanks for choosing DriveEasy. We'll reach out shortly to confirm
                the details of your reservation.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Book another car
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </Field>
              <Field label="Email" htmlFor="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="jane@example.com"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </Field>
              <Field label="Car" htmlFor="car">
                <select
                  id="car"
                  name="car"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                >
                  {CAR_OPTIONS.map((car) => (
                    <option key={car} value={car}>
                      {car}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Pickup Location" htmlFor="location">
                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  placeholder="Downtown Branch"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </Field>
              <Field label="Pickup Date" htmlFor="pickupDate">
                <input
                  id="pickupDate"
                  name="pickupDate"
                  type="date"
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </Field>
              <Field label="Return Date" htmlFor="returnDate">
                <input
                  id="returnDate"
                  name="returnDate"
                  type="date"
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </Field>

              {error && (
                <p className="sm:col-span-2 text-sm font-medium text-red-600">{error}</p>
              )}

              <button
                type="submit"
                className="sm:col-span-2 mt-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Confirm Booking
              </button>
              <p className="sm:col-span-2 text-xs text-slate-400">
                Your booking is saved in this browser only, until DriveEasy
                enables Berrybell Cloud under Cloud → Database.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
    </div>
  )
}
