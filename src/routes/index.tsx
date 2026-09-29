import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '#/components/Navbar'
import { Hero } from '#/components/Hero'
import { Cars } from '#/components/Cars'
import { About } from '#/components/About'
import { Booking } from '#/components/Booking'
import { Contact } from '#/components/Contact'
import { Footer } from '#/components/Footer'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <Cars />
      <About />
      <Booking />
      <Contact />
      <Footer />
    </main>
  )
}
