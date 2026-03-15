import { useState, useEffect } from 'react'

const CALENDLY_URL = 'https://www.cal.eu/juliusmichel/30min?user=juliusmichel'

function LogoMark({ className = 'w-8 h-8', blobFill = '#141413', dotFill = '#D97757' }) {
  return (
    <svg className={className} viewBox="0 0 34 34" fill="none">
      <path d="M20 3 C28.5 3 33 9 33 18 C33 27 24 33 15 33 C6 33 2 26 2 16 C2 6 12 3 20 3 Z" fill={blobFill} />
      <circle cx="13" cy="13.5" r="4" fill={dotFill} />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-parchment/92 backdrop-blur-md border-b border-parchment-3'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 no-underline">
            <LogoMark />
            <span className="font-brand font-bold text-ink text-[17px] tracking-tight">
              Makler<span className="text-signal-orange">Auto</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { id: 'problem', label: 'Problem' },
              { id: 'solution', label: 'Lösung' },
              { id: 'process', label: 'So funktionierts' },
            ].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-sm text-ink-3 hover:text-ink transition-colors font-medium"
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-ink hover:bg-ink-2 text-parchment text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Erstgespräch buchen
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
              aria-label="Menü"
            >
              <span className={`block w-5 h-0.5 bg-ink transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-ink transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-ink transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-12 right-3 w-56 bg-ink rounded-2xl p-6 z-40 shadow-2xl">
          <div className="flex flex-col gap-1">
            {[
              { id: 'problem', label: 'Problem' },
              { id: 'solution', label: 'Lösung' },
              { id: 'process', label: 'So funktionierts' },
            ].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-left text-sm text-parchment/50 hover:text-parchment font-medium py-2.5 border-b border-parchment/[0.07] last:border-b-0 transition-colors"
              >
                {label}
              </button>
            ))}
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 bg-signal-orange hover:bg-signal-orange-hover text-parchment text-sm font-semibold px-4 py-2.5 rounded-lg text-center transition-colors btn-glow"
            >
              Erstgespräch buchen
            </a>
          </div>
        </div>
      )}
    </>
  )
}
