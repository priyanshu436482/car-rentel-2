import { Car } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-400">
      <div className="mx-auto max-w-6xl px-6 py-10 sm:flex sm:items-center sm:justify-between">
        <a href="#home" className="flex items-center gap-2 text-base font-bold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
            <Car className="h-4 w-4" />
          </span>
          DriveEasy
        </a>
        <p className="mt-4 text-sm sm:mt-0">
          &copy; {new Date().getFullYear()} DriveEasy. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
