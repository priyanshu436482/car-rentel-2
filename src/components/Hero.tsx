import type { ReactNode } from 'react'
import { CalendarCheck, MapPin, ShieldCheck } from 'lucide-react'

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-900 text-white">
      <div className="absolute inset-0">
        <img
          src="/generated/hero-car-2688e2.png"
          alt="Bright orange sports sedan in a modern showroom"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-2 md:items-center md:py-32">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand-light">
            #1 Trusted Car Rental
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Drive easy. <span className="text-brand">Book smarter.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
            Rent the perfect car for your next trip in minutes. Wide selection,
            transparent pricing, and fast pickup — wherever you're headed.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#booking"
              className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-colors hover:bg-brand-dark"
            >
              Book a Car
            </a>
            <a
              href="#cars"
              className="rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              View Fleet
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 text-left">
            <Feature icon={<MapPin className="h-5 w-5" />} label="50+ Locations" />
            <Feature icon={<CalendarCheck className="h-5 w-5" />} label="Instant Booking" />
            <Feature icon={<ShieldCheck className="h-5 w-5" />} label="Full Insurance" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Feature({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-brand-light">
        {icon}
      </span>
      <span className="text-xs font-medium text-slate-300">{label}</span>
    </div>
  )
}
