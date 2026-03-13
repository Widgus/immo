import { useState, useEffect } from 'react'

const CALENDLY_URL = 'https://www.cal.eu/juliusmichel/30min?user=juliusmichel'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090912]/90 backdrop-blur-md border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <span className="text-white font-black text-sm">M</span>
          </div>
          <span className="font-bold text-white text-sm tracking-tight">
            Makler<span className="text-blue-400">Auto</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo('problem')} className="text-sm text-slate-400 hover:text-white transition-colors">
            Problem
          </button>
          <button onClick={() => scrollTo('solution')} className="text-sm text-slate-400 hover:text-white transition-colors">
            Lösung
          </button>
          <button onClick={() => scrollTo('process')} className="text-sm text-slate-400 hover:text-white transition-colors">
            So funktionierts
          </button>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg btn-glow transition-colors"
          >
            Erstgespräch buchen
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            aria-label="Menü"
          >
            <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0f0f1c] border-b border-white/[0.07] px-5 py-4 flex flex-col gap-4">
          {['problem', 'solution', 'process'].map((id) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-left text-sm text-slate-300 hover:text-white capitalize"
            >
              {id === 'problem' ? 'Problem' : id === 'solution' ? 'Lösung' : 'So funktionierts'}
            </button>
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 bg-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg text-center"
          >
            Erstgespräch buchen
          </a>
        </div>
      )}
    </header>
  )
}
