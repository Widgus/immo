import { motion } from 'framer-motion'

// Donut-Tortendiagramm mit CSS conic-gradient
function PieComparison({ label, backoffice, kundenkontakt, accent }) {
  const isAfter = accent === 'after'
  const bgColor = '#0c0c18'
  const gradient = isAfter
    ? `conic-gradient(rgba(239,68,68,0.55) 0% ${backoffice}%, rgba(34,197,94,0.75) ${backoffice}% 100%)`
    : `conic-gradient(rgba(239,68,68,0.75) 0% ${backoffice}%, rgba(34,197,94,0.45) ${backoffice}% 100%)`

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative w-36 h-36">
        {/* Outer ring */}
        <div
          className="w-full h-full rounded-full"
          style={{ background: gradient }}
        />
        {/* Inner donut hole */}
        <div
          className="absolute inset-0 m-auto w-20 h-20 rounded-full flex flex-col items-center justify-center gap-0.5"
          style={{ background: bgColor }}
        >
          <span className={`text-xs font-black ${isAfter ? 'text-green-400' : 'text-red-400'}`}>
            {kundenkontakt}%
          </span>
          <span className="text-[9px] text-slate-600 text-center leading-tight">
            Kunden
          </span>
        </div>
      </div>

      <div className="text-center">
        <p className={`text-sm font-bold mb-2 ${isAfter ? 'text-green-400' : 'text-slate-400'}`}>{label}</p>
        <div className="flex items-center justify-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500/60" />
            Admin {backoffice}%
          </span>
          <span className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isAfter ? 'bg-green-500' : 'bg-green-500/40'}`} />
            Kunden {kundenkontakt}%
          </span>
        </div>
      </div>
    </div>
  )
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
})

const pains = [
  {
    icon: (
      <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Backoffice-Aufwand bremst das Wachstum',
    desc: 'Administrative Aufgaben wachsen mit dem Geschäft. Das Team verbringt Zeit am Rechner, die besser in Kundengesprächen aufgehoben wäre.',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'CRM-Pflege wird zur Nebensache',
    desc: 'Kontakte veralten, Wiedervorlagen werden vergessen, Leads gehen verloren. Nicht aus Gleichgültigkeit, sondern weil die Zeit fehlt.',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Leads fallen durchs Raster',
    desc: 'Follow-ups kommen zu spät, Akquise-Chancen werden verpasst. Im Tagesgeschäft geht manches einfach unter.',
  },
]

export default function Problem() {
  return (
    <section id="problem" className="py-24 sm:py-32 bg-[#0c0c18]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section label */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-6">
          <span className="text-xs font-semibold text-red-400 uppercase tracking-widest">Das Problem</span>
          <div className="flex-1 h-px bg-white/[0.06]" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          {...fadeUp(0.05)}
          className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-6 max-w-3xl"
        >
          Makler gehören zum Kunden,<br className="hidden sm:block" />
          <span className="text-slate-400"> nicht an den Schreibtisch.</span>
        </motion.h2>

        <motion.p {...fadeUp(0.1)} className="text-slate-400 text-lg mb-16 max-w-2xl leading-relaxed">
          Das ist kein Zeitmanagement-Problem. Das ist ein Strukturproblem.
        </motion.p>

        {/* Pain points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {pains.map(({ icon, title, desc }, i) => (
            <motion.div
              key={title}
              {...fadeUp(0.1 + i * 0.08)}
              className="card-glass rounded-2xl p-6 hover:border-white/[0.12] transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center mb-4">
                {icon}
              </div>
              <h3 className="text-white font-bold text-base mb-2 leading-snug">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Tortendiagramme Vor / Nach */}
        <motion.div {...fadeUp(0.45)} className="mt-4">
          <p className="text-slate-500 text-sm text-center mb-10 font-medium uppercase tracking-widest">
            Zeitverteilung eines Maklers
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-12">
            <PieComparison
              label="Vor MaklerAuto"
              backoffice={60}
              kundenkontakt={40}
              accent="before"
            />
            <div className="hidden sm:flex flex-col items-center gap-2">
              <svg className="w-8 h-8 text-blue-500/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
            <PieComparison
              label="Nach MaklerAuto"
              backoffice={15}
              kundenkontakt={85}
              accent="after"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
