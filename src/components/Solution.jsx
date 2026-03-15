import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
})

const services = [
  {
    icon: (
      <svg className="w-5 h-5 text-signal-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'E-Mail & Kommunikation',
    before: 'Jede Anfrage manuell beantworten, Copy-Paste von Textbausteinen',
    after: 'Intelligente Antwortvorschläge, automatische Kategorisierung, Nachfass-Erinnerungen',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-signal-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Exposé-Erstellung',
    before: 'Stundenlang Daten zusammentragen, formatieren, layouten',
    after: 'Daten rein, fertiges Exposé raus. In Minuten statt Stunden.',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-signal-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Akquise & Leads',
    before: 'Kaltakquise-Listen manuell pflegen, Adressen recherchieren',
    after: 'Automatisierte Lead-Qualifizierung, priorisierte Kontaktlisten',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-signal-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Terminkoordination',
    before: 'E-Mail-Pingpong für jeden Besichtigungstermin',
    after: 'Automatische Vorschläge, Kalenderabgleich, Bestätigungen',
  },
]

export default function Solution() {
  return (
    <section id="solution" className="py-24 sm:py-32 bg-parchment-2" style={{ borderTop: '1px solid rgba(20,20,19,0.07)' }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section label */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-6">
          <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-signal-teal">Die Lösung</span>
          <div className="flex-1 h-px bg-ink/[0.07]" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          {...fadeUp(0.05)}
          className="font-brand font-extrabold text-[clamp(36px,5.5vw,72px)] leading-[0.97] tracking-[-0.022em] text-ink mb-6 max-w-3xl"
        >
          Wir machen die Arbeit schneller.
          <br />
          <span className="text-ink/35">Nicht anders.</span>
        </motion.h2>

        <motion.p {...fadeUp(0.1)} className="text-ink/50 text-lg mb-14 max-w-xl leading-relaxed">
          Keine neuen Tools. Keine Schulungen. Einfach die Arbeit, die bereits läuft, nur 10x schneller.
        </motion.p>

        {/* Julius Quote */}
        <motion.div
          {...fadeUp(0.12)}
          className="flex flex-col sm:flex-row items-center gap-6 mb-14 p-6 rounded-2xl bg-white border border-parchment-3"
          style={{ boxShadow: '0 2px 10px rgba(20,20,19,0.05)' }}
        >
          <div className="shrink-0 w-16 h-16 rounded-full overflow-hidden bg-parchment-3 border border-parchment-3 flex items-center justify-center">
            <img
              src="/julius.png"
              alt="Julius, Solution Architect"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
            <span className="text-ink/40 text-sm font-black hidden w-full h-full items-center justify-center">J</span>
          </div>
          <div>
            <p className="text-ink text-lg font-semibold leading-snug mb-2">
              „Wir sagen nicht, wie Prozesse laufen sollen. Wir machen eure Prozesse 10x schneller."
            </p>
            <p className="text-ink/40 text-sm">Julius, Solution Architect</p>
          </div>
        </motion.div>

        {/* AI-Kontext Hinweis */}
        <motion.div
          {...fadeUp(0.16)}
          className="flex items-start gap-4 mb-14 p-5 rounded-xl bg-white border border-signal-teal/20"
        >
          <div className="shrink-0 w-8 h-8 rounded-lg bg-signal-teal-light flex items-center justify-center text-signal-teal mt-0.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <p className="text-signal-teal font-semibold text-sm mb-1">AI braucht Kontext</p>
            <p className="text-ink/50 text-sm leading-relaxed">
              Wir sorgen dafür, dass die AI Zugriff auf alle relevanten Daten hat: CRM, E-Mails, Dokumente. Nur so kann sie wirklich sinnvoll helfen.
            </p>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {services.map(({ icon, title, before, after }, i) => (
            <motion.div
              key={title}
              {...fadeUp(0.1 + i * 0.07)}
              className="group card-light rounded-2xl p-6 cursor-default"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-parchment-2 border border-parchment-3 flex items-center justify-center">
                  {icon}
                </div>
                <h3 className="text-ink font-bold text-base">{title}</h3>
              </div>

              {/* Before */}
              <div className="rounded-xl bg-signal-orange-light border border-signal-orange/20 px-4 py-3 mb-3">
                <div className="flex items-start gap-2">
                  <span className="text-signal-orange text-xs font-bold uppercase tracking-widest mt-0.5 shrink-0">
                    Vorher
                  </span>
                  <p className="text-ink/40 text-sm leading-relaxed line-through decoration-signal-orange/30">
                    {before}
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center my-2">
                <svg className="w-4 h-4 text-ink/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>

              {/* After */}
              <div className="rounded-xl bg-signal-sage-light border border-signal-sage/25 px-4 py-3">
                <div className="flex items-start gap-2">
                  <span className="text-signal-sage text-xs font-bold uppercase tracking-widest mt-0.5 shrink-0">
                    Nachher
                  </span>
                  <p className="text-ink text-sm leading-relaxed font-medium">
                    {after}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          {...fadeUp(0.5)}
          className="mt-10 p-5 rounded-xl bg-white border border-parchment-3 text-center"
        >
          <p className="text-ink/50 text-sm mb-1">
            Das sind nur Beispiele typischer Prozesse.
          </p>
          <p className="text-ink/40 text-sm">
            Wir schauen uns gemeinsam alle Abläufe in eurem Büro an und automatisieren das, was bei euch am meisten Zeit kostet.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
