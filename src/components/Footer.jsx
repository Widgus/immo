export default function Footer({ onImpressum, onDatenschutz }) {
  return (
    <footer className="bg-[#090912] border-t border-white/[0.06] py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center">
              <span className="text-white font-black text-xs">M</span>
            </div>
            <span className="font-bold text-white text-xs tracking-tight">
              Makler<span className="text-blue-400">Auto</span>
            </span>
          </div>

          {/* DSGVO Badge */}
          <div className="flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.07] px-3 py-1.5 rounded-full">
            <svg className="w-3 h-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-xs text-slate-500 font-medium">DSGVO-konform</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <button
              onClick={onImpressum}
              className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
            >
              Impressum
            </button>
            <button
              onClick={onDatenschutz}
              className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
            >
              Datenschutz
            </button>
          </div>

          {/* Copyright */}
          <p className="text-xs text-slate-700">
            © {new Date().getFullYear()} MaklerAuto. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  )
}
