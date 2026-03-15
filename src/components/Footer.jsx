function LogoMark({ className = 'w-7 h-7' }) {
  return (
    <svg className={className} viewBox="0 0 34 34" fill="none">
      <path d="M20 3 C28.5 3 33 9 33 18 C33 27 24 33 15 33 C6 33 2 26 2 16 C2 6 12 3 20 3 Z" fill="rgba(250,249,245,0.15)" />
      <circle cx="13" cy="13.5" r="4" fill="#D97757" />
    </svg>
  )
}

export default function Footer({ onImpressum, onDatenschutz }) {
  return (
    <footer className="bg-ink border-t border-parchment/[0.07] py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="font-brand font-bold text-parchment text-[15px] tracking-tight">
              Makler<span className="text-signal-orange">Auto</span>
            </span>
          </div>

          {/* DSGVO Badge */}
          <div className="flex items-center gap-1.5 bg-parchment/[0.05] border border-parchment/[0.1] px-3 py-1.5 rounded-full">
            <svg className="w-3 h-3 text-signal-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-xs text-parchment/40 font-medium">DSGVO-konform</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <button
              onClick={onImpressum}
              className="text-xs text-parchment/30 hover:text-parchment/70 transition-colors"
            >
              Impressum
            </button>
            <button
              onClick={onDatenschutz}
              className="text-xs text-parchment/30 hover:text-parchment/70 transition-colors"
            >
              Datenschutz
            </button>
          </div>

          {/* Copyright */}
          <p className="text-xs text-parchment/20">
            © {new Date().getFullYear()} MaklerAuto. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  )
}
