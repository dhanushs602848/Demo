import { useEffect, useState } from 'react'
import { Menu, X, CalendarCheck } from 'lucide-react'
import { restaurantConfig } from '../config/restaurantConfig'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { brand, navLinks } = restaurantConfig
  const monogram = brand.monogram || brand.shortName?.charAt(0) || 'K'

  useEffect(() => {
    if (!mobileOpen) return
    function onKeyDown(e) {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-espresso/10 bg-cream/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-md"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-espresso font-serif text-lg font-bold text-cream transition-transform duration-200 group-hover:scale-105">
            {monogram}
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-semibold tracking-tight text-espresso sm:text-xl">
              {brand.shortName}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-espresso/65">
              {brand.descriptor}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-espresso/80 transition-colors hover:text-terracotta focus:outline-none focus-visible:text-terracotta"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href="#reserve"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-cream shadow-sm transition-all duration-200 hover:bg-terracotta-dark hover:shadow-md sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book a Table</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-espresso/15 bg-cream text-espresso transition-colors hover:bg-cream-dark md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-espresso/10 bg-cream px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-espresso/85 transition-colors hover:bg-cream-dark hover:text-terracotta"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
