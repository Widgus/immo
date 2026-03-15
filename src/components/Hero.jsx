import { motion } from 'framer-motion'

const CALENDLY_URL = 'https://www.cal.eu/juliusmichel/30min?user=juliusmichel'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
})

export default function Hero() {
  const scrollToSolution = () => document.getElementById('solution')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative min-h-screen flex flex-col justify-end signal-bg overflow-hidden">
      {/* Subtle sage overlay for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 35% 65%, rgba(107,184,154,0.18) 0%, transparent 50%)' }}
        aria-hidden
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pb-14 pt-28 w-full">
        {/* Label */}
        <motion.div {...fadeUp(0)} className="mb-5">
          <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-ink/50">
            Makler-Automatisierung
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          {...fadeUp(0.07)}
          className="font-brand font-extrabold text-[clamp(56px,10vw,120px)] leading-[0.96] tracking-[-0.025em] text-ink mb-7"
        >
          Deine Prozesse.
          <br />
          <span className="text-gradient">Nur&nbsp;10x schneller.</span>
        </motion.h1>

        {/* Subheadline + CTAs */}
        <motion.div {...fadeUp(0.18)} className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div className="max-w-md">
            <p className="text-[17px] text-ink-2 leading-relaxed mb-8">
              Wir automatisieren das Backoffice von Maklerbüros, maßgeschneidert auf bestehende Abläufe.{' '}
              <span className="font-semibold text-ink">Kein neues Tool. Keine Umstellung.</span>
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-ink hover:bg-ink-2 text-parchment font-brand font-bold px-7 py-4 rounded-xl text-base btn-glow transition-colors"
              >
                Kostenfreies Erstgespräch buchen
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <button
                onClick={scrollToSolution}
                className="text-ink-3 hover:text-ink text-sm font-medium transition-colors flex items-center gap-1.5"
              >
                Mehr erfahren
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Trust strip */}
          <div className="flex flex-col gap-3 sm:text-right shrink-0">
            {[
              { icon: '🎯', label: 'Done-for-you', sub: 'Wir bauen, ihr nutzt' },
              { icon: '🤖', label: 'AI für Makler', sub: 'Agenten wo sie Sinn machen' },
              { icon: '🔒', label: 'DSGVO-konform', sub: 'Datenschutz von Anfang an' },
            ].map(({ icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3 sm:flex-row-reverse">
                <span className="text-xl">{icon}</span>
                <div className="sm:text-right">
                  <p className="text-ink font-semibold text-sm leading-none mb-0.5">{label}</p>
                  <p className="text-ink-3 text-xs">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 rounded-full border border-ink/20 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-ink/30"
          />
        </div>
      </motion.div>
    </section>
  )
}
