import { motion } from 'framer-motion'

// Donut chart — donut hole matches dark ink background
function PieComparison({ label, backoffice, kundenkontakt, accent }) {
  const isAfter = accent === 'after'
  const bgColor = '#141413'
  const gradient = isAfter
    ? `conic-gradient(rgba(217,119,87,0.5) 0% ${backoffice}%, rgba(107,184,154,0.85) ${backoffice}% 100%)`
    : `conic-gradient(rgba(217,119,87,0.85) 0% ${backoffice}%, rgba(107,184,154,0.35) ${backoffice}% 100%)`

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative w-36 h-36">
        <div className="w-full h-full rounded-full" style={{ background: gradient }} />
        <div
          className="absolute inset-0 m-auto w-20 h-20 rounded-full flex flex-col items-center justify-center gap-0.5"
          style={{ background: bgColor }}
        >
          <span className={`text-xs font-black ${isAfter ? 'text-signal-sage' : 'text-signal-orange'}`}>
            {kundenkontakt}%
          </span>
          <span className="text-[9px] text-parchment/30 text-center leading-tight">Kunden</span>
        </div>
      </div>
      <div className="text-center">
        <p className={`text-sm font-bold mb-2 ${isAfter ? 'text-signal-sage' : 'text-parchment/50'}`}>{label}</p>
        <div className="flex items-center justify-center gap-4 text-xs text-parchment/30">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-signal-orange/60" />
            Admin {backoffice}%
          </span>
          <span className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isAfter ? 'bg-signal-sage' : 'bg-signal-sage/30'}`} />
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
      <svg className="w-5 h-5 text-signal-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Backoffice-Aufwand bremst das Wachstum',
    desc: 'Administrative Aufgaben wachsen mit dem Geschäft. Das Team verbringt Zeit am Rechner, die besser in Kundengesprächen aufgehoben wäre.',
    accent: 'orange',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-signal-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'CRM-Pflege wird zur Nebensache',
    desc: 'Kontakte veralten, Wiedervorlagen werden vergessen, Leads gehen verloren. Nicht aus Gleichgültigkeit, sondern weil die Zeit fehlt.',
    accent: 'teal',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-signal-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Leads fallen durchs Raster',
    desc: 'Follow-ups kommen zu spät, Akquise-Chancen werden verpasst. Im Tagesgeschäft geht manches einfach unter.',
    accent: 'sage',
  },
]

export default function Problem() {
  return (
    <section id="problem" className="py-24 sm:py-32 bg-ink">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section label */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-6">
          <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-signal-orange">Das Problem</span>
          <div className="flex-1 h-px bg-parchment/[0.07]" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          {...fadeUp(0.05)}
          className="font-brand font-extrabold text-[clamp(36px,5.5vw,72px)] leading-[0.97] tracking-[-0.022em] text-parchment mb-6 max-w-3xl"
        >
          Makler gehören zum Kunden,
          <br />
          <span className="text-parchment/40">nicht an den Schreibtisch.</span>
        </motion.h2>

        <motion.p {...fadeUp(0.1)} className="text-parchment/50 text-lg mb-16 max-w-xl leading-relaxed">
          Das ist kein Zeitmanagement-Problem. Das ist ein Strukturproblem.
        </motion.p>

        {/* Pain points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          {pains.map(({ icon, title, desc }, i) => (
            <motion.div
              key={title}
              {...fadeUp(0.1 + i * 0.08)}
              className="card-glass rounded-2xl p-6"
            >
              <div className="w-10 h-10 rounded-xl bg-parchment/[0.05] flex items-center justify-center mb-4">
                {icon}
              </div>
              <h3 className="text-parchment font-bold text-base mb-2 leading-snug">{title}</h3>
              <p className="text-parchment/40 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Pie charts */}
        <motion.div {...fadeUp(0.4)}>
          <p className="text-parchment/30 text-[10px] text-center mb-10 font-bold uppercase tracking-[0.1em]">
            Zeitverteilung eines Maklers
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-14">
            <PieComparison label="Vor MaklerAuto" backoffice={60} kundenkontakt={40} accent="before" />
            <div className="hidden sm:flex items-center">
              <svg className="w-8 h-8 text-parchment/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
            <PieComparison label="Nach MaklerAuto" backoffice={15} kundenkontakt={85} accent="after" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
