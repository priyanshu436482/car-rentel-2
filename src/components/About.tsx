import { Clock, MapPinned, ShieldCheck, Sparkles } from 'lucide-react'

const VALUES = [
  {
    icon: Sparkles,
    title: 'Modern Fleet',
    body: 'Every vehicle is late-model, regularly serviced, and cleaned before each rental.',
  },
  {
    icon: ShieldCheck,
    title: 'Full Coverage',
    body: 'Comprehensive insurance and 24/7 roadside assistance included on every booking.',
  },
  {
    icon: Clock,
    title: 'Fast Pickup',
    body: 'Reserve online and pick up your car in under 10 minutes — no lines, no hassle.',
  },
  {
    icon: MapPinned,
    title: 'Nationwide',
    body: 'Over 50 pickup and drop-off locations across the country, and growing.',
  },
]

export function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-brand">
              About DriveEasy
            </span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Car rental, simplified
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              DriveEasy was founded on a simple idea: renting a car should be as
              easy as booking a ride. We built a platform that puts you in the
              driver's seat — literally — with transparent pricing, no hidden
              fees, and a fleet that's always ready to go.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Whether it's a weekend getaway or a business trip, our team is here
              to make sure you get on the road quickly and safely.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {VALUES.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
