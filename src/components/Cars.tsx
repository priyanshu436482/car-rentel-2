import { Fuel, Gauge, Users } from 'lucide-react'

interface Car {
  name: string
  category: string
  price: number
  image: string
  seats: number
  transmission: string
  fuel: string
}

const CARS: Car[] = [
  {
    name: 'Nova Compact',
    category: 'Economy',
    price: 39,
    image: '/generated/car-compact-9b0037.png',
    seats: 4,
    transmission: 'Automatic',
    fuel: 'Petrol',
  },
  {
    name: 'Summit SUV',
    category: 'SUV',
    price: 69,
    image: '/generated/car-suv-a5f349.png',
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Diesel',
  },
  {
    name: 'Horizon Convertible',
    category: 'Sport',
    price: 89,
    image: '/generated/car-convertible-6e42a8.png',
    seats: 2,
    transmission: 'Automatic',
    fuel: 'Petrol',
  },
]

export function Cars() {
  return (
    <section id="cars" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-brand">
            Our Fleet
          </span>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Choose your ride
          </h2>
          <p className="mt-3 text-base text-slate-600">
            From compact city cars to premium SUVs, we have a vehicle for every
            journey.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {CARS.map((car) => (
            <CarCard key={car.name} car={car} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CarCard({ car }: { car: Car }) {
  return (
    <div className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={car.image}
          alt={car.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">
              {car.category}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-slate-900">{car.name}</h3>
          </div>
          <p className="text-right">
            <span className="text-xl font-bold text-slate-900">${car.price}</span>
            <span className="block text-xs text-slate-500">per day</span>
          </p>
        </div>

        <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4" /> {car.seats} seats
          </span>
          <span className="flex items-center gap-1">
            <Gauge className="h-4 w-4" /> {car.transmission}
          </span>
          <span className="flex items-center gap-1">
            <Fuel className="h-4 w-4" /> {car.fuel}
          </span>
        </div>

        <a
          href="#booking"
          className="mt-5 block rounded-lg bg-brand px-4 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Book This Car
        </a>
      </div>
    </div>
  )
}
