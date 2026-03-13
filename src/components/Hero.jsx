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
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg pt-16">
      {/* Background glow blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[300px] bg-indigo-600/08 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
        {/* Main Headline */}
        <motion.h1
          {...fadeUp(0.05)}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tight text-white mb-6"
        >
          Deine Prozesse.
          <br />
          <span className="text-gradient">Nur&nbsp;10x schneller.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...fadeUp(0.2)}
          className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Wir automatisieren das Backoffice von Maklerbüros, maßgeschneidert auf bestehende Abläufe.{' '}
          <span className="text-slate-300 font-medium">Kein neues Tool. Keine Umstellung.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl text-base btn-glow transition-colors"
          >
            Kostenfreies Erstgespräch buchen →
          </a>
          <button
            onClick={scrollToSolution}
            className="w-full sm:w-auto text-slate-400 hover:text-white text-base font-medium transition-colors flex items-center gap-2 justify-center"
          >
            Mehr erfahren
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          {...fadeUp(0.4)}
          className="border-t border-white/[0.07] pt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center"
        >
          {[
            { icon: '🎯', label: 'Done-for-you', sub: 'Wir bauen, ihr nutzt' },
            { icon: '🤖', label: 'AI für Makler', sub: 'Agenten wo sie Sinn machen' },
            { icon: '🔒', label: 'DSGVO-konform', sub: 'Datenschutz von Anfang an' },
          ].map(({ icon, label, sub }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-2xl mb-1">{icon}</span>
              <span className="text-white font-semibold text-sm">{label}</span>
              <span className="text-slate-500 text-xs">{sub}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-white/40"
          />
        </div>
      </motion.div>
    </section>
  )
}
